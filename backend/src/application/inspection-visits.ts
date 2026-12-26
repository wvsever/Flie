/**
 * Visits by an inspectorate and what follows them (BC92, ADR 0159), while the company choice
 * `inspectionVisits` is on. Administrators keep them; a supervisor sees only what must be repaired
 * at the own site, and can say with a photo that it was done. The facts are stored encrypted (ADR
 * 0153): without a key nothing is read or saved, but a visit can be removed. Flie never says that
 * an order to stop the work ended, removes no shift and sends nothing.
 */
import {
  INSPECTION_VISITS_MAX,
  letterDays,
  openDays,
  PHOTOS_PER_VISIT,
  readInspectionVisit,
  stopAppealBy,
  type InspectionVisitFields,
  type LetterDays,
  type VisitLetter,
  type VisitLine,
} from '../domain/inspection-visits';
import type { LocalDate } from '../domain/dates';
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  sniffPhotoType,
  type PhotoType,
} from '../domain/photos';
import { UUID } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoStore } from './photo-ports';
import type { ObjectStore } from './ports';
import { addRecord, administrator, updateRecord, type Recorded, type RecordStore } from './records';
import { fail, ok, type Result } from './result';
import type { PhotoSealer } from './sealed-photos';
import { NO_RECORD_KEY, UnreadableRecord } from './sealed-records';
import { today, type SiteDeps } from './sites';

export type InspectionVisit = Recorded<InspectionVisitFields>;

export interface VisitPhotoView {
  readonly id: string;
  readonly visitId: string;
  readonly lineId: string | null;
}
export interface VisitPhoto extends VisitPhotoView {
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly sha256: string;
  readonly state: 'reserved' | 'stored';
}
export interface PlannedShift {
  readonly date: LocalDate;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly workerName: string;
}
/** A snag or an equipment inspection a line names as its proof. */
export interface ProofItem {
  readonly id: string;
  readonly place: 'equipment' | 'snags';
  /** Where a snag is; an equipment inspection is proof wherever the equipment stood. */
  readonly worksiteId: string | null;
  readonly label: string;
  /** The day of the equipment inspection. */
  readonly day: LocalDate | null;
}
export interface ListedVisits {
  readonly visits: readonly InspectionVisit[];
  readonly photos: readonly VisitPhotoView[];
  /** The sites by id, for the names of those a visit was made to. */
  readonly sites: ReadonlyMap<string, string>;
}

export interface InspectionVisitStore extends RecordStore<InspectionVisitFields> {
  /** Whether the installation has the key the visits are encrypted with. */
  readonly unlocked: boolean;
  list(): Promise<ListedVisits>;
  /** The open visits, of one site or of all. */
  open(worksiteId: string | null): Promise<InspectionVisit[]>;
  hasSite(worksiteId: string): Promise<boolean>;
  /** Those of these snags and equipment inspections that exist. */
  proofItems(ids: readonly string[]): Promise<ProofItem[]>;
  /** Records that somebody read the visits; written before they are returned. */
  viewed(actorId: string, at: string, records: number): Promise<void>;
  /** Shifts planned at the site from a day on, at most a hundred. */
  shiftsFrom(worksiteId: string, from: LocalDate): Promise<PlannedShift[]>;
  /** Every photo of a visit, uploads under way included. */
  photosOf(visitId: string): Promise<VisitPhoto[]>;
  getPhoto(id: string): Promise<VisitPhoto | null>;
  reservePhoto(photo: VisitPhoto, at: string): Promise<boolean>;
  markPhotoStored(photo: VisitPhoto, actorId: string, at: string): Promise<void>;
  removePhoto(photo: VisitPhoto, actorId: string, at: string): Promise<boolean>;
}

export interface InspectionVisitDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly inspectionVisits: InspectionVisitStore;
  /** For the storage budget shared with the other photos. */
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  /** Null without the installation's key: then no photo is stored or read. */
  readonly photoSealer: PhotoSealer | null;
  readonly sha256Hex: (bytes: Uint8Array) => Promise<string>;
}

const nowIn = (deps: InspectionVisitDeps): string => new Date(deps.clock.now()).toISOString();
const noKey = fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
const switchedOff = fail({ kind: 'conflict', reason: 'switched-off' });
const notFound = fail({ kind: 'not-found' });
const reused = fail({ kind: 'conflict', reason: 'mutation-reused' });

/** An administrator, while the company keeps visits and they can be encrypted. */
async function writer(deps: InspectionVisitDeps, actor: Actor | null): Promise<Result<Actor>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).inspectionVisits) return switchedOff;
  return deps.inspectionVisits.unlocked ? allowed : noKey;
}

// ---- For administrators ------------------------------------------------------

export interface VisitLineView extends VisitLine {
  /** What `itemId` names; both are null once that snag or inspection was deleted. */
  readonly item: Pick<ProofItem, 'label' | 'day'> | null;
}
export interface InspectionVisitView extends Omit<InspectionVisit, 'letters' | 'lines'> {
  readonly siteLabel: string;
  readonly lines: readonly VisitLineView[];
  readonly letters: readonly (VisitLetter & LetterDays)[];
  readonly stopAppealBy: LocalDate | null;
  readonly photos: readonly VisitPhotoView[];
}

export async function listInspectionVisits(
  deps: InspectionVisitDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly enabled: boolean;
    /** Years after the year it was closed a visit is kept. */
    readonly years: number;
    readonly visits: readonly InspectionVisitView[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { inspectionVisits: enabled, inspectionVisitYears: years } = await currentChoices(
    deps.choices,
  );
  const store = deps.inspectionVisits;
  if (!enabled && (await store.count()) === 0) return ok({ enabled, years, visits: [] });
  if (!store.unlocked) return noKey;
  const { visits, photos, sites } = await store.list();
  if (visits.length > 0) await store.viewed(allowed.value.userId, nowIn(deps), visits.length);
  const items = new Map((await store.proofItems(itemIds(visits))).map((item) => [item.id, item]));
  return ok({
    enabled,
    years,
    visits: visits.map((visit) => ({
      ...visit,
      siteLabel: sites.get(visit.worksiteId) ?? '',
      lines: visit.lines.map((line) => {
        const item = items.get(line.itemId ?? '');
        return {
          ...line,
          itemId: item?.id ?? null,
          item: item === undefined ? null : { label: item.label, day: item.day },
        };
      }),
      letters: visit.letters.map((letter) => ({
        ...letter,
        ...letterDays(visit.authority, letter),
      })),
      stopAppealBy: stopAppealBy(visit.authority, visit.stop),
      photos: photos.filter(({ visitId }) => visitId === visit.id),
    })),
  });
}

/** A visit stored before a line could name an item has no `itemId` in its lines. */
const itemIds = (visits: readonly Pick<InspectionVisitFields, 'lines'>[]): string[] => [
  ...new Set(
    visits.flatMap(({ lines }) =>
      lines.flatMap(({ itemId }: Partial<Pick<VisitLine, 'itemId'>>) => itemId ?? []),
    ),
  ),
];

/** The site must exist, and what a line names too: a snag of that site or an equipment inspection. */
const unknownLink =
  (deps: InspectionVisitDeps) =>
  async (fields: InspectionVisitFields): Promise<string | null> => {
    const store = deps.inspectionVisits;
    if (!(await store.hasSite(fields.worksiteId))) return 'worksiteId';
    const items = await store.proofItems(itemIds([fields]));
    const known = (line: VisitLine): boolean =>
      line.itemId === null ||
      items.some(
        ({ id, place, worksiteId }) =>
          id === line.itemId &&
          place === line.place &&
          (place === 'equipment' || worksiteId === fields.worksiteId),
      );
    return fields.lines.every(known) ? null : 'lines';
  };

export async function addInspectionVisit(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly visit: InspectionVisit; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const date = await today(deps);
  const added = await addRecord(
    deps.inspectionVisits,
    raw,
    (body) => readInspectionVisit(body, date),
    unknownLink(deps),
    INSPECTION_VISITS_MAX,
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return added.ok ? ok({ visit: added.value.record, replayed: added.value.replayed }) : added;
}

export async function updateInspectionVisit(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly visit: InspectionVisit }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const date = await today(deps);
  const saved = await updateRecord(
    deps.inspectionVisits,
    id,
    raw,
    (body) => readInspectionVisit(body, date),
    unknownLink(deps),
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return saved.ok ? ok({ visit: saved.value.record }) : saved;
}

/** Removes a visit with its photos, objects first; also while the choice is off or without a key. */
export async function removeInspectionVisit(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(id)) return notFound;
  for (const { objectKey } of await deps.inspectionVisits.photosOf(id))
    await deps.objects.delete(objectKey);
  return (await deps.inspectionVisits.remove(id, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : notFound;
}

/** The shifts still planned at the site after an order to stop the work; none is removed. */
export async function shiftsAfterStop(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly shifts: readonly PlannedShift[] }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const visit = UUID.test(id) ? await deps.inspectionVisits.get(id) : null;
  if (visit === null) return notFound;
  if (visit.stop === null || visit.stop.liftedOn !== null) return ok({ shifts: [] });
  const date = await today(deps);
  // The order's own day counts, since a shift of that day may still have to be stopped.
  const from = visit.stop.orderedOn > date ? visit.stop.orderedOn : date;
  return ok({ shifts: await deps.inspectionVisits.shiftsFrom(visit.worksiteId, from) });
}

/** Every open visit, to be read with the installation's key. */
export interface OpenVisits {
  readonly unlocked: boolean;
  open(worksiteId: null): Promise<InspectionVisit[]>;
}

/** None without the right key. */
async function readableVisits(store: OpenVisits): Promise<InspectionVisit[]> {
  if (!store.unlocked) return [];
  try {
    return await store.open(null);
  } catch (error: unknown) {
    // The page of the visits says that the key is wrong; the Overview and the e-mail go on.
    if (error instanceof UnreadableRecord) return [];
    throw error;
  }
}

/** The first last day of what is still open, for the Overview; none without the right key. */
export const firstOpenDay = async (store: OpenVisits): Promise<LocalDate | null> =>
  (await readableVisits(store)).flatMap(openDays).sort()[0] ?? null;

/** How many open visits have a last day until `until`, a passed one included (weekly e-mail). */
export const openVisitsDue = async (store: OpenVisits, until: LocalDate): Promise<number> =>
  (await readableVisits(store)).filter((visit) => openDays(visit).some((day) => day <= until))
    .length;

// ---- Repairs, for the site's supervisor ----------------------------------------

export interface SiteRepair {
  readonly visitId: string;
  readonly lineId: string;
  readonly text: string;
  readonly ordered: boolean;
  readonly atOnce: boolean;
  readonly dueOn: LocalDate | null;
  readonly doneOn: LocalDate | null;
  readonly photoIds: readonly string[];
}

/** Administrators, and whoever supervises the site today; for others the site does not exist. */
async function repairer(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<Actor>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (hasPermission(actor.role, 'sites:manage')) return ok(actor);
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'forbidden' });
  const sites = await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor');
  return sites.includes(worksiteId) ? ok(actor) : notFound;
}

export async function listSiteRepairs(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly repairs: readonly SiteRepair[] }>> {
  const allowed = await repairer(deps, actor, worksiteId);
  if (!allowed.ok) return allowed;
  if (!UUID.test(worksiteId) || !(await deps.inspectionVisits.hasSite(worksiteId))) return notFound;
  if (!(await currentChoices(deps.choices)).inspectionVisits) return ok({ repairs: [] });
  if (!deps.inspectionVisits.unlocked) return noKey;
  const visits = await deps.inspectionVisits.open(worksiteId);
  const repairs: SiteRepair[] = [];
  for (const visit of visits) {
    const lines = visit.lines.filter(({ kind }) => kind === 'repair');
    if (lines.length === 0) continue;
    const photos = await deps.inspectionVisits.photosOf(visit.id);
    for (const { id, text, ordered, atOnce, dueOn, doneOn } of lines)
      repairs.push({
        visitId: visit.id,
        lineId: id,
        text,
        ordered,
        atOnce,
        dueOn,
        doneOn,
        photoIds: photos
          .filter((photo) => photo.lineId === id && photo.state === 'stored')
          .map((photo) => photo.id),
      });
  }
  return ok({ repairs });
}

interface OpenRepair {
  readonly actor: Actor;
  readonly visit: InspectionVisit;
  readonly line: VisitLine;
}
/** A repair the actor may work on, in an open visit of a site they supervise. */
async function openRepair(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  visitId: string,
  lineId: string,
): Promise<Result<OpenRepair>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (
    !hasPermission(actor.role, 'sites:read-supervised') &&
    !hasPermission(actor.role, 'sites:manage')
  )
    return fail({ kind: 'forbidden' });
  if (!(await currentChoices(deps.choices)).inspectionVisits) return switchedOff;
  if (!deps.inspectionVisits.unlocked) return noKey;
  const visit = UUID.test(visitId) ? await deps.inspectionVisits.get(visitId) : null;
  if (visit === null) return notFound;
  const allowed = await repairer(deps, actor, visit.worksiteId);
  if (!allowed.ok) return allowed;
  const line = visit.lines.find(({ id, kind }) => id === lineId && kind === 'repair');
  return visit.closedOn !== null || line === undefined ? notFound : ok({ actor, visit, line });
}

/** Marks a repair as done today. Repeating it changes nothing; somebody else's change is kept. */
export async function finishRepair(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  visitId: string,
  lineId: string,
): Promise<Result<{ readonly doneOn: LocalDate }>> {
  const date = await today(deps);
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const found = await openRepair(deps, actor, visitId, lineId);
    if (!found.ok) return found;
    const { visit, line } = found.value;
    if (line.doneOn !== null) return ok({ doneOn: line.doneOn });
    const lines = visit.lines.map((one) => (one.id === lineId ? { ...one, doneOn: date } : one));
    const { userId } = found.value.actor;
    if (await deps.inspectionVisits.update({ ...visit, lines }, userId, nowIn(deps)))
      return ok({ doneOn: date });
  }
  return fail({ kind: 'conflict', reason: 'stale-version' });
}

// ---- Photos (ADR 0010 rules) -----------------------------------------------------

type PhotoOutcome = Result<{ readonly photo: VisitPhotoView; readonly replayed: boolean }>;
const photoView = ({ id, visitId, lineId }: VisitPhoto): VisitPhotoView => ({
  id,
  visitId,
  lineId,
});

/**
 * An administrator adds a photo to a line or, without one, of a paper; a supervisor only to a
 * repair at the own site. Reserved first and marked stored once the object is written; a repeat
 * completes or replays. The photo is encrypted before it is written.
 */
export async function uploadVisitPhoto(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  upload: {
    readonly visitId: string;
    readonly photoId: string;
    readonly lineId: string | null;
    readonly declaredType: string | null;
    readonly bytes: Uint8Array;
  },
): Promise<PhotoOutcome> {
  const { visitId, photoId, lineId, bytes } = upload;
  const store = deps.inspectionVisits;
  let userId: string;
  if (actor !== null && hasPermission(actor.role, 'sites:manage')) {
    const allowed = await writer(deps, actor);
    if (!allowed.ok) return allowed;
    const visit = UUID.test(visitId) ? await store.get(visitId) : null;
    if (visit === null || (lineId !== null && !visit.lines.some(({ id }) => id === lineId)))
      return notFound;
    ({ userId } = allowed.value);
  } else {
    const allowed = await openRepair(deps, actor, visitId, lineId ?? '');
    if (!allowed.ok) return allowed;
    ({ userId } = allowed.value.actor);
  }
  const { photoSealer } = deps;
  if (photoSealer === null) return noKey;
  if (!UUID.test(photoId)) return notFound;
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'body', reason: 'size' });
  const type = sniffPhotoType(bytes);
  if (type === null || !isPhotoType(upload.declaredType) || upload.declaredType !== type)
    return fail({ kind: 'invalid', field: 'contentType', reason: 'type' });

  const sha256 = await deps.sha256Hex(bytes);
  const write = async (photo: VisitPhoto, replayed: boolean): Promise<PhotoOutcome> => {
    const sealed = await photoSealer.seal(photo.id, bytes);
    await deps.objects.put(photo.objectKey, sealed, { contentType: 'application/octet-stream' });
    await store.markPhotoStored(photo, userId, nowIn(deps));
    return ok({ photo: photoView(photo), replayed });
  };
  const replay = async (existing: VisitPhoto | null): Promise<PhotoOutcome> => {
    if (existing?.visitId !== visitId || existing.lineId !== lineId || existing.sha256 !== sha256)
      return reused;
    return existing.state === 'stored'
      ? ok({ photo: photoView(existing), replayed: true })
      : write(existing, true);
  };
  const existing = await store.getPhoto(photoId);
  if (existing !== null) return replay(existing);
  if ((await store.photosOf(visitId)).length >= PHOTOS_PER_VISIT)
    return fail({ kind: 'conflict', reason: 'too-many-photos' });
  const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
  if (exceedsBudget(usage.bytes, bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });
  const photo: VisitPhoto = {
    id: photoId,
    visitId,
    lineId,
    objectKey: newObjectKey('photos', () => deps.random.uuid()),
    contentType: type,
    sizeBytes: bytes.byteLength,
    sha256,
    state: 'reserved',
  };
  return (await store.reservePhoto(photo, nowIn(deps)))
    ? write(photo, false)
    : replay(await store.getPhoto(photoId));
}

/** Administrators see every photo; a supervisor those of the open repairs at the own site. */
export async function readVisitPhoto(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  visitId: string,
  photoId: string,
): Promise<Result<{ readonly photo: VisitPhoto; readonly bytes: Uint8Array }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const photo = UUID.test(photoId) ? await deps.inspectionVisits.getPhoto(photoId) : null;
  if (!hasPermission(actor.role, 'sites:manage')) {
    const allowed = await openRepair(deps, actor, visitId, photo?.lineId ?? '');
    if (!allowed.ok) return allowed;
  }
  if (photo?.visitId !== visitId || photo.state !== 'stored') return notFound;
  if (deps.photoSealer === null) return noKey;
  const object = await deps.objects.get(photo.objectKey);
  if (object === null) return notFound;
  const sealed = new Uint8Array(await new Response(object.body).arrayBuffer());
  const bytes = await deps.photoSealer.open(photo.id, sealed);
  if (bytes === null) throw new UnreadableRecord();
  return ok({ photo, bytes });
}

export async function removeVisitPhoto(
  deps: InspectionVisitDeps,
  actor: Actor | null,
  visitId: string,
  photoId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const photo = UUID.test(photoId) ? await deps.inspectionVisits.getPhoto(photoId) : null;
  if (photo?.visitId !== visitId) return notFound;
  await deps.objects.delete(photo.objectKey);
  return (await deps.inspectionVisits.removePhoto(photo, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : notFound;
}
