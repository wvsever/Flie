/**
 * The sheet of a job the customer stopped (BC93, ADR 0147), from what Flie holds and what the
 * office typed. Amounts are euro cents without VAT. Advice only: whether something is owed, and
 * how much, is for the parties, their adviser or a judge.
 *
 * Read in the old Civil Code, art. 1794 (`civil-code-1804-contracts-part`): a customer may end
 * work at a fixed price against the contractor's costs, work and what it could have earned; and in
 * the Civil Code, art. 7.4.32 (`civil-code-book-7-2026`), for contracts from 1 September 2027
 * (Law of 22 July 2026, art. 49).
 */
import type { DraftLine } from '../shared/draft-invoice';

export const STOP_RULES_VERSION = 1;
export const NEW_LAW_FROM = '2027-09-01';

export const STOP_REASONS = ['customer', 'withdrawal', 'default', 'other'] as const;
export type StopReason = (typeof STOP_REASONS)[number];
export const STOP_TOLD = ['registered', 'email', 'spoken', 'other'] as const;
export type StopTold = (typeof STOP_TOLD)[number];

export interface StoppedMaterial {
  readonly description: string;
  readonly amountCents: number;
  readonly returnable: 'yes' | 'no' | null;
}
export interface ProjectStop {
  readonly reason: StopReason;
  readonly stoppedOn: string;
  readonly told: StopTold | null;
  readonly contractOn: string | null;
  readonly fixedPrice: 'yes' | 'no' | null;
  readonly done: Readonly<Record<string, number>>;
  readonly materials: readonly StoppedMaterial[];
  readonly receivedCents: number | null;
  readonly version: number;
}
export interface StopLine {
  readonly id: string;
  readonly quotationTitle: string;
  readonly description: string;
  readonly netCents: number;
  readonly costCents: number | null;
  readonly taxCodeId: string;
}
export interface StopGoods {
  readonly source: 'booked' | 'delivered';
  readonly item: string;
  readonly unit: string;
  readonly quantityThousandths: number;
  readonly amountCents?: number | null;
}
/** What issued invoices less credit notes hold at one tax code. */
export interface InvoicedByTax {
  readonly taxCodeId: string | null;
  readonly netCents: number;
}
/** `GET /projects/{id}/stop`; the last fields are for administrators only. */
export interface ProjectStopPage {
  readonly projectLabel: string;
  readonly canManage: boolean;
  readonly stoppedOn: string | null;
  readonly goods: readonly StopGoods[];
  readonly shifts: readonly {
    readonly date: string;
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly people: number;
  }[];
  readonly stop?: ProjectStop | null;
  readonly lines?: readonly StopLine[];
  readonly invoicedCents?: number;
  readonly invoicedByTax?: readonly InvoicedByTax[];
  /** The draft or invoice made from this sheet. */
  readonly invoice?: { readonly id: string; readonly number: string | null } | null;
  readonly orders?: readonly {
    readonly id: string;
    readonly supplierName: string;
    readonly reference: string | null;
    readonly expectedOn: string | null;
  }[];
  readonly knownContractOn?: string | null;
  readonly publicContract?: boolean;
}

export interface SheetLine {
  readonly line: StopLine;
  readonly percent: number;
  readonly doneCents: number;
  readonly leftCents: number;
  /** Planned margin of the part not carried out; null when the quotation holds no cost. */
  readonly marginCents: number | null;
}
export interface StopSheet {
  readonly lines: readonly SheetLine[];
  readonly doneCents: number;
  readonly leftCents: number;
  /** Of the lines with a cost. */
  readonly marginCents: number;
  readonly marginUnknown: boolean;
  /** Bought for the job and marked as not returnable. */
  readonly keptCents: number;
  /** Nobody said yet whether these can be returned. */
  readonly undecided: readonly StoppedMaterial[];
  readonly receivedCents: number;
  readonly totalCents: number;
}

const share = (cents: number, percent: number): number => Math.round((cents * percent) / 100);

export function stopSheet(
  lines: readonly StopLine[],
  stop: Pick<ProjectStop, 'done' | 'materials' | 'receivedCents'>,
): StopSheet {
  const parts = lines.map((line): SheetLine => {
    const percent = stop.done[line.id] ?? 0;
    const doneCents = share(line.netCents, percent);
    const leftCents = line.netCents - doneCents;
    return {
      line,
      percent,
      doneCents,
      leftCents,
      marginCents:
        line.costCents === null
          ? null
          : leftCents - (line.costCents - share(line.costCents, percent)),
    };
  });
  const sum = (of: (part: SheetLine) => number): number =>
    parts.reduce((total, part) => total + of(part), 0);
  const doneCents = sum((part) => part.doneCents);
  const marginCents = sum((part) => part.marginCents ?? 0);
  const keptCents = stop.materials
    .filter((material) => material.returnable === 'no')
    .reduce((total, material) => total + material.amountCents, 0);
  const receivedCents = stop.receivedCents ?? 0;
  return {
    lines: parts,
    doneCents,
    leftCents: sum((part) => part.leftCents),
    marginCents,
    marginUnknown: parts.some((part) => part.marginCents === null && part.leftCents > 0),
    keptCents,
    undecided: stop.materials.filter((material) => material.returnable === null),
    receivedCents,
    totalCents: doneCents + keptCents + marginCents - receivedCents,
  };
}

/**
 * The sheet as lines of an invoice (ADR 0173): the work done at the quotation's own tax codes, the
 * rest at the one the office picked, less what was invoiced before. What the customer paid is not
 * in it, because an invoice counts what was invoiced; a payment without an invoice still needs one.
 */
export function stopInvoiceLines(
  sheet: StopSheet,
  materials: readonly StoppedMaterial[],
  invoiced: readonly InvoicedByTax[],
  taxCodeId: string,
  words: {
    readonly done: (line: string, percent: number) => string;
    readonly margin: string;
    readonly invoiced: string;
  },
): DraftLine[] {
  return [
    ...sheet.lines.map(({ line, percent, doneCents }) => ({
      description: words.done(line.description, percent),
      amountCents: doneCents,
      taxCodeId: line.taxCodeId,
    })),
    ...materials
      .filter(({ returnable }) => returnable === 'no')
      .map(({ description, amountCents }) => ({ description, amountCents, taxCodeId })),
    { description: words.margin, amountCents: sheet.marginCents, taxCodeId },
    ...invoiced.map((before) => ({
      description: words.invoiced,
      amountCents: -before.netCents,
      taxCodeId: before.taxCodeId ?? taxCodeId,
    })),
  ].filter(({ amountCents }) => amountCents !== 0);
}

export type StopLaw = 'old' | 'new';
/** Why Flie prints nothing for the customer. */
export type NoClaim = 'reason' | 'public' | 'contract-day' | 'price';

export interface StopRule {
  readonly law: StopLaw | null;
  readonly noClaim: NoClaim | null;
}

/** Which article the contract follows, and whether a sheet for the customer can be printed. */
export function stopRule(
  stop: Pick<ProjectStop, 'reason' | 'contractOn' | 'fixedPrice'>,
  publicContract: boolean,
): StopRule {
  const law = stop.contractOn === null ? null : stop.contractOn >= NEW_LAW_FROM ? 'new' : 'old';
  if (stop.reason !== 'customer') return { law, noClaim: 'reason' };
  if (publicContract) return { law, noClaim: 'public' };
  if (law === null) return { law, noClaim: 'contract-day' };
  // The old article speaks of work at a fixed price only.
  return { law, noClaim: law === 'old' && stop.fixedPrice !== 'yes' ? 'price' : null };
}
