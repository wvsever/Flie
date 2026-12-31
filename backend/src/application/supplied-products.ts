/**
 * A product the company supplied, inside a complaint file (BC95, ADR 0220). For administrators,
 * while the company choice `afterSales` is on. The facts are stored encrypted (ADR 0153), and
 * nothing is kept readable when the installation has no key. Removing always works. The browser
 * works out the days; Flie never says that the guarantee applies, and sends nobody anything.
 */
import type { AfterSalesFields } from '../domain/after-sales';
import type { LocalDate } from '../domain/dates';
import type { MaterialUnit } from '../domain/materials';
import { UUID } from '../domain/record-fields';
import { readSuppliedProduct, type SuppliedProductFields } from '../domain/supplied-products';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, openRecord, type RecordSealer } from './sealed-records';
import { today, type SiteDeps } from './sites';

/** Binds the sealed text to its table and column. */
export const SUPPLIED_PRODUCT_SCOPE = 'supplied_products.sealed';

export interface SuppliedProduct extends SuppliedProductFields {
  readonly version: number;
}
export interface SealedProduct {
  readonly sealed: string;
  readonly version: number;
}

/** What Flie already holds for the file's site, for the office to choose from. */
export interface ProductSuggestions {
  readonly orders: readonly {
    readonly id: string;
    readonly supplier: string;
    readonly reference: string | null;
    readonly orderedOn: LocalDate;
    readonly items: string;
    readonly deliveryNote: string | null;
  }[];
  readonly devices: readonly {
    readonly id: string;
    readonly name: string;
    readonly serial: string | null;
  }[];
  /** Booked on the file's own work order and not undone, with what an order last paid for it. */
  readonly materials: readonly {
    readonly id: string;
    readonly item: string;
    readonly quantityThousandths: number;
    readonly unit: MaterialUnit;
    /** Per unit, without VAT; null when no order in Flie names the same item, unit and a price. */
    readonly priceCents: number | null;
  }[];
}

export interface SuppliedProductStore {
  get(fileId: string): Promise<SealedProduct | null>;
  /** Null for a file without a site, or without a work order. */
  suggestions(worksiteId: string | null, workOrderId: string | null): Promise<ProductSuggestions>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(fileId: string, value: SealedProduct, actorId: string, at: string): Promise<boolean>;
  remove(fileId: string, actorId: string, at: string): Promise<boolean>;
}

export interface SuppliedProductDeps extends SiteDeps {
  readonly products: SuppliedProductStore;
  readonly files: { get(id: string): Promise<AfterSalesFields | null> };
  readonly choices: CompanyChoicesStore;
  readonly sealer: RecordSealer | null;
}

export interface SuppliedProductPage {
  readonly enabled: boolean;
  /** Whether something is stored; also told while the choice is off, so it can be removed. */
  readonly recorded: boolean;
  readonly reportedOn?: LocalDate;
  readonly supplier?: string | null;
  readonly supplierReference?: string | null;
  readonly description?: string;
  readonly product?: SuppliedProduct | null;
  readonly suggestions?: ProductSuggestions;
}

const known = async (
  deps: SuppliedProductDeps,
  fileId: string,
): Promise<AfterSalesFields | null> => (UUID.test(fileId) ? deps.files.get(fileId) : null);

const opened = async (
  sealer: RecordSealer,
  fileId: string,
  stored: SealedProduct,
): Promise<SuppliedProduct> => ({
  ...(await openRecord<SuppliedProductFields>(
    sealer,
    SUPPLIED_PRODUCT_SCOPE,
    fileId,
    stored.sealed,
  )),
  version: stored.version,
});

export async function getSuppliedProduct(
  deps: SuppliedProductDeps,
  actor: Actor | null,
  fileId: string,
): Promise<Result<SuppliedProductPage>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const file = await known(deps, fileId);
  if (file === null) return fail({ kind: 'not-found' });
  const [stored, choices] = await Promise.all([
    deps.products.get(fileId),
    currentChoices(deps.choices),
  ]);
  const recorded = stored !== null;
  if (!choices.afterSales) return ok({ enabled: false, recorded });
  if (deps.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const [product, suggestions] = await Promise.all([
    stored === null ? null : opened(deps.sealer, fileId, stored),
    deps.products.suggestions(file.worksiteId, file.workOrderId),
  ]);
  const { reportedOn, supplier, supplierReference, description } = file;
  return ok({
    enabled: true,
    recorded,
    reportedOn,
    supplier,
    supplierReference,
    description,
    product,
    suggestions,
  });
}

/** Saves the facts against the version read; version 0 records them for the first time. */
export async function saveSuppliedProduct(
  deps: SuppliedProductDeps,
  actor: Actor | null,
  fileId: string,
  raw: unknown,
): Promise<Result<{ readonly product: SuppliedProduct }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const file = await known(deps, fileId);
  if (file === null) return fail({ kind: 'not-found' });
  if (!(await currentChoices(deps.choices)).afterSales)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  if (deps.sealer === null) return fail({ kind: 'unavailable', reason: NO_RECORD_KEY });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readSuppliedProduct(body, await today(deps), file.reportedOn);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = await deps.products.get(fileId);
  if (stored !== null) {
    const current = await opened(deps.sealer, fileId, stored);
    // The same request again changes nothing.
    if (
      JSON.stringify({ ...read.fields, version: 0 }) === JSON.stringify({ ...current, version: 0 })
    )
      return ok({ product: current });
  }
  const sealed = await deps.sealer.seal(SUPPLIED_PRODUCT_SCOPE, fileId, read.fields);
  const next = version + 1;
  return (await deps.products.save(
    fileId,
    { sealed, version: next },
    allowed.value.userId,
    new Date(deps.clock.now()).toISOString(),
  ))
    ? ok({ product: { ...read.fields, version: next } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Works without the key and while the choice is off. */
export async function removeSuppliedProduct(
  deps: SuppliedProductDeps,
  actor: Actor | null,
  fileId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(fileId) && (await deps.products.remove(fileId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
