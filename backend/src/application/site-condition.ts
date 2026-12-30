/**
 * The state of the street and the neighbours before and after the work, with photos, and notices
 * for access over a neighbour's land (BC54, ADR 0127), while the company choice `neighbourPhotos`
 * is on.
 *
 * Administrators see every site; a supervisor sees the sites they supervise today. Anyone else
 * gets not-found, crew included, so other ids reveal nothing. While the choice is off nothing is
 * listed, added or changed; what was recorded stays under its own number of years and can still
 * be removed, and an administrator can still open a photo named in a person's data export. Photos
 * follow the work-order photo rules (ADR 0010) and share their budget. Nothing here blocks a
 * shift, sends a notice or says who caused damage.
 */
import { checkCutoffDay } from '../domain/withholding-checks';
import { localDateIn, type LocalDate } from '../domain/dates';
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  RESERVATION_TTL_MS,
  sniffPhotoType,
  type PhotoType,
} from '../domain/photos';
import { recordCutoff, yearsBefore } from '../domain/retention';
import { PERMIT_FILE_YEARS } from '../domain/site-permits';
import { hasPermission } from '../domain/roles';
import {
  ACCESS_PER_SITE,
  PHOTOS_PER_PLACE,
  PLACES_PER_ROUND,
  readAccess,
  readPlace,
  readRound,
  readTakenAt,
  ROUNDS_PER_SITE,
  sameFields,
  type AccessFields,
  type PlaceFields,
  type RoundFields,
} from '../domain/site-condition';
import type { SiteRegion } from '../domain/sites';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoStore } from './photo-ports';
import type { ObjectStore, StoredObject } from './ports';
import { fail, ok, type Result } from './result';
import type { RetentionStore } from './retention-ports';
import { logSweepLimits, type LogSweepLimits, type SweptLogs } from './site-logs';
import { today, type SiteDeps } from './sites';

export interface ConditionPhotoView {
  readonly id: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  /** By the phone's own clock; null when it gave none. */
  readonly takenAt: string | null;
  /** When the server received it. */
  readonly receivedAt: string;
}

export interface ConditionPlace extends PlaceFields {
  readonly id: string;
  readonly roundId: string;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly photos: readonly ConditionPhotoView[];
}

export interface ConditionRound extends RoundFields {
  readonly id: string;
  readonly worksiteId: string;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly version: number;
  readonly places: readonly ConditionPlace[];
}

export interface AccessNotice extends AccessFields {
  readonly id: string;
  readonly worksiteId: string;
  readonly version: number;
}

export interface ConditionPhoto {
  readonly id: string;
  readonly placeId: string;
  readonly uploaderUserId: string;
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly sha256: string;
  readonly takenAt: string | null;
  readonly state: 'reserved' | 'stored';
  readonly createdAt: string;
}

/** Who did it and when, for the audit event written with each change. */
export interface Stamp {
  readonly actorId: string;
  readonly at: string;
}

export interface SiteConditionStore {
  /** Every round of a site with its places and stored photos, first round first. */
  listRounds(worksiteId: string): Promise<ConditionRound[]>;
  getRound(id: string): Promise<ConditionRound | null>;
  addRound(
    round: Omit<ConditionRound, 'recordedByName' | 'places' | 'version'>,
  ): Promise<'added' | 'duplicate'>;
  /** Writes the next version; false when `expected` is no longer the stored one. */
  updateRound(id: string, fields: RoundFields, expected: number, by: Stamp): Promise<boolean>;
  getPlace(id: string): Promise<(ConditionPlace & { readonly worksiteId: string }) | null>;
  addPlace(
    place: Omit<ConditionPlace, 'recordedByName' | 'photos'>,
  ): Promise<'added' | 'duplicate'>;
  /** The keys of the objects a round, a place or one photo holds, uploads under way included. */
  objectKeys(of: ConditionPart): Promise<string[]>;
  /** Removes a round, a place or one photo with all it holds; false when nothing was there. */
  remove(of: ConditionPart, by: Stamp): Promise<boolean>;
  getPhoto(id: string): Promise<ConditionPhoto | null>;
  countPhotos(placeId: string): Promise<number>;
  reservePhoto(photo: ConditionPhoto): Promise<'reserved' | 'duplicate-id'>;
  markPhotoStored(id: string, by: Stamp): Promise<void>;
  listAccess(worksiteId: string): Promise<AccessNotice[]>;
  getAccess(id: string): Promise<AccessNotice | null>;
  addAccess(notice: AccessNotice, by: Stamp): Promise<'added' | 'duplicate'>;
  updateAccess(id: string, fields: AccessFields, expected: number, by: Stamp): Promise<boolean>;
  removeAccess(id: string, by: Stamp): Promise<boolean>;
  /** The first day anyone is or was planned on the site, in the draft plan. */
  firstPlannedOn(worksiteId: string): Promise<LocalDate | null>;
  /** What the ready-to-start check asks about sites about to start. */
  startFacts(worksiteIds: readonly string[]): Promise<Map<string, ConditionStart>>;
  /**
   * The nightly work in one call to D1, as a run may make fewer than 50: photos reserved before
   * `reservedBefore`, the oldest rounds of sites where nothing recorded here is dated on or after
   * `beforeDay` with their photos, and the access notices of such sites, which it deletes. The
   * records of the site's logs past their own period (ADRs 0150 and 0151) are read along.
   */
  sweep(
    reservedBefore: string,
    beforeDay: LocalDate,
    rounds: number,
    logs: LogSweepLimits,
  ): Promise<ConditionSweep>;
  /** Deletes what the sweep found, once its objects are gone, with the audit events. */
  deleteSwept(
    reservations: readonly string[],
    rounds: readonly string[],
    logs: SweptLogs,
  ): Promise<void>;
}

type SweptPhoto = Pick<ConditionPhoto, 'id' | 'objectKey'>;
export interface ConditionSweep {
  readonly reservations: readonly SweptPhoto[];
  readonly rounds: readonly string[];
  readonly photos: readonly SweptPhoto[];
  readonly accessNotices: number;
  readonly logs: SweptLogs;
}

/** Whether a coming site has photos from before the work, and access notices not sent yet. */
export interface ConditionStart {
  readonly beforeOn: LocalDate | null;
  readonly accessToSend: number;
}

export type ConditionPart =
  | { readonly kind: 'round'; readonly id: string }
  | { readonly kind: 'place'; readonly id: string }
  | { readonly kind: 'photo'; readonly id: string };

export interface SiteConditionDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly condition: SiteConditionStore;
  /** For the storage budget shared with the other photos. */
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  readonly sha256Hex: (bytes: Uint8Array) => Promise<string>;
}

export interface SiteCondition {
  /** Whether the company records this in Flie. */
  readonly enabled: boolean;
  /** Years kept after the year of the site's last round (Company choices). */
  readonly years: number;
  /** Whether places inside a neighbour's home may be recorded. */
  readonly interiors: boolean;
  readonly siteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
  /** The site's first planned day in the draft plan; administrators only, null for others. */
  readonly firstOn: LocalDate | null;
  readonly rounds: readonly ConditionRound[];
  readonly access: readonly AccessNotice[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

interface Scope {
  readonly actor: Actor;
  readonly admin: boolean;
}

/** Administrators, and the site's supervisor today; not-found for everyone else. */
async function managedSite(
  deps: SiteConditionDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<Scope>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (hasPermission(actor.role, 'sites:manage')) return ok({ actor, admin: true });
  if (!hasPermission(actor.role, 'sites:read-supervised')) return fail({ kind: 'not-found' });
  const supervised = await deps.store.worksiteIdsForUser(
    actor.userId,
    await today(deps),
    'supervisor',
  );
  return supervised.includes(worksiteId)
    ? ok({ actor, admin: false })
    : fail({ kind: 'not-found' });
}

const stamp = (deps: SiteConditionDeps, scope: Scope): Stamp => ({
  actorId: scope.actor.userId,
  at: new Date(deps.clock.now()).toISOString(),
});

export async function readSiteCondition(
  deps: SiteConditionDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteCondition>> {
  const scope = await managedSite(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const choices = await currentChoices(deps.choices);
  const enabled = choices.neighbourPhotos;
  const [rounds, access, firstOn] = enabled
    ? await Promise.all([
        deps.condition.listRounds(worksiteId),
        deps.condition.listAccess(worksiteId),
        scope.value.admin ? deps.condition.firstPlannedOn(worksiteId) : null,
      ])
    : [[], [], null];
  return ok({
    enabled,
    years: choices.neighbourPhotoYears,
    interiors: choices.neighbourInteriors,
    siteLabel: site.label,
    address: site.address,
    region: site.region,
    firstOn,
    rounds,
    access,
  });
}

/** Whether something may be added or changed on the site now. */
async function openSite(
  deps: SiteConditionDeps,
  worksiteId: string,
): Promise<Result<{ interiors: boolean }>> {
  const [choices, site] = await Promise.all([
    currentChoices(deps.choices),
    UUID.test(worksiteId) ? deps.store.getWorksite(worksiteId) : null,
  ]);
  if (site === null) return fail({ kind: 'not-found' });
  if (!choices.neighbourPhotos) return fail({ kind: 'conflict', reason: 'switched-off' });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });
  return ok({ interiors: choices.neighbourInteriors });
}

export interface Outcome<T> {
  readonly value: T;
  /** True when this request repeated one already applied; nothing changed. */
  readonly replayed: boolean;
}

function readId(body: Body): Result<string> {
  const id = body['id'];
  return typeof id === 'string' && UUID.test(id)
    ? ok(id)
    : fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
}

function readVersion(body: Body): Result<number> {
  const version = body['version'];
  return typeof version === 'number' && Number.isInteger(version) && version >= 1
    ? ok(version)
    : fail({ kind: 'invalid', field: 'version', reason: 'integer' });
}

const reused = fail({ kind: 'conflict', reason: 'mutation-reused' });
const stale = fail({ kind: 'conflict', reason: 'stale-version' });

/** Starts a round. The id is the phone's, so a repeated send returns the stored round. */
export async function addRound(
  deps: SiteConditionDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<Outcome<ConditionRound>>> {
  const scope = await managedSite(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const body = asBody(raw);
  const id = readId(body);
  if (!id.ok) return id;
  const read = readRound(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const replay = (round: ConditionRound): Result<Outcome<ConditionRound>> =>
    round.worksiteId === worksiteId && round.recordedBy === scope.value.actor.userId
      ? ok({ value: round, replayed: true })
      : reused;
  const existing = await deps.condition.getRound(id.value);
  if (existing !== null) return replay(existing);
  const open = await openSite(deps, worksiteId);
  if (!open.ok) return open;
  if ((await deps.condition.listRounds(worksiteId)).length >= ROUNDS_PER_SITE)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const added = await deps.condition.addRound({
    id: id.value,
    worksiteId,
    ...read.fields,
    recordedBy: scope.value.actor.userId,
    recordedAt: stamp(deps, scope.value).at,
  });
  const stored = await deps.condition.getRound(id.value);
  if (stored === null) return fail({ kind: 'not-found' });
  return added === 'added' ? ok({ value: stored, replayed: false }) : replay(stored);
}

/** Changes the facts of a round, from the version the person saw. */
export async function updateRound(
  deps: SiteConditionDeps,
  actor: Actor | null,
  roundId: string,
  raw: unknown,
): Promise<Result<ConditionRound>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const round = UUID.test(roundId) ? await deps.condition.getRound(roundId) : null;
  if (round === null) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, round.worksiteId);
  if (!scope.ok) return scope;
  const open = await openSite(deps, round.worksiteId);
  if (!open.ok) return open;
  const body = asBody(raw);
  const version = readVersion(body);
  if (!version.ok) return version;
  const read = readRound(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A resend of a save that already arrived.
  if (round.version === version.value + 1 && sameFields<RoundFields>(round, read.fields))
    return ok(round);
  if (
    round.version !== version.value ||
    !(await deps.condition.updateRound(
      round.id,
      read.fields,
      version.value,
      stamp(deps, scope.value),
    ))
  )
    return stale;
  const stored = await deps.condition.getRound(round.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(stored);
}

/** Adds a place to a round, such as "number 14, front wall"; its photos follow. */
export async function addPlace(
  deps: SiteConditionDeps,
  actor: Actor | null,
  roundId: string,
  raw: unknown,
): Promise<Result<Outcome<ConditionPlace>>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const round = UUID.test(roundId) ? await deps.condition.getRound(roundId) : null;
  if (round === null) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, round.worksiteId);
  if (!scope.ok) return scope;
  const body = asBody(raw);
  const id = readId(body);
  if (!id.ok) return id;
  const replay = (place: ConditionPlace): Result<Outcome<ConditionPlace>> =>
    place.roundId === round.id && place.recordedBy === actor.userId
      ? ok({ value: place, replayed: true })
      : reused;
  const existing = await deps.condition.getPlace(id.value);
  if (existing !== null) return replay(existing);
  const open = await openSite(deps, round.worksiteId);
  if (!open.ok) return open;
  const read = readPlace(body, open.value.interiors);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (round.places.length >= PLACES_PER_ROUND)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const added = await deps.condition.addPlace({
    id: id.value,
    roundId: round.id,
    ...read.fields,
    recordedBy: actor.userId,
    recordedAt: stamp(deps, scope.value).at,
  });
  const stored = await deps.condition.getPlace(id.value);
  if (stored === null) return fail({ kind: 'not-found' });
  return added === 'added' ? ok({ value: stored, replayed: false }) : replay(stored);
}

/**
 * Removes a round, a place or one photo, objects first. An administrator removes anything, also
 * while the choice is off, so a neighbour's objection can be met at once; a supervisor only what
 * they recorded themselves on a site they supervise today.
 */
export async function removePart(
  deps: SiteConditionDeps,
  actor: Actor | null,
  part: ConditionPart,
  /** For a photo: the place it must belong to. */
  placeId?: string,
): Promise<Result<{ readonly removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!UUID.test(part.id)) return fail({ kind: 'not-found' });
  const photo = part.kind === 'photo' ? await deps.condition.getPhoto(part.id) : null;
  if (part.kind === 'photo' && (photo === null || photo.placeId !== placeId))
    return fail({ kind: 'not-found' });
  const holder =
    part.kind === 'round'
      ? await deps.condition.getRound(part.id)
      : await deps.condition.getPlace(photo?.placeId ?? part.id);
  if (holder === null) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, holder.worksiteId);
  if (!scope.ok) return scope;
  if (!scope.value.admin) {
    const others =
      (photo === null ? holder.recordedBy : photo.uploaderUserId) !== actor.userId ||
      ('places' in holder && holder.places.some((place) => place.recordedBy !== actor.userId));
    if (others) return fail({ kind: 'forbidden' });
  }
  for (const key of await deps.condition.objectKeys(part)) await deps.objects.delete(key);
  return (await deps.condition.remove(part, stamp(deps, scope.value)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

// ---- Photos (ADR 0010 rules) ----------------------------------------------

const photoView = (photo: ConditionPhoto): ConditionPhotoView => ({
  id: photo.id,
  contentType: photo.contentType,
  sizeBytes: photo.sizeBytes,
  takenAt: photo.takenAt,
  receivedAt: photo.createdAt,
});

type PhotoOutcome = Result<{ photo: ConditionPhotoView; replayed: boolean }>;

/**
 * Stores a photo of a place. Reserved first and marked stored once the object is written; a
 * repeat of the same upload completes or replays. The site may have been archived since the
 * place was recorded: a photo that waited on the phone still arrives.
 */
export async function uploadConditionPhoto(
  deps: SiteConditionDeps,
  actor: Actor | null,
  upload: {
    readonly placeId: string;
    readonly photoId: string;
    readonly declaredType: string | null;
    readonly takenAt: string | null;
    readonly bytes: Uint8Array;
  },
): Promise<PhotoOutcome> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const { photoId, bytes } = upload;
  const place = UUID.test(upload.placeId) ? await deps.condition.getPlace(upload.placeId) : null;
  if (place === null || !UUID.test(photoId)) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, place.worksiteId);
  if (!scope.ok) return scope;
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'body', reason: 'size' });
  const type = sniffPhotoType(bytes);
  if (type === null || !isPhotoType(upload.declaredType) || upload.declaredType !== type)
    return fail({ kind: 'invalid', field: 'contentType', reason: 'type' });

  const sha256 = await deps.sha256Hex(bytes);
  /** The same photo sent again, also while the first request is still running, is a replay. */
  const replay = async (existing: ConditionPhoto): Promise<PhotoOutcome> => {
    const same =
      existing.placeId === place.id &&
      existing.uploaderUserId === actor.userId &&
      existing.sha256 === sha256;
    if (!same) return reused;
    if (existing.state === 'stored') return ok({ photo: photoView(existing), replayed: true });
    return storePhoto(deps, scope.value, existing, bytes, true);
  };
  const existing = await deps.condition.getPhoto(photoId);
  if (existing !== null) return replay(existing);

  if (!(await currentChoices(deps.choices)).neighbourPhotos)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  if ((await deps.condition.countPhotos(place.id)) >= PHOTOS_PER_PLACE)
    return fail({ kind: 'conflict', reason: 'too-many-photos' });
  const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
  if (exceedsBudget(usage.bytes, bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });

  const now = stamp(deps, scope.value).at;
  const photo: ConditionPhoto = {
    id: photoId,
    placeId: place.id,
    uploaderUserId: actor.userId,
    objectKey: newObjectKey('photos', () => deps.random.uuid()),
    contentType: type,
    sizeBytes: bytes.byteLength,
    sha256,
    takenAt: readTakenAt(upload.takenAt, Date.parse(now)),
    state: 'reserved',
    createdAt: now,
  };
  if ((await deps.condition.reservePhoto(photo)) === 'duplicate-id') {
    const raced = await deps.condition.getPhoto(photoId);
    return raced === null ? reused : replay(raced);
  }
  return storePhoto(deps, scope.value, photo, bytes, false);
}

async function storePhoto(
  deps: SiteConditionDeps,
  scope: Scope,
  photo: ConditionPhoto,
  bytes: Uint8Array,
  replayed: boolean,
): Promise<PhotoOutcome> {
  await deps.objects.put(photo.objectKey, bytes, { contentType: photo.contentType });
  await deps.condition.markPhotoStored(photo.id, stamp(deps, scope));
  return ok({ photo: photoView(photo), replayed });
}

/** The photo's bytes, with the access of its site; administrators only while the choice is off. */
export async function readConditionPhoto(
  deps: SiteConditionDeps,
  actor: Actor | null,
  placeId: string,
  photoId: string,
): Promise<Result<{ photo: ConditionPhotoView; object: StoredObject }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const place = UUID.test(placeId) ? await deps.condition.getPlace(placeId) : null;
  if (place === null) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, place.worksiteId);
  if (!scope.ok) return scope;
  if (!scope.value.admin && !(await currentChoices(deps.choices)).neighbourPhotos)
    return fail({ kind: 'not-found' });
  const photo = UUID.test(photoId) ? await deps.condition.getPhoto(photoId) : null;
  if (photo?.placeId !== placeId || photo.state !== 'stored') return fail({ kind: 'not-found' });
  const object = await deps.objects.get(photo.objectKey);
  return object === null ? fail({ kind: 'not-found' }) : ok({ photo: photoView(photo), object });
}

// ---- Access over a neighbour's land ----------------------------------------

export async function addAccessNotice(
  deps: SiteConditionDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<Outcome<AccessNotice>>> {
  const scope = await managedSite(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const body = asBody(raw);
  const id = readId(body);
  if (!id.ok) return id;
  const read = readAccess(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const replay = (notice: AccessNotice): Result<Outcome<AccessNotice>> =>
    notice.worksiteId === worksiteId && sameFields<AccessFields>(notice, read.fields)
      ? ok({ value: notice, replayed: true })
      : reused;
  const existing = await deps.condition.getAccess(id.value);
  if (existing !== null) return replay(existing);
  const open = await openSite(deps, worksiteId);
  if (!open.ok) return open;
  if ((await deps.condition.listAccess(worksiteId)).length >= ACCESS_PER_SITE)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const notice: AccessNotice = { id: id.value, worksiteId, ...read.fields, version: 1 };
  if ((await deps.condition.addAccess(notice, stamp(deps, scope.value))) === 'added')
    return ok({ value: notice, replayed: false });
  const raced = await deps.condition.getAccess(id.value);
  return raced === null ? reused : replay(raced);
}

/** A notice the actor may change, with their scope on its site. */
async function managedNotice(
  deps: SiteConditionDeps,
  actor: Actor | null,
  noticeId: string,
): Promise<Result<{ notice: AccessNotice; scope: Scope }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const notice = UUID.test(noticeId) ? await deps.condition.getAccess(noticeId) : null;
  if (notice === null) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, notice.worksiteId);
  return scope.ok ? ok({ notice, scope: scope.value }) : scope;
}

export async function updateAccessNotice(
  deps: SiteConditionDeps,
  actor: Actor | null,
  noticeId: string,
  raw: unknown,
): Promise<Result<AccessNotice>> {
  const found = await managedNotice(deps, actor, noticeId);
  if (!found.ok) return found;
  const { notice, scope } = found.value;
  const open = await openSite(deps, notice.worksiteId);
  if (!open.ok) return open;
  const body = asBody(raw);
  const version = readVersion(body);
  if (!version.ok) return version;
  const read = readAccess(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (notice.version === version.value + 1 && sameFields<AccessFields>(notice, read.fields))
    return ok(notice);
  if (
    notice.version !== version.value ||
    !(await deps.condition.updateAccess(notice.id, read.fields, version.value, stamp(deps, scope)))
  )
    return stale;
  return ok({ ...notice, ...read.fields, version: version.value + 1 });
}

/** Removes a notice, also while the choice is off. */
export async function removeAccessNotice(
  deps: SiteConditionDeps,
  actor: Actor | null,
  noticeId: string,
): Promise<Result<{ readonly removed: true }>> {
  const found = await managedNotice(deps, actor, noticeId);
  if (!found.ok) return found;
  return (await deps.condition.removeAccess(noticeId, stamp(deps, found.value.scope)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

// ---- Nightly ----------------------------------------------------------------

export const CONDITION_ROUNDS_PER_NIGHT = 10;

/**
 * The daily run: abandoned uploads, then the rounds and notices of sites whose latest day here
 * lies before 1 January of the year the company's years go back to, also while the choice is off.
 * Objects go first, so a failure leaves the rows for the next night; safe to repeat.
 */
export async function siteConditionMaintenance(
  deps: Pick<SiteConditionDeps, 'condition' | 'objects' | 'companyTimeZone'> & {
    readonly choices: Pick<CompanyChoicesDeps['choices'], 'get'>;
    readonly retention: Pick<RetentionStore, 'getPolicy'>;
  },
  now: string,
): Promise<{
  reservations: number;
  rounds: number;
  photos: number;
  accessNotices: number;
  logPhotos: number;
  pollution: number;
  signs: number;
  street: number;
  permitFiles: number;
  attachedFiles: number;
}> {
  const before = new Date(Date.parse(now) - RESERVATION_TTL_MS).toISOString();
  const { neighbourPhotoYears, signRoundYears, streetRecordDays } = await currentChoices(
    deps.choices,
  );
  const day = localDateIn(new Date(now), await deps.companyTimeZone());
  const { endedRecordYears } = await deps.retention.getPolicy();
  const { reservations, rounds, photos, accessNotices, logs } = await deps.condition.sweep(
    before,
    checkCutoffDay(day, neighbourPhotoYears),
    CONDITION_ROUNDS_PER_NIGHT,
    logSweepLimits(
      now,
      day,
      { signRoundYears, streetRecordDays },
      recordCutoff(day, endedRecordYears),
      yearsBefore(day, endedRecordYears ?? PERMIT_FILE_YEARS),
    ),
  );
  for (const { objectKey } of [
    ...reservations,
    ...photos,
    ...logs.photos,
    ...logs.permitFiles,
    ...logs.attached,
  ])
    await deps.objects.delete(objectKey);
  const swept = [
    reservations,
    rounds,
    logs.photos,
    logs.pollution,
    logs.signs,
    logs.street,
    logs.permitFiles,
    logs.attached,
  ];
  if (swept.some((found) => found.length > 0))
    await deps.condition.deleteSwept(
      reservations.map(({ id }) => id),
      rounds,
      logs,
    );
  return {
    reservations: reservations.length,
    rounds: rounds.length,
    photos: photos.length,
    accessNotices,
    logPhotos: logs.photos.length,
    pollution: logs.pollution.length,
    signs: logs.signs.length,
    street: logs.street.length,
    permitFiles: logs.permitFiles.length,
    attachedFiles: logs.attached.length,
  };
}
