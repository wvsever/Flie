/**
 * Ground works and utility plans, first slice (BC27, ADR 0066). Records only, no rule.
 *
 * Scope follows the work order (ADR 0009): an administrator, the site's supervisor today and the
 * order's assignee see its ground-works record and findings; anyone else gets not-found, so other
 * ids reveal nothing. Only an administrator types the office's record (the mark, the KLIP request
 * reference and its days). Anyone who sees the order records a finding, also offline through the
 * outbox; an administrator or the site's supervisor today records whom the office told and when.
 * Photos follow the work-order photo rules (ADR 0010) and share their budget.
 */
import {
  FINDINGS_PER_ORDER,
  PHOTOS_PER_FINDING,
  readFinding,
  readGroundWorks,
  readReport,
  sameFinding,
  sameGroundWorks,
  type FindingFields,
} from '../domain/ground-works';
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  RESERVATION_TTL_MS,
  sniffPhotoType,
} from '../domain/photos';
import type {
  FindingPhoto,
  FindingSubject,
  GroundFinding,
  GroundFindingChange,
  GroundWorks,
  GroundWorksStore,
} from './ground-works-ports';
import type { SiteRegion } from '../domain/sites';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoStore } from './photo-ports';
import type { ObjectStore, StoredObject } from './ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';
import type { WorkOrder } from './work-order-ports';
import { visibleOrder, type Relation, type WorkOrderDeps } from './work-orders';

export interface GroundWorksDeps extends WorkOrderDeps {
  readonly groundWorks: GroundWorksStore;
  /** For the photo policy and the storage budget shared with the other photos. */
  readonly photos: PhotoStore;
  readonly objects: ObjectStore;
  readonly sha256Hex: (bytes: Uint8Array) => Promise<string>;
}

/** What the ground-works page of one work order shows, and what the reader may do there. */
export interface GroundWorksPage {
  readonly workOrder: Pick<
    WorkOrder,
    'id' | 'title' | 'worksiteId' | 'worksiteLabel' | 'plannedOn' | 'state'
  > & {
    /**
     * The site's region, to administrators and the site's supervisor only (ADR 0069): the office's
     * notes read it (the Walloon 24-hour note on a finding, the KLIP early-request note). Absent
     * for the assigned worker, whose page does not change; null when nobody recorded it.
     */
    readonly region?: SiteRegion | null;
  };
  readonly record: GroundWorks | null;
  readonly findings: readonly GroundFinding[];
  /** Administrators type the office's record. */
  readonly canEdit: boolean;
  /** Administrators and the site's supervisor today record whom the office told. */
  readonly canReport: boolean;
}

export interface FindingOutcome {
  readonly finding: GroundFinding;
  /** True when this request repeated one already applied; nothing changed. */
  readonly replayed: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
export const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

export const manages = (relation: Relation): boolean => relation.admin || relation.supervises;

const orderView = (order: WorkOrder): GroundWorksPage['workOrder'] => ({
  id: order.id,
  title: order.title,
  worksiteId: order.worksiteId,
  worksiteLabel: order.worksiteLabel,
  plannedOn: order.plannedOn,
  state: order.state,
});

export async function readGroundWorksPage(
  deps: GroundWorksDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<GroundWorksPage>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  const [record, findings, site] = await Promise.all([
    deps.groundWorks.get(order.id),
    deps.groundWorks.listFindings(order.id, 'ground'),
    manages(relation) ? deps.store.getWorksite(order.worksiteId) : Promise.resolve(null),
  ]);
  return ok({
    workOrder: manages(relation)
      ? { ...orderView(order), region: site?.region ?? null }
      : orderView(order),
    record,
    findings,
    canEdit: relation.admin,
    canReport: manages(relation),
  });
}

/**
 * Saves the office's record of a work order, from the version the administrator saw (0 when
 * there was none). Saving the same values again returns the record unchanged.
 */
export async function saveGroundWorks(
  deps: GroundWorksDeps,
  actor: Actor | null,
  workOrderId: string,
  input: unknown,
): Promise<Result<GroundWorks>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  if (!relation.admin) return fail({ kind: 'forbidden' });
  const body = asBody(input);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const current = await deps.groundWorks.get(order.id);
  const fields = readGroundWorks(body, await today(deps), current);
  if (!fields.ok) return fail({ kind: 'invalid', ...fields.refusal });

  // A resend of a save that already arrived: nothing to change.
  if (current !== null && current.version === version + 1 && sameGroundWorks(current, fields.value))
    return ok(current);
  if ((current?.version ?? 0) !== version)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  if (current !== null && sameGroundWorks(current, fields.value)) return ok(current);

  const saved = await deps.groundWorks.save(
    {
      workOrderId: order.id,
      ...fields.value,
      version: version + 1,
      updatedBy: found.value.actor.userId,
      updatedAt: new Date(deps.clock.now()).toISOString(),
    },
    version,
  );
  if (saved === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  const stored = await deps.groundWorks.get(order.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(stored);
}

/**
 * Records a cable or pipe found on site. The id is the phone's, so a repeated send with the same
 * content returns the stored finding; different content under the same id is `mutation-reused`.
 * A worker must still be the order's assignee and active when it arrives; the time recorded is
 * when the server received it.
 */
export async function recordFinding(
  deps: GroundWorksDeps,
  actor: Actor | null,
  workOrderId: string,
  input: unknown,
): Promise<Result<FindingOutcome>> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const body = asBody(input);
  const fields = readFinding(body);
  if (!fields.ok) return fail({ kind: 'invalid', ...fields.refusal });
  return storeFinding(deps, found.value, body['id'], { subject: 'ground', ...fields.value });
}

/** Stores a finding of either subject under the phone's id; see `recordFinding`. */
export async function storeFinding(
  deps: GroundWorksDeps,
  found: { readonly order: WorkOrder; readonly relation: Relation; readonly actor: Actor },
  id: unknown,
  fields: FindingFields & { readonly subject: FindingSubject },
): Promise<Result<FindingOutcome>> {
  const { order, relation, actor: recorder } = found;
  if (!manages(relation) && !relation.workerActive) return fail({ kind: 'not-found' });
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });

  const same = (finding: GroundFinding): boolean =>
    finding.recordedBy === recorder.userId &&
    finding.workOrderId === order.id &&
    finding.subject === fields.subject &&
    sameFinding(finding, fields);
  const existing = await deps.groundWorks.getFinding(id);
  if (existing !== null)
    return same(existing)
      ? ok({ finding: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  if ((await deps.groundWorks.countFindings(order.id)) >= FINDINGS_PER_ORDER)
    return fail({ kind: 'conflict', reason: 'too-many-findings' });

  const now = new Date(deps.clock.now()).toISOString();
  const created = await deps.groundWorks.createFinding(
    {
      id,
      workOrderId: order.id,
      worksiteId: order.worksiteId,
      ...fields,
      recordedBy: recorder.userId,
      recordedAt: now,
    },
    {
      id,
      findingId: id,
      action: 'record',
      actorUserId: recorder.userId,
      toldWhom: null,
      toldAt: null,
      versionAfter: 1,
      occurredAt: now,
    },
  );
  const stored = await deps.groundWorks.getFinding(id);
  if (stored === null) return fail({ kind: 'not-found' });
  if (created === 'duplicate-id')
    // Recorded at the same moment by another request with this id: a replay if equal.
    return same(stored)
      ? ok({ finding: stored, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ finding: stored, replayed: false });
}

/** A finding the actor may see, with their relation to its work order. */
export async function visibleFinding(
  deps: GroundWorksDeps,
  actor: Actor | null,
  findingId: string,
): Promise<Result<{ finding: GroundFinding; relation: Relation; actor: Actor }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const finding = UUID.test(findingId) ? await deps.groundWorks.getFinding(findingId) : null;
  if (finding === null) return fail({ kind: 'not-found' });
  const found = await visibleOrder(deps, actor, finding.workOrderId);
  if (!found.ok) return found;
  return ok({ finding, relation: found.value.relation, actor: found.value.actor });
}

/**
 * Records whom the office told about a finding and when, from the version the person saw. A
 * correction later is another report. A repeated mutation id returns the finding as it is now.
 */
export async function reportFinding(
  deps: GroundWorksDeps,
  actor: Actor | null,
  findingId: string,
  input: unknown,
): Promise<Result<FindingOutcome>> {
  const found = await visibleFinding(deps, actor, findingId);
  if (!found.ok) return found;
  const { finding, relation } = found.value;
  const body = asBody(input);
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const previous: GroundFindingChange | null = await deps.groundWorks.getChange(mutationId);
  if (previous !== null)
    return previous.findingId === finding.id &&
      previous.action === 'report' &&
      previous.actorUserId === found.value.actor.userId
      ? ok({ finding, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (!manages(relation)) return fail({ kind: 'forbidden' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const report = readReport(body, Date.parse(deps.clock.now()));
  if (!report.ok) return fail({ kind: 'invalid', ...report.refusal });
  if (version !== finding.version) return fail({ kind: 'conflict', reason: 'stale-version' });

  const result = await deps.groundWorks.report(
    {
      id: mutationId,
      findingId: finding.id,
      action: 'report',
      actorUserId: found.value.actor.userId,
      toldWhom: report.value.toldWhom,
      toldAt: report.value.toldAt,
      versionAfter: finding.version + 1,
      occurredAt: new Date(deps.clock.now()).toISOString(),
    },
    version,
  );
  if (result === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.groundWorks.getFinding(finding.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ finding: stored, replayed: false });
}

// ---- Photos (ADR 0010 rules) ----------------------------------------------

export interface FindingPhotoView {
  readonly id: string;
  readonly findingId: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly createdAt: string;
}

const photoView = (photo: FindingPhoto): FindingPhotoView => ({
  id: photo.id,
  findingId: photo.findingId,
  contentType: photo.contentType,
  sizeBytes: photo.sizeBytes,
  createdAt: photo.createdAt,
});

type PhotoOutcome = Result<{ photo: FindingPhotoView; replayed: boolean }>;

/**
 * Stores a photo of a finding from anyone who may see it. Reserved first and marked stored once
 * the object is written; a repeat of the same upload completes or replays.
 */
export async function uploadFindingPhoto(
  deps: GroundWorksDeps,
  actor: Actor | null,
  findingId: string,
  photoId: string,
  declaredType: string | null,
  bytes: Uint8Array,
): Promise<PhotoOutcome> {
  const found = await visibleFinding(deps, actor, findingId);
  if (!found.ok) return found;
  const { finding, actor: uploader } = found.value;
  if (!UUID.test(photoId)) return fail({ kind: 'not-found' });
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'body', reason: 'size' });
  const type = sniffPhotoType(bytes);
  if (type === null || !isPhotoType(declaredType) || declaredType !== type)
    return fail({ kind: 'invalid', field: 'contentType', reason: 'type' });

  const sha256 = await deps.sha256Hex(bytes);
  /** The same photo sent again, also while the first request is still running, is a replay. */
  const replay = async (existing: FindingPhoto): Promise<PhotoOutcome> => {
    const same =
      existing.findingId === finding.id &&
      existing.uploaderUserId === uploader.userId &&
      existing.sha256 === sha256;
    if (!same) return fail({ kind: 'conflict', reason: 'mutation-reused' });
    if (existing.state === 'stored') return ok({ photo: photoView(existing), replayed: true });
    return storePhoto(deps, uploader, existing, bytes, true);
  };
  const existing = await deps.groundWorks.getPhoto(photoId);
  if (existing !== null) return replay(existing);

  if ((await deps.groundWorks.countPhotos(finding.id)) >= PHOTOS_PER_FINDING)
    return fail({ kind: 'conflict', reason: 'too-many-photos' });
  const [usage, policy] = await Promise.all([deps.photos.usage(), deps.photos.getPolicy()]);
  if (exceedsBudget(usage.bytes, bytes.byteLength, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });

  const now = new Date(deps.clock.now()).toISOString();
  await sweepFindingReservations(deps, now, 5);
  const photo: FindingPhoto = {
    id: photoId,
    findingId: finding.id,
    uploaderUserId: uploader.userId,
    objectKey: newObjectKey('photos', () => deps.random.uuid()),
    contentType: type,
    sizeBytes: bytes.byteLength,
    sha256,
    state: 'reserved',
    createdAt: now,
  };
  if ((await deps.groundWorks.reservePhoto(photo)) === 'duplicate-id') {
    const raced = await deps.groundWorks.getPhoto(photoId);
    return raced === null ? fail({ kind: 'conflict', reason: 'mutation-reused' }) : replay(raced);
  }
  return storePhoto(deps, uploader, photo, bytes, false);
}

async function storePhoto(
  deps: GroundWorksDeps,
  actor: Actor,
  photo: FindingPhoto,
  bytes: Uint8Array,
  replayed: boolean,
): Promise<PhotoOutcome> {
  await deps.objects.put(photo.objectKey, bytes, { contentType: photo.contentType });
  await deps.groundWorks.markPhotoStored(
    photo.id,
    actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  return ok({ photo: photoView(photo), replayed });
}

/** The photo's bytes, with exactly the access of its finding. */
export async function readFindingPhoto(
  deps: GroundWorksDeps,
  actor: Actor | null,
  findingId: string,
  photoId: string,
): Promise<Result<{ photo: FindingPhotoView; object: StoredObject }>> {
  const found = await visibleFinding(deps, actor, findingId);
  if (!found.ok) return found;
  const photo = UUID.test(photoId) ? await deps.groundWorks.getPhoto(photoId) : null;
  if (photo?.findingId !== findingId || photo.state !== 'stored')
    return fail({ kind: 'not-found' });
  const object = await deps.objects.get(photo.objectKey);
  return object === null ? fail({ kind: 'not-found' }) : ok({ photo: photoView(photo), object });
}

/** Removes reservations whose upload never finished, with any object they wrote. */
export async function sweepFindingReservations(
  deps: Pick<GroundWorksDeps, 'groundWorks' | 'objects'>,
  now: string,
  limit: number,
): Promise<number> {
  const before = new Date(Date.parse(now) - RESERVATION_TTL_MS).toISOString();
  const stale = await deps.groundWorks.staleReservations(before, limit);
  for (const photo of stale) {
    await deps.objects.delete(photo.objectKey);
    await deps.groundWorks.deleteReservation(photo.id);
  }
  return stale.length;
}

/**
 * The daily photo run for findings: photos of findings on work orders accepted longer ago than
 * the photo retention period, as for the order's own photos, and abandoned uploads. Objects go
 * first; safe to repeat. The findings themselves stay with their work order (ADR 0012).
 */
export async function findingPhotoMaintenance(
  deps: Pick<GroundWorksDeps, 'groundWorks' | 'objects' | 'photos'>,
  now: string,
  maxPerRun = 200,
): Promise<{ expired: number; reservations: number }> {
  const policy = (await deps.photos.getPolicy()) ?? DEFAULT_PHOTO_POLICY;
  const before = new Date(Date.parse(now) - policy.retentionDays * 86_400_000).toISOString();
  let expired = 0;
  while (expired < maxPerRun) {
    const batch = await deps.groundWorks.expiredPhotos(before, Math.min(100, maxPerRun - expired));
    if (batch.length === 0) break;
    for (const photo of batch) await deps.objects.delete(photo.objectKey);
    await deps.groundWorks.deleteExpiredPhotos(
      batch.map((photo) => photo.id),
      now,
    );
    expired += batch.length;
  }
  const reservations = await sweepFindingReservations(deps, now, 100);
  return { expired, reservations };
}
