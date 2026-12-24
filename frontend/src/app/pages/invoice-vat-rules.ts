/**
 * Which VAT treatment Flie suggests for a line of an invoice for construction work (BC10,
 * ADR 0165), from what the office answers about the customer, the building and the work. Read in
 * `vat-royal-decree-1-art-20` (reverse charge), `vat-royal-decree-1-art-5`, table A of royal decree
 * no. 20, headings XXXI and XXXVII, and its art. 1quater/1 (heat pumps, VAT due from 2026 to 2030),
 * with the tax administration's circulars 2025/C/47, 2025/C/48 and 2026/C/19. An AI reading, not
 * legal validation. The office confirms every line and can choose otherwise. Pure functions.
 */
import type { InvoiceLine, TaxCode, VatTreatment } from '../api/models';
import { localToday } from '../shared/today';

/** Raise it with every change to a rule; a confirmed line keeps the version it was made with. */
export const VAT_RULES_VERSION = 1;

export const VAT_TREATMENTS = [
  'normal',
  'reverse-charge',
  'renovation',
  'rebuild',
  'heat-pump',
] as const satisfies readonly VatTreatment[];
export const VAT_CUSTOMERS = ['returns', 'end-user', 'other'] as const;
export const VAT_JOBS = [
  'existing-home',
  'rebuild',
  'rebuild-undeclared',
  'new-home',
  'special',
  'other',
] as const;
export const VAT_USES = ['private', 'mixed'] as const;
export const VAT_WORKS = [
  'works',
  'private-part',
  'business-rooms',
  'heat-pump',
  'fossil-heating',
  'outside',
  'cleaning',
  'demolition',
  'not-works',
] as const;
export type VatCustomer = (typeof VAT_CUSTOMERS)[number];
export type VatJob = (typeof VAT_JOBS)[number];
export type VatUse = (typeof VAT_USES)[number];
export type VatWork = (typeof VAT_WORKS)[number];

/** What the office answered; it stays on the page and is never sent or stored. */
export interface VatAnswers {
  readonly customer: VatCustomer | null;
  readonly job: VatJob | null;
  /** How the home is used once the work is done. */
  readonly use: VatUse | null;
  /** The calendar year in which an existing home was first occupied. */
  readonly occupiedIn: number | null;
}

export type VatReason =
  | 'missing'
  | 'not-works'
  | 'reverse-charge'
  | 'fossil-heating'
  | 'outside'
  | 'cleaning'
  | 'demolition'
  | 'business-rooms'
  | 'special'
  | 'rebuild'
  | 'customer-other'
  | 'job-other'
  | 'new-home'
  | 'heat-pump-new-home'
  | 'split'
  | 'renovation'
  | 'heat-pump'
  | 'young-home';

/** The treatment suggested, or null when the answers do not lead to one. */
export interface VatSuggestion {
  readonly treatment: VatTreatment | null;
  readonly reason: VatReason;
}

const suggest = (treatment: VatTreatment | null, reason: VatReason): VatSuggestion => ({
  treatment,
  reason,
});
const MISSING = suggest(null, 'missing');

/**
 * The suggestion for one line. The reverse charge comes before every reduced rate, and work that
 * the reduced rates leave out comes before the questions about the age and use of the building.
 */
export function suggestVat(
  answers: VatAnswers,
  work: VatWork | null,
  invoiceYear: number,
): VatSuggestion {
  const { customer, job, use, occupiedIn } = answers;
  if (work === null) return MISSING;
  if (work === 'not-works') return suggest('normal', 'not-works');
  if (customer === null) return MISSING;
  if (customer === 'returns') return suggest('reverse-charge', 'reverse-charge');
  if (work === 'cleaning') return suggest('normal', 'cleaning');
  if (job === null) return MISSING;
  // Schools and care homes have rules of their own, also for what the next lines leave out.
  if (job === 'special') return suggest(null, 'special');
  if (work === 'fossil-heating' || work === 'outside' || work === 'business-rooms')
    return suggest('normal', work);
  if (job === 'rebuild') return suggest('rebuild', 'rebuild');
  if (work === 'demolition') return suggest('normal', 'demolition');
  if (customer === 'other') return suggest('normal', 'customer-other');
  if (job === 'other') return suggest('normal', 'job-other');
  // Art. 1quater/1 follows the moment the VAT falls due, taken here as the year of this invoice.
  const heatPump = work === 'heat-pump' && invoiceYear >= 2026 && invoiceYear <= 2030;
  if (job !== 'existing-home') {
    if (!heatPump) return suggest('normal', 'new-home');
    if (use === null) return MISSING;
    return use === 'mixed' ? suggest(null, 'split') : suggest('heat-pump', 'heat-pump-new-home');
  }
  if (occupiedIn === null) return MISSING;
  const old = occupiedIn <= invoiceYear - 10;
  if (!old && !heatPump) return suggest('normal', 'young-home');
  if (work !== 'private-part') {
    if (use === null) return MISSING;
    if (use === 'mixed') return suggest(null, 'split');
  }
  return old ? suggest('renovation', 'renovation') : suggest('heat-pump', 'heat-pump');
}

/** A typed year of first occupation, or null when it is not a year up to that of the invoice. */
export function occupationYear(text: string, invoiceYear: number): number | null {
  const typed = text.trim();
  const year = /^\d{4}$/.test(typed) ? Number(typed) : 0;
  return year >= 1500 && year <= invoiceYear ? year : null;
}

/**
 * Whether a treatment was confirmed in a year before that of the invoice. The ten years and the
 * period for heat pumps count in calendar years, so the office confirms such a line again.
 */
export const confirmedEarlier = (
  vat: InvoiceLine['vat'],
  invoiceYear: number,
  timeZone: string,
): boolean =>
  vat !== null && Number(localToday(timeZone, new Date(vat.confirmedAt)).slice(0, 4)) < invoiceYear;

/** The answers that confirmed lines already show, so a next line does not ask them again. */
export function knownAnswers(
  lines: readonly Pick<InvoiceLine, 'vat'>[],
): Pick<VatAnswers, 'customer' | 'job'> {
  const given = lines.map((line) => line.vat?.treatment);
  if (given.includes('reverse-charge')) return { customer: 'returns', job: null };
  if (given.includes('rebuild')) return { customer: null, job: 'rebuild' };
  if (given.includes('renovation')) return { customer: 'end-user', job: 'existing-home' };
  if (given.includes('heat-pump')) return { customer: 'end-user', job: null };
  return { customer: null, job: null };
}

const RATES: Readonly<Record<VatTreatment, number>> = {
  normal: 2100,
  'reverse-charge': 0,
  renovation: 600,
  rebuild: 600,
  'heat-pump': 600,
};
/** Words in a tax code's own label or statement that name one treatment. */
const NAMED: Readonly<Partial<Record<VatTreatment, RegExp>>> = {
  'reverse-charge': /verlegd|verlegging|medecontractant|autoliquidation|co-?contractant|reverse/i,
  renovation: /ten minste tien jaar|au moins dix ans|renovat|rénovat/i,
  rebuild: /afbraak|heropbouw|démolition|reconstruction|rebuil/i,
  'heat-pump': /minder dan tien jaar|moins de dix ans|warmtepomp|pompes? à chaleur|heat pump/i,
};

/**
 * The company's codes at the rate of a treatment: first those whose words name it, then those that
 * name none, and last those that name another one.
 */
export function vatCodes(
  treatment: VatTreatment,
  codes: readonly TaxCode[],
): { readonly codes: readonly TaxCode[]; readonly first: TaxCode | null } {
  const rank = (code: TaxCode): number => {
    const words = `${code.label}\n${code.invoiceNote ?? ''}`;
    if (NAMED[treatment]?.test(words) === true) return 0;
    return Object.values(NAMED).some((known) => known.test(words)) ? 2 : 1;
  };
  const fitting = codes
    .filter((code) => code.active && code.rateBasisPoints === RATES[treatment])
    .map((code) => ({ code, rank: rank(code) }))
    .sort((a, b) => a.rank - b.rank);
  // A 0% code may stand for an exemption, and a code can name another treatment: the office picks.
  const [best] = fitting;
  const usable = best !== undefined && best.rank < (treatment === 'reverse-charge' ? 1 : 2);
  return { codes: fitting.map(({ code }) => code), first: usable ? best.code : null };
}
