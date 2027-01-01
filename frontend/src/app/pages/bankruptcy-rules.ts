/**
 * The file for a claim in a bankruptcy (BC77, ADR 0136), arranged in the browser. The last day to
 * enter the claim is typed from the judgment (art. XX.155 of the Economic Law Code); Flie works
 * out only the year of art. XX.165, third paragraph. Own goods on site are reclaimed in court, not
 * with the claim, and earlier (art. XX.194): the page says so, without a day. Pure functions.
 */
import { monthsAfter } from '../shared/privacy-log';
import { shiftDays } from '../shared/today';
import { isClosed, type AfterSalesFile } from './after-sales-rules';
import { outstanding, type HeldAmount } from './held-rules';

export const PARTY_KINDS = ['customer', 'subcontractor'] as const;
export type PartyKind = (typeof PARTY_KINDS)[number];
export const LINE_KINDS = ['invoice', 'work', 'material', 'other'] as const;
export type LineKind = (typeof LINE_KINDS)[number];

export interface ClaimLine {
  readonly kind: LineKind;
  readonly invoiceId: string | null;
  readonly description: string;
  readonly amountCents: number | null;
}
export interface BankruptcyFile {
  readonly id: string;
  readonly partyKind: PartyKind;
  readonly partyName: string;
  readonly companyNumber: string | null;
  readonly judgmentOn: string;
  readonly claimBy: string | null;
  readonly court: string | null;
  readonly trustee: string | null;
  readonly enteredOn: string | null;
  readonly reference: string | null;
  readonly closedOn: string | null;
  readonly lines: readonly ClaimLine[];
  readonly version: number;
}

export type ClaimState = 'closed' | 'entered' | 'no-day' | 'open' | 'soon' | 'passed';

/** Where the claim stands; `soon` is within thirty days, the last day included. */
export function claimState(file: BankruptcyFile, today: string): ClaimState {
  if (file.closedOn !== null) return 'closed';
  if (file.enteredOn !== null) return 'entered';
  if (file.claimBy === null) return 'no-day';
  if (file.claimBy < today) return 'passed';
  return file.claimBy <= shiftDays(today, 30) ? 'soon' : 'open';
}

/**
 * One year after the judgment, when the right to have a late claim admitted ends at the latest. The
 * call for the closing meeting can end it sooner; claims that another court fixed can have longer
 * (art. XX.165).
 */
export function lateUntil(judgmentOn: string): string {
  const year = String(Number(judgmentOn.slice(0, 4)) + 1);
  return judgmentOn.endsWith('-02-29') ? `${year}-02-28` : `${year}${judgmentOn.slice(4)}`;
}

/** The sum of the lines with an amount, and how many have none. */
export function claimTotal(lines: readonly ClaimLine[]): {
  readonly cents: number;
  readonly without: number;
} {
  return {
    cents: lines.reduce((sum, line) => sum + (line.amountCents ?? 0), 0),
    without: lines.filter(({ amountCents }) => amountCents === null).length,
  };
}

/** An issued invoice with what is open on it, or its full amount when payments are not kept. */
export interface OwedInvoice {
  readonly id: string;
  readonly number: string;
  readonly customer: string;
  readonly projectLabel: string;
  readonly cents: number;
}

const plain = (name: string): string => name.trim().toLowerCase().replace(/\s+/g, ' ');

/** An open file as the warning reads it. */
export type BankruptParty = Pick<BankruptcyFile, 'companyNumber' | 'partyName' | 'judgmentOn'>;

/** The ten digits of a Belgian company or VAT number, or null when it is something else. */
const tenDigits = (number: string | null): string | null =>
  /^(?:BE)?(\d{10})$/i.exec((number ?? '').replace(/[\s.]/g, ''))?.[1] ?? null;

/** The open file about this company: by number when both have one, by name otherwise. */
export function bankruptcyOf(
  party: { readonly companyNumber: string | null; readonly name: string },
  files: readonly BankruptParty[],
): BankruptParty | null {
  const number = tenDigits(party.companyNumber);
  const name = plain(party.name);
  return (
    files.find((file) =>
      number !== null && file.companyNumber !== null
        ? file.companyNumber === number
        : name !== '' && plain(file.partyName) === name,
    ) ?? null
  );
}

/** The open file about this party when money moved on the day of the judgment or later (art. XX.110). */
export function afterJudgment(
  party: Parameters<typeof bankruptcyOf>[0],
  day: string,
  files: readonly BankruptParty[],
): BankruptParty | null {
  const found = bankruptcyOf(party, files);
  return found !== null && day >= found.judgmentOn ? found : null;
}

/** The invoices to this party that have no line yet. */
export function owedBy(
  partyName: string,
  invoices: readonly OwedInvoice[],
  lines: readonly { readonly invoiceId: string | null }[],
): OwedInvoice[] {
  const used = new Set(lines.map(({ invoiceId }) => invoiceId));
  return invoices.filter(
    ({ id, customer, cents }) =>
      cents > 0 && !used.has(id) && plain(partyName) !== '' && plain(customer) === plain(partyName),
  );
}

/**
 * The money this party still holds back of the company (BC68). Not a bank guarantee or a deposit,
 * which others keep, and not what was held from an invoice that is still open: that invoice holds
 * the amount already. What is not due yet falls due by the judgment (art. XX.116).
 */
export function heldBy(
  partyName: string,
  amounts: readonly HeldAmount[],
  invoices: readonly OwedInvoice[],
): HeldAmount[] {
  const name = plain(partyName);
  const open = new Set(invoices.filter(({ cents }) => cents > 0).map(({ id }) => id));
  return amounts.filter(
    (held) =>
      held.side === 'ours' &&
      held.form === 'money' &&
      outstanding(held) > 0 &&
      name !== '' &&
      plain(held.party) === name &&
      (held.invoiceId === null || !open.has(held.invoiceId)),
  );
}

/** What the company itself holds of this party: money kept back, or a guarantee of its bank (BC68). */
export function securityOf(partyName: string, amounts: readonly HeldAmount[]): HeldAmount[] {
  const name = plain(partyName);
  return amounts.filter(
    (held) =>
      held.side === 'theirs' && outstanding(held) > 0 && name !== '' && plain(held.party) === name,
  );
}

/**
 * The last day to name a personal guarantee that is not in the claim: three months after the
 * judgment, unless the bankruptcy is closed sooner (art. XX.156, second paragraph).
 */
export const nameGuaranteeBy = (judgmentOn: string): string => monthsAfter(judgmentOn, 3);

export interface PaidSince {
  readonly description: string;
  readonly claimedCents: number;
  readonly leftCents: number;
}
/**
 * The lines that claim more than what is open now: an invoice paid or credited since, or money held
 * back that was released. `left` gives what is open for a line, or null when Flie does not know.
 */
export const paidSince = (
  lines: readonly ClaimLine[],
  left: (line: ClaimLine) => number | null,
): PaidSince[] =>
  lines.flatMap((line) => {
    const open = left(line);
    const leftCents = Math.max(0, open ?? 0);
    const { description, amountCents } = line;
    return open === null || amountCents === null || amountCents <= leftCents
      ? []
      : [{ description, claimedCents: amountCents, leftCents }];
  });

export type OpenRemark = Pick<
  AfterSalesFile,
  'id' | 'state' | 'reportedOn' | 'description' | 'employerName' | 'projectLabel'
>;

/**
 * The complaints after handover (BC64) that nobody closed and that concern this party: the work of
 * a subcontractor of that name, or a project that was invoiced to a customer of that name.
 */
export function remarksAbout<T extends OpenRemark>(
  party: Pick<BankruptcyFile, 'partyKind' | 'partyName'>,
  remarks: readonly T[],
  invoices: readonly OwedInvoice[],
): T[] {
  const name = plain(party.partyName);
  if (name === '') return [];
  const projects = new Set(
    invoices
      .filter(({ customer }) => plain(customer) === name)
      .map(({ projectLabel }) => projectLabel),
  );
  return remarks.filter(
    ({ state, employerName, projectLabel }) =>
      !isClosed(state) &&
      (party.partyKind === 'subcontractor'
        ? employerName !== null && plain(employerName) === name
        : projectLabel !== null && projects.has(projectLabel)),
  );
}
