/**
 * Persistence for invoices and credit notes (B3, ADR 0068). The store keeps what must be trusted:
 * once-only billing of each source, the gap-free number given once when an invoice is issued,
 * versions, and an audit event for every change, without amounts or customer details.
 */
import type { LineVat, VatTreatment } from '../domain/invoice-vat';
import type { InvoiceKind, InvoiceState, LineKind, SourceKind } from '../domain/invoices';

export interface Invoice {
  readonly id: string;
  readonly kind: InvoiceKind;
  readonly projectId: string;
  readonly creditsInvoiceId: string | null;
  readonly billToName: string;
  readonly billToAddress: string;
  readonly billToVatNumber: string | null;
  readonly customerReference: string | null;
  readonly note: string | null;
  readonly paymentTermDays: number | null;
  readonly state: InvoiceState;
  readonly number: string | null;
  readonly issuedOn: string | null;
  readonly dueOn: string | null;
  readonly issuedAt: string | null;
  readonly netCents: number | null;
  readonly taxCents: number | null;
  readonly grossCents: number | null;
  readonly sellerName: string | null;
  readonly sellerAddress: string | null;
  readonly sellerVatNumber: string | null;
  readonly sellerBankAccount: string | null;
  /**
   * The last day Flie keeps this issued invoice or credit note as the company's invoice archive
   * (ADR 0045 choice 6, ADR 0068 amendment of 15 December 2026); null on a draft and while the
   * archive is off. Flie deletes no issued invoice either way.
   */
  readonly archiveUntil: string | null;
  readonly version: number;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** An issued invoice or credit note an invoice refers to. */
export interface EarlierDocument {
  readonly id: string;
  readonly kind: InvoiceKind;
  readonly number: string;
  readonly issuedOn: string;
}

/** An invoice as listed: with its project's label and, for a credit note, the number it corrects. */
export interface InvoiceSummary extends Invoice {
  readonly projectLabel: string;
  readonly creditsInvoiceNumber: string | null;
  readonly lineCount: number;
}

/** One issued document in the register of its kind and year (BC10). */
export interface RegisterEntry {
  readonly id: string;
  /** Its place in the year's series; a missing one is a gap. */
  readonly sequence: number;
  readonly number: string;
  readonly issuedOn: string;
  readonly customer: string;
  readonly customerVatNumber: string | null;
  readonly projectLabel: string;
  /** For a credit note: the invoice it corrects. */
  readonly creditsNumber: string | null;
  readonly creditsIssuedOn: string | null;
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
}

export interface InvoiceLine {
  readonly id: string;
  readonly invoiceId: string;
  readonly position: number;
  readonly kind: LineKind;
  readonly description: string;
  readonly quantityThousandths: number;
  readonly unit: string;
  readonly unitPriceCents: number;
  readonly netCents: number;
  readonly taxCodeId: string | null;
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
  readonly taxNote: string | null;
  readonly sourceKind: SourceKind | null;
  readonly sourceId: string | null;
  readonly sourceKey: string | null;
  readonly sourceQuantity: number | null;
  readonly sourceRevision: number | null;
  readonly creditsLineId: string | null;
  readonly releasedByLineId: string | null;
  readonly createdAt: string;
}

/** A line as shown: with the credit note line that corrects it, issued or still a draft. */
export interface InvoiceLineView extends InvoiceLine {
  readonly creditedBy: {
    readonly invoiceId: string;
    readonly number: string | null;
    readonly state: InvoiceState;
  } | null;
  /** The VAT treatment the office confirmed; a credit line has that of the line it corrects. */
  readonly vat: LineVat | null;
}

/** What an earlier invoice shows about the VAT of a next one. */
export interface VatBefore {
  readonly number: string;
  readonly issuedOn: string;
  readonly treatments: readonly VatTreatment[];
}

/** A line's confirmed treatment with the tax code as it reads now. */
export interface VatConfirmation {
  readonly lineId: string;
  readonly treatment: VatTreatment;
  readonly taxCodeId: string;
  readonly taxLabel: string;
  readonly taxRateBasisPoints: number;
  readonly taxNote: string | null;
}

export interface InvoiceSettings {
  readonly sellerName: string;
  readonly sellerAddress: string;
  readonly sellerVatNumber: string | null;
  readonly sellerBankAccount: string | null;
  readonly version: number;
}

/** What a draft was started from, so that it is invoiced once (BC76, BC93, ADR 0173). */
export type InvoiceOrigin =
  | {
      readonly kind: 'contract-period';
      readonly contractId: string;
      readonly from: string;
      readonly to: string;
    }
  | { readonly kind: 'project-stop' };

/** The project facts an invoice needs: its label and the contract value progress is claimed of. */
export interface BillingProject {
  readonly id: string;
  readonly label: string;
  readonly contractValueCents: number | null;
}

/** An approved week of one worker that had time at the project's sites. */
export interface BillableWeek {
  readonly workerId: string;
  readonly workerName: string;
  readonly weekStart: string;
  readonly approvedMinutes: number;
  readonly billedMinutes: number;
}

export interface BillableMaterial {
  readonly id: string;
  readonly workOrderId: string;
  readonly workOrderTitle: string;
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: string;
  readonly bookedAt: string;
  /** Whether a reversal undid it: a reversed booking is not billed. */
  readonly reversed: boolean;
  /** The invoice whose line bills it, while not released by a credit note. */
  readonly billedOn: string | null;
}

export interface BillableWorkOrder {
  readonly id: string;
  readonly title: string;
  readonly plannedOn: string;
  readonly state: string;
  /** The order version the customer signed, newest first; null when not signed. */
  readonly signedVersion: number | null;
  readonly billedOn: string | null;
}

/**
 * A line of a quotation's current accepted version, with what invoices bill of it. No cost or
 * margin: an invoice has no use for them.
 */
export interface BillableQuotationLine {
  readonly id: string;
  readonly quotationId: string;
  readonly quotationTitle: string;
  /** The number of the accepted version, which a request to bill the line states. */
  readonly quotationRevision: number;
  /** The first line this one was copied from; the same over every version of the quotation. */
  readonly key: string;
  readonly description: string;
  readonly quantityThousandths: number;
  readonly unit: string;
  readonly unitPriceCents: number;
  readonly taxCodeId: string;
  /**
   * The quantity in this unit on lines not released, drafts and lines billed from an earlier
   * accepted version included. It may pass the quoted quantity: that is advice, never a refusal.
   */
  readonly billedThousandths: number;
  /** Whether an earlier version's line in another unit was billed too, which is not added up. */
  readonly billedInOtherUnit: boolean;
  /** Extra work (ADR 0163), with the day the customer approved this version, if they did. */
  readonly extra: { readonly approvedOn: string | null } | null;
}

export interface BillableSources {
  readonly project: BillingProject;
  readonly weeks: readonly BillableWeek[];
  readonly materials: readonly BillableMaterial[];
  readonly workOrders: readonly BillableWorkOrder[];
  readonly quotationLines: readonly BillableQuotationLine[];
  /** Progress claimed on lines not released, drafts included. */
  readonly progressClaimedCents: number;
}

/** A material booking as billing checks it. */
export interface BookingFacts {
  readonly id: string;
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: string;
  readonly projectId: string | null;
  readonly reversed: boolean;
}

export interface WorkOrderFacts {
  readonly id: string;
  readonly title: string;
  readonly state: string;
  readonly projectId: string | null;
  readonly signedVersion: number | null;
}

/** A quotation line as billing checks it. */
export interface QuotationLineFacts {
  readonly id: string;
  readonly key: string;
  readonly projectId: string;
  readonly revision: number;
  readonly accepted: boolean;
  /** The quotation's accepted version with the highest number; null when none is accepted. */
  readonly currentRevision: number | null;
  readonly description: string;
  readonly unit: string;
  readonly unitPriceCents: number;
}

export interface ApprovedWeekFacts {
  readonly approvedMinutes: number;
  readonly sequence: number;
}

/** A capped source: the sum of unreleased quantities under this key may not pass `cap`. */
export interface Cap {
  readonly kind: SourceKind;
  readonly key: string;
  readonly cap: number;
}

export type AddLineOutcome =
  | 'added'
  | 'duplicate-id'
  | 'already-billed'
  | 'over-cap'
  /** The quotation line's version is no longer the accepted one. */
  | 'stale-quotation'
  | 'stale';

/** What the issue batch writes on top of the stored draft. */
export interface Issue {
  readonly invoiceId: string;
  readonly kind: InvoiceKind;
  readonly year: number;
  readonly issuedOn: string;
  readonly dueOn: string | null;
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
  readonly seller: InvoiceSettings;
}

export interface InvoiceStore {
  list(): Promise<InvoiceSummary[]>;
  /** The issued documents of a kind and year after a place in the series, in its order. */
  register(kind: InvoiceKind, year: number, after: number, limit: number): Promise<RegisterEntry[]>;
  get(id: string): Promise<Invoice | null>;
  lines(invoiceId: string): Promise<InvoiceLineView[]>;
  getLine(id: string): Promise<InvoiceLine | null>;
  /** Credit notes that correct an invoice, drafts too. */
  creditNotesOf(
    invoiceId: string,
  ): Promise<{ id: string; number: string | null; state: InvoiceState }[]>;
  /**
   * Progress claimed on other invoices of the project that are issued and not credited; when
   * `before` is set, only those issued before that instant.
   */
  previousProgress(projectId: string, invoiceId: string, before: string | null): Promise<number>;
  /**
   * The VAT treatments confirmed on the latest issued invoice of the same project to the same
   * customer (BC10, ADR 0165); null when there is none.
   */
  vatBefore(invoiceId: string): Promise<VatBefore | null>;
  /**
   * The project's other issued invoices that claim progress and the issued credit notes that
   * correct such a claim, in the order they were issued; when `before` is set, only those issued
   * before that instant (royal decree no. 1, art. 5, § 1, 11°).
   */
  earlierProgressDocuments(
    projectId: string,
    invoiceId: string,
    before: string | null,
  ): Promise<EarlierDocument[]>;
  /** Whether the audit trail records that this invoice was discarded or this line removed. */
  wasRemoved(action: 'invoice.discarded' | 'invoice.line-removed', id: string): Promise<boolean>;

  project(id: string): Promise<BillingProject | null>;
  booking(id: string): Promise<BookingFacts | null>;
  workOrder(id: string): Promise<WorkOrderFacts | null>;
  quotationLine(id: string): Promise<QuotationLineFacts | null>;
  approvedWeek(workerId: string, weekStart: string): Promise<ApprovedWeekFacts | null>;
  billable(projectId: string): Promise<Omit<BillableSources, 'project'>>;

  /** Whether the contract is for a site of that project, or a stop is recorded for the project. */
  hasOrigin(origin: InvoiceOrigin, projectId: string): Promise<boolean>;
  /**
   * Stores a draft with what it was started from, or neither: `already-billed` when a draft, or an
   * issued invoice not credited in full, covers a day of that period or settles that project's stop.
   */
  create(
    actorId: string,
    invoice: Invoice,
    origin: InvoiceOrigin | null,
    now: string,
  ): Promise<'created' | 'duplicate' | 'already-billed'>;
  /** Header changes of a draft; false when the version moved on or it is no longer a draft. */
  update(actorId: string, invoice: Invoice, expectedVersion: number, now: string): Promise<boolean>;
  /** Deletes a draft and its lines; false when the version moved on or it was issued. */
  discard(actorId: string, id: string, expectedVersion: number, now: string): Promise<boolean>;
  /**
   * Adds a line to a draft at the version read and moves the version on, in one batch. A whole
   * source already on a line not released answers `already-billed`; a capped one that would pass
   * its cap answers `over-cap`. A quotation line answers `stale-quotation` once its version is
   * no longer the accepted one; how much of it is billed is never checked.
   */
  addLine(
    actorId: string,
    line: InvoiceLine,
    expectedVersion: number,
    cap: Cap | null,
    now: string,
  ): Promise<AddLineOutcome>;
  /** Sets the tax codes and records the treatments of a draft's lines, all of them or none. */
  confirmVat(
    actorId: string,
    invoiceId: string,
    confirmations: readonly VatConfirmation[],
    rulesVersion: number,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  removeLine(
    actorId: string,
    invoiceId: string,
    lineId: string,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /**
   * Numbers and freezes a draft at the version read: the series moves on by one and the invoice
   * takes that number in the same batch, or nothing changes. A credit note's issue releases the
   * lines it corrects. False when the version moved on or it was issued already.
   */
  issue(actorId: string, issue: Issue, expectedVersion: number, now: string): Promise<boolean>;

  settings(): Promise<InvoiceSettings | null>;
  saveSettings(
    actorId: string,
    settings: InvoiceSettings,
    expectedVersion: number | null,
    now: string,
  ): Promise<boolean>;
}
