import {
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
