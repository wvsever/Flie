/**
 * Complaints and repairs after handover (BC64, ADR 0130), for administrators, while the company
 * choice `afterSales` is on. While it is off nothing is listed, added or changed; what was
 * recorded stays under its own number of years, and can still be removed. Flie does not decide
 * whether a guarantee applies, and sends nobody anything. Photos follow the work-order photo rules
 * (ADR 0010) and share their budget, but stay as long as their file.
 */
import {
  AFTER_SALES_MAX,
  PHOTOS_PER_FILE,
  readAfterSales,
  type AfterSalesFields,
  type AfterSalesFile,
} from '../domain/after-sales';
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
import { UUID } from '../domain/record-fields';
import type { RepairFields } from '../domain/service-jobs';
import { checkCutoffDay } from '../domain/withholding-checks';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoStore } from './photo-ports';
import type { ObjectStore, StoredObject } from './ports';
import { addRecord, administrator, updateRecord, type RecordStore } from './records';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, UnreadableRecord, type FileSealer } from './sealed-records';
import { today, type SiteDeps } from './sites';

export interface AfterSalesPhotoView {
  readonly id: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly receivedAt: string;
  /** Whether the customer added it to their report (ADR 0193). */
  readonly byCustomer: boolean;
}
/** A file as listed: with the names and dates of what it refers to. */
export interface AfterSalesView extends AfterSalesFile {
  /** The customer who reported it from their own area (ADR 0193). */
  readonly customerName: string | null;
  readonly siteLabel: string | null;
  readonly siteAddress: string | null;
  readonly siteArchived: boolean;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  /** What Acceptance and guarantee dates holds for the project (BC65); each null when unknown. */
  readonly provisionalOn: LocalDate | null;
  readonly finalOn: LocalDate | null;
  readonly guaranteeEndsOn: LocalDate | null;
  readonly employerName: string | null;
  readonly photos: readonly AfterSalesPhotoView[];
  /** What technicians recorded about it, latest first (ADR 0176). */
  readonly repairs: readonly AfterSalesRepairView[];
}
export interface AfterSalesRepairView extends RepairFields {
  readonly id: string;
  readonly recordedByName: string;
}
export interface AfterSalesPhoto {
  readonly id: string;
  readonly fileId: string;
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly sha256: string;
  readonly state: 'reserved' | 'stored';
  readonly createdAt: string;
  /** Added by the customer; its object is then sealed with the installation's key. */
  readonly byCustomer: boolean;
}
type SweptPhoto = Pick<AfterSalesPhoto, 'id' | 'objectKey'>;
export interface AfterSalesSweep {
  readonly reservations: readonly SweptPhoto[];
  readonly files: readonly string[];
  readonly photos: readonly SweptPhoto[];
  /** Visits by an inspectorate (BC92, ADR 0159), swept in the same call to D1. */
  readonly visits: readonly string[];
  /** Their photos, and uploads abandoned for any visit. */
  readonly visitPhotos: readonly SweptPhoto[];
}

export interface AfterSalesStore extends RecordStore<AfterSalesFields> {
  /** Every file with its stored photos, latest report first. */
  list(): Promise<AfterSalesView[]>;
  /** The first field that names something that does not exist, or not on the file's site. */
  unknown(fields: AfterSalesFields): Promise<string | null>;
  /** The keys of every object the file holds, uploads under way included. */
  objectKeys(fileId: string): Promise<string[]>;
  getPhoto(id: string): Promise<AfterSalesPhoto | null>;
  countPhotos(fileId: string): Promise<number>;
  reservePhoto(photo: AfterSalesPhoto): Promise<'reserved' | 'duplicate'>;
  /** The actor is null when the customer added it. */
  markPhotoStored(id: string, actorId: string | null, at: string): Promise<void>;
  removePhoto(id: string, actorId: string, at: string): Promise<boolean>;
  /**
   * What the nightly run removes, in one call to D1: photos reserved before `reservedBefore`,
   * photos by a customer whose report is gone because the customer was erased, and
   * the oldest files closed before `beforeDay` with their photos. Likewise the visits by an
   * inspectorate closed before `visitsBefore`, or whose site was archived before it.
   */
  sweep(
    reservedBefore: string,
    beforeDay: LocalDate,
    visitsBefore: LocalDate,
    files: number,
  ): Promise<AfterSalesSweep>;
  /** Deletes what the sweep found, once its objects are gone, with the audit events. */
  deleteSwept(swept: AfterSalesSweep): Promise<void>;
}

export interface AfterSalesDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly afterSales: AfterSalesStore;
  /** For the storage budget shared with the other photos. */
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  readonly sha256Hex: (bytes: Uint8Array) => Promise<string>;
  /** For the photos customers add; null without the installation's key. */
  readonly fileSealer: () => Promise<FileSealer | null>;
}

/** What a customer's photo is bound to, beside its id. */
const SCOPE = 'after_sales_photos.object';
const switchedOff = fail({ kind: 'conflict', reason: 'switched-off' });
const reused = fail({ kind: 'conflict', reason: 'mutation-reused' });
const nowIn = (deps: AfterSalesDeps): string => new Date(deps.clock.now()).toISOString();

/** An administrator, while the company keeps these files. */
async function writer(deps: AfterSalesDeps, actor: Actor | null): Promise<Result<Actor>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return (await currentChoices(deps.choices)).afterSales ? allowed : switchedOff;
}

export async function listAfterSales(
  deps: AfterSalesDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly enabled: boolean;
    /** Years a closed file is kept after the year it was closed. */
    readonly years: number;
    readonly files: readonly AfterSalesView[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { afterSales: enabled, afterSalesYears: years } = await currentChoices(deps.choices);
  return ok({ enabled, years, files: enabled ? await deps.afterSales.list() : [] });
}

export async function addAfterSales(
  deps: AfterSalesDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly file: AfterSalesFile; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const added = await addRecord(
    deps.afterSales,
    raw,
    (body) => readAfterSales(body, day),
    (fields) => deps.afterSales.unknown(fields),
    AFTER_SALES_MAX,
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return added.ok ? ok({ file: added.value.record, replayed: added.value.replayed }) : added;
}

export async function updateAfterSales(
  deps: AfterSalesDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly file: AfterSalesFile }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const saved = await updateRecord(
    deps.afterSales,
    id,
    raw,
    (body) => readAfterSales(body, day),
    async (fields) => (fields.repeatOf === id ? 'repeatOf' : await deps.afterSales.unknown(fields)),
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return saved.ok ? ok({ file: saved.value.record }) : saved;
}

/** Removes a file recorded by mistake with its photos, objects first; also while switched off. */
export async function removeAfterSales(
  deps: AfterSalesDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(id)) return fail({ kind: 'not-found' });
  for (const key of await deps.afterSales.objectKeys(id)) await deps.objects.delete(key);
  return (await deps.afterSales.remove(id, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

// ---- Photos (ADR 0010 rules) ----------------------------------------------

export interface PhotoUpload {
  readonly fileId: string;
  readonly photoId: string;
  readonly declaredType: string | null;
  readonly bytes: Uint8Array;
}
type PhotoOutcome = Result<{
  readonly photo: AfterSalesPhotoView;
  readonly replayed: boolean;
}>;

const photoView = (photo: AfterSalesPhoto): AfterSalesPhotoView => ({
  id: photo.id,
  contentType: photo.contentType,
  sizeBytes: photo.sizeBytes,
  receivedAt: photo.createdAt,
  byCustomer: photo.byCustomer,
});

/** Reserved first and marked stored once the object is written; a repeat completes or replays. */
export async function uploadAfterSalesPhoto(
  deps: AfterSalesDeps,
  actor: Actor | null,
  upload: PhotoUpload,
): Promise<PhotoOutcome> {
  const allowed = await writer(deps, actor);
  return allowed.ok ? storeFilePhoto(deps, allowed.value.userId, upload) : allowed;
}

/**
 * Stores a photo for someone whose right to do so was checked: the office, the technician, or with
 * null the customer who reported the defect, whose photo is sealed.
 */
export async function storeFilePhoto(
  deps: AfterSalesDeps,
  actorId: string | null,
  upload: PhotoUpload,
): Promise<PhotoOutcome> {
  const { fileId, photoId, bytes } = upload;
  if (!UUID.test(fileId) || !UUID.test(photoId) || (await deps.afterSales.get(fileId)) === null)
    return fail({ kind: 'not-found' });
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'body', reason: 'size' });
  const type = sniffPhotoType(bytes);
  if (type === null || !isPhotoType(upload.declaredType) || upload.declaredType !== type)
    return fail({ kind: 'invalid', field: 'contentType', reason: 'type' });

  const byCustomer = actorId === null;
  const sealer = byCustomer ? await deps.fileSealer() : null;
  if (byCustomer && sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const sha256 = await deps.sha256Hex(bytes);
  const write = async (photo: AfterSalesPhoto, replayed: boolean): Promise<PhotoOutcome> => {
    await (sealer === null
      ? deps.objects.put(photo.objectKey, bytes, { contentType: photo.contentType })
      : deps.objects.put(photo.objectKey, await sealer.sealFile(SCOPE, photo.id, bytes), {
          contentType: 'application/octet-stream',
        }));
    await deps.afterSales.markPhotoStored(photo.id, actorId, nowIn(deps));
    return ok({ photo: photoView(photo), replayed });
  };
  const replay = async (existing: AfterSalesPhoto | null): Promise<PhotoOutcome> => {
    if (
      existing?.fileId !== fileId ||
      existing.sha256 !== sha256 ||
      existing.byCustomer !== byCustomer
    )
      return reused;
    return existing.state === 'stored'
      ? ok({ photo: photoView(existing), replayed: true })
      : write(existing, true);
  };
  const existing = await deps.afterSales.getPhoto(photoId);
  if (existing !== null) return replay(existing);
  if ((await deps.afterSales.countPhotos(fileId)) >= PHOTOS_PER_FILE)
    return fail({ kind: 'conflict', reason: 'too-many-photos' });
  const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
  if (exceedsBudget(usage.bytes, bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });
  const photo: AfterSalesPhoto = {
    id: photoId,
    fileId,
    objectKey: newObjectKey('photos', () => deps.random.uuid()),
    contentType: type,
    sizeBytes: bytes.byteLength,
    sha256,
    state: 'reserved',
    createdAt: nowIn(deps),
    byCustomer,
  };
  return (await deps.afterSales.reservePhoto(photo)) === 'reserved'
    ? write(photo, false)
    : replay(await deps.afterSales.getPhoto(photoId));
}

export async function readAfterSalesPhoto(
  deps: AfterSalesDeps,
  actor: Actor | null,
  fileId: string,
  photoId: string,
): Promise<Result<{ readonly photo: AfterSalesPhotoView; readonly object: StoredObject }>> {
  const allowed = administrator(actor);
  return allowed.ok ? photoOfFile(deps, fileId, photoId) : allowed;
}

/** A stored photo of the file, for someone whose right to read it was checked. */
export async function photoOfFile(
  deps: AfterSalesDeps,
  fileId: string,
  photoId: string,
): Promise<Result<{ readonly photo: AfterSalesPhotoView; readonly object: StoredObject }>> {
  const photo = UUID.test(photoId) ? await deps.afterSales.getPhoto(photoId) : null;
  if (photo?.fileId !== fileId || photo.state !== 'stored') return fail({ kind: 'not-found' });
  const object = await deps.objects.get(photo.objectKey);
  if (object === null) return fail({ kind: 'not-found' });
  if (!photo.byCustomer) return ok({ photo: photoView(photo), object });
  const sealer = await deps.fileSealer();
  if (sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const sealed = new Uint8Array(await new Response(object.body).arrayBuffer());
  const bytes = await sealer.openFile(SCOPE, photoId, sealed);
  const { body } = new Response(bytes);
  if (bytes === undefined || body === null) throw new UnreadableRecord();
  return ok({ photo: photoView(photo), object: { ...object, size: bytes.byteLength, body } });
}

export async function removeAfterSalesPhoto(
  deps: AfterSalesDeps,
  actor: Actor | null,
  fileId: string,
  photoId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const photo = UUID.test(photoId) ? await deps.afterSales.getPhoto(photoId) : null;
  if (photo?.fileId !== fileId) return fail({ kind: 'not-found' });
  await deps.objects.delete(photo.objectKey);
  return (await deps.afterSales.removePhoto(photoId, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

// ---- Nightly ----------------------------------------------------------------

export const AFTER_SALES_FILES_PER_NIGHT = 25;

/**
 * The daily run: abandoned uploads, then the files and the visits by an inspectorate closed before 1 January of the year the
 * company's years go back to, also while the choice is off. An open file is never removed; an open
 * visit only when its site was archived that long ago. Objects
 * go first, so a failure leaves the rows for the next night; safe to repeat.
 */
export async function afterSalesMaintenance(
  deps: Pick<AfterSalesDeps, 'afterSales' | 'objects' | 'companyTimeZone'> & {
    readonly choices: Pick<CompanyChoicesDeps['choices'], 'get'>;
  },
  now: string,
): Promise<{ reservations: number; files: number; photos: number; visits: number }> {
  const { afterSalesYears, inspectionVisitYears } = await currentChoices(deps.choices);
  const day = localDateIn(new Date(now), await deps.companyTimeZone());
  const swept = await deps.afterSales.sweep(
    new Date(Date.parse(now) - RESERVATION_TTL_MS).toISOString(),
    checkCutoffDay(day, afterSalesYears),
    checkCutoffDay(day, inspectionVisitYears),
    AFTER_SALES_FILES_PER_NIGHT,
  );
  const { reservations, files, photos, visits, visitPhotos } = swept;
  for (const { objectKey } of [...reservations, ...photos, ...visitPhotos])
    await deps.objects.delete(objectKey);
  if (reservations.length + files.length + visits.length + visitPhotos.length > 0)
    await deps.afterSales.deleteSwept(swept);
  return {
    reservations: reservations.length,
    files: files.length,
    photos: photos.length + visitPhotos.length,
    visits: visits.length,
  };
}
