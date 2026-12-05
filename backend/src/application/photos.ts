import {
  BUDGET_MIB_RANGE,
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  RETENTION_DAYS_RANGE,
  type PhotoPolicy,
  isPhotoType,
  PHOTO_MAX_BYTES,
  PHOTOS_PER_ORDER,
  RESERVATION_TTL_MS,
  sniffPhotoType,
} from '../domain/photos';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { Photo, PhotoStore } from './photo-ports';
import type { ObjectStore, StoredObject } from './ports';
import { isReceiptRetentionDays } from '../domain/expense-receipts';
import { hasPermission } from '../domain/roles';
import { fail, ok, type Result } from './result';
import { visibleOrder, type WorkOrderDeps } from './work-orders';

export interface PhotoDeps extends WorkOrderDeps {
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  readonly sha256Hex: (bytes: Uint8Array) => Promise<string>;
}

/** What clients see of a photo; the object key stays on the server. */
export interface PhotoView {
  readonly id: string;
  readonly workOrderId: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly createdAt: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const view = (photo: Photo): PhotoView => ({
  id: photo.id,
  workOrderId: photo.workOrderId,
  contentType: photo.contentType,
  sizeBytes: photo.sizeBytes,
  createdAt: photo.createdAt,
});

/**
 * Stores a photo the assigned worker took while the work is in progress. The
 * record is reserved first and marked stored once the object is written; a
 * repeat of the same upload completes or replays it.
 */
export async function uploadPhoto(
  deps: PhotoDeps,
  actor: Actor | null,
  workOrderId: string,
  photoId: string,
  declaredType: string | null,
  bytes: Uint8Array,
): Promise<Result<{ photo: PhotoView; replayed: boolean }>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  if (!relation.assignee) return fail({ kind: 'forbidden' });
  if (!relation.workerActive) return fail({ kind: 'conflict', reason: 'worker-inactive' });
  if (!UUID.test(photoId)) return fail({ kind: 'not-found' });
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'body', reason: 'size' });
  const type = sniffPhotoType(bytes);
  if (type === null || !isPhotoType(declaredType) || declaredType !== type)
    return fail({ kind: 'invalid', field: 'contentType', reason: 'type' });

  const sha256 = await deps.sha256Hex(bytes);
  const existing = await deps.photos.get(photoId);
  if (existing !== null) {
    const same =
      existing.workOrderId === order.id &&
      existing.uploaderUserId === found.value.actor.userId &&
      existing.sha256 === sha256;
    if (!same) return fail({ kind: 'conflict', reason: 'mutation-reused' });
    if (existing.state === 'stored') return ok({ photo: view(existing), replayed: true });
    // An earlier attempt stopped after reserving: write the object again and finish.
    return store(deps, found.value.actor, existing, bytes, true);
  }

  if (order.state !== 'in-progress') return fail({ kind: 'conflict', reason: 'not-in-progress' });
  if ((await deps.photos.count(order.id)) >= PHOTOS_PER_ORDER)
    return fail({ kind: 'conflict', reason: 'too-many-photos' });
  // Refuse before the company's storage budget is reached, never after.
  const [usage, policy] = await Promise.all([deps.photos.usage(), currentPolicy(deps)]);
  if (exceedsBudget(usage.bytes, bytes.byteLength, policy))
    return fail({ kind: 'conflict', reason: 'storage-budget' });

  const now = new Date(deps.clock.now()).toISOString();
  await sweepReservations(deps, now, 5);
  const photo: Photo = {
    id: photoId,
    workOrderId: order.id,
    uploaderUserId: found.value.actor.userId,
    objectKey: newObjectKey('photos', () => deps.random.uuid()),
    contentType: type,
    sizeBytes: bytes.byteLength,
    sha256,
    state: 'reserved',
    createdAt: now,
    storedAt: null,
  };
  if ((await deps.photos.reserve(photo)) === 'duplicate-id')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return store(deps, found.value.actor, photo, bytes, false);
}

async function store(
  deps: PhotoDeps,
  actor: Actor,
  photo: Photo,
  bytes: Uint8Array,
  replayed: boolean,
): Promise<Result<{ photo: PhotoView; replayed: boolean }>> {
  await deps.objects.put(photo.objectKey, bytes, { contentType: photo.contentType });
  await deps.photos.markStored(photo.id, actor.userId, new Date(deps.clock.now()).toISOString());
  return ok({ photo: view(photo), replayed });
}

/** Removes reservations whose upload never finished, with any object they wrote. */
export async function sweepReservations(
  deps: PhotoDeps,
  now: string,
  limit: number,
): Promise<number> {
  const before = new Date(Date.parse(now) - RESERVATION_TTL_MS).toISOString();
  const stale = await deps.photos.staleReservations(before, limit);
  for (const photo of stale) {
    await deps.objects.delete(photo.objectKey);
    await deps.photos.deleteReservation(photo.id);
  }
  return stale.length;
}

export async function listPhotos(
  deps: PhotoDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<PhotoView[]>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  return ok((await deps.photos.listStored(workOrderId)).map(view));
}

/** The photo's bytes, with exactly the access of its work order. */
export async function readPhoto(
  deps: PhotoDeps,
  actor: Actor | null,
  workOrderId: string,
  photoId: string,
): Promise<Result<{ photo: PhotoView; object: StoredObject }>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const photo = UUID.test(photoId) ? await deps.photos.get(photoId) : null;
  if (photo?.workOrderId !== workOrderId || photo.state !== 'stored')
    return fail({ kind: 'not-found' });
  const object = await deps.objects.get(photo.objectKey);
  return object === null ? fail({ kind: 'not-found' }) : ok({ photo: view(photo), object });
}

async function currentPolicy(deps: PhotoDeps): Promise<PhotoPolicy> {
  return (await deps.photos.getPolicy()) ?? DEFAULT_PHOTO_POLICY;
}

export interface PhotoPolicyView extends PhotoPolicy {
  readonly storedBytes: number;
  readonly photoCount: number;
}

/** The policy with current usage, for administrators. */
export async function getPhotoPolicy(
  deps: PhotoDeps,
  actor: Actor | null,
): Promise<Result<PhotoPolicyView>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  const [policy, usage] = await Promise.all([currentPolicy(deps), deps.photos.usage()]);
  return ok({ ...policy, storedBytes: usage.bytes, photoCount: usage.count });
}

export async function updatePhotoPolicy(
  deps: PhotoDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<PhotoPolicyView>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  const body = (typeof input === 'object' && input !== null ? input : {}) as Record<
    string,
    unknown
  >;
  const days = body['retentionDays'];
  if (
    typeof days !== 'number' ||
    !Number.isInteger(days) ||
    days < RETENTION_DAYS_RANGE[0] ||
    days > RETENTION_DAYS_RANGE[1]
  )
    return fail({ kind: 'invalid', field: 'retentionDays', reason: 'range' });
  const mib = body['budgetMb'];
  if (
    typeof mib !== 'number' ||
    !Number.isInteger(mib) ||
    mib < BUDGET_MIB_RANGE[0] ||
    mib > BUDGET_MIB_RANGE[1]
  )
    return fail({ kind: 'invalid', field: 'budgetMb', reason: 'range' });
  // Decided receipts have their own period (ADR 0037 amendment). A form that does not send it
  // keeps the stored value, so an older screen cannot reset it.
  const receiptDays = body['receiptRetentionDays'];
  if (receiptDays !== undefined && !isReceiptRetentionDays(receiptDays))
    return fail({ kind: 'invalid', field: 'receiptRetentionDays', reason: 'range' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const receiptRetentionDays = receiptDays ?? (await currentPolicy(deps)).receiptRetentionDays;
  const saved = await deps.photos.savePolicy(
    { retentionDays: days, budgetBytes: mib * 1024 * 1024, receiptRetentionDays, version },
    version,
    actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  if (!saved) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  return getPhotoPolicy(deps, actor);
}

/**
 * Deletes photos older than the retention period, but only on accepted work
 * orders; open work keeps its evidence. Safe to repeat: each photo goes once.
 */
export async function sweepExpiredPhotos(
  deps: PhotoDeps,
  now: string,
  maxPerRun = 200,
): Promise<number> {
  const policy = await currentPolicy(deps);
  const before = new Date(Date.parse(now) - policy.retentionDays * 86_400_000).toISOString();
  let removed = 0;
  while (removed < maxPerRun) {
    const batch = await deps.photos.expired(before, Math.min(100, maxPerRun - removed));
    if (batch.length === 0) break;
    for (const photo of batch) await deps.objects.delete(photo.objectKey);
    await deps.photos.deleteExpired(
      batch.map((photo) => photo.id),
      now,
    );
    removed += batch.length;
  }
  return removed;
}

/** The daily maintenance run: expired photos and abandoned uploads. */
export async function photoMaintenance(
  deps: PhotoDeps,
  now: string,
): Promise<{ expired: number; reservations: number }> {
  const expired = await sweepExpiredPhotos(deps, now);
  const reservations = await sweepReservations(deps, now, 100);
  return { expired, reservations };
}
