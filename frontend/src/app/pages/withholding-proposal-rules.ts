/**
 * A proposed withholding on one payment to a counterparty (BC34, ADR 0073), worked out in the
 * browser from what the office says the official service shows. A suggestion the office confirms
 * or changes: nothing is stored, sent, paid or blocked. The rates are those of the texts read
 * (docs/legal-sources.md); what no text read answers gives no amount, only a reason.
 */
import { csvField } from '../shared/trip-csv';
import { payments, type PaymentEntry } from './counterparty-payment-rules';
import { plainAmount } from './invoice-rules';
import { daysBetween, isDay } from './payment-advice-rules';
import type { RetainmentStatus } from './withholding-consult';

/** The three withholdings: RSZ (social), FOD Financiën (tax) and RSVZ (self-employed). */
export type Regime = 'rsz' | 'tax' | 'rsvz';
export const REGIMES: readonly Regime[] = ['rsz', 'tax', 'rsvz'];

/** One version of the rates. A later change of the law adds a version; it never edits one. */
export const WITHHOLDING_RATES = {
  version: 1,
  readOn: '2026-12-06',
  /** An invoice from this amount can come with a certificate that limits the withholding. */
  certificateFromCents: 714_300,
  /** Days a certificate is valid after it was issued. */
  certificateDays: 20,
  regimes: {
    rsz: {
      percent: 35,
      from: null,
      source: 'Act of 27 June 1969, art. 30bis, § 4',
      certificate: true,
    },
    tax: {
      percent: 15,
      from: '2020-01-01',
      source: 'Recovery Code of 13 April 2019, art. 55',
      certificate: true,
    },
    rsvz: {
      percent: 15,
      // RSVZ's own page; no legal text read sets this day.
      from: '2026-10-30',
      source: 'Royal decree no. 38 of 27 July 1967, art. 15/1',
      certificate: false,
    },
  },
} as const;

/**
 * No proposal for the last two. The laws ask to withhold on every payment of "een deel of het geheel
 * van de prijs" (Act of 27 June 1969, art. 30bis, § 4; Recovery Code, art. 55; royal decree no. 38,
 * art. 15/1, § 6), so an advance appears to fall under them, but no text read says how. Credit notes
 * are in no text read.
 */
export type PaymentKind = 'invoice' | 'advance' | 'credit-note';

export interface Certificate {
  readonly debtCents: number;
  readonly issuedOn: string;
}

export interface ProposalInput {
  readonly kind: PaymentKind;
  readonly paymentDay: string;
  /** This payment, or the part of the invoice it pays, excluding VAT. */
  readonly paymentCents: number;
  /** The whole invoice excluding VAT; the certificate threshold looks at the invoice. */
  readonly invoiceCents: number;
  /** What the official service shows for the company on the day of payment. */
  readonly shown: Readonly<Record<Regime, boolean>>;
  readonly certificates: Readonly<Partial<Record<Regime, Certificate>>>;
}

export type ProposalNote =
  /** The certificate limits the amount to the debt. */
  | 'limited-by-certificate'
  | 'certificate-not-valid'
  | 'invoice-below-certificate'
  /** RSVZ's part drops out where RSZ and tax debts are both shown. */
  | 'dropped-both-debts'
  | 'before-start';

export interface ProposalLine {
  readonly regime: Regime;
  readonly percent: number;
  readonly cents: number;
  readonly notes: readonly ProposalNote[];
}

export type Refusal =
  'advance' | 'credit-note' | 'bad-amount' | 'part-exceeds-invoice' | 'none-shown';

export type Proposal =
  | { readonly refusal: Refusal }
  | {
      readonly refusal: null;
      readonly lines: readonly ProposalLine[];
      readonly totalCents: number;
    };

/**
 * The debts behind the percentages of RSZ's service, as its published test scenarios combine them:
 * the social part is 35 for RSZ, 15 for RSVZ and 50 for both. RSVZ stays out of the answer when RSZ
 * and tax debts are both shown. Null for a combination those scenarios don't have: the office then
 * ticks the debts itself.
 */
export function debtsShown({
  social,
  tax,
}: Pick<RetainmentStatus, 'social' | 'tax'>): Readonly<Record<Regime, boolean>> | null {
  const taxed = tax.situation === 'obligation';
  if (social.situation !== 'obligation') return { rsz: false, tax: taxed, rsvz: false };
  if (social.percentage === 35) return { rsz: true, tax: taxed, rsvz: false };
  if (social.percentage === 15) return { rsz: false, tax: taxed, rsvz: true };
  return social.percentage === 50 && !taxed ? { rsz: true, tax: false, rsvz: true } : null;
}

/** A percentage of an amount in whole cents, half a cent up. */
const share = (cents: number, percent: number): number => Math.floor((cents * percent + 50) / 100);

export function certificateValid(certificate: Certificate, paymentDay: string): boolean {
  if (!isDay(certificate.issuedOn)) return false;
  const age = daysBetween(certificate.issuedOn, paymentDay);
  return age >= 0 && age <= WITHHOLDING_RATES.certificateDays;
}

const WITHHELD = { rsz: 'rszCents', tax: 'taxCents', rsvz: 'rsvzCents' } as const;

/**
 * What the recorded payments to a company say was withheld from the day its certificate was issued
 * up to the payment day. The certificate may not count it, so the office asks what is left; Flie
 * subtracts nothing.
 */
export function withheldSince(
  entries: readonly PaymentEntry[],
  regime: Regime,
  issuedOn: string,
  paymentDay: string,
): number {
  if (!isDay(issuedOn)) return 0;
  return payments(entries)
    .map(({ current }) => current)
    .filter(({ paidOn }) => paidOn >= issuedOn && paidOn <= paymentDay)
    .reduce((sum, { withheld }) => sum + (withheld?.[WITHHELD[regime]] ?? 0), 0);
}

export function proposeWithholding(input: ProposalInput): Proposal {
  if (input.kind !== 'invoice') return { refusal: input.kind };
  if (!(input.paymentCents > 0) || !(input.invoiceCents > 0)) return { refusal: 'bad-amount' };
  if (input.paymentCents > input.invoiceCents) return { refusal: 'part-exceeds-invoice' };
  if (!REGIMES.some((regime) => input.shown[regime])) return { refusal: 'none-shown' };
  const lines: ProposalLine[] = [];
  for (const regime of REGIMES) {
    if (!input.shown[regime]) continue;
    const { percent, from, certificate: allowed } = WITHHOLDING_RATES.regimes[regime];
    const notes: ProposalNote[] = [];
    let cents = share(input.paymentCents, percent);
    if (from !== null && input.paymentDay < from) {
      cents = 0;
      notes.push('before-start');
    } else if (regime === 'rsvz' && input.shown.rsz && input.shown.tax) {
      cents = 0;
      notes.push('dropped-both-debts');
    }
    const certificate = input.certificates[regime];
    if (allowed && certificate !== undefined && cents > 0) {
      if (input.invoiceCents < WITHHOLDING_RATES.certificateFromCents)
        notes.push('invoice-below-certificate');
      else if (!certificateValid(certificate, input.paymentDay))
        notes.push('certificate-not-valid');
      else if (certificate.debtCents < cents) {
        cents = certificate.debtCents;
        notes.push('limited-by-certificate');
      }
    }
    lines.push({ regime, percent, cents, notes });
  }
  return { refusal: null, lines, totalCents: lines.reduce((sum, line) => sum + line.cents, 0) };
}

export interface ProposalFile {
  readonly companyNumber: string;
  readonly companyName: string;
  readonly paymentDay: string;
  readonly invoiceReference: string;
  readonly paymentCents: number;
  readonly vatCents: number;
  readonly checkedAt: string;
  readonly lines: readonly ProposalLine[];
  /** What the office confirmed, per regime. */
  readonly confirmed: Readonly<Partial<Record<Regime, number>>>;
}

export const PROPOSAL_CSV_COLUMNS = [
  'payTo',
  'amountEur',
  'proposedEur',
  'ratePercent',
  'baseExclVatEur',
  'companyNumber',
  'companyName',
  'invoiceReference',
  'paymentDay',
  'checkedAt',
  'source',
  'rateVersion',
] as const;

/** The payments the bank or accountant would make: one per withholding, then the contractor. */
export function proposalCsv(file: ProposalFile): string {
  const shared = [
    file.companyNumber,
    file.companyName,
    file.invoiceReference,
    file.paymentDay,
    file.checkedAt,
  ];
  const confirmed = (line: ProposalLine): number => file.confirmed[line.regime] ?? line.cents;
  const withheld = file.lines.reduce((sum, line) => sum + confirmed(line), 0);
  const proposed = file.lines.reduce((sum, line) => sum + line.cents, 0);
  const due = file.paymentCents + file.vatCents;
  const PAY_TO: Readonly<Record<Regime, string>> = {
    rsz: 'RSZ/ONSS',
    tax: 'FOD Financiën/SPF Finances',
    rsvz: 'RSVZ/INASTI',
  };
  const rows: (string | number)[][] = [
    ...file.lines.map((line) => [
      PAY_TO[line.regime],
      plainAmount(confirmed(line)),
      plainAmount(line.cents),
      line.percent,
      plainAmount(file.paymentCents),
      ...shared,
      WITHHOLDING_RATES.regimes[line.regime].source,
      WITHHOLDING_RATES.version,
    ]),
    [
      'contractor',
      plainAmount(due - withheld),
      plainAmount(due - proposed),
      '',
      plainAmount(file.paymentCents),
      ...shared,
      '',
      WITHHOLDING_RATES.version,
    ],
  ];
  return [[...PROPOSAL_CSV_COLUMNS], ...rows]
    .map((row) => `${row.map((value) => csvField(value)).join(',')}\r\n`)
    .join('');
}
