/**
 * The fire permission and safety information of a work order in a customer's business (BC61,
 * ADR 0121). Administrators and the supervisor of the order's site today read and save it. The
 * worker the order is assigned to is refused, so the crew's screens stay as they are; anyone else
 * gets not-found, as for the order itself. A record, never a condition for work to start.
 */
import {
  readFirePermission,
  sameFirePermission,
  type CustomerEmploys,
  type FirePermissionFields,
} from '../domain/fire-permissions';
import type { LocalDate } from '../domain/dates';
import { PHOTOS_PER_PERMISSION, readPhoto } from '../domain/attached-files';
import {
  readAttached,
  removeAttached,
  storeAttached,
  type AttachedFileDeps,
  type FileOwner,
  type OpenedFile,
} from './attached-files';
import type { ChainStore } from './chain';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';
import type { WorkOrder } from './work-order-ports';
import { visibleOrder, type WorkOrderDeps } from './work-orders';

export interface FirePermission extends FirePermissionFields {
  readonly workOrderId: string;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

/**
 * An order planned on the day, in a customer's business and with work that can cause fire. The
 * browser works out whether to ask about the paper; the texts and other days are left out.
 */
export interface PlannedFireWork {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** The site's country: the Code is Belgian. */
  readonly country: string;
  readonly customerEmploys: CustomerEmploys;
  readonly signed: boolean;
  readonly validFrom: LocalDate | null;
  readonly validUntil: LocalDate | null;
}

export interface FirePermissionStore {
  get(workOrderId: string): Promise<FirePermission | null>;
  /** 'stale' when the stored version is no longer the expected one (0: no record yet). */
  save(
    record: FirePermissionFields & {
      readonly workOrderId: string;
      readonly version: number;
      readonly updatedBy: string;
      readonly updatedAt: string;
    },
    expectedVersion: number,
  ): Promise<'saved' | 'stale'>;
  /** Orders planned on the day and not accepted, with both marks. */
  plannedOn(date: LocalDate): Promise<PlannedFireWork[]>;
}

export interface FirePermissionDeps extends WorkOrderDeps {
  readonly firePermissions: FirePermissionStore;
  readonly chain: ChainStore;
}
/** With what the photo of the signed copy needs (ADR 0189). */
export type SignedCopyDeps = FirePermissionDeps &
  AttachedFileDeps &
  Pick<CompanyChoicesDeps, 'choices'>;

export interface FirePermissionPage {
  readonly workOrder: Pick<
    WorkOrder,
    'id' | 'title' | 'worksiteId' | 'worksiteLabel' | 'plannedOn' | 'state'
  > & { readonly address: string; readonly country: string };
  readonly record: FirePermission | null;
  /** Another contractor is recorded on the site's project: the site rules may apply instead. */
  readonly otherContractors: boolean;
  /**
   * Photos of the signed paper, a company choice that is off by default; null while it is off.
   * `ready` says whether the installation has the key they are sealed with.
   */
  readonly signedCopy: { readonly photos: readonly string[]; readonly ready: boolean } | null;
}

async function managedOrder(
  deps: WorkOrderDeps,
  actor: Actor | null,
  workOrderId: string,
): ReturnType<typeof visibleOrder> {
  const found = await visibleOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { admin, supervises } = found.value.relation;
  return admin || supervises ? found : fail({ kind: 'forbidden' });
}

export async function readFirePermissionPage(
  deps: SignedCopyDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<FirePermissionPage>> {
  const found = await managedOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order } = found.value;
  const [record, site, choices] = await Promise.all([
    deps.firePermissions.get(order.id),
    deps.store.getWorksite(order.worksiteId),
    currentChoices(deps.choices),
  ]);
  if (site === null) return fail({ kind: 'not-found' });
  const copies = choices.signedPaperPhotos ? await deps.attached.of(ownerOf(order.id)) : null;
  const parties = site.projectId === null ? [] : await deps.chain.list(site.projectId);
  return ok({
    workOrder: {
      id: order.id,
      title: order.title,
      worksiteId: order.worksiteId,
      worksiteLabel: order.worksiteLabel,
      plannedOn: order.plannedOn,
      state: order.state,
      address: site.address,
      country: site.country,
    },
    record,
    otherContractors: parties.some((party) => !party.ownCompany && party.role !== 'client'),
    signedCopy:
      copies === null
        ? null
        : {
            photos: copies.filter(({ state }) => state === 'stored').map(({ id }) => id),
            ready: deps.sealer !== null,
          },
  });
}

/** Saves the record from the version the person saw, 0 when there was none. */
export async function saveFirePermission(
  deps: FirePermissionDeps,
  actor: Actor | null,
  workOrderId: string,
  input: unknown,
): Promise<Result<FirePermission>> {
  const found = await managedOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, actor: editor } = found.value;
  const body =
    typeof input === 'object' && input !== null && !Array.isArray(input)
      ? (input as Readonly<Record<string, unknown>>)
      : {};
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const fields = readFirePermission(body, await today(deps));
  if (!fields.ok) return fail({ kind: 'invalid', field: fields.field, reason: fields.reason });

  const current = await deps.firePermissions.get(order.id);
  // The same save again, or a resend of one that already arrived: nothing to change.
  if (
    current !== null &&
    (current.version === version || current.version === version + 1) &&
    sameFirePermission(current, fields.value)
  )
    return ok(current);
  if ((current?.version ?? 0) !== version)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  const saved = await deps.firePermissions.save(
    {
      workOrderId: order.id,
      ...fields.value,
      version: version + 1,
      updatedBy: editor.userId,
      updatedAt: new Date(deps.clock.now()).toISOString(),
    },
    version,
  );
  if (saved === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  const stored = await deps.firePermissions.get(order.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok(stored);
}

// ---- The photo of the signed copy (ADR 0189) ----------------------------------------

const ownerOf = (workOrderId: string): FileOwner => ({ kind: 'fire-permission', id: workOrderId });

/**
 * Adds a photo of the signed paper, while the company keeps them and once the permission itself is
 * recorded. The same photo sent again answers alike.
 */
export async function addSignedCopy(
  deps: SignedCopyDeps,
  actor: Actor | null,
  workOrderId: string,
  upload: {
    readonly photoId: string;
    readonly declaredType: string | null;
    readonly bytes: Uint8Array;
  },
): Promise<Result<{ readonly id: string; readonly replayed: boolean }>> {
  const found = await managedOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, actor: editor } = found.value;
  if (!(await currentChoices(deps.choices)).signedPaperPhotos)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  if ((await deps.firePermissions.get(order.id)) === null)
    return fail({ kind: 'conflict', reason: 'no-fire-permission' });
  const read = readPhoto(upload.bytes, upload.declaredType);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const file = { id: upload.photoId, bytes: upload.bytes, contentType: read.fields };
  const stored = await storeAttached(
    deps,
    ownerOf(order.id),
    editor.userId,
    file,
    PHOTOS_PER_PERMISSION,
  );
  return stored.ok ? ok({ id: upload.photoId, replayed: stored.value.replayed }) : stored;
}

/** For the same people as the permission; for nobody while the choice is off. */
export async function openSignedCopy(
  deps: SignedCopyDeps,
  actor: Actor | null,
  workOrderId: string,
  photoId: string,
): Promise<Result<OpenedFile>> {
  const found = await managedOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  if (!(await currentChoices(deps.choices)).signedPaperPhotos) return fail({ kind: 'not-found' });
  return readAttached(deps, ownerOf(found.value.order.id), photoId);
}

/** Also while the choice is off and without the key, so what was stored can always go. */
export async function removeSignedCopy(
  deps: SignedCopyDeps,
  actor: Actor | null,
  workOrderId: string,
  photoId: string,
): Promise<Result<{ readonly removed: true }>> {
  const found = await managedOrder(deps, actor, workOrderId);
  if (!found.ok) return found;
  const { order, actor: editor } = found.value;
  return removeAttached(deps, ownerOf(order.id), photoId, editor.userId);
}
