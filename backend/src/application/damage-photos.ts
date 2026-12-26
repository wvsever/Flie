/**
 * Photos in a damage or theft file (BC73, ADR 0139), for administrators; the supervisor who entered
 * the file from the site adds photos for a day, and reads none (ADR 0200). They are private, count
 * towards the photo budget, and stay as long as their file: the shorter period of photos of work
 * does not touch them, because an insurer may ask for them long after.
 */
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  sniffPhotoType,
  type PhotoType,
} from '../domain/photos';
import { REGISTERS, isRecordId } from '../domain/office-registers';
import { recordCutoffs } from '../domain/retention';
import { localDateIn, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import { removeFromRegister, type OfficeRegisterDeps } from './office-registers';
import type { PhotoDeps } from './photos';
import type { ObjectStore, StoredObject } from './ports';
import type { RetentionStore } from './retention-ports';
import { fail, ok, type Result } from './result';

export const PHOTOS_PER_FILE = 20;

export interface DamagePhoto {
  readonly id: string;
  readonly fileId: string;
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly stored: boolean;
}

export interface DamagePhotoStore {
  /** The photos of a file, oldest first, those not stored yet included; null without that file. */
  forFile(fileId: string): Promise<DamagePhoto[] | null>;
  get(id: string): Promise<DamagePhoto | null>;
  /** Whether this member entered the file from the site at or after `since` (ADR 0200). */
  reportedBy(fileId: string, userId: string, since: string): Promise<boolean>;
  /** Names a photo's key, type and size before it is written, not readable yet. */
  reserve(photo: Omit<DamagePhoto, 'stored'>, at: string): Promise<boolean>;
  markStored(id: string, actorId: string, at: string): Promise<void>;
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  /** Files closed before a day, with their photos' keys. */
  closedBefore(
    day: LocalDate,
    limit: number,
  ): Promise<{ readonly id: string; readonly objectKeys: readonly string[] }[]>;
  deleteFiles(ids: readonly string[]): Promise<void>;
}

export interface DamagePhotoDeps extends PhotoDeps, OfficeRegisterDeps {
  readonly damage: DamagePhotoStore;
}

const now = (deps: DamagePhotoDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

const REPORT_PHOTO_MS = 86_400_000;

/** An administrator, or for a day the supervisor who entered the file; the choice may be off by then. */
async function mayAddPhoto(
  deps: DamagePhotoDeps,
  actor: Actor | null,
  fileId: string,
): Promise<Result<Actor>> {
  if (actor === null || !hasPermission(actor.role, 'sites:read-supervised'))
    return administrator(actor);
  const since = new Date(Date.parse(now(deps)) - REPORT_PHOTO_MS).toISOString();
  return isRecordId(fileId) && (await deps.damage.reportedBy(fileId, actor.userId, since))
    ? ok(actor)
    : fail({ kind: 'forbidden' });
}

export async function listDamagePhotos(
  deps: DamagePhotoDeps,
  actor: Actor | null,
  fileId: string,
): Promise<Result<readonly string[]>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const photos = isRecordId(fileId) ? await deps.damage.forFile(fileId) : null;
  return photos === null
    ? fail({ kind: 'not-found' })
    : ok(photos.filter((photo) => photo.stored).map((photo) => photo.id));
}

/** Stores a photo under the id the browser chose; sending the same one again is safe. */
export async function storeDamagePhoto(
  deps: DamagePhotoDeps,
  actor: Actor | null,
  fileId: string,
  id: string,
  declaredType: string | null,
  bytes: Uint8Array,
): Promise<Result<{ readonly id: string }>> {
  const allowed = await mayAddPhoto(deps, actor, fileId);
  if (!allowed.ok) return allowed;
  if (!isRecordId(fileId) || !isRecordId(id)) return fail({ kind: 'not-found' });
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'image', reason: 'size' });
  const contentType = sniffPhotoType(bytes);
  if (contentType === null || !isPhotoType(declaredType) || declaredType !== contentType)
    return fail({ kind: 'invalid', field: 'image', reason: 'type' });
  const photos = await deps.damage.forFile(fileId);
  if (photos === null) return fail({ kind: 'not-found' });
  let photo = photos.find((one) => one.id === id);
  if (photo?.stored === true) return ok({ id });
  if (photo === undefined) {
    if (photos.length >= PHOTOS_PER_FILE)
      return fail({ kind: 'conflict', reason: 'too-many-photos' });
    const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
    if (exceedsBudget(usage.bytes, bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
      return fail({ kind: 'conflict', reason: 'storage-budget' });
    photo = {
      id,
      fileId,
      objectKey: newObjectKey('damage', () => deps.random.uuid()),
      contentType,
      sizeBytes: bytes.byteLength,
      stored: false,
    };
    // Another file already has a photo under this id.
    if (!(await deps.damage.reserve(photo, now(deps))))
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
  } else if (photo.sizeBytes !== bytes.byteLength || photo.contentType !== contentType)
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  await deps.objects.put(photo.objectKey, bytes, { contentType });
  await deps.damage.markStored(id, allowed.value.userId, now(deps));
  return ok({ id });
}

export async function readDamagePhoto(
  deps: DamagePhotoDeps,
  actor: Actor | null,
  fileId: string,
  id: string,
): Promise<Result<{ readonly photo: DamagePhoto; readonly object: StoredObject }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const photo = isRecordId(id) ? await deps.damage.get(id) : null;
  if (photo?.stored !== true || photo.fileId !== fileId) return fail({ kind: 'not-found' });
  const object = await deps.objects.get(photo.objectKey);
  return object === null ? fail({ kind: 'not-found' }) : ok({ photo, object });
}

export async function removeDamagePhoto(
  deps: DamagePhotoDeps,
  actor: Actor | null,
  fileId: string,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const photo = isRecordId(id) ? await deps.damage.get(id) : null;
  if (photo === null || photo.fileId !== fileId) return fail({ kind: 'not-found' });
  // The object goes first, so a failure leaves the row that names it.
  await deps.objects.delete(photo.objectKey);
  await deps.damage.remove(id, allowed.value.userId, now(deps));
  return ok({ removed: true });
}

/** Removes a file opened by mistake, its photos first. */
export async function removeDamageFile(
  deps: DamagePhotoDeps,
  actor: Actor | null,
  fileId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const photos = isRecordId(fileId) ? await deps.damage.forFile(fileId) : null;
  if (photos === null) return fail({ kind: 'not-found' });
  for (const photo of photos) {
    await deps.objects.delete(photo.objectKey);
    await deps.damage.remove(photo.id, allowed.value.userId, now(deps));
  }
  return removeFromRegister(deps, actor, REGISTERS.damageFiles, fileId);
}

export interface DamageMaintenanceDeps {
  readonly damage: Pick<DamagePhotoStore, 'closedBefore' | 'deleteFiles'>;
  readonly retention: Pick<RetentionStore, 'getPolicy'>;
  readonly objects: ObjectStore;
  readonly companyTimeZone: () => Promise<string>;
}

/**
 * The daily run: files closed longer ago than the company keeps ended records go with their
 * photos. Without a period nothing goes, and an open file never does. Photos go first, so a
 * failure leaves the file for the next run.
 */
export async function damageMaintenance(
  deps: DamageMaintenanceDeps,
  at: string,
  maxPerRun = 20,
): Promise<number> {
  const { endedRecordYears } = await deps.retention.getPolicy();
  if (endedRecordYears === null) return 0;
  const { ended } = recordCutoffs(localDateIn(new Date(at), await deps.companyTimeZone()), {
    planYears: null,
    workOrderYears: null,
    auditYears: null,
    endedRecordYears,
    officialSubmissionYears: null,
    mileageYears: null,
  });
  if (ended === null) return 0;
  const due = await deps.damage.closedBefore(ended, maxPerRun);
  for (const file of due) for (const key of file.objectKeys) await deps.objects.delete(key);
  if (due.length > 0) await deps.damage.deleteFiles(due.map((file) => file.id));
  return due.length;
}
