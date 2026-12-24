/**
 * Hazardous products with their safety data sheets, per site (BC49, ADR 0114). Administrators keep
 * the list and say where a product is used; a supervisor reads the products of a site they
 * supervise today; a worker reads those of the sites they are assigned to today, only while the
 * company switched that on. Anyone else's id is not-found. No exposure and no health data, and
 * nothing is refused because a sheet or a training is missing.
 */
import {
  PRODUCTS_MAX,
  PRODUCTS_PER_SITE,
  SHEET_MAX_BYTES,
  isPdf,
  readProduct,
  sameProductFields,
  type Diisocyanates,
  type HazardousProduct,
} from '../domain/hazardous-products';
import type { LocalDate } from '../domain/dates';
import { DEFAULT_PHOTO_POLICY, exceedsBudget } from '../domain/photos';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { newObjectKey } from './object-keys';
import type { PhotoDeps } from './photos';
import type { StoredObject } from './ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';

export interface StoredSheet {
  readonly objectKey: string;
  readonly sizeBytes: number;
  /** False while the file itself never finished storing. */
  readonly stored: boolean;
}

/** A product on a site, as the site's page and the ready-to-start check read it. */
export interface SiteProduct extends HazardousProduct {
  readonly worksiteId: string;
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  /** The day of the delivery it was recognised in, if one was named. */
  readonly deliveredOn: LocalDate | null;
  /** False once the work order it was linked to is accepted: the sheet stays, the notes stop. */
  readonly inUse: boolean;
  /** When its PDF was stored, null without one: a phone that keeps the file knows it changed. */
  readonly fileStoredAt: string | null;
}

/** A recorded delivery at a site, for the office to recognise a product in. */
export interface SiteDelivery {
  readonly id: string;
  readonly deliveredOn: LocalDate;
  readonly supplierName: string;
  readonly items: readonly string[];
}

export interface HazardousProductStore {
  /** By name. */
  list(): Promise<HazardousProduct[]>;
  get(id: string): Promise<HazardousProduct | null>;
  add(product: HazardousProduct, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  update(
    product: HazardousProduct,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  sheet(id: string): Promise<StoredSheet | null>;
  /** Names the file's key and size before it is written, not readable yet. */
  reserveSheet(id: string, objectKey: string, sizeBytes: number): Promise<boolean>;
  markSheetStored(id: string, objectKey: string, actorId: string, at: string): Promise<void>;
  /** By site and name. */
  forSites(worksiteIds: readonly string[]): Promise<SiteProduct[]>;
  /** Links a product, or changes its link; 'full' above the number a site may hold. */
  link(
    link: {
      readonly productId: string;
      readonly worksiteId: string;
      readonly workOrderId: string | null;
      readonly deliveryId: string | null;
    },
    max: number,
    actorId: string,
    at: string,
  ): Promise<'linked' | 'full'>;
  unlink(productId: string, worksiteId: string, actorId: string, at: string): Promise<boolean>;
  /** The latest recorded deliveries at a site, newest first. */
  deliveries(worksiteId: string, limit: number): Promise<SiteDelivery[]>;
  deliveryAt(id: string, worksiteId: string): Promise<boolean>;
}

export interface HazardousProductDeps extends PhotoDeps {
  readonly products: HazardousProductStore;
  readonly choices: CompanyChoicesStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const nowOf = (deps: HazardousProductDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

export async function listProducts(
  deps: HazardousProductDeps,
  actor: Actor | null,
): Promise<Result<{ readonly products: HazardousProduct[] }>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok({ products: await deps.products.list() }) : allowed;
}

/** Adds a product. The browser chooses the id, so a repeated request returns the same one. */
export async function addProduct(
  deps: HazardousProductDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly product: HazardousProduct; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readProduct(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.products.get(id);
  if (existing !== null)
    return sameProductFields(existing, read.fields)
      ? ok({ product: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.products.list()).length >= PRODUCTS_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const product: HazardousProduct = { id, ...read.fields, hasFile: false, version: 1 };
  return (await deps.products.add(product, allowed.value.userId, nowOf(deps))) === 'added'
    ? ok({ product, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

export async function updateProduct(
  deps: HazardousProductDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<HazardousProduct>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.products.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readProduct(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  // A retried save that already arrived changes nothing.
  if (sameProductFields(current, read.fields)) return ok(current);
  const product: HazardousProduct = { ...current, ...read.fields, version: version + 1 };
  return (await deps.products.update(product, version, allowed.value.userId, nowOf(deps)))
    ? ok(product)
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes a product with its links and file; the audit keeps that it was there. */
export async function removeProduct(
  deps: HazardousProductDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(id)) return fail({ kind: 'not-found' });
  // The file goes first, so a failure leaves the row that names it.
  const sheet = await deps.products.sheet(id);
  if (sheet !== null) await deps.objects.delete(sheet.objectKey);
  return (await deps.products.remove(id, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** Stores the sheet as a PDF, or replaces the one there. */
export async function storeSheet(
  deps: HazardousProductDeps,
  actor: Actor | null,
  id: string,
  bytes: Uint8Array,
): Promise<Result<HazardousProduct>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const product = UUID.test(id) ? await deps.products.get(id) : null;
  if (product === null) return fail({ kind: 'not-found' });
  if (bytes.byteLength === 0 || bytes.byteLength > SHEET_MAX_BYTES)
    return fail({ kind: 'invalid', field: 'file', reason: 'size' });
  if (!isPdf(bytes)) return fail({ kind: 'invalid', field: 'file', reason: 'type' });
  const [usage, policy, previous] = await Promise.all([
    deps.photos.usage(),
    deps.photos.getPolicy(),
    deps.products.sheet(id),
  ]);
  const added = bytes.byteLength - (previous?.sizeBytes ?? 0);
  if (exceedsBudget(usage.bytes, added, policy ?? DEFAULT_PHOTO_POLICY))
    return fail({ kind: 'conflict', reason: 'storage-budget' });
  // One file per product, always under the same key: a replacement leaves nothing behind.
  const objectKey = previous?.objectKey ?? newObjectKey('product-sheets', () => deps.random.uuid());
  if (!(await deps.products.reserveSheet(id, objectKey, bytes.byteLength)))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  await deps.objects.put(objectKey, bytes, { contentType: 'application/pdf' });
  await deps.products.markSheetStored(id, objectKey, allowed.value.userId, nowOf(deps));
  return ok({ ...product, hasFile: true });
}

/** The sites whose sheets the reader may open today; null for an administrator, who sees all. */
async function readableSites(
  deps: HazardousProductDeps,
  actor: Actor,
): Promise<readonly string[] | null> {
  if (hasPermission(actor.role, 'sites:manage')) return null;
  const date = await today(deps);
  const [supervised, assigned] = await Promise.all([
    hasPermission(actor.role, 'sites:read-supervised')
      ? deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor')
      : [],
    (await currentChoices(deps.choices)).workerProductSheets
      ? deps.store.worksiteIdsForUser(actor.userId, date)
      : [],
  ]);
  return [...new Set([...supervised, ...assigned])];
}

export async function readSheet(
  deps: HazardousProductDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly sizeBytes: number; readonly object: StoredObject }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const sheet = UUID.test(id) ? await deps.products.sheet(id) : null;
  if (sheet?.stored !== true) return fail({ kind: 'not-found' });
  const sites = await readableSites(deps, actor);
  if (sites !== null && !(await deps.products.forSites(sites)).some((each) => each.id === id))
    return fail({ kind: 'not-found' });
  const object = await deps.objects.get(sheet.objectKey);
  return object === null ? fail({ kind: 'not-found' }) : ok({ sizeBytes: sheet.sizeBytes, object });
}

export interface SiteProducts {
  readonly products: readonly SiteProduct[];
  /** Administrators only: what arrived lately, to recognise a product in. */
  readonly deliveries?: readonly SiteDelivery[];
}

const DELIVERIES_SHOWN = 20;

/** A site's products, for an administrator or a supervisor of the site today. */
export async function readSiteProducts(
  deps: HazardousProductDeps,
  actor: Actor | null,
  worksiteId: string,
): Promise<Result<SiteProducts>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(
      actor.userId,
      await today(deps),
      'supervisor',
    );
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  const [products, deliveries] = await Promise.all([
    deps.products.forSites([worksiteId]),
    admin ? deps.products.deliveries(worksiteId, DELIVERIES_SHOWN) : null,
  ]);
  return ok({ products, ...(deliveries === null ? {} : { deliveries }) });
}

/** Says that a product is used on a site, or for one work order there; the same again is fine. */
export async function linkProduct(
  deps: HazardousProductDeps,
  actor: Actor | null,
  worksiteId: string,
  productId: string,
  raw: unknown,
): Promise<Result<SiteProducts>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [site, product] = await Promise.all([
    UUID.test(worksiteId) ? deps.store.getWorksite(worksiteId) : null,
    UUID.test(productId) ? deps.products.get(productId) : null,
  ]);
  if (site === null || product === null) return fail({ kind: 'not-found' });
  if (site.state !== 'active') return fail({ kind: 'conflict', reason: 'site-archived' });
  const body = asBody(raw);
  const workOrderId = body['workOrderId'] ?? null;
  if (workOrderId !== null) {
    const order =
      typeof workOrderId === 'string' && UUID.test(workOrderId)
        ? await deps.workOrders.get(workOrderId)
        : null;
    if (order?.worksiteId !== worksiteId)
      return fail({ kind: 'invalid', field: 'workOrderId', reason: 'unknown' });
  }
  const deliveryId = body['deliveryId'] ?? null;
  if (
    deliveryId !== null &&
    (typeof deliveryId !== 'string' ||
      !UUID.test(deliveryId) ||
      !(await deps.products.deliveryAt(deliveryId, worksiteId)))
  )
    return fail({ kind: 'invalid', field: 'deliveryId', reason: 'unknown' });
  const linked = await deps.products.link(
    {
      productId,
      worksiteId,
      workOrderId: workOrderId as string | null,
      deliveryId: deliveryId,
    },
    PRODUCTS_PER_SITE,
    allowed.value.userId,
    nowOf(deps),
  );
  return linked === 'full'
    ? fail({ kind: 'conflict', reason: 'too-many-records' })
    : readSiteProducts(deps, actor, worksiteId);
}

export async function unlinkProduct(
  deps: HazardousProductDeps,
  actor: Actor | null,
  worksiteId: string,
  productId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(worksiteId) &&
    UUID.test(productId) &&
    (await deps.products.unlink(productId, worksiteId, allowed.value.userId, nowOf(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/** What a worker's phone shows of a product: the sheet and how to reach it. */
export interface MyProductSheet {
  readonly id: string;
  readonly name: string;
  readonly worksiteLabel: string;
  readonly sheetUrl: string | null;
  readonly sheetOn: LocalDate | null;
  readonly sheetLanguage: string | null;
  readonly hasFile: boolean;
  /** When the PDF was stored: a phone that keeps it for use without a signal fetches it again. */
  readonly fileStoredAt: string | null;
}

/** The sheets for the sites the reader is assigned to today; none while the choice is off. */
export async function readMyProductSheets(
  deps: HazardousProductDeps,
  actor: Actor | null,
): Promise<Result<{ readonly enabled: boolean; readonly products: MyProductSheet[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  if (!(await currentChoices(deps.choices)).workerProductSheets)
    return ok({ enabled: false, products: [] });
  const siteIds = await deps.store.worksiteIdsForUser(actor.userId, await today(deps));
  if (siteIds.length === 0) return ok({ enabled: true, products: [] });
  const [sites, products] = await Promise.all([
    deps.store.listWorksites(siteIds),
    deps.products.forSites(siteIds),
  ]);
  const labels = new Map(sites.map((site) => [site.id, site.label]));
  return ok({
    enabled: true,
    products: products.map((product) => ({
      id: product.id,
      name: product.name,
      worksiteLabel: labels.get(product.worksiteId) ?? '',
      sheetUrl: product.sheetUrl,
      sheetOn: product.sheetOn,
      sheetLanguage: product.sheetLanguage,
      hasFile: product.hasFile,
      fileStoredAt: product.fileStoredAt,
    })),
  });
}

/** What the ready-to-start check reads: products in use that contain diisocyanates, or may. */
export interface ReadyProduct {
  readonly worksiteId: string;
  readonly name: string;
  readonly diisocyanates: Exclude<Diisocyanates, 'no'>;
}

export async function readyProducts(
  products: HazardousProductStore,
  worksiteIds: readonly string[],
): Promise<ReadyProduct[]> {
  if (worksiteIds.length === 0) return [];
  return (await products.forSites(worksiteIds)).flatMap((product) =>
    product.inUse && product.diisocyanates !== 'no'
      ? [
          {
            worksiteId: product.worksiteId,
            name: product.name,
            diisocyanates: product.diisocyanates,
          },
        ]
      : [],
  );
}
