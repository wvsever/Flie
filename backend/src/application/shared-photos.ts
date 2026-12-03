/**
 * Progress photos the office shares with a project's customers (BC18 slice 3, ADR 0029).
 *
 * Staff: an administrator shares a stored work-order photo with the customers of the project its
 * site belongs to, and stops sharing it; both are audited. Customers: a customer with access to
 * the project today lists the shared photos and reads their bytes; any other project, photo or
 * customer answers not-found. A customer never learns who took a photo, the work order or its
 * text: only the photo, its site's label and when it was uploaded. The read-only link reuses
 * `sharedPhotoView` and `sharedPhotoBytes` after its own token check (project-links.ts).
 */
import { hasPermission } from '../domain/roles';
import type { CustomerAccessPort, CustomerActor } from './customer-ports';
import type { Actor } from './identity-ports';
import type { PhotoStore, SharedPhoto } from './photo-ports';
import type { PhotoDeps, PhotoView } from './photos';
import { listPhotos } from './photos';
import type { ObjectStore, StoredObject } from './ports';
import { fail, ok, type Result } from './result';
import { visibleOrder } from './work-orders';

/** At most this many shared photos are listed per project, newest first. */
export const SHARED_PHOTO_LIMIT = 100;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** A photo as staff list it, with when it was shared with customers (null when it is not). */
export interface ListedPhoto extends PhotoView {
  readonly sharedAt: string | null;
}

/** What customers and the read-only link see of a shared photo; nothing else. */
export interface CustomerPhoto {
  readonly id: string;
  readonly siteLabel: string;
  readonly uploadedAt: string;
}

/** The bytes of a shared photo with what the response headers need. */
export interface SharedPhotoBytes {
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly object: StoredObject;
}

export interface CustomerPhotoDeps {
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  readonly customerAccess: CustomerAccessPort;
}

export const sharedPhotoView = (photo: SharedPhoto): CustomerPhoto => ({
  id: photo.photoId,
  siteLabel: photo.siteLabel,
  uploadedAt: photo.uploadedAt,
});

/** The order's stored photos, each with its share state, for anyone who may see the order. */
export async function listPhotosWithShares(
  deps: PhotoDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<ListedPhoto[]>> {
  const listed = await listPhotos(deps, actor, workOrderId);
  if (!listed.ok) return listed;
  const shared = await deps.photos.sharedAt(workOrderId);
  return ok(listed.value.map((photo) => ({ ...photo, sharedAt: shared.get(photo.id) ?? null })));
}

/**
 * Finds a stored photo of an order an administrator may share. Supervisors and employees are
 * refused before anything is read, so the answer reveals nothing about the order.
 */
async function shareable(
  deps: PhotoDeps,
  actor: Actor | null,
  workOrderId: string,
  photoId: string,
): Promise<Result<{ actor: Actor; worksiteId: string; photo: PhotoView }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'customers:manage')) return fail({ kind: 'forbidden' });
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const photo = UUID.test(photoId) ? await deps.photos.get(photoId) : null;
  if (photo?.workOrderId !== workOrderId || photo.state !== 'stored')
    return fail({ kind: 'not-found' });
  return ok({
    actor: found.value.actor,
    worksiteId: found.value.order.worksiteId,
    photo: {
      id: photo.id,
      workOrderId: photo.workOrderId,
      contentType: photo.contentType,
      sizeBytes: photo.sizeBytes,
      createdAt: photo.createdAt,
    },
  });
}

/**
 * Shares a stored photo with the customers of the project its site belongs to. Sharing a shared
 * photo again changes nothing. Refused when the site has no project or the project is archived.
 */
export async function sharePhoto(
  deps: PhotoDeps,
  actor: Actor | null,
  workOrderId: string,
  photoId: string,
): Promise<Result<ListedPhoto>> {
  const found = await shareable(deps, actor, workOrderId, photoId);
  if (!found.ok) return found;
  const site = await deps.store.getWorksite(found.value.worksiteId);
  const projectId = site?.projectId ?? null;
  if (projectId === null) return fail({ kind: 'conflict', reason: 'no-project' });
  const project = await deps.store.getProject(projectId);
  if (project === null) return fail({ kind: 'conflict', reason: 'no-project' });
  if (project.state !== 'active') return fail({ kind: 'conflict', reason: 'project-archived' });
  const now = new Date(deps.clock.now()).toISOString();
  const outcome = await deps.photos.share(photoId, project.id, found.value.actor.userId, now);
  // A photo deleted or a project archived meanwhile: the stored conditions decide.
  if (outcome === 'refused') return fail({ kind: 'conflict', reason: 'not-shareable' });
  const sharedAt = (await deps.photos.sharedAt(workOrderId)).get(photoId) ?? now;
  return ok({ ...found.value.photo, sharedAt });
}

/** Stops sharing at once. Unsharing a photo that is not shared changes nothing. */
export async function unsharePhoto(
  deps: PhotoDeps,
  actor: Actor | null,
  workOrderId: string,
  photoId: string,
): Promise<Result<ListedPhoto>> {
  const found = await shareable(deps, actor, workOrderId, photoId);
  if (!found.ok) return found;
  await deps.photos.unshare(
    photoId,
    found.value.actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  return ok({ ...found.value.photo, sharedAt: null });
}

/** A shared photo's bytes, or not-found when it is not shared with the project or has no object. */
export async function sharedPhotoBytes(
  deps: { readonly photos: PhotoStore; readonly objects: ObjectStore },
  projectId: string,
  photoId: string,
): Promise<Result<SharedPhotoBytes>> {
  if (!UUID.test(photoId)) return fail({ kind: 'not-found' });
  const photo = await deps.photos.getShared(projectId, photoId);
  if (photo === null) return fail({ kind: 'not-found' });
  const object = await deps.objects.get(photo.objectKey);
  return object === null
    ? fail({ kind: 'not-found' })
    : ok({ contentType: photo.contentType, sizeBytes: photo.sizeBytes, object });
}

/**
 * The shared photos of one of the customer's projects on `today` (the company's local date),
 * newest first. Not-found for a project the customer may not see today.
 */
export async function listCustomerPhotos(
  deps: CustomerPhotoDeps,
  customer: CustomerActor,
  projectId: string,
  today: string,
): Promise<Result<CustomerPhoto[]>> {
  if (!UUID.test(projectId)) return fail({ kind: 'not-found' });
  if (!(await deps.customerAccess.canSeeProject(customer.customerId, projectId, today)))
    return fail({ kind: 'not-found' });
  return ok((await deps.photos.listShared(projectId, SHARED_PHOTO_LIMIT)).map(sharedPhotoView));
}

/** One shared photo's bytes, after the same access check as the list. */
export async function readCustomerPhoto(
  deps: CustomerPhotoDeps,
  customer: CustomerActor,
  projectId: string,
  photoId: string,
  today: string,
): Promise<Result<SharedPhotoBytes>> {
  if (!UUID.test(projectId)) return fail({ kind: 'not-found' });
  if (!(await deps.customerAccess.canSeeProject(customer.customerId, projectId, today)))
    return fail({ kind: 'not-found' });
  return sharedPhotoBytes(deps, projectId, photoId);
}
