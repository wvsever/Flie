/**
 * Snag list at handover (BC19, ADR 0040).
 *
 * Scope, derived from the session's role and today's assignments only: an administrator sees and
 * manages every site's snags; a supervisor manages those of the sites they supervise today; anyone
 * assigned to a site today sees its snags, records new ones, names who must fix one and reports
 * one fixed. Accepting and reopening are for managers. Anyone else gets not-found, so other ids
 * reveal nothing. Photos follow the work-order photo rules (ADR 0010) and share their budget.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  RESERVATION_TTL_MS,
  sniffPhotoType,
} from '../domain/photos';
import { hasPermission } from '../domain/roles';
import {
  isSnagAction,
  mayActOnSnag,
  nextSnagState,
  PHOTOS_PER_SNAG,
  readSnagText,
  SNAGS_PER_SITE,
  type SnagAction,
} from '../domain/snags';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoStore } from './photo-ports';
import type { ObjectStore, StoredObject } from './ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';
import type { OpenSnag, Snag, SnagChange, SnagParty, SnagPhoto, SnagStore } from './snag-ports';

export interface SnagDeps extends SiteDeps {
  readonly snags: SnagStore;
  /** For the photo policy and the storage budget shared with work-order photos. */
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  readonly sha256Hex: (bytes: Uint8Array) => Promise<string>;
}

/** What a site's page shows: its snags, who can be named and what the person may do. */
export interface SiteSnags {
  readonly snags: readonly Snag[];
  readonly parties: readonly SnagParty[];
  /** True for an administrator or the site's supervisor today: they accept and reopen. */
  readonly canManage: boolean;
  /** Open work orders to link a snag to; only for managers, who may see every order. */
  readonly workOrders: readonly { id: string; title: string }[];
}

export interface SnagOutcome {
  readonly snag: Snag;
  /** True when this request repeated one already applied; nothing changed. */
  readonly replayed: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

interface Scope {
  readonly actor: Actor;
  readonly manage: boolean;
}

/** Whether the actor may see a site's snags, and manage them. */
async function siteScope(
  deps: SnagDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<Scope>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (hasPermission(actor.role, 'sites:manage')) return ok({ actor, manage: true });
  const date = await today(deps);
  const assigned = await deps.store.worksiteIdsForUser(actor.userId, date);
  if (!assigned.includes(worksiteId)) return fail({ kind: 'not-found' });
  const manage =
    hasPermission(actor.role, 'sites:read-supervised') &&
    (await deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor')).includes(worksiteId);
  return ok({ actor, manage });
}

/** A snag the actor may see, with their scope on its site. */
async function visibleSnag(
  deps: SnagDeps,
  actor: Actor | null,
  snagId: string,
): Promise<Result<{ snag: Snag; scope: Scope }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const snag = UUID.test(snagId) ? await deps.snags.get(snagId) : null;
  if (snag === null) return fail({ kind: 'not-found' });
  const scope = await siteScope(deps, actor, snag.worksiteId);
  if (!scope.ok) return scope;
  return ok({ snag: forScope(snag, scope.value), scope: scope.value });
}

/** Work orders are seen by managers and their assignee (ADR 0009); others get no title. */
const forScope = (snag: Snag, scope: Scope): Snag =>
  scope.manage ? snag : { ...snag, workOrderTitle: null };

export async function listSiteSnags(
  deps: SnagDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteSnags>> {
  const scope = await siteScope(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const [snags, parties, workOrders] = await Promise.all([
    deps.snags.listForSite(worksiteId),
    deps.snags.parties(),
    scope.value.manage ? deps.snags.openWorkOrders(worksiteId) : Promise.resolve([]),
  ]);
  return ok({
    snags: snags.map((snag) => forScope(snag, scope.value)),
    parties,
    canManage: scope.value.manage,
    workOrders,
  });
}

/** Every snag of a project's sites, for an administrator's handover list. */
export async function listProjectSnags(
  deps: SnagDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<Snag[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  return ok(await deps.snags.listForProject(projectId));
}

export interface OpenSnags {
  readonly snags: readonly OpenSnag[];
  readonly more: boolean;
  /** Its own snags are nothing to write to a subcontractor about. */
  readonly ownCompanyId: string | null;
}

/** Rows the list of all sites holds; beyond them it says that there are more. */
export const OPEN_SNAGS_MAX = 1000;

/** What is still to be fixed or accepted: everywhere for an administrator, else on the sites led today. */
export async function listOpenSnags(
  deps: SnagDeps,
  actor: Actor | null,
): Promise<Result<OpenSnags>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const all = hasPermission(actor.role, 'sites:manage');
  if (!all && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'not-found' });
  const sites = all
    ? null
    : await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor');
  const [found, parties] = await Promise.all([
    deps.snags.listUnaccepted(sites, OPEN_SNAGS_MAX + 1),
    deps.snags.parties(),
  ]);
  return ok({
    snags: found.slice(0, OPEN_SNAGS_MAX),
    more: found.length > OPEN_SNAGS_MAX,
    ownCompanyId: parties.find((party) => party.ownCompany)?.id ?? null,
  });
}

async function readParty(deps: SnagDeps, value: unknown): Promise<Result<string | null>> {
  if (value === undefined || value === null) return ok(null);
  if (typeof value !== 'string' || !UUID.test(value))
    return fail({ kind: 'invalid', field: 'responsibleEmployerId', reason: 'unknown' });
  const parties = await deps.snags.parties();
  return parties.some((party) => party.id === value)
    ? ok(value)
    : fail({ kind: 'invalid', field: 'responsibleEmployerId', reason: 'unknown' });
}

/** The last day to have it ready; null for none. */
function readFixBy(value: unknown): Result<LocalDate | null> {
  if (value === undefined || value === null) return ok(null);
  return isLocalDate(value) ? ok(value) : fail({ kind: 'invalid', field: 'fixBy', reason: 'date' });
}

/**
 * Records a snag on a site. The id is the browser's, so a repeated send with the same content
 * returns the stored snag; a different one under the same id is `mutation-reused`.
 */
export async function recordSnag(
  deps: SnagDeps,
  actor: Actor | null,
  worksiteId: string,
  input: unknown,
): Promise<Result<SnagOutcome>> {
  const scope = await siteScope(deps, actor, worksiteId);
  if (!scope.ok) return scope;
  const recorder = scope.value.actor;
  const body = asBody(input);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const text = readSnagText(body);
  if (!text.ok) return fail({ kind: 'invalid', ...text.refusal });
  const party = await readParty(deps, body['responsibleEmployerId']);
  if (!party.ok) return party;
  const fixBy = readFixBy(body['fixBy']);
  if (!fixBy.ok) return fixBy;
  const workOrderId = body['workOrderId'] ?? null;
  if (workOrderId !== null) {
    // Only a manager links a work order: others may not see the site's orders.
    if (
      !scope.value.manage ||
      typeof workOrderId !== 'string' ||
      !UUID.test(workOrderId) ||
      (await deps.snags.workOrderSite(workOrderId)) !== worksiteId
    )
      return fail({ kind: 'invalid', field: 'workOrderId', reason: 'unknown' });
  }

  const same = (snag: Snag): boolean =>
    snag.recordedBy === recorder.userId &&
    snag.worksiteId === worksiteId &&
    snag.location === text.text.location &&
    snag.description === text.text.description;
  const existing = await deps.snags.get(id);
  if (existing !== null)
    return same(existing)
      ? ok({ snag: forScope(existing, scope.value), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const site = await deps.store.getWorksite(worksiteId);
  if (site === null) return fail({ kind: 'not-found' });
  if (site.state === 'archived') return fail({ kind: 'conflict', reason: 'site-archived' });
  if ((await deps.snags.countForSite(worksiteId)) >= SNAGS_PER_SITE)
    return fail({ kind: 'conflict', reason: 'too-many-snags' });

  const now = new Date(deps.clock.now()).toISOString();
  const created = await deps.snags.create(
    {
      id,
      worksiteId,
      workOrderId: typeof workOrderId === 'string' ? workOrderId : null,
      ...text.text,
      responsibleEmployerId: party.value,
      fixBy: fixBy.value,
      recordedBy: recorder.userId,
      recordedAt: now,
    },
    {
      id,
      snagId: id,
      action: 'record',
      actorUserId: recorder.userId,
      stateAfter: 'open',
      responsibleEmployerId: party.value,
      versionAfter: 1,
      occurredAt: now,
    },
  );
  const stored = await deps.snags.get(id);
  if (stored === null) return fail({ kind: 'not-found' });
  if (created === 'duplicate-id')
    // Recorded at the same moment by another request with this id: a replay if equal.
    return same(stored)
      ? ok({ snag: forScope(stored, scope.value), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ snag: forScope(stored, scope.value), replayed: false });
}

/**
 * Names who must fix a snag and by when (`assign`; a day left out stays as it is), reports it fixed, accepts it or reopens it, from the
 * version the person saw. A repeated mutation id returns the snag as it is now.
 */
export async function actOnSnag(
  deps: SnagDeps,
  actor: Actor | null,
  snagId: string,
  input: unknown,
): Promise<Result<SnagOutcome>> {
  const found = await visibleSnag(deps, actor, snagId);
  if (!found.ok) return found;
  const { snag, scope } = found.value;
  const body = asBody(input);
  const action = body['action'];
  if (!isSnagAction(action)) return fail({ kind: 'invalid', field: 'action', reason: 'unknown' });
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });

  const replay = await replayOf(deps, mutationId, snag, action, scope.actor);
  if (replay !== null) return replay;
  if (!mayActOnSnag(action, scope)) return fail({ kind: 'forbidden' });
  if (version !== snag.version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const next = nextSnagState(snag.state, action);
  if (next === null) return fail({ kind: 'conflict', reason: 'invalid-transition' });
  let responsible = snag.responsibleEmployerId;
  let { fixBy } = snag;
  if (action === 'assign') {
    const party = await readParty(deps, body['responsibleEmployerId']);
    if (!party.ok) return party;
    responsible = party.value;
    // A phone that still runs the previous version sends no day; it must not wipe one.
    if (body['fixBy'] !== undefined) {
      const day = readFixBy(body['fixBy']);
      if (!day.ok) return day;
      fixBy = day.value;
    }
  }

  const result = await deps.snags.update(
    {
      id: mutationId,
      snagId: snag.id,
      action,
      actorUserId: scope.actor.userId,
      stateAfter: next,
      responsibleEmployerId: responsible,
      versionAfter: snag.version + 1,
      occurredAt: new Date(deps.clock.now()).toISOString(),
    },
    version,
    fixBy,
  );
  if (result === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.snags.get(snag.id);
  return stored === null
    ? fail({ kind: 'not-found' })
    : ok({ snag: forScope(stored, scope), replayed: false });
}

async function replayOf(
  deps: SnagDeps,
  mutationId: string,
  snag: Snag,
  action: SnagAction,
  actor: Actor,
): Promise<Result<SnagOutcome> | null> {
  const change: SnagChange | null = await deps.snags.getChange(mutationId);
  if (change === null) return null;
  return change.snagId === snag.id &&
    change.action === action &&
    change.actorUserId === actor.userId
    ? ok({ snag, replayed: true })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

// ---- Photos (ADR 0010 rules) ----------------------------------------------

export interface SnagPhotoView {
  readonly id: string;
  readonly snagId: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly createdAt: string;
}

const photoView = (photo: SnagPhoto): SnagPhotoView => ({
  id: photo.id,
  snagId: photo.snagId,
  contentType: photo.contentType,
  sizeBytes: photo.sizeBytes,
  createdAt: photo.createdAt,
});

/**
 * Stores a photo of a snag that is not accepted yet, from anyone who may see it. Reserved first
 * and marked stored once the object is written; a repeat of the same upload completes or replays.
 */
export async function uploadSnagPhoto(
  deps: SnagDeps,
  actor: Actor | null,
  snagId: string,
  photoId: string,
  declaredType: string | null,
  bytes: Uint8Array,
): Promise<Result<{ photo: SnagPhotoView; replayed: boolean }>> {
  const found = await visibleSnag(deps, actor, snagId);
  if (!found.ok) return found;
  const { snag, scope } = found.value;
  if (!UUID.test(photoId)) return fail({ kind: 'not-found' });
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'body', reason: 'size' });
  const type = sniffPhotoType(bytes);
  if (type === null || !isPhotoType(declaredType) || declaredType !== type)
    return fail({ kind: 'invalid', field: 'contentType', reason: 'type' });

  const sha256 = await deps.sha256Hex(bytes);
  /** The same photo sent again, also while the first request is still running, is a replay. */
  const replay = async (
    existing: SnagPhoto,
  ): Promise<Result<{ photo: SnagPhotoView; replayed: boolean }>> => {
    const same =
      existing.snagId === snag.id &&
      existing.uploaderUserId === scope.actor.userId &&
      existing.sha256 === sha256;
    if (!same) return fail({ kind: 'conflict', reason: 'mutation-reused' });
    if (existing.state === 'stored') return ok({ photo: photoView(existing), replayed: true });
    return storePhoto(deps, scope.actor, existing, bytes, true);
  };
  const existing = await deps.snags.getPhoto(photoId);
  if (existing !== null) return replay(existing);

  if (snag.state === 'accepted') return fail({ kind: 'conflict', reason: 'snag-accepted' });
  if ((await deps.snags.countPhotos(snag.id)) >= PHOTOS_PER_SNAG)
    return fail({ kind: 'conflict', reason: 'too-many-photos' });
  // One budget for every photo in the installation, refused before it is reached.
  const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
  if (exceedsBudget(usage.bytes, bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });

  const now = new Date(deps.clock.now()).toISOString();
  await sweepSnagReservations(deps, now, 5);
  const photo: SnagPhoto = {
    id: photoId,
    snagId: snag.id,
    uploaderUserId: scope.actor.userId,
    objectKey: newObjectKey('photos', () => deps.random.uuid()),
    contentType: type,
    sizeBytes: bytes.byteLength,
    sha256,
    state: 'reserved',
    createdAt: now,
  };
  if ((await deps.snags.reservePhoto(photo)) === 'duplicate-id') {
    // Another request with this id reserved it between the read above and this write.
    const raced = await deps.snags.getPhoto(photoId);
    return raced === null ? fail({ kind: 'conflict', reason: 'mutation-reused' }) : replay(raced);
  }
  return storePhoto(deps, scope.actor, photo, bytes, false);
}

async function storePhoto(
  deps: SnagDeps,
  actor: Actor,
  photo: SnagPhoto,
  bytes: Uint8Array,
  replayed: boolean,
): Promise<Result<{ photo: SnagPhotoView; replayed: boolean }>> {
  await deps.objects.put(photo.objectKey, bytes, { contentType: photo.contentType });
  await deps.snags.markPhotoStored(
    photo.id,
    actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  return ok({ photo: photoView(photo), replayed });
}

/** The photo's bytes, with exactly the access of its snag. */
export async function readSnagPhoto(
  deps: SnagDeps,
  actor: Actor | null,
  snagId: string,
  photoId: string,
): Promise<Result<{ photo: SnagPhotoView; object: StoredObject }>> {
  const found = await visibleSnag(deps, actor, snagId);
  if (!found.ok) return found;
  const photo = UUID.test(photoId) ? await deps.snags.getPhoto(photoId) : null;
  if (photo?.snagId !== snagId || photo.state !== 'stored') return fail({ kind: 'not-found' });
  const object = await deps.objects.get(photo.objectKey);
  return object === null ? fail({ kind: 'not-found' }) : ok({ photo: photoView(photo), object });
}

/** Removes reservations whose upload never finished, with any object they wrote. */
export async function sweepSnagReservations(
  deps: SnagDeps,
  now: string,
  limit: number,
): Promise<number> {
  const before = new Date(Date.parse(now) - RESERVATION_TTL_MS).toISOString();
  const stale = await deps.snags.staleReservations(before, limit);
  for (const photo of stale) {
    await deps.objects.delete(photo.objectKey);
    await deps.snags.deleteReservation(photo.id);
  }
  return stale.length;
}

/**
 * The daily photo run for snags: photos of accepted snags past the photo retention period, as
 * for accepted work orders, and abandoned uploads. Objects go first; safe to repeat.
 */
export async function snagPhotoMaintenance(
  deps: SnagDeps,
  now: string,
  maxPerRun = 200,
): Promise<{ expired: number; reservations: number }> {
  const policy = (await deps.photos.getPolicy()) ?? DEFAULT_PHOTO_POLICY;
  const before = new Date(Date.parse(now) - policy.retentionDays * 86_400_000).toISOString();
  let expired = 0;
  while (expired < maxPerRun) {
    const batch = await deps.snags.expiredPhotos(before, Math.min(100, maxPerRun - expired));
    if (batch.length === 0) break;
    for (const photo of batch) await deps.objects.delete(photo.objectKey);
    await deps.snags.deleteExpiredPhotos(
      batch.map((photo) => photo.id),
      now,
    );
    expired += batch.length;
  }
  const reservations = await sweepSnagReservations(deps, now, 100);
  return { expired, reservations };
}
