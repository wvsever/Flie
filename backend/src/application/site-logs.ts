/**
 * The logs of a site: pollution and who was told (BC84, ADR 0150), the signs around our work (BC87,
 * ADR 0151) and pumping groundwater (BC88, ADR 0152). Each is a company choice, off by default.
 *
 * Administrators see every site; a supervisor the sites they supervise today. Anyone else gets
 * not-found, crew included, so other ids reveal nothing. The one exception is a round along the
 * signs, which the site's crew may add, and only add, once the company lets them. While a choice is off nothing is listed,
 * added or changed; what was recorded can still be removed. The phone chooses a record's id, so a
 * repeated request returns what is stored, and a change names the version read. Nothing here holds
 * a shift, tells an authority anything or says that the company complies.
 */
import type { CompanyChoiceValues } from '../domain/company-choices';
import { isLocalDate, type LocalDate } from '../domain/dates';
import { addDays } from '../domain/timesheets';
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  RESERVATION_TTL_MS,
  sniffPhotoType,
  type PhotoType,
} from '../domain/photos';
import { holds, UUID, type Body, type Read } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import {
  LOG_PHOTOS_PER_RECORD,
  LOG_RECORDS_PER_SITE,
  readPollution,
  readPollutionNotice,
  readPumpingJob,
  readPumpingReading,
  readSignCall,
  readSignContact,
  readSignRound,
  type PollutionEvent,
  type PollutionNotice,
  type PumpingJob,
  type PumpingReading,
  type SignCall,
  type SignContact,
  type SignRound,
} from '../domain/site-logs';
import type { SitePermit } from '../domain/site-permits';
import type { SiteRegion } from '../domain/sites';
import { checkCutoffDay } from '../domain/withholding-checks';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoStore } from './photo-ports';
import type { ObjectStore } from './ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, UnreadableRecord, type FileSealer } from './sealed-records';
import type { SitePermitStore } from './site-permits';
import { today, type SiteDeps } from './sites';

/** Where a record belongs and who recorded it; enough to decide who may remove it. */
export interface LogLinks {
  readonly worksiteId: string;
  readonly recordedBy: string;
}
export type LogRecord<F> = F & LogLinks & { readonly id: string; readonly version: number };
export type ShownRecord<F> = LogRecord<F> & {
  readonly recordedByName: string;
  readonly recordedAt: string;
};

export interface LogStore<F> {
  /** A site's records, oldest first. */
  list(worksiteId: string): Promise<ShownRecord<F>[]>;
  get(id: string): Promise<LogRecord<F> | null>;
  /** Without what the record says, so removing one never needs the key. */
  links(id: string): Promise<LogLinks | null>;
  add(record: LogRecord<F>, at: string): Promise<'added' | 'duplicate'>;
  /** Writes the next version; false when `record.version` is no longer the stored one. */
  update(record: LogRecord<F>, actorId: string, at: string): Promise<boolean>;
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

/** What a photo belongs to. */
export type PhotoOwner = 'pollution' | 'sign' | 'street' | 'damage';
export interface LogPhoto {
  readonly id: string;
  readonly ownerId: string;
  readonly uploaderUserId: string;
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly sha256: string;
  readonly state: 'reserved' | 'stored';
  readonly createdAt: string;
}
export interface LogPhotoStore {
  /** The stored photos of a site's records. */
  list(owner: PhotoOwner, worksiteId: string): Promise<Pick<LogPhoto, 'id' | 'ownerId'>[]>;
  get(owner: PhotoOwner, id: string): Promise<LogPhoto | null>;
  /** Every photo of a record, uploads under way included. */
  of(owner: PhotoOwner, ownerId: string): Promise<LogPhoto[]>;
  reserve(owner: PhotoOwner, photo: LogPhoto): Promise<'reserved' | 'duplicate-id'>;
  markStored(owner: PhotoOwner, photo: LogPhoto, actorId: string, at: string): Promise<void>;
  remove(owner: PhotoOwner, photo: LogPhoto, actorId: string, at: string): Promise<boolean>;
}

export interface SiteLogDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly logPhotos: LogPhotoStore;
  /** For the storage budget shared with the other photos. */
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  readonly sha256Hex: (bytes: Uint8Array) => Promise<string>;
}

export type LogChoice =
  | 'pollutionLog'
  | 'signRounds'
  | 'pumpingLog'
  | 'neighbourLetters'
  | 'parkingSigns'
  | 'sitePower'
  | 'competentPersons';

/** One kind of record. */
export interface SiteLog<F extends object> {
  readonly choice: LogChoice;
  readonly store: LogStore<F>;
  readonly read: (body: Body, today: LocalDate) => Read<F>;
  readonly photos?: PhotoOwner;
  /** Written by the office only. */
  readonly officeOnly?: true;
  /** Set where the installation has no key to seal the records with (ADR 0153). */
  readonly locked?: boolean;
  /** A reason not to take a new record on this site. */
  readonly refuse?: (worksiteId: string) => Promise<string | null>;
  /** The field that names something which does not exist, or null. */
  readonly check?: (fields: F, worksiteId: string) => Promise<string | null>;
}

interface Scope {
  readonly actor: Actor;
  readonly admin: boolean;
}

/** Administrators, and the site's supervisor today; not-found for everyone else. */
async function managedSite(
  deps: SiteLogDeps,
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

const now = (deps: SiteLogDeps): string => new Date(deps.clock.now()).toISOString();
const reused = fail({ kind: 'conflict', reason: 'mutation-reused' });

/** Whether records may be added or changed on the site now. */
async function openSite<F extends object>(
  deps: SiteLogDeps,
  log: SiteLog<F>,
  worksiteId: string,
): Promise<Result<true>> {
  const [choices, site] = await Promise.all([
    currentChoices(deps.choices),
    UUID.test(worksiteId) ? deps.store.getWorksite(worksiteId) : null,
  ]);
  if (site === null) return fail({ kind: 'not-found' });
  if (!choices[log.choice]) return fail({ kind: 'conflict', reason: 'switched-off' });
  if (log.locked === true) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });
  return ok(true);
}

async function fieldsOf<F extends object>(
  deps: SiteLogDeps,
  log: SiteLog<F>,
  worksiteId: string,
  body: Body,
): Promise<Result<F>> {
  const read = log.read(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const unknown = (await log.check?.(read.fields, worksiteId)) ?? null;
  return unknown === null
    ? ok(read.fields)
    : fail({ kind: 'invalid', field: unknown, reason: 'unknown' });
}

export interface AddedRecord<F> {
  readonly record: LogRecord<F>;
  /** True when this request repeated one already applied; nothing changed. */
  readonly replayed: boolean;
}

export async function addToLog<F extends object>(
  deps: SiteLogDeps,
  log: SiteLog<F>,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
  scopeOf: typeof managedSite = managedSite,
): Promise<Result<AddedRecord<F>>> {
  const scope = await scopeOf(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  if (log.officeOnly === true && !scope.value.admin) return fail({ kind: 'forbidden' });
  const open = await openSite(deps, log, worksiteId);
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const { userId } = scope.value.actor;
  const replay = (stored: LogRecord<F>): Result<AddedRecord<F>> =>
    stored.worksiteId === worksiteId && stored.recordedBy === userId
      ? ok({ record: stored, replayed: true })
      : reused;
  // A record that already arrived is confirmed also after the site was archived.
  const existing = log.locked === true ? null : await log.store.get(id);
  if (existing !== null) return replay(existing);
  if (!open.ok) return open;
  const fields = await fieldsOf(deps, log, worksiteId, body);
  if (!fields.ok) return fields;
  const refused = (await log.refuse?.(worksiteId)) ?? null;
  if (refused !== null) return fail({ kind: 'conflict', reason: refused });
  if ((await log.store.list(worksiteId)).length >= LOG_RECORDS_PER_SITE)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const record: LogRecord<F> = {
    ...fields.value,
    id,
    worksiteId,
    recordedBy: userId,
    version: 1,
  };
  if ((await log.store.add(record, now(deps))) === 'added') return ok({ record, replayed: false });
  const raced = await log.store.get(id);
  return raced === null ? reused : replay(raced);
}

/** Changes a record against the version read; the same fields again change nothing. */
export async function changeInLog<F extends object>(
  deps: SiteLogDeps,
  log: SiteLog<F>,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly record: LogRecord<F> }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const links = UUID.test(id) ? await log.store.links(id) : null;
  if (links === null) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, links.worksiteId);
  if (!scope.ok) return scope;
  if (log.officeOnly === true && !scope.value.admin) return fail({ kind: 'forbidden' });
  const open = await openSite(deps, log, links.worksiteId);
  if (!open.ok) return open;
  const existing = await log.store.get(id);
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const fields = await fieldsOf(deps, log, links.worksiteId, body);
  if (!fields.ok) return fields;
  if (holds<F>(existing, fields.value)) return ok({ record: existing });
  const next: LogRecord<F> = { ...existing, ...fields.value, version };
  return (await log.store.update(next, actor.userId, now(deps)))
    ? ok({ record: { ...next, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/**
 * Removes a record with its photos, objects first, also while the choice is off. An administrator
 * removes anything; a supervisor what they recorded themselves on a site they supervise today.
 */
export async function removeFromLog<F extends object>(
  deps: SiteLogDeps,
  log: Pick<SiteLog<F>, 'photos'> & { readonly store: Pick<LogStore<F>, 'links' | 'remove'> },
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const links = UUID.test(id) ? await log.store.links(id) : null;
  if (links === null) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, links.worksiteId);
  if (!scope.ok) return scope;
  if (!scope.value.admin && links.recordedBy !== actor.userId) return fail({ kind: 'forbidden' });
  if (log.photos !== undefined)
    for (const photo of await deps.logPhotos.of(log.photos, id))
      await deps.objects.delete(photo.objectKey);
  return (await log.store.remove(id, actor.userId, now(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

// ---- Photos (ADR 0010 rules) ----------------------------------------------

type PhotoOutcome = Result<{ readonly id: string; readonly replayed: boolean }>;

/** Set for records kept encrypted: their photos are too. Null without the installation's key. */
export interface PhotoFiles {
  readonly sealer: FileSealer | null;
}
const PHOTO_SCOPE = 'site_log_photos.file';

/** Stores a photo of a record: reserved first, marked stored once the object is written. */
export async function uploadLogPhoto(
  deps: SiteLogDeps,
  log: PhotoLog,
  actor: Actor | null,
  upload: PhotoUpload,
): Promise<PhotoOutcome> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (log.files?.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const { ownerId, photoId } = upload;
  const links = UUID.test(ownerId) ? await log.store.links(ownerId) : null;
  if (links === null || !UUID.test(photoId)) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, links.worksiteId);
  if (!scope.ok) return scope;
  return storePhoto(deps, log.photos, actor, upload, {
    sealer: log.files?.sealer ?? null,
    refuse: async () => ((await currentChoices(deps.choices))[log.choice] ? null : 'switched-off'),
  });
}

export interface PhotoUpload {
  readonly ownerId: string;
  readonly photoId: string;
  readonly declaredType: string | null;
  readonly bytes: Uint8Array;
}

/** The storing itself, once the caller may add a photo to the record. */
export async function storePhoto(
  deps: Pick<SiteLogDeps, 'logPhotos' | 'photos' | 'objects' | 'sha256Hex' | 'random' | 'clock'>,
  owner: PhotoOwner,
  actor: Actor,
  upload: PhotoUpload,
  rules: {
    readonly sealer: FileSealer | null;
    /** A reason not to take a new photo; a repeat of a stored one still answers. */
    readonly refuse: () => Promise<string | null>;
  },
): Promise<PhotoOutcome> {
  const { ownerId, photoId, bytes } = upload;
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'body', reason: 'size' });
  const type = sniffPhotoType(bytes);
  if (type === null || !isPhotoType(upload.declaredType) || upload.declaredType !== type)
    return fail({ kind: 'invalid', field: 'contentType', reason: 'type' });
  const sha256 = await deps.sha256Hex(bytes);
  const at = new Date(deps.clock.now()).toISOString();
  const store = async (photo: LogPhoto, replayed: boolean): Promise<PhotoOutcome> => {
    const { sealer } = rules;
    await (sealer !== null
      ? deps.objects.put(photo.objectKey, await sealer.sealFile(PHOTO_SCOPE, photo.id, bytes), {
          contentType: 'application/octet-stream',
        })
      : deps.objects.put(photo.objectKey, bytes, { contentType: photo.contentType }));
    await deps.logPhotos.markStored(owner, photo, actor.userId, at);
    return ok({ id: photo.id, replayed });
  };
  /** The same photo sent again, also while the first request is still running, is a replay. */
  const replay = async (stored: LogPhoto): Promise<PhotoOutcome> => {
    if (
      stored.ownerId !== ownerId ||
      stored.uploaderUserId !== actor.userId ||
      stored.sha256 !== sha256
    )
      return reused;
    return stored.state === 'stored' ? ok({ id: stored.id, replayed: true }) : store(stored, true);
  };
  const existing = await deps.logPhotos.get(owner, photoId);
  if (existing !== null) return replay(existing);
  const reason = await rules.refuse();
  if (reason !== null) return fail({ kind: 'conflict', reason });
  if ((await deps.logPhotos.of(owner, ownerId)).length >= LOG_PHOTOS_PER_RECORD)
    return fail({ kind: 'conflict', reason: 'too-many-photos' });
  const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
  if (exceedsBudget(usage.bytes, bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });
  const photo: LogPhoto = {
    id: photoId,
    ownerId,
    uploaderUserId: actor.userId,
    objectKey: newObjectKey('photos', () => deps.random.uuid()),
    contentType: type,
    sizeBytes: bytes.byteLength,
    sha256,
    state: 'reserved',
    createdAt: at,
  };
  if ((await deps.logPhotos.reserve(owner, photo)) === 'duplicate-id') {
    const raced = await deps.logPhotos.get(owner, photoId);
    return raced === null ? reused : replay(raced);
  }
  return store(photo, false);
}

export type PhotoLog = Pick<SiteLog<object>, 'choice'> & {
  readonly photos: PhotoOwner;
  readonly store: Pick<LogStore<object>, 'links'>;
  readonly files?: PhotoFiles;
};

/** A stored photo in the caller's scope; administrators only while the choice is off. */
async function photoInScope(
  deps: SiteLogDeps,
  log: PhotoLog,
  actor: Actor | null,
  ownerId: string,
  photoId: string,
): Promise<Result<{ readonly photo: LogPhoto; readonly scope: Scope }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const links = UUID.test(ownerId) ? await log.store.links(ownerId) : null;
  if (links === null) return fail({ kind: 'not-found' });
  const scope = await managedSite(deps, actor, links.worksiteId);
  if (!scope.ok) return scope;
  if (!scope.value.admin && !(await currentChoices(deps.choices))[log.choice])
    return fail({ kind: 'not-found' });
  const photo = UUID.test(photoId) ? await deps.logPhotos.get(log.photos, photoId) : null;
  return photo?.ownerId === ownerId
    ? ok({ photo, scope: scope.value })
    : fail({ kind: 'not-found' });
}

export async function readLogPhoto(
  deps: SiteLogDeps,
  log: PhotoLog,
  actor: Actor | null,
  ownerId: string,
  photoId: string,
): Promise<
  Result<{ readonly photo: LogPhoto; readonly body: ReadableStream<Uint8Array> | Uint8Array }>
> {
  const found = await photoInScope(deps, log, actor, ownerId, photoId);
  if (!found.ok) return found;
  const { photo } = found.value;
  const object = photo.state === 'stored' ? await deps.objects.get(photo.objectKey) : null;
  if (object === null) return fail({ kind: 'not-found' });
  if (log.files === undefined) return ok({ photo, body: object.body });
  const { sealer } = log.files;
  if (sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const sealed = new Uint8Array(await new Response(object.body).arrayBuffer());
  const body = await sealer.openFile(PHOTO_SCOPE, photo.id, sealed);
  if (body === undefined) throw new UnreadableRecord();
  return ok({ photo, body });
}

export async function removeLogPhoto(
  deps: SiteLogDeps,
  log: PhotoLog,
  actor: Actor | null,
  ownerId: string,
  photoId: string,
): Promise<Result<{ readonly removed: true }>> {
  const found = await photoInScope(deps, log, actor, ownerId, photoId);
  if (!found.ok) return found;
  const { photo, scope } = found.value;
  if (!scope.admin && photo.uploaderUserId !== scope.actor.userId)
    return fail({ kind: 'forbidden' });
  await deps.objects.delete(photo.objectKey);
  return (await deps.logPhotos.remove(log.photos, photo, scope.actor.userId, now(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

// ---- What each page reads ----------------------------------------------------

export interface LogPage {
  /** Whether the company keeps this in Flie; nothing is read while it does not. */
  readonly enabled: boolean;
  readonly siteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
  readonly country: string;
  readonly today: LocalDate;
}

export async function logPage(
  deps: SiteLogDeps,
  choice: LogChoice,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ page: LogPage; admin: boolean; choices: CompanyChoiceValues }>> {
  const scope = await managedSite(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  const [choices, day] = await Promise.all([currentChoices(deps.choices), today(deps)]);
  return ok({
    admin: scope.value.admin,
    choices,
    page: {
      enabled: choices[choice],
      siteLabel: site.label,
      address: site.address,
      region: site.region,
      country: site.country,
      today: day,
    },
  });
}

export type WithPhotos<F> = ShownRecord<F> & { readonly photos: readonly string[] };
export const withPhotos = <F>(
  records: readonly ShownRecord<F>[],
  photos: readonly Pick<LogPhoto, 'id' | 'ownerId'>[],
): WithPhotos<F>[] =>
  records.map((record) => ({
    ...record,
    photos: photos.filter(({ ownerId }) => ownerId === record.id).map(({ id }) => id),
  }));

// Pollution (BC84)

export type NoticeFields = PollutionNotice & { readonly eventId: string };
export interface PollutionStores {
  readonly events: LogStore<PollutionEvent>;
  readonly notices: LogStore<NoticeFields>;
}
export const pollutionLog = (stores: PollutionStores) =>
  ({
    choice: 'pollutionLog',
    store: stores.events,
    read: readPollution,
    photos: 'pollution',
  }) as const satisfies SiteLog<PollutionEvent>;

const noticeLog = (stores: PollutionStores, eventId: string): SiteLog<NoticeFields> => ({
  choice: 'pollutionLog',
  store: stores.notices,
  read: (body, day) => {
    const read = readPollutionNotice(body, day);
    return read.ok ? { ok: true, fields: { ...read.fields, eventId } } : read;
  },
});

/** Records that somebody was told; the event says which site it is about. */
export async function addPollutionNotice(
  deps: SiteLogDeps,
  stores: PollutionStores,
  actor: Actor | null,
  eventId: string,
  raw: unknown,
): Promise<Result<AddedRecord<NoticeFields>>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const event = UUID.test(eventId) ? await stores.events.links(eventId) : null;
  return event === null
    ? fail({ kind: 'not-found' })
    : addToLog(deps, noticeLog(stores, eventId), actor, event.worksiteId, raw);
}

export interface PollutionPage extends LogPage {
  readonly events: readonly WithPhotos<PollutionEvent>[];
  readonly notices: readonly ShownRecord<NoticeFields>[];
}
export async function readPollutionLog(
  deps: SiteLogDeps,
  stores: PollutionStores,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<PollutionPage>> {
  const found = await logPage(deps, 'pollutionLog', actor, worksiteId);
  if (!found.ok) return found;
  const { page } = found.value;
  if (!page.enabled) return ok({ ...page, events: [], notices: [] });
  const [events, notices, photos] = await Promise.all([
    stores.events.list(worksiteId),
    stores.notices.list(worksiteId),
    deps.logPhotos.list('pollution', worksiteId),
  ]);
  return ok({ ...page, events: withPhotos(events, photos), notices });
}

// Signs (BC87)

export interface SignStores {
  readonly contacts: LogStore<SignContact>;
  readonly rounds: LogStore<SignRound>;
  readonly calls: LogStore<SignCall>;
  /** A record of any kind, to remove it. */
  readonly any: Pick<LogStore<object>, 'links' | 'remove'>;
  /** The day of the last round on each of these sites that has one; never needs the key. */
  lastRounds(worksiteIds: readonly string[]): Promise<ReadonlyMap<string, LocalDate>>;
  /** The records of a site, of every kind. */
  ids(worksiteId: string): Promise<string[]>;
  /** Null where the installation has no key: then nothing is stored or read. */
  readonly files: FileSealer | null;
}
export interface SignDeps extends SiteLogDeps {
  readonly signs: SignStores;
  readonly permits: Pick<SitePermitStore, 'list'>;
}
/** Signs stand where the street is used, so a site without a permit recorded has no rounds. */
const needsPermit =
  (deps: SignDeps) =>
  async (worksiteId: string): Promise<string | null> =>
    (await deps.permits.list([worksiteId])).length === 0 ? 'no-permit' : null;

export interface SignLogs {
  readonly contact: SiteLog<SignContact>;
  readonly round: SiteLog<SignRound> & { readonly photos: 'sign'; readonly files: PhotoFiles };
  readonly call: SiteLog<SignCall>;
}
export const signLogs = (deps: SignDeps): SignLogs => {
  const shared = {
    choice: 'signRounds',
    locked: deps.signs.files === null,
    refuse: needsPermit(deps),
  } as const;
  return {
    contact: {
      ...shared,
      store: deps.signs.contacts,
      read: readSignContact,
      officeOnly: true,
      check: async ({ workerId }: SignContact) => {
        if (workerId === null) return null;
        const { workers } = await deps.store.crewRecords([workerId]);
        return workers.some(({ id, erased }) => id === workerId && !erased) ? null : 'workerId';
      },
    },
    round: {
      ...shared,
      store: deps.signs.rounds,
      read: readSignRound,
      photos: 'sign',
      files: { sealer: deps.signs.files },
    },
    call: { ...shared, store: deps.signs.calls, read: readSignCall },
  };
};

/** How long a round made without a signal may wait on a worker's phone. */
const CREW_ROUND_DAYS = 7;

/**
 * Records a round. Besides who manages the site, its crew of the day the round was made may, once
 * the company lets workers do so (ADR 0151, second amendment of 26 December 2026). They read,
 * change and remove nothing. A round they recorded before is confirmed again without that check.
 */
export async function addSignRound(
  deps: SignDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<AddedRecord<SignRound>>> {
  const { id, madeOn } = asBody(raw);
  return addToLog(deps, signLogs(deps).round, actor, worksiteId, raw, async (...site) => {
    const managed = await managedSite(...site);
    if (managed.ok || managed.failure.kind !== 'not-found' || actor === null) return managed;
    const crew = ok({ actor, admin: false });
    const links =
      typeof id === 'string' && UUID.test(id) ? await deps.signs.rounds.links(id) : null;
    if (links?.worksiteId === worksiteId && links.recordedBy === actor.userId) return crew;
    const [choices, day] = await Promise.all([currentChoices(deps.choices), today(deps)]);
    if (!choices.signRounds || !choices.workerSignRounds || !isLocalDate(madeOn)) return managed;
    if (madeOn > day || madeOn < addDays(day, -CREW_ROUND_DAYS)) return managed;
    return (await deps.store.worksiteIdsForUser(actor.userId, madeOn)).includes(worksiteId)
      ? crew
      : managed;
  });
}

/** What removing a record of any kind needs; only rounds have photos. */
export const anySign = (
  deps: SignDeps,
): { readonly photos: 'sign'; readonly store: SignStores['any'] } => ({
  photos: 'sign',
  store: deps.signs.any,
});

export interface SignPage extends LogPage {
  /** Years a round, call or contact is kept (Company choices). */
  readonly years: number;
  readonly permits: readonly Pick<
    SitePermit,
    'kind' | 'label' | 'reference' | 'validFrom' | 'validUntil'
  >[];
  readonly contacts: readonly ShownRecord<SignContact>[];
  readonly rounds: readonly WithPhotos<SignRound>[];
  readonly calls: readonly ShownRecord<SignCall>[];
}
export async function readSignLog(
  deps: SignDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SignPage>> {
  const found = await logPage(deps, 'signRounds', actor, worksiteId);
  if (!found.ok) return found;
  const { page, choices } = found.value;
  const empty = { ...page, years: choices.signRoundYears, permits: [] };
  if (!page.enabled) return ok({ ...empty, contacts: [], rounds: [], calls: [] });
  if (deps.signs.files === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const [permits, contacts, rounds, calls, photos] = await Promise.all([
    deps.permits.list([worksiteId]),
    deps.signs.contacts.list(worksiteId),
    deps.signs.rounds.list(worksiteId),
    deps.signs.calls.list(worksiteId),
    deps.logPhotos.list('sign', worksiteId),
  ]);
  const byDay = (a: string, b: string): number => a.localeCompare(b);
  return ok({
    ...empty,
    permits: permits.map(({ kind, label, reference, validFrom, validUntil }) => ({
      kind,
      label,
      reference,
      validFrom,
      validUntil,
    })),
    contacts,
    // The database cannot sort on what is sealed.
    rounds: withPhotos(rounds, photos).sort((a, b) =>
      byDay(a.madeOn + (a.madeTime ?? ''), b.madeOn + (b.madeTime ?? '')),
    ),
    calls: [...calls].sort((a, b) => byDay(a.receivedOn, b.receivedOn)),
  });
}

/** The sites among these where a street permit covers the day. */
async function coveredToday(
  deps: SignDeps,
  scope: 'active' | readonly string[],
  day: LocalDate,
): Promise<string[]> {
  if (scope.length === 0) return [];
  const permits = await deps.permits.list(scope);
  return [
    ...new Set(
      permits
        .filter(({ validFrom, validUntil }) => validFrom <= day && day <= validUntil)
        .map(({ worksiteId }) => worksiteId),
    ),
  ];
}

export interface MissingRound {
  readonly worksiteId: string;
  readonly siteLabel: string;
  /** Null where no round was ever recorded. */
  readonly lastOn: LocalDate | null;
}
/**
 * The sites where a street permit covers today and no round is recorded for today: every site for
 * administrators, a supervisor's own. Only where rounds are made already, or in Wallonia, the one
 * region with a daily check; a permit elsewhere asks for no round of itself.
 */
export async function missingRounds(
  deps: SignDeps,
  actor: Actor | null,
): Promise<Result<{ readonly sites: readonly MissingRound[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const day = await today(deps);
  const [choices, scope] = await Promise.all([
    currentChoices(deps.choices),
    admin ? ('active' as const) : deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor'),
  ]);
  if (!choices.signRounds || deps.signs.files === null || scope.length === 0)
    return ok({ sites: [] });
  const covered = await coveredToday(deps, scope, day);
  if (covered.length === 0) return ok({ sites: [] });
  const [sites, last] = await Promise.all([
    deps.store.listWorksites(covered),
    deps.signs.lastRounds(covered),
  ]);
  return ok({
    sites: sites
      .filter(
        ({ id, state, country, region }) =>
          state === 'active' &&
          country === 'BE' &&
          (last.has(id) || region === 'wallonia') &&
          last.get(id) !== day,
      )
      .map(({ id, label }) => ({
        worksiteId: id,
        siteLabel: label,
        lastOn: last.get(id) ?? null,
      })),
  });
}

export interface MySignSites {
  readonly today: LocalDate;
  readonly sites: readonly {
    readonly worksiteId: string;
    readonly siteLabel: string;
    /** Whether anybody recorded a round for today; never who. */
    readonly madeToday: boolean;
  }[];
}
/**
 * The sites where the signed-in member is crew today and a street permit covers today, once the
 * company lets workers record rounds. Who manages a site uses its page about the signs instead.
 */
export async function mySignSites(
  deps: SignDeps,
  actor: Actor | null,
): Promise<Result<MySignSites>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const [choices, day] = await Promise.all([currentChoices(deps.choices), today(deps)]);
  const none = ok({ today: day, sites: [] });
  if (!choices.signRounds || !choices.workerSignRounds || deps.signs.files === null) return none;
  if (hasPermission(actor.role, 'sites:manage')) return none;
  const [own, managed] = await Promise.all([
    deps.store.worksiteIdsForUser(actor.userId, day),
    hasPermission(actor.role, 'sites:read-supervised')
      ? deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor')
      : Promise.resolve<string[]>([]),
  ]);
  const covered = await coveredToday(
    deps,
    own.filter((id) => !managed.includes(id)),
    day,
  );
  if (covered.length === 0) return none;
  const [sites, last] = await Promise.all([
    deps.store.listWorksites(covered),
    deps.signs.lastRounds(covered),
  ]);
  return ok({
    today: day,
    sites: sites
      .filter(({ state }) => state === 'active')
      .map(({ id, label }) => ({
        worksiteId: id,
        siteLabel: label,
        madeToday: last.get(id) === day,
      })),
  });
}

/** Removes everything recorded about a site's signs, also without the key or while it is off. */
export async function removeSignLog(
  deps: SignDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly removed: number }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(worksiteId) || (await deps.store.getWorksite(worksiteId)) === null)
    return fail({ kind: 'not-found' });
  const ids = await deps.signs.ids(worksiteId);
  for (const id of ids) await removeFromLog(deps, anySign(deps), actor, id);
  return ok({ removed: ids.length });
}

// Pumping (BC88)

export type ReadingFields = PumpingReading & { readonly jobId: string };
export type SiteJob = ShownRecord<PumpingJob> & {
  readonly siteLabel: string;
  readonly region: SiteRegion | null;
};
export interface PumpingStores {
  readonly jobs: LogStore<PumpingJob>;
  readonly readings: LogStore<ReadingFields>;
  /** Every site's jobs that pumped in the calendar year, with all their readings. */
  year(year: number): Promise<{
    readonly jobs: readonly SiteJob[];
    readonly readings: readonly ShownRecord<ReadingFields>[];
  }>;
  /**
   * The jobs that pump on the day, on active sites where the Flemish rules may apply: every site's,
   * or only these sites'.
   */
  running(scope: 'active' | readonly string[], day: LocalDate): Promise<RunningJob[]>;
}
/** What the reminder needs of a job: which one it is, and when its meters were last read. */
export interface RunningJob {
  readonly id: string;
  readonly label: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly acknowledgedOn: LocalDate | null;
  readonly startedOn: LocalDate;
  readonly stoppedOn: LocalDate | null;
  /** Null where no reading was ever recorded. */
  readonly lastReadOn: LocalDate | null;
}
export const pumpingLog = (stores: PumpingStores): SiteLog<PumpingJob> => ({
  choice: 'pumpingLog',
  store: stores.jobs,
  read: readPumpingJob,
});

export async function addPumpingReading(
  deps: SiteLogDeps,
  stores: PumpingStores,
  actor: Actor | null,
  jobId: string,
  raw: unknown,
): Promise<Result<AddedRecord<ReadingFields>>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const job = UUID.test(jobId) ? await stores.jobs.links(jobId) : null;
  if (job === null) return fail({ kind: 'not-found' });
  const log: SiteLog<ReadingFields> = {
    choice: 'pumpingLog',
    store: stores.readings,
    read: (body, day) => {
      const read = readPumpingReading(body, day);
      return read.ok ? { ok: true, fields: { ...read.fields, jobId } } : read;
    },
  };
  return addToLog(deps, log, actor, job.worksiteId, raw);
}

export interface PumpingPage extends LogPage {
  readonly jobs: readonly ShownRecord<PumpingJob>[];
  readonly readings: readonly ShownRecord<ReadingFields>[];
}
export async function readPumpingLog(
  deps: SiteLogDeps,
  stores: PumpingStores,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<PumpingPage>> {
  const found = await logPage(deps, 'pumpingLog', actor, worksiteId);
  if (!found.ok) return found;
  const { page } = found.value;
  if (!page.enabled) return ok({ ...page, jobs: [], readings: [] });
  const [jobs, readings] = await Promise.all([
    stores.jobs.list(worksiteId),
    stores.readings.list(worksiteId),
  ]);
  return ok({ ...page, jobs, readings });
}

export interface PumpingYear {
  readonly enabled: boolean;
  readonly year: number;
  readonly today: LocalDate;
  readonly jobs: readonly SiteJob[];
  readonly readings: readonly ShownRecord<ReadingFields>[];
}
/** One calendar year on every site, for the office. */
export async function readPumpingYear(
  deps: SiteLogDeps,
  stores: PumpingStores,
  actor: Actor | null,
  raw: string | null,
): Promise<Result<PumpingYear>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const year = Number(raw);
  if (!Number.isInteger(year) || year < 2000 || year > 2199)
    return fail({ kind: 'invalid', field: 'year', reason: 'range' });
  const [choices, day] = await Promise.all([currentChoices(deps.choices), today(deps)]);
  if (!choices.pumpingLog) return ok({ enabled: false, year, today: day, jobs: [], readings: [] });
  return ok({ enabled: true, year, today: day, ...(await stores.year(year)) });
}

/**
 * The jobs that pump today with the day of their last reading: every site's for administrators, a
 * supervisor's own. The page works out whether a reading is asked, as the site's own page does.
 */
export async function runningPumps(
  deps: SiteLogDeps,
  stores: Pick<PumpingStores, 'running'>,
  actor: Actor | null,
): Promise<Result<{ readonly today: LocalDate; readonly jobs: readonly RunningJob[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const day = await today(deps);
  const [choices, scope] = await Promise.all([
    currentChoices(deps.choices),
    admin ? ('active' as const) : deps.store.worksiteIdsForUser(actor.userId, day, 'supervisor'),
  ]);
  const jobs = !choices.pumpingLog || scope.length === 0 ? [] : await stores.running(scope, day);
  return ok({ today: day, jobs });
}

// ---- Nightly ----------------------------------------------------------------

/** What one night deletes: photo reservations nobody finished and records past their period. */
export interface LogSweepLimits {
  readonly reservedBefore: string;
  /** Rounds, calls and contacts that count from before this day. */
  readonly signsBefore: LocalDate;
  /** Letters and signs at a permit whose last day is before this day (BC103, BC123). */
  readonly streetBefore: LocalDate;
  /** Records of sites archived before this day; null while ended records are kept for good. */
  readonly archivedBefore: LocalDate | null;
  /**
   * Files of permits whose last day is before this day (ADR 0167), and photos of a signed fire
   * permission added before it (ADR 0189).
   */
  readonly permitFilesBefore: LocalDate;
}
export interface SweptLogs {
  readonly photos: readonly Pick<LogPhoto, 'id' | 'objectKey'>[];
  readonly pollution: readonly string[];
  readonly signs: readonly string[];
  readonly street: readonly string[];
  /** Permits whose file goes, with its key; the permit itself follows its own period. */
  readonly permitFiles: readonly Pick<LogPhoto, 'id' | 'objectKey'>[];
  /** Attached files nobody finished, whose record is gone, or past their period (ADR 0189). */
  readonly attached: readonly Pick<LogPhoto, 'id' | 'objectKey'>[];
}

export const logSweepLimits = (
  at: string,
  day: LocalDate,
  kept: { readonly signRoundYears: number; readonly streetRecordDays: number },
  archivedBefore: LocalDate | null,
  permitFilesBefore: LocalDate,
): LogSweepLimits => ({
  reservedBefore: new Date(Date.parse(at) - RESERVATION_TTL_MS).toISOString(),
  signsBefore: checkCutoffDay(day, kept.signRoundYears),
  streetBefore: addDays(day, -kept.streetRecordDays),
  archivedBefore,
  permitFilesBefore,
});
