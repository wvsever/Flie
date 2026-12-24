/**
 * Waste removals per site (BC52, ADR 0115), while the company choice `wasteRegister` is on. An
 * administrator, for every site, or a supervisor of the site today records what left, corrects a
 * line and adds the photo of its receipt; workers are refused. Invoices are for administrators
 * only: a supervisor is never sent one, and a supervisor's change keeps the link that is there.
 * While the choice is off nothing is listed, added or changed; what is there stays under the same
 * retention. Flie makes no official form and sends nothing.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import {
  DEFAULT_PHOTO_POLICY,
  exceedsBudget,
  isPhotoType,
  PHOTO_MAX_BYTES,
  sniffPhotoType,
  type PhotoType,
} from '../domain/photos';
import { recordCutoffs } from '../domain/retention';
import { hasPermission } from '../domain/roles';
import {
  REMOVAL_MIN_YEARS,
  REMOVALS_PER_SITE,
  readWasteRemoval,
  sameRemovalFields,
  type WasteRemoval,
} from '../domain/waste-removals';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoDeps } from './photos';
import type { ObjectStore, StoredObject } from './ports';
import type { RetentionStore } from './retention-ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';

/** A received invoice marked as one for a site's waste: what it is, never an amount. */
export interface WasteInvoice {
  readonly id: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly supplierName: string;
  readonly number: string;
  readonly issuedOn: LocalDate;
}

export interface StoredReceiptPhoto {
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly stored: boolean;
}

export interface WasteRemovalStore {
  /** Latest removal first. */
  list(worksiteId: string): Promise<WasteRemoval[]>;
  get(id: string): Promise<WasteRemoval | null>;
  add(
    removal: WasteRemoval,
    max: number,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'full'>;
  /** False when the stored version no longer matches. */
  update(
    removal: WasteRemoval,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  photo(id: string): Promise<StoredReceiptPhoto | null>;
  /** Names the photo's key, type and size before it is written, not readable yet. */
  reservePhoto(
    id: string,
    objectKey: string,
    contentType: PhotoType,
    sizeBytes: number,
  ): Promise<boolean>;
  markPhotoStored(id: string, objectKey: string, actorId: string, at: string): Promise<void>;
  invoices(worksiteId: string): Promise<WasteInvoice[]>;
  /** False when no such invoice was received. */
  linkInvoice(worksiteId: string, invoiceId: string, actorId: string, at: string): Promise<boolean>;
  /** Also takes the invoice off the site's removals. */
  unlinkInvoice(
    worksiteId: string,
    invoiceId: string,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  /** Lines from before a day, oldest first, with their photo's key. */
  before(
    day: LocalDate,
    limit: number,
  ): Promise<{ readonly id: string; readonly objectKey: string | null }[]>;
  deleteOld(ids: readonly string[]): Promise<void>;
}

export interface WasteRemovalDeps extends PhotoDeps {
  readonly waste: WasteRemovalStore;
  readonly choices: CompanyChoicesStore;
}

export interface SiteWaste {
  readonly enabled: boolean;
  readonly removals: readonly WasteRemoval[];
  /** Administrators only. */
  readonly invoices?: readonly WasteInvoice[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const nowOf = (deps: WasteRemovalDeps): string => new Date(deps.clock.now()).toISOString();
const isAdmin = (actor: Actor): boolean => hasPermission(actor.role, 'sites:manage');

/** A supervisor reads a line without the invoice the office linked. */
const viewFor = (actor: Actor, removal: WasteRemoval): WasteRemoval =>
  isAdmin(actor) ? removal : { ...removal, supplierInvoiceId: null };

/** Whether the site exists and the reader is its supervisor today or an administrator. */
async function siteFor(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<{ readonly actor: Actor; readonly active: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!isAdmin(actor) && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (
    !isAdmin(actor) &&
    !(await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor')).includes(
      worksiteId,
    )
  )
    return fail({ kind: 'not-found' });
  return ok({ actor, active: site.state === 'active' });
}

const switchedOn = async (deps: WasteRemovalDeps): Promise<boolean> =>
  (await currentChoices(deps.choices)).wasteRegister;

/** A line the reader may change, while the register is on. */
async function removalFor(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly actor: Actor; readonly removal: WasteRemoval }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!isAdmin(actor) && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const removal = UUID.test(id) ? await deps.waste.get(id) : null;
  if (removal === null) return fail({ kind: 'not-found' });
  const site = await siteFor(deps, actor, removal.worksiteId);
  if (!site.ok) return site;
  return (await switchedOn(deps))
    ? ok({ actor, removal })
    : fail({ kind: 'conflict', reason: 'switched-off' });
}

export async function readSiteWaste(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteWaste>> {
  const site = await siteFor(deps, actor, worksiteId);
  if (!site.ok) return site;
  if (!(await switchedOn(deps))) return ok({ enabled: false, removals: [] });
  const admin = isAdmin(site.value.actor);
  const [removals, invoices] = await Promise.all([
    deps.waste.list(worksiteId),
    admin ? deps.waste.invoices(worksiteId) : null,
  ]);
  return ok({
    enabled: true,
    removals: removals.map((removal) => viewFor(site.value.actor, removal)),
    ...(invoices === null ? {} : { invoices }),
  });
}

const invoiceKnown = async (
  deps: WasteRemovalDeps,
  worksiteId: string,
  invoiceId: string | null,
): Promise<boolean> =>
  invoiceId === null || (await deps.waste.invoices(worksiteId)).some(({ id }) => id === invoiceId);

/** Adds a line. The browser chooses the id, so a repeated request returns the same one. */
export async function addWasteRemoval(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<{ readonly removal: WasteRemoval; readonly replayed: boolean }>> {
  const site = await siteFor(deps, actor, worksiteId);
  if (!site.ok) return site;
  const by = site.value.actor;
  if (!(await switchedOn(deps))) return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readWasteRemoval(
    isAdmin(by) ? body : { ...body, supplierInvoiceId: null },
    await today(deps),
  );
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const replay = async (): Promise<Result<{ removal: WasteRemoval; replayed: boolean }> | null> => {
    const existing = await deps.waste.get(id);
    if (existing === null) return null;
    return existing.worksiteId === worksiteId &&
      sameRemovalFields(viewFor(by, existing), read.fields)
      ? ok({ removal: viewFor(by, existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;
  if (!site.value.active) return fail({ kind: 'conflict', reason: 'site-archived' });
  if (!(await invoiceKnown(deps, worksiteId, read.fields.supplierInvoiceId)))
    return fail({ kind: 'invalid', field: 'supplierInvoiceId', reason: 'unknown' });
  const removal: WasteRemoval = { id, worksiteId, ...read.fields, hasPhoto: false, version: 1 };
  const added = await deps.waste.add(removal, REMOVALS_PER_SITE, by.userId, nowOf(deps));
  if (added === 'full') return fail({ kind: 'conflict', reason: 'too-many-records' });
  return added === 'added'
    ? ok({ removal, replayed: false })
    : ((await replay()) ?? fail({ kind: 'conflict', reason: 'mutation-reused' }));
}

/** Corrects a line or fills in what came later, also once the site is archived. */
export async function updateWasteRemoval(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<WasteRemoval>> {
  const found = await removalFor(deps, actor, id);
  if (!found.ok) return found;
  const { actor: by, removal: current } = found.value;
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readWasteRemoval(
    isAdmin(by) ? body : { ...body, supplierInvoiceId: current.supplierInvoiceId },
    await today(deps),
  );
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A retried save that already arrived changes nothing.
  if (sameRemovalFields(current, read.fields)) return ok(viewFor(by, current));
  if (isAdmin(by) && !(await invoiceKnown(deps, current.worksiteId, read.fields.supplierInvoiceId)))
    return fail({ kind: 'invalid', field: 'supplierInvoiceId', reason: 'unknown' });
  const removal: WasteRemoval = { ...current, ...read.fields, version: version + 1 };
  return (await deps.waste.update(removal, version, by.userId, nowOf(deps)))
    ? ok(viewFor(by, removal))
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes a line recorded by mistake, with its photo; administrators, also while switched off. */
export async function removeWasteRemoval(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!isAdmin(actor)) return fail({ kind: 'forbidden' });
  if (!UUID.test(id)) return fail({ kind: 'not-found' });
  // The photo goes first, so a failure leaves the line that names it.
  const photo = await deps.waste.photo(id);
  if (photo !== null) await deps.objects.delete(photo.objectKey);
  return (await deps.waste.remove(id, actor.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Stores the photo of the receipt, or replaces the one there. */
export async function storeReceiptPhoto(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  id: string,
  declaredType: string | null,
  bytes: Uint8Array,
): Promise<Result<WasteRemoval>> {
  const found = await removalFor(deps, actor, id);
  if (!found.ok) return found;
  const { actor: by, removal } = found.value;
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'image', reason: 'size' });
  const type = sniffPhotoType(bytes);
  if (type === null || !isPhotoType(declaredType) || declaredType !== type)
    return fail({ kind: 'invalid', field: 'image', reason: 'type' });
  const [usage, policy, previous] = await Promise.all([
    deps.photos.usage(),
    deps.photos.getPolicy(),
    deps.waste.photo(id),
  ]);
  const added = bytes.byteLength - (previous?.sizeBytes ?? 0);
  if (exceedsBudget(usage.bytes, added, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });
  // One photo per line, always under the same key: a replacement leaves nothing behind.
  const objectKey = previous?.objectKey ?? newObjectKey('waste-receipts', () => deps.random.uuid());
  if (!(await deps.waste.reservePhoto(id, objectKey, type, bytes.byteLength)))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  await deps.objects.put(objectKey, bytes, { contentType: type });
  await deps.waste.markPhotoStored(id, objectKey, by.userId, nowOf(deps));
  return ok(viewFor(by, { ...removal, hasPhoto: true }));
}

export async function readReceiptPhoto(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  id: string,
): Promise<
  Result<{
    readonly contentType: string;
    readonly sizeBytes: number;
    readonly object: StoredObject;
  }>
> {
  const found = await removalFor(deps, actor, id);
  if (!found.ok) return found;
  const photo = await deps.waste.photo(id);
  const object = photo?.stored === true ? await deps.objects.get(photo.objectKey) : null;
  return photo === null || object === null
    ? fail({ kind: 'not-found' })
    : ok({ contentType: photo.contentType, sizeBytes: photo.sizeBytes, object });
}

/** Marks a received invoice as one for this site's waste, or takes that back. */
export async function setWasteInvoice(
  deps: WasteRemovalDeps,
  actor: Actor | null,
  worksiteId: string,
  invoiceId: string,
  linked: boolean,
): Promise<Result<SiteWaste>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!isAdmin(actor)) return fail({ kind: 'forbidden' });
  const site = await siteFor(deps, actor, worksiteId);
  if (!site.ok) return site;
  if (!(await switchedOn(deps))) return fail({ kind: 'conflict', reason: 'switched-off' });
  if (!UUID.test(invoiceId)) return fail({ kind: 'not-found' });
  const change = [worksiteId, invoiceId, actor.userId, nowOf(deps)] as const;
  const changed = linked
    ? await deps.waste.linkInvoice(...change)
    : await deps.waste.unlinkInvoice(...change);
  if (!changed) return fail({ kind: 'not-found' });
  return readSiteWaste(deps, actor, worksiteId);
}

export interface WasteMaintenanceDeps {
  readonly waste: Pick<WasteRemovalStore, 'before' | 'deleteOld'>;
  readonly retention: Pick<RetentionStore, 'getPolicy'>;
  readonly objects: ObjectStore;
  readonly companyTimeZone: () => Promise<string>;
}

const yearsBefore = (day: LocalDate, years: number): LocalDate => {
  const [year = 0, month = 1, date = 1] = day.split('-').map(Number);
  // 29 February counts as 28 February in a year without one, which keeps a line a day longer.
  const last = new Date(Date.UTC(year - years, month, 0)).getUTCDate();
  return new Date(Date.UTC(year - years, month - 1, Math.min(date, last)))
    .toISOString()
    .slice(0, 10);
};

/**
 * The daily run: lines older than the company's period for ended records, and never younger than
 * REMOVAL_MIN_YEARS, go with their photos, also while the choice is off. Without a period nothing
 * goes. Photos go first, so a failure leaves the lines for the next run.
 */
export async function wasteMaintenance(
  deps: WasteMaintenanceDeps,
  now: string,
  maxPerRun = 50,
): Promise<number> {
  const { endedRecordYears } = await deps.retention.getPolicy();
  if (endedRecordYears === null) return 0;
  const day = localDateIn(new Date(now), await deps.companyTimeZone());
  const { ended } = recordCutoffs(day, {
    planYears: null,
    workOrderYears: null,
    auditYears: null,
    endedRecordYears,
    officialSubmissionYears: null,
    mileageYears: null,
  });
  if (ended === null) return 0;
  const floor = yearsBefore(day, REMOVAL_MIN_YEARS);
  const due = await deps.waste.before(ended < floor ? ended : floor, maxPerRun);
  for (const line of due) if (line.objectKey !== null) await deps.objects.delete(line.objectKey);
  if (due.length > 0) await deps.waste.deleteOld(due.map((line) => line.id));
  return due.length;
}
