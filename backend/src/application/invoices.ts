/**
 * Invoices and credit notes to customers (B3, ADR 0068), for administrators only; anyone else
 * gets 404 and learns nothing, not even that the feature exists. The browser lays out, totals
 * and exports for the person; the server keeps what must be trusted: it recomputes every net
 * and total, bills each source once, gives a number once when an invoice is issued, checks
 * versions and recognises repeated requests. Nothing is sent to a customer or a service.
 */
import { isLocalDate, localDateIn } from '../domain/dates';
import {
  dueOn,
  hoursFromMinutes,
  invoiceTotals,
  lineNet,
  MAX_LINES,
  readAmount,
  readBlock,
  readDescription,
  readPaymentTerm,
  readQuantity,
  readShare,
  readText,
  readUnit,
  readUnitPrice,
  shareOf,
  weekKey,
  withinLimit,
  type LineKind,
  type Read,
} from '../domain/invoices';
import { fitsRate, readVatChoices } from '../domain/invoice-vat';
import { hasPermission } from '../domain/roles';
import type { TaxCode } from '../domain/tax-codes';
import { isWeekStart } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import type {
  BillableSources,
  Cap,
  EarlierDocument,
  VatBefore,
  Invoice,
  InvoiceLine,
  InvoiceLineView,
  InvoiceOrigin,
  InvoiceSettings,
  InvoiceStore,
  InvoiceSummary,
  RegisterEntry,
  VatConfirmation,
} from './invoice-ports';
import { fail, ok, type Result } from './result';
import type { SiteDeps } from './sites';
import type { TaxCodeStore } from './tax-codes';

export interface InvoiceDeps extends SiteDeps {
  readonly invoices: InvoiceStore;
  readonly taxCodes: Pick<TaxCodeStore, 'list' | 'get'>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const invalid = (problem: { field: string; reason: string }): Result<never> =>
  fail({ kind: 'invalid', field: problem.field, reason: problem.reason });
const versionOf = (body: Body): number | null =>
  typeof body['version'] === 'number' && Number.isSafeInteger(body['version'])
    ? body['version']
    : null;
const idOf = (value: unknown): string | null =>
  typeof value === 'string' && UUID.test(value) ? value : null;

/** Administrators only. Anyone else learns nothing, not even that invoices exist. */
function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'invoices:manage') ? ok(actor) : fail({ kind: 'not-found' });
}

export interface InvoiceOverview {
  readonly invoices: InvoiceSummary[];
  readonly taxCodes: TaxCode[];
  readonly settings: InvoiceSettings | null;
}

/** Every invoice and credit note, the company's tax codes and the seller details. */
export async function listInvoices(
  deps: InvoiceDeps,
  actor: Actor | null,
): Promise<Result<InvoiceOverview>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [invoices, taxCodes, settings] = await Promise.all([
    deps.invoices.list(),
    deps.taxCodes.list(),
    deps.invoices.settings(),
  ]);
  return ok({ invoices, taxCodes, settings });
}

/** Documents per answer of the register; the browser asks on until `next` is null. */
export const REGISTER_PAGE = 500;

/**
 * The register of one kind of issued document for a year, in the order of its numbers (BC10): for
 * credit notes, what royal decree no. 4, art. 4 asks a company to be able to show.
 */
export async function readRegister(
  deps: InvoiceDeps,
  actor: Actor | null,
  query: URLSearchParams,
): Promise<Result<{ readonly entries: RegisterEntry[]; readonly next: number | null }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const kind = query.get('kind');
  if (kind !== 'invoice' && kind !== 'credit-note')
    return invalid({ field: 'kind', reason: 'unknown' });
  const year = query.get('year') ?? '';
  if (!/^2\d{3}$/.test(year)) return invalid({ field: 'year', reason: 'format' });
  const after = query.get('after') ?? '0';
  if (!/^\d{1,9}$/.test(after)) return invalid({ field: 'after', reason: 'format' });
  const found = await deps.invoices.register(kind, Number(year), Number(after), REGISTER_PAGE + 1);
  const entries = found.slice(0, REGISTER_PAGE);
  return ok({
    entries,
    next: found.length > REGISTER_PAGE ? (entries.at(-1)?.sequence ?? null) : null,
  });
}

export interface InvoiceDetail {
  readonly invoice: Invoice;
  readonly lines: InvoiceLineView[];
  readonly project: {
    readonly id: string;
    readonly label: string;
    readonly contractValueCents: number | null;
    /** Progress claimed on the project's other issued invoices not credited, before this one. */
    readonly previousProgressCents: number;
  };
  /** For a credit note: the invoice it corrects and that invoice's lines. */
  readonly credited: { readonly invoice: Invoice; readonly lines: InvoiceLineView[] } | null;
  /** For an invoice: the credit notes that correct it. */
  readonly creditNotes: { id: string; number: string | null; state: string }[];
  /**
   * For an invoice that claims progress: the project's earlier issued progress claims and the
   * credit notes that correct them, which it refers to (royal decree no. 1, art. 5, § 1, 11°).
   * Derived from issued documents, which never change, so it reads the same every time.
   */
  readonly earlierDocuments: EarlierDocument[];
  /** For a draft: what the last invoice of this project to the same customer shows about VAT. */
  readonly vatBefore: VatBefore | null;
}

/** One invoice with its lines, for the page, the printable view and the export. */
export async function readInvoice(
  deps: InvoiceDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<InvoiceDetail>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const invoice = UUID.test(id) ? await deps.invoices.get(id) : null;
  if (invoice === null) return fail({ kind: 'not-found' });
  return ok(await detail(deps, invoice));
}

async function detail(deps: InvoiceDeps, invoice: Invoice): Promise<InvoiceDetail> {
  const lines = await deps.invoices.lines(invoice.id);
  const claimsProgress =
    invoice.kind === 'invoice' && lines.some((line) => line.sourceKind === 'progress');
  const [project, previous, creditNotes, credited, earlierDocuments, vatBefore] = await Promise.all(
    [
      deps.invoices.project(invoice.projectId),
      deps.invoices.previousProgress(invoice.projectId, invoice.id, invoice.issuedAt),
      invoice.kind === 'invoice' ? deps.invoices.creditNotesOf(invoice.id) : Promise.resolve([]),
      invoice.creditsInvoiceId === null
        ? Promise.resolve(null)
        : deps.invoices.get(invoice.creditsInvoiceId),
      claimsProgress
        ? deps.invoices.earlierProgressDocuments(invoice.projectId, invoice.id, invoice.issuedAt)
        : Promise.resolve([]),
      // Only a draft still asks the questions it helps with.
      invoice.kind === 'invoice' && invoice.state === 'draft'
        ? deps.invoices.vatBefore(invoice.id)
        : Promise.resolve(null),
    ],
  );
  return {
    invoice,
    lines,
    project: {
      id: invoice.projectId,
      label: project?.label ?? '',
      contractValueCents: project?.contractValueCents ?? null,
      previousProgressCents: previous,
    },
    credited:
      credited === null
        ? null
        : { invoice: credited, lines: await deps.invoices.lines(credited.id) },
    creditNotes,
    earlierDocuments,
    vatBefore,
  };
}

/** What the project offers to bill: weeks, material, orders, quotation lines and progress. */
export async function readBillable(
  deps: InvoiceDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<BillableSources>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const project = UUID.test(projectId) ? await deps.invoices.project(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  return ok({ project, ...(await deps.invoices.billable(projectId)) });
}

interface Header {
  readonly billToName: string;
  readonly billToAddress: string;
  readonly billToVatNumber: string | null;
  readonly customerReference: string | null;
  readonly note: string | null;
  readonly paymentTermDays: number | null;
}

/** Reads the header fields present in the body over the current ones. */
function readHeader(body: Body, current: Header): Read<Header> {
  const pick = <T>(field: keyof Header, read: (raw: unknown) => Read<T>, fallback: T): Read<T> =>
    body[field] === undefined ? { ok: true, value: fallback } : read(body[field]);
  const name = pick(
    'billToName',
    (raw) => readText(raw, 'billToName', 120, true),
    current.billToName,
  );
  if (!name.ok) return name;
  const address = pick(
    'billToAddress',
    (raw) => readBlock(raw, 'billToAddress', 300),
    current.billToAddress,
  );
  if (!address.ok) return address;
  const vat = pick(
    'billToVatNumber',
    (raw) => readText(raw, 'billToVatNumber', 30, false),
    current.billToVatNumber,
  );
  if (!vat.ok) return vat;
  const reference = pick(
    'customerReference',
    (raw) => readText(raw, 'customerReference', 80, false),
    current.customerReference,
  );
  if (!reference.ok) return reference;
  const note = pick('note', (raw) => readBlock(raw, 'note', 1000), current.note);
  if (!note.ok) return note;
  const term = pick('paymentTermDays', readPaymentTerm, current.paymentTermDays);
  if (!term.ok) return term;
  return {
    ok: true,
    value: {
      billToName: name.value ?? '',
      billToAddress: address.value ?? '',
      billToVatNumber: vat.value,
      customerReference: reference.value,
      note: note.value,
      paymentTermDays: term.value,
    },
  };
}

const EMPTY_HEADER: Header = {
  billToName: '',
  billToAddress: '',
  billToVatNumber: null,
  customerReference: null,
  note: null,
  paymentTermDays: null,
};

const sameHeader = (a: Header, b: Header): boolean =>
  a.billToName === b.billToName &&
  a.billToAddress === b.billToAddress &&
  a.billToVatNumber === b.billToVatNumber &&
  a.customerReference === b.customerReference &&
  a.note === b.note &&
  a.paymentTermDays === b.paymentTermDays;

/** What the draft is started from; null when the request names nothing. */
function readOrigin(raw: unknown): Read<InvoiceOrigin | null> {
  if (raw === undefined || raw === null) return { ok: true, value: null };
  const body = asBody(raw);
  if (body['kind'] === 'project-stop') return { ok: true, value: { kind: 'project-stop' } };
  const { contractId, from, to } = body;
  const id = idOf(contractId);
  if (body['kind'] !== 'contract-period' || id === null)
    return { ok: false, field: 'origin', reason: 'unknown' };
  if (!isLocalDate(from) || !isLocalDate(to)) return { ok: false, field: 'origin', reason: 'date' };
  if (to < from) return { ok: false, field: 'origin', reason: 'order' };
  return { ok: true, value: { kind: 'contract-period', contractId: id, from, to } };
}

/**
 * Starts a draft invoice for a project, or a draft credit note for an issued invoice. A credit
 * note takes the invoice's project and customer; its own note and term may differ. An invoice may name the
 * contract period or the stopped job it was started from, which is then invoiced once (ADR 0173).
 */
export async function createInvoice(
  deps: InvoiceDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly invoice: Invoice; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = idOf(body['id']);
  if (id === null) return invalid({ field: 'id', reason: 'uuid' });
  const kind = body['kind'] ?? 'invoice';
  if (kind !== 'invoice' && kind !== 'credit-note')
    return invalid({ field: 'kind', reason: 'unknown-kind' });

  let base: Header = EMPTY_HEADER;
  let projectId: string;
  let creditsInvoiceId: string | null = null;
  if (kind === 'credit-note') {
    const creditedId = idOf(body['creditsInvoiceId']);
    if (creditedId === null) return invalid({ field: 'creditsInvoiceId', reason: 'required' });
    const credited = await deps.invoices.get(creditedId);
    if (credited === null) return fail({ kind: 'not-found' });
    if (credited.kind !== 'invoice') return fail({ kind: 'conflict', reason: 'not-an-invoice' });
    if (credited.state !== 'issued') return fail({ kind: 'conflict', reason: 'not-issued' });
    projectId = credited.projectId;
    creditsInvoiceId = credited.id;
    base = { ...credited, note: null };
  } else {
    const project = idOf(body['projectId']);
    if (project === null) return invalid({ field: 'projectId', reason: 'required' });
    projectId = project;
  }
  const header = readHeader(body, base);
  if (!header.ok) return invalid(header);
  if (header.value.billToName === '') return invalid({ field: 'billToName', reason: 'required' });

  const origin = readOrigin(kind === 'invoice' ? body['origin'] : null);
  if (!origin.ok) return invalid(origin);

  const replay = async (): Promise<Result<{ invoice: Invoice; replayed: boolean }> | null> => {
    const existing = await deps.invoices.get(id);
    if (existing === null) return null;
    return existing.kind === kind &&
      existing.projectId === projectId &&
      existing.creditsInvoiceId === creditsInvoiceId &&
      (existing.state === 'issued' || existing.version > 1 || sameHeader(existing, header.value))
      ? ok({ invoice: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  const replayed = await replay();
  if (replayed !== null) return replayed;
  if (kind === 'invoice' && (await deps.invoices.project(projectId)) === null)
    return fail({ kind: 'not-found' });
  if (origin.value !== null && !(await deps.invoices.hasOrigin(origin.value, projectId)))
    return invalid({ field: 'origin', reason: 'unknown' });

  const now = deps.clock.now();
  const invoice: Invoice = {
    id,
    kind,
    projectId,
    creditsInvoiceId,
    ...header.value,
    state: 'draft',
    number: null,
    issuedOn: null,
    dueOn: null,
    issuedAt: null,
    netCents: null,
    taxCents: null,
    grossCents: null,
    sellerName: null,
    sellerAddress: null,
    sellerVatNumber: null,
    sellerBankAccount: null,
    archiveUntil: null,
    version: 1,
    createdAt: now,
    updatedAt: now,
  };
  const outcome = await deps.invoices.create(allowed.value.userId, invoice, origin.value, now);
  if (outcome === 'already-billed') return fail({ kind: 'conflict', reason: 'already-billed' });
  if (outcome === 'duplicate')
    return (await replay()) ?? fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ invoice, replayed: false });
}

/** Looks up a draft for a change at the version read; a request already applied is a replay. */
async function draftAt(
  deps: InvoiceDeps,
  id: string,
  body: Body,
): Promise<Result<{ invoice: Invoice; version: number }>> {
  const invoice = UUID.test(id) ? await deps.invoices.get(id) : null;
  if (invoice === null) return fail({ kind: 'not-found' });
  const version = versionOf(body);
  if (version === null) return invalid({ field: 'version', reason: 'required' });
  return ok({ invoice, version });
}

/** Changes a draft's customer, reference, note or payment term, against the version read. */
export async function updateInvoice(
  deps: InvoiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Invoice>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const found = await draftAt(deps, id, body);
  if (!found.ok) return found;
  const { invoice: current, version } = found.value;
  const header = readHeader(body, current);
  if (!header.ok) return invalid(header);
  if (current.version === version + 1 && sameHeader(current, header.value)) return ok(current);
  if (current.state !== 'draft') return fail({ kind: 'conflict', reason: 'issued' });
  if (current.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  if (sameHeader(current, header.value)) return fail({ kind: 'conflict', reason: 'no-change' });
  const now = deps.clock.now();
  const next: Invoice = { ...current, ...header.value, version: version + 1, updatedAt: now };
  return (await deps.invoices.update(allowed.value.userId, next, version, now))
    ? ok(next)
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Deletes a draft and its lines, which frees what they billed. An issued invoice stays. */
export async function discardInvoice(
  deps: InvoiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly discarded: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return invalid({ field: 'version', reason: 'required' });
  const current = UUID.test(id) ? await deps.invoices.get(id) : null;
  if (current === null) {
    // The same request again, after the draft went: answered as done.
    return UUID.test(id) && (await deps.invoices.wasRemoved('invoice.discarded', id))
      ? ok({ discarded: true })
      : fail({ kind: 'not-found' });
  }
  if (current.state !== 'draft') return fail({ kind: 'conflict', reason: 'issued' });
  if (current.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  return (await deps.invoices.discard(allowed.value.userId, id, version, deps.clock.now()))
    ? ok({ discarded: true })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

interface TaxSnapshot {
  readonly taxCodeId: string | null;
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
  readonly taxNote: string | null;
}

async function readTax(deps: InvoiceDeps, raw: unknown): Promise<Result<TaxSnapshot>> {
  const id = idOf(raw);
  if (id === null) return invalid({ field: 'taxCodeId', reason: 'required' });
  const code = await deps.taxCodes.get(id);
  if (code === null) return fail({ kind: 'not-found' });
  if (!code.active) return fail({ kind: 'conflict', reason: 'tax-code-inactive' });
  return ok({
    taxCodeId: code.id,
    taxLabel: code.label,
    taxRateBasisPoints: code.rateBasisPoints,
    taxNote: code.invoiceNote,
  });
}

/** The line a request asks for, worked out and checked against its source; no id or position. */
type Planned = Omit<
  InvoiceLine,
  'id' | 'invoiceId' | 'position' | 'createdAt' | 'releasedByLineId'
>;

const NO_SOURCE = {
  sourceKind: null,
  sourceId: null,
  sourceKey: null,
  sourceQuantity: null,
  sourceRevision: null,
  creditsLineId: null,
} as const;

/** Works out a line from the request and the records it bills; the browser's figures are ignored. */
async function planLine(
  deps: InvoiceDeps,
  invoice: Invoice,
  body: Body,
): Promise<Result<{ line: Planned; cap: Cap | null }>> {
  const kind = body['kind'];
  if (invoice.kind === 'credit-note') {
    if (kind !== 'credit') return invalid({ field: 'kind', reason: 'credit-only' });
    const creditsLineId = idOf(body['creditsLineId']);
    if (creditsLineId === null) return invalid({ field: 'creditsLineId', reason: 'required' });
    const original = await deps.invoices.getLine(creditsLineId);
    if (original === null || original.invoiceId !== invoice.creditsInvoiceId)
      return fail({ kind: 'not-found' });
    return ok({
      line: {
        kind: 'credit',
        description: original.description,
        quantityThousandths: -original.quantityThousandths,
        unit: original.unit,
        unitPriceCents: original.unitPriceCents,
        netCents: -original.netCents,
        taxCodeId: original.taxCodeId,
        taxLabel: original.taxLabel,
        taxRateBasisPoints: original.taxRateBasisPoints,
        taxNote: original.taxNote,
        ...NO_SOURCE,
        creditsLineId,
      },
      cap: null,
    });
  }
  if (kind === 'credit') return invalid({ field: 'kind', reason: 'credit-note-only' });
  const tax = await readTax(deps, body['taxCodeId']);
  if (!tax.ok) return tax;

  const priced = (
    lineKind: LineKind,
    description: string,
    quantity: number,
    unit: string,
    price: number,
    source: Pick<
      Planned,
      'sourceKind' | 'sourceId' | 'sourceKey' | 'sourceQuantity' | 'sourceRevision'
    >,
  ): Result<{ line: Planned; cap: Cap | null }> => {
    const net = lineNet(quantity, price);
    if (!withinLimit(net)) return invalid({ field: 'unitPriceCents', reason: 'too-large' });
    return ok({
      line: {
        kind: lineKind,
        description,
        quantityThousandths: quantity,
        unit,
        unitPriceCents: price,
        netCents: net,
        ...tax.value,
        ...source,
        creditsLineId: null,
      },
      cap: null,
    });
  };

  switch (kind) {
    case 'labour': {
      const workerId = idOf(body['workerId']);
      if (workerId === null) return invalid({ field: 'workerId', reason: 'required' });
      const week = body['week'];
      if (!isWeekStart(week)) return invalid({ field: 'week', reason: 'monday' });
      const minutes = body['minutes'];
      if (!(typeof minutes === 'number' && Number.isSafeInteger(minutes) && minutes >= 1))
        return invalid({ field: 'minutes', reason: 'range' });
      const price = readUnitPrice(body['unitPriceCents'], false);
      if (!price.ok) return invalid(price);
      const description = readDescription(body['description']);
      if (!description.ok) return invalid(description);
      if ((await deps.store.getWorker(workerId)) === null) return fail({ kind: 'not-found' });
      const approved = await deps.invoices.approvedWeek(workerId, week);
      if (approved === null) return fail({ kind: 'conflict', reason: 'week-not-approved' });
      if (minutes > approved.approvedMinutes) return fail({ kind: 'conflict', reason: 'over-cap' });
      const key = weekKey(workerId, week);
      const planned = priced(
        'labour',
        description.value,
        hoursFromMinutes(minutes),
        'hour',
        price.value,
        {
          sourceKind: 'approved-week',
          sourceId: workerId,
          sourceKey: key,
          sourceQuantity: minutes,
          sourceRevision: approved.sequence,
        },
      );
      return planned.ok
        ? ok({
            ...planned.value,
            cap: { kind: 'approved-week', key, cap: approved.approvedMinutes },
          })
        : planned;
    }
    case 'material': {
      const bookingId = idOf(body['bookingId']);
      if (bookingId === null) return invalid({ field: 'bookingId', reason: 'required' });
      const price = readUnitPrice(body['unitPriceCents'], false);
      if (!price.ok) return invalid(price);
      const booking = await deps.invoices.booking(bookingId);
      if (booking === null || booking.projectId !== invoice.projectId)
        return fail({ kind: 'not-found' });
      if (booking.reversed || booking.quantityThousandths <= 0)
        return fail({ kind: 'conflict', reason: 'reversed' });
      const description =
        body['description'] === undefined
          ? { ok: true as const, value: booking.item }
          : readDescription(body['description']);
      if (!description.ok) return invalid(description);
      return priced(
        'material',
        description.value,
        booking.quantityThousandths,
        booking.unit,
        price.value,
        {
          sourceKind: 'material-booking',
          sourceId: booking.id,
          sourceKey: booking.id,
          sourceQuantity: null,
          sourceRevision: null,
        },
      );
    }
    case 'fixed':
    case 'other': {
      if (body['quotationLineId'] !== undefined && body['quotationLineId'] !== null) {
        if (kind === 'other') return invalid({ field: 'quotationLineId', reason: 'fixed-only' });
        if (body['workOrderId'] !== undefined && body['workOrderId'] !== null)
          return invalid({ field: 'quotationLineId', reason: 'one-source' });
        const lineId = idOf(body['quotationLineId']);
        if (lineId === null) return invalid({ field: 'quotationLineId', reason: 'uuid' });
        const revision = body['quotationRevision'];
        if (typeof revision !== 'number' || !Number.isSafeInteger(revision))
          return invalid({ field: 'quotationRevision', reason: 'required' });
        const quantity = readQuantity(body['quantityThousandths']);
        if (!quantity.ok) return invalid(quantity);
        const quoted = await deps.invoices.quotationLine(lineId);
        if (quoted === null || quoted.projectId !== invoice.projectId)
          return fail({ kind: 'not-found' });
        if (!quoted.accepted) return fail({ kind: 'conflict', reason: 'quotation-not-accepted' });
        if (quoted.revision !== revision || quoted.currentRevision !== revision)
          return fail({ kind: 'conflict', reason: 'stale-quotation' });
        const text =
          body['description'] === undefined
            ? { ok: true as const, value: quoted.description }
            : readDescription(body['description']);
        if (!text.ok) return invalid(text);
        // Unit and price are the accepted ones. More than was quoted is not refused: whether a
        // quotation caps billing is the company's question (ADR 0068), so the page only shows it.
        return priced('fixed', text.value, quantity.value, quoted.unit, quoted.unitPriceCents, {
          sourceKind: 'quotation-line',
          sourceId: quoted.id,
          sourceKey: quoted.key,
          sourceQuantity: quantity.value,
          sourceRevision: quoted.revision,
        });
      }
      const description = readDescription(body['description']);
      if (!description.ok) return invalid(description);
      const quantity = readQuantity(body['quantityThousandths']);
      if (!quantity.ok) return invalid(quantity);
      const unit = readUnit(body['unit']);
      if (!unit.ok) return invalid(unit);
      const price = readUnitPrice(body['unitPriceCents'], kind === 'other');
      if (!price.ok) return invalid(price);
      if (kind === 'other' || body['workOrderId'] === undefined || body['workOrderId'] === null)
        return priced(kind, description.value, quantity.value, unit.value, price.value, NO_SOURCE);
      const orderId = idOf(body['workOrderId']);
      if (orderId === null) return invalid({ field: 'workOrderId', reason: 'uuid' });
      const order = await deps.invoices.workOrder(orderId);
      if (order === null || order.projectId !== invoice.projectId)
        return fail({ kind: 'not-found' });
      if (order.state !== 'accepted')
        return fail({ kind: 'conflict', reason: 'order-not-accepted' });
      return priced('fixed', description.value, quantity.value, unit.value, price.value, {
        sourceKind: 'work-order',
        sourceId: order.id,
        sourceKey: order.id,
        sourceQuantity: null,
        sourceRevision: order.signedVersion,
      });
    }
    case 'progress': {
      const description = readDescription(body['description']);
      if (!description.ok) return invalid(description);
      const project = await deps.invoices.project(invoice.projectId);
      const total = project?.contractValueCents ?? null;
      if (total === null || total <= 0)
        return fail({ kind: 'conflict', reason: 'no-contract-value' });
      let amount: number;
      if (body['basisPoints'] !== undefined) {
        const share = readShare(body['basisPoints']);
        if (!share.ok) return invalid(share);
        amount = shareOf(total, share.value);
      } else {
        const typed = readAmount(body['amountCents'], 'amountCents');
        if (!typed.ok) return invalid(typed);
        amount = typed.value;
      }
      if (amount < 1) return invalid({ field: 'basisPoints', reason: 'range' });
      if (amount > total) return fail({ kind: 'conflict', reason: 'over-cap' });
      const planned = priced('progress', description.value, 1000, 'lump-sum', amount, {
        sourceKind: 'progress',
        sourceId: invoice.projectId,
        sourceKey: invoice.projectId,
        sourceQuantity: amount,
        sourceRevision: null,
      });
      return planned.ok
        ? ok({ ...planned.value, cap: { kind: 'progress', key: invoice.projectId, cap: total } })
        : planned;
    }
    default:
      return invalid({ field: 'kind', reason: 'unknown-kind' });
  }
}

/** Whether a stored line is what the request asked for, so a repeat is a replay. */
function sameLine(stored: InvoiceLine, planned: Planned): boolean {
  return (
    stored.kind === planned.kind &&
    stored.description === planned.description &&
    stored.quantityThousandths === planned.quantityThousandths &&
    stored.unit === planned.unit &&
    stored.unitPriceCents === planned.unitPriceCents &&
    stored.taxCodeId === planned.taxCodeId &&
    stored.sourceKind === planned.sourceKind &&
    stored.sourceId === planned.sourceId &&
    stored.sourceKey === planned.sourceKey &&
    stored.sourceQuantity === planned.sourceQuantity &&
    stored.creditsLineId === planned.creditsLineId
  );
}

/**
 * Adds a line to a draft, against the draft's version. The server works out the quantity, unit
 * and net from the record billed: approved minutes of a worker's week, a material booking, an
 * accepted work order, a share of the contract value, an accepted quotation line, or what the
 * office typed. Each source is billed once: a booking or an order on one line, a week's minutes and
 * the contract value up to their totals, over every invoice not credited. A quotation line has no
 * such limit. Credit note lines copy an issued line, negated.
 */
export async function addInvoiceLine(
  deps: InvoiceDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<
  Result<{ readonly line: InvoiceLine; readonly invoice: Invoice; readonly replayed: boolean }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = idOf(body['id']);
  if (id === null) return invalid({ field: 'id', reason: 'uuid' });
  const found = await draftAt(deps, invoiceId, body);
  if (!found.ok) return found;
  const { invoice, version } = found.value;

  const replay = async (
    planned: Planned | null,
  ): Promise<Result<{ line: InvoiceLine; invoice: Invoice; replayed: boolean }> | null> => {
    const existing = await deps.invoices.getLine(id);
    if (existing === null) return null;
    const current = (await deps.invoices.get(invoice.id)) ?? invoice;
    return existing.invoiceId === invoice.id && (planned === null || sameLine(existing, planned))
      ? ok({ line: existing, invoice: current, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  // A line already stored under this id: a replay, even if its source has changed since.
  const stored = await deps.invoices.getLine(id);
  if (stored !== null && stored.invoiceId !== invoice.id)
    return fail({ kind: 'conflict', reason: 'mutation-reused' });

  const plan = await planLine(deps, invoice, body);
  if (!plan.ok) {
    if (stored !== null) return (await replay(null)) ?? plan;
    return plan;
  }
  if (stored !== null)
    return (await replay(plan.value.line)) ?? fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (invoice.state !== 'draft') return fail({ kind: 'conflict', reason: 'issued' });
  if (invoice.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });

  const existing = await deps.invoices.lines(invoice.id);
  if (existing.length >= MAX_LINES) return fail({ kind: 'conflict', reason: 'too-many-lines' });
  const now = deps.clock.now();
  const line: InvoiceLine = {
    ...plan.value.line,
    id,
    invoiceId: invoice.id,
    position: existing.reduce((max, l) => Math.max(max, l.position), 0) + 1,
    releasedByLineId: null,
    createdAt: now,
  };
  const outcome = await deps.invoices.addLine(
    allowed.value.userId,
    line,
    version,
    plan.value.cap,
    now,
  );
  switch (outcome) {
    case 'added':
      return ok({
        line,
        invoice: { ...invoice, version: version + 1, updatedAt: now },
        replayed: false,
      });
    case 'duplicate-id':
      return (
        (await replay(plan.value.line)) ?? fail({ kind: 'conflict', reason: 'mutation-reused' })
      );
    case 'already-billed':
      return fail({
        kind: 'conflict',
        reason: line.kind === 'credit' ? 'already-credited' : 'already-billed',
      });
    case 'over-cap':
      return fail({ kind: 'conflict', reason: 'over-cap' });
    case 'stale-quotation':
      return fail({ kind: 'conflict', reason: 'stale-quotation' });
    case 'stale':
      return fail({ kind: 'conflict', reason: 'stale-version' });
  }
}

/**
 * Records the VAT treatment the office confirms for lines of a draft, each with the tax code it
 * chose, against the draft's version (BC10, ADR 0165). All lines or none; which treatment the law
 * asks for is the browser's advice and is never checked here. Credit lines copy the original's.
 */
export async function confirmInvoiceVat(
  deps: InvoiceDeps,
  actor: Actor | null,
  invoiceId: string,
  raw: unknown,
): Promise<Result<Invoice>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const found = await draftAt(deps, invoiceId, body);
  if (!found.ok) return found;
  const { invoice, version } = found.value;
  if (invoice.kind !== 'invoice') return invalid({ field: 'lines', reason: 'credit-note' });
  const rulesVersion = body['rulesVersion'];
  if (!(typeof rulesVersion === 'number' && Number.isSafeInteger(rulesVersion) && rulesVersion > 0))
    return invalid({ field: 'rulesVersion', reason: 'required' });
  const choices = readVatChoices(body['lines'], MAX_LINES);
  if ('field' in choices) return invalid(choices);
  const lines = new Map((await deps.invoices.lines(invoice.id)).map((line) => [line.id, line]));
  if (choices.some((choice) => !lines.has(choice.lineId))) return fail({ kind: 'not-found' });
  // The same request again, once applied: answered with the invoice as it is.
  const applied = choices.every((choice) => {
    const line = lines.get(choice.lineId);
    return (
      line?.vat?.treatment === choice.treatment &&
      line.vat.rulesVersion === rulesVersion &&
      line.taxCodeId === choice.taxCodeId
    );
  });
  if (applied && invoice.version === version + 1) return ok(invoice);
  if (invoice.state !== 'draft') return fail({ kind: 'conflict', reason: 'issued' });
  if (invoice.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });

  const codes = new Map((await deps.taxCodes.list()).map((code) => [code.id, code]));
  const confirmations: VatConfirmation[] = [];
  for (const { lineId, treatment, taxCodeId } of choices) {
    const code = codes.get(taxCodeId);
    if (code === undefined) return fail({ kind: 'not-found' });
    if (!code.active) return fail({ kind: 'conflict', reason: 'tax-code-inactive' });
    if (!fitsRate(treatment, code.rateBasisPoints))
      return invalid({ field: 'taxCodeId', reason: 'reverse-charge-rate' });
    confirmations.push({
      lineId,
      treatment,
      taxCodeId,
      taxLabel: code.label,
      taxRateBasisPoints: code.rateBasisPoints,
      taxNote: code.invoiceNote,
    });
  }
  const now = deps.clock.now();
  return (await deps.invoices.confirmVat(
    allowed.value.userId,
    invoice.id,
    confirmations,
    rulesVersion,
    version,
    now,
  ))
    ? ok({ ...invoice, version: version + 1, updatedAt: now })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes a line from a draft, against the draft's version. */
export async function removeInvoiceLine(
  deps: InvoiceDeps,
  actor: Actor | null,
  invoiceId: string,
  lineId: string,
  raw: unknown,
): Promise<Result<Invoice>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const found = await draftAt(deps, invoiceId, body);
  if (!found.ok) return found;
  const { invoice, version } = found.value;
  const line = UUID.test(lineId) ? await deps.invoices.getLine(lineId) : null;
  if (line === null || line.invoiceId !== invoice.id) {
    // The same request again, once the line is gone: answered with the draft as it is.
    return line === null &&
      invoice.version >= version + 1 &&
      UUID.test(lineId) &&
      (await deps.invoices.wasRemoved('invoice.line-removed', lineId))
      ? ok(invoice)
      : fail({ kind: 'not-found' });
  }
  if (invoice.state !== 'draft') return fail({ kind: 'conflict', reason: 'issued' });
  if (invoice.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const now = deps.clock.now();
  return (await deps.invoices.removeLine(allowed.value.userId, invoice.id, line.id, version, now))
    ? ok({ ...invoice, version: version + 1, updatedAt: now })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/**
 * Issues a draft at the version read: the server recomputes every total from the stored lines,
 * copies the seller details, dates it today in the company's time zone (never earlier) and gives
 * it the next number of its series in the same batch. A repeated or concurrent request for the
 * same version returns the invoice as issued; no second number is ever used.
 */
export async function issueInvoice(
  deps: InvoiceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<InvoiceDetail>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const found = await draftAt(deps, id, body);
  if (!found.ok) return found;
  const { invoice, version } = found.value;
  if (invoice.state === 'issued') {
    return invoice.version === version + 1
      ? ok(await detail(deps, invoice))
      : fail({ kind: 'conflict', reason: 'issued' });
  }
  if (invoice.version !== version) return fail({ kind: 'conflict', reason: 'stale-version' });
  const [lines, seller] = await Promise.all([deps.invoices.lines(id), deps.invoices.settings()]);
  if (lines.length === 0) return fail({ kind: 'conflict', reason: 'no-lines' });
  if (seller === null) return fail({ kind: 'conflict', reason: 'seller-missing' });
  const totals = invoiceTotals(lines);
  if (!withinLimit(totals.grossCents)) return fail({ kind: 'conflict', reason: 'too-large' });
  const now = deps.clock.now();
  const issuedOn = localDateIn(new Date(now), await deps.companyTimeZone());
  await deps.invoices.issue(
    allowed.value.userId,
    {
      invoiceId: id,
      kind: invoice.kind,
      year: Number(issuedOn.slice(0, 4)),
      issuedOn,
      dueOn: dueOn(issuedOn, invoice.paymentTermDays),
      netCents: totals.netCents,
      taxCents: totals.taxCents,
      grossCents: totals.grossCents,
      seller,
    },
    version,
    now,
  );
  const after = await deps.invoices.get(id);
  // Another request for the same version may have issued it first: the same outcome.
  if (after !== null && after.state === 'issued' && after.version === version + 1)
    return ok(await detail(deps, after));
  return fail({ kind: 'conflict', reason: 'stale-version' });
}

/** The seller details printed on every invoice issued from now on. */
export async function saveInvoiceSettings(
  deps: InvoiceDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<InvoiceSettings>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = body['version'] === null ? null : versionOf(body);
  if (version === null && body['version'] !== null)
    return invalid({ field: 'version', reason: 'required' });
  const name = readText(body['sellerName'], 'sellerName', 120, true);
  if (!name.ok) return invalid(name);
  const address = readBlock(body['sellerAddress'], 'sellerAddress', 300);
  if (!address.ok) return invalid(address);
  const vat = readText(body['sellerVatNumber'], 'sellerVatNumber', 30, false);
  if (!vat.ok) return invalid(vat);
  const bank = readText(body['sellerBankAccount'], 'sellerBankAccount', 40, false);
  if (!bank.ok) return invalid(bank);
  const next: InvoiceSettings = {
    sellerName: name.value ?? '',
    sellerAddress: address.value ?? '',
    sellerVatNumber: vat.value,
    sellerBankAccount: bank.value,
    version: (version ?? 0) + 1,
  };
  const current = await deps.invoices.settings();
  const same =
    current !== null &&
    current.sellerName === next.sellerName &&
    current.sellerAddress === next.sellerAddress &&
    current.sellerVatNumber === next.sellerVatNumber &&
    current.sellerBankAccount === next.sellerBankAccount;
  if (same && current.version === next.version) return ok(current);
  if ((current?.version ?? null) !== version)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return (await deps.invoices.saveSettings(allowed.value.userId, next, version, deps.clock.now()))
    ? ok(next)
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
