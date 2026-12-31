/**
 * Goods that arrived damaged or incomplete (BC116, ADR 0225). Whoever recorded the delivery, the
 * site's supervisor or an administrator reports it, with a photo, at delivery or when it is found
 * later. An administrator then says who brought the goods; the browser works out the last day to
 * write to a carrier and drafts the letter. No price is in any of these answers.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import type { MaterialUnit } from '../domain/materials';
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  sniffPhotoType,
  type PhotoType,
} from '../domain/photos';
import { isPurchaseId, isVersion, PURCHASE_NOTE_MAX, SUPPLIER_MAX } from '../domain/purchases';
import { hasPermission } from '../domain/roles';
import { textLine } from '../domain/site-safety-records';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import { storePhoto, type LogPhoto, type LogPhotoStore, type PhotoUpload } from './site-logs';
import type { StoredObject } from './ports';
import { visibleDelivery, type DeliveryImage, type PurchaseDeps } from './purchases';
import { fail, ok, type Result } from './result';
import { today } from './sites';

/** What was wrong: to be seen at delivery, found later, or the goods came late. */
export const DAMAGE_KINDS = ['visible', 'hidden', 'delay'] as const;
export type DamageKind = (typeof DAMAGE_KINDS)[number];
export const BROUGHT_BY = ['carrier', 'supplier'] as const;
export type BroughtBy = (typeof BROUGHT_BY)[number];
/** It only bounds the listing. */
export const DAMAGES_LISTED = 300;

export interface DamageFacts {
  readonly kind: DamageKind;
  readonly foundOn: LocalDate;
  readonly note: string | null;
  readonly broughtBy: BroughtBy | null;
  readonly carrierName: string | null;
  readonly inspectionOffered: boolean;
  readonly sentOn: LocalDate | null;
}

export interface DeliveryDamage extends DamageFacts {
  /** The delivery's own id: a delivery has one report. */
  readonly id: string;
  readonly hasImage: boolean;
  /** Photos added after the report, by id. */
  readonly photos: readonly string[];
  readonly version: number;
  readonly orderId: string;
  readonly supplierName: string;
  readonly reference: string | null;
  readonly worksiteLabel: string;
  readonly deliveredOn: LocalDate;
  readonly noteNumber: string | null;
  /** What was delivered, without prices. */
  readonly items: readonly {
    readonly item: string;
    readonly quantityThousandths: number;
    readonly unit: MaterialUnit;
  }[];
}

export interface StoredDamage {
  readonly requestSha256: string | null;
  readonly objectKey: string | null;
  readonly contentType: PhotoType | null;
  readonly sizeBytes: number | null;
  readonly reportedBy: string;
}

export interface NewDamage {
  readonly deliveryId: string;
  readonly foundOn: LocalDate;
  readonly kind: DamageKind;
  readonly note: string | null;
  readonly requestSha256: string;
  readonly image: {
    readonly objectKey: string;
    readonly contentType: PhotoType;
    readonly sizeBytes: number;
  } | null;
  readonly reportedBy: string;
  readonly at: string;
}

export interface DeliveryDamageStore {
  /** Reports on deliveries that still count, newest delivery first. */
  list(limit: number): Promise<DeliveryDamage[]>;
  find(deliveryId: string): Promise<StoredDamage | null>;
  /** False when the delivery has a report already. */
  add(damage: NewDamage): Promise<boolean>;
  /** False when it is no longer at the version. */
  update(
    deliveryId: string,
    version: number,
    facts: DamageFacts,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  remove(deliveryId: string, actorId: string, at: string): Promise<void>;
}

export interface DeliveryDamageDeps extends PurchaseDeps {
  readonly damages: DeliveryDamageStore;
  /** Photos added after the report; they share the photos of the site's records. */
  readonly logPhotos: LogPhotoStore;
}

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const invalid = (field: string, reason: string): Result<never> =>
  fail({ kind: 'invalid', field, reason });

/** A day between the delivery and today. */
function dayProblem(value: unknown, deliveredOn: LocalDate, now: LocalDate): string | null {
  if (!isLocalDate(value)) return 'date';
  if (value > now) return 'not-after-today';
  return value < deliveredOn ? 'order' : null;
}

/**
 * Reports it once per delivery. The row comes before the photo, so a photo that did not arrive is
 * written by the phone's next attempt, and no object is left without its row.
 */
export async function reportDamage(
  deps: DeliveryDamageDeps,
  actor: Actor | null,
  deliveryId: string,
  raw: unknown,
  image: DeliveryImage | null,
): Promise<Result<{ id: string; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const found = await visibleDelivery(deps, actor, deliveryId);
  if (found === null) return fail({ kind: 'not-found' });
  const { delivery } = found;
  const body = asBody(raw);
  const problem = dayProblem(body['foundOn'], delivery.deliveredOn, await today(deps));
  if (problem !== null) return invalid('foundOn', problem);
  const foundOn = body['foundOn'] as LocalDate;
  const note = textLine(body['note'], PURCHASE_NOTE_MAX);
  if (note === undefined) return invalid('note', 'text');
  let type: PhotoType | null = null;
  if (image !== null) {
    if (image.bytes.byteLength === 0 || image.bytes.byteLength > PHOTO_MAX_BYTES)
      return invalid('image', 'size');
    type = sniffPhotoType(image.bytes);
    if (type === null || !isPhotoType(image.declaredType) || image.declaredType !== type)
      return invalid('image', 'type');
  }
  const requestSha256 = await deps.sha256Hex(
    new TextEncoder().encode(
      JSON.stringify([foundOn, note, image === null ? null : await deps.sha256Hex(image.bytes)]),
    ),
  );
  const store = async (key: string | null): Promise<void> => {
    if (key !== null && image !== null && type !== null)
      await deps.objects.put(key, image.bytes, { contentType: type });
  };
  const replay = async (): Promise<Result<{ id: string; replayed: boolean }> | null> => {
    const before = await deps.damages.find(deliveryId);
    if (before === null) return null;
    if (before.reportedBy !== actor.userId || before.requestSha256 !== requestSha256)
      return fail({ kind: 'conflict', reason: 'already-recorded' });
    await store(before.objectKey);
    return ok({ id: deliveryId, replayed: true });
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;
  if (delivery.state !== 'recorded') return fail({ kind: 'conflict', reason: 'already-decided' });
  if (image !== null) {
    const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
    if (exceedsBudget(usage.bytes, image.bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
      return fail({ kind: 'conflict', reason: 'storage-budget' });
  }
  const damage: NewDamage = {
    deliveryId,
    foundOn,
    // The office can say otherwise: what is found later may have been to see at delivery.
    kind: foundOn === delivery.deliveredOn ? 'visible' : 'hidden',
    note,
    requestSha256,
    image:
      image === null || type === null
        ? null
        : {
            objectKey: newObjectKey('deliveries', () => deps.random.uuid()),
            contentType: type,
            sizeBytes: image.bytes.byteLength,
          },
    reportedBy: actor.userId,
    at: new Date(deps.clock.now()).toISOString(),
  };
  if (!(await deps.damages.add(damage)))
    return (await replay()) ?? fail({ kind: 'conflict', reason: 'already-recorded' });
  await store(damage.image?.objectKey ?? null);
  return ok({ id: deliveryId, replayed: false });
}

/** Takes back a report made by mistake, with its photos. */
export async function removeDamage(
  deps: DeliveryDamageDeps,
  actor: Actor | null,
  deliveryId: string,
): Promise<Result<{ removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const found = await visibleDelivery(deps, actor, deliveryId);
  const damage = found === null ? null : await deps.damages.find(deliveryId);
  if (found === null || damage === null) return fail({ kind: 'not-found' });
  if (!found.office && damage.reportedBy !== actor.userId) return fail({ kind: 'forbidden' });
  if (damage.objectKey !== null) await deps.objects.delete(damage.objectKey);
  const at = new Date(deps.clock.now()).toISOString();
  for (const photo of await deps.logPhotos.of('damage', deliveryId)) {
    await deps.objects.delete(photo.objectKey);
    await deps.logPhotos.remove('damage', photo, actor.userId, at);
  }
  await deps.damages.remove(deliveryId, actor.userId, at);
  return ok({ removed: true });
}

/** Adds a photo to a report, by whoever may read it; also to one that came without a photo. */
export async function addDamagePhoto(
  deps: DeliveryDamageDeps,
  actor: Actor | null,
  upload: PhotoUpload,
): Promise<Result<{ id: string; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const found = isPurchaseId(upload.photoId)
    ? await visibleDelivery(deps, actor, upload.ownerId)
    : null;
  if (found === null || (await deps.damages.find(upload.ownerId)) === null)
    return fail({ kind: 'not-found' });
  return storePhoto(deps, 'damage', actor, upload, {
    sealer: null,
    refuse: () => Promise.resolve(found.delivery.state === 'recorded' ? null : 'already-decided'),
  });
}

async function photoOf(
  deps: DeliveryDamageDeps,
  actor: Actor,
  deliveryId: string,
  photoId: string,
): Promise<{ photo: LogPhoto; office: boolean } | null> {
  const found = await visibleDelivery(deps, actor, deliveryId);
  if (found === null || !isPurchaseId(photoId)) return null;
  const photo = await deps.logPhotos.get('damage', photoId);
  return photo?.ownerId === deliveryId ? { photo, office: found.office } : null;
}

export async function readDamagePhoto(
  deps: DeliveryDamageDeps,
  actor: Actor | null,
  deliveryId: string,
  photoId: string,
): Promise<Result<{ contentType: string; sizeBytes: number; object: StoredObject }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const photo = (await photoOf(deps, actor, deliveryId, photoId))?.photo;
  const object = photo?.state === 'stored' ? await deps.objects.get(photo.objectKey) : null;
  return photo === undefined || object === null
    ? fail({ kind: 'not-found' })
    : ok({ contentType: photo.contentType, sizeBytes: photo.sizeBytes, object });
}

/** Removes one added photo: the office any, somebody else their own. */
export async function removeDamagePhoto(
  deps: DeliveryDamageDeps,
  actor: Actor | null,
  deliveryId: string,
  photoId: string,
): Promise<Result<{ removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const found = await photoOf(deps, actor, deliveryId, photoId);
  if (found === null) return fail({ kind: 'not-found' });
  const { photo, office } = found;
  if (!office && photo.uploaderUserId !== actor.userId) return fail({ kind: 'forbidden' });
  await deps.objects.delete(photo.objectKey);
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.logPhotos.remove('damage', photo, actor.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** The photo, for whoever reads the delivery's own photo. */
export async function readDamageImage(
  deps: DeliveryDamageDeps,
  actor: Actor | null,
  deliveryId: string,
): Promise<Result<{ contentType: string; sizeBytes: number; object: StoredObject }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const found = await visibleDelivery(deps, actor, deliveryId);
  const damage = found === null ? null : await deps.damages.find(deliveryId);
  if (!damage?.objectKey || damage.contentType === null || damage.sizeBytes === null)
    return fail({ kind: 'not-found' });
  const object = await deps.objects.get(damage.objectKey);
  return object === null
    ? fail({ kind: 'not-found' })
    : ok({ contentType: damage.contentType, sizeBytes: damage.sizeBytes, object });
}

export async function listDamages(
  deps: DeliveryDamageDeps,
  actor: Actor | null,
): Promise<Result<readonly DeliveryDamage[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(await deps.damages.list(DAMAGES_LISTED));
}

/** What the office adds for the letter, against the version it read. */
export async function decideDamage(
  deps: DeliveryDamageDeps,
  actor: Actor | null,
  deliveryId: string,
  raw: unknown,
): Promise<Result<{ id: string }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  const found = await visibleDelivery(deps, actor, deliveryId);
  if (found === null || (await deps.damages.find(deliveryId)) === null)
    return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const { version } = body;
  if (!isVersion(version)) return invalid('version', 'integer');
  const kind = DAMAGE_KINDS.find((one) => one === body['kind']);
  if (kind === undefined) return invalid('kind', 'unknown');
  const now = await today(deps);
  const { deliveredOn } = found.delivery;
  const problem = dayProblem(body['foundOn'], deliveredOn, now);
  if (problem !== null) return invalid('foundOn', problem);
  const foundOn = body['foundOn'] as LocalDate;
  const note = textLine(body['note'], PURCHASE_NOTE_MAX);
  if (note === undefined) return invalid('note', 'text');
  const carrierName = textLine(body['carrierName'], SUPPLIER_MAX);
  if (carrierName === undefined) return invalid('carrierName', 'text');
  const broughtBy = body['broughtBy'] ?? null;
  if (broughtBy !== null && broughtBy !== 'carrier' && broughtBy !== 'supplier')
    return invalid('broughtBy', 'unknown');
  const inspectionOffered = body['inspectionOffered'] ?? false;
  if (typeof inspectionOffered !== 'boolean') return invalid('inspectionOffered', 'boolean');
  const sentOn = body['sentOn'] ?? null;
  if (sentOn !== null) {
    const wrong = dayProblem(sentOn, deliveredOn, now);
    if (wrong !== null) return invalid('sentOn', wrong);
  }
  const facts: DamageFacts = {
    kind,
    foundOn,
    note,
    broughtBy,
    carrierName,
    inspectionOffered,
    sentOn: sentOn as LocalDate | null,
  };
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.damages.update(deliveryId, version, facts, actor.userId, at))
    ? ok({ id: deliveryId })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
