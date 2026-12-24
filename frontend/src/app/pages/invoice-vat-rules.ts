/**
 * Which VAT treatment Flie suggests for a line of an invoice or a quotation for construction work
 * (BC10, ADRs 0165 and 0174), from what the office answers about the customer, the building and the
 * work. Read in `vat-royal-decree-1-art-20` (reverse charge), `vat-royal-decree-1-art-5` and
 * `vat-rates-royal-decree-20-coordinated`: table A, headings XXXI, XXXII, XXXIII, XXXVI, XXXVII and
 * XL (6%), table B, headings X and XI (12%), and art. 1quater/1 (heat pumps, VAT due from 2026 to
 * 2030); with the tax administration's circulars 2018/C/6, 2022/C/73, 2025/C/47, 2025/C/48 and 2026/C/19. An
 * AI reading, not legal validation. The office confirms every line and can choose otherwise. Pure
 * functions.
 */
import type { InvoiceLine, TaxCode, VatTreatment } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';

/** Raise it with every change to a rule; a confirmed line keeps the version it was made with. */
export const VAT_RULES_VERSION = 2;

export const VAT_TREATMENTS = [
  'normal',
  'reverse-charge',
  'renovation',
  'rebuild',
  'heat-pump',
  'education',
  'social-housing',
  'adapted-home',
  'disability-housing',
  'public-housing',
  'social-letting',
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
/** The buildings with a rate of their own, and to whom the work is invoiced. */
export const VAT_SPECIALS = [
  'school',
  'social',
  'adapted',
  'disability',
  'public',
  'care',
  'letting',
  'let-care',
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
export type VatSpecial = (typeof VAT_SPECIALS)[number];
export type VatUse = (typeof VAT_USES)[number];
export type VatWork = (typeof VAT_WORKS)[number];

/** What the office answered; it stays on the page and is never sent or stored. */
export interface VatAnswers {
  readonly customer: VatCustomer | null;
  readonly job: VatJob | null;
  /** Which building with a rate of its own, when the job is `special`. */
  readonly special: VatSpecial | null;
  /** How the home is used once the work is done. */
  readonly use: VatUse | null;
  /** The calendar year in which an existing home was first occupied. */
  readonly occupiedIn: number | null;
  /** Nobody has lived there yet. Asked only for a building that can have the 12% rate. */
  readonly notOccupied: boolean;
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
  | 'rebuild'
  | 'customer-other'
  | 'job-other'
  | 'new-home'
  | 'heat-pump-new-home'
  | 'split'
  | 'renovation'
  | 'heat-pump'
  | 'young-home'
  | 'education'
  | 'social-housing'
  | 'adapted-home'
  | 'disability-housing'
  | 'public-housing'
  | 'social-letting'
  | 'school-outside'
  | 'split-care'
  | 'split-heating'
  | 'special-fossil'
  | 'special-unclear';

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

/** Art. 1quater/1 follows the moment the VAT falls due, taken here as the year of the invoice. */
const heatPumpYear = (work: VatWork, invoiceYear: number): boolean =>
  work === 'heat-pump' && invoiceYear >= 2026 && invoiceYear <= 2030;

/** Heating has rules of its own, which "work on the private part only" would hide. */
const splitFor = (work: VatWork, reason: 'split' | 'split-care'): VatSuggestion =>
  suggest(null, work === 'heat-pump' || work === 'fossil-heating' ? 'split-heating' : reason);

const SPECIAL_TREATMENTS = {
  school: 'education',
  social: 'social-housing',
  adapted: 'adapted-home',
  disability: 'disability-housing',
  public: 'public-housing',
  care: 'public-housing',
  letting: 'social-letting',
  'let-care': 'social-letting',
} as const satisfies Record<VatSpecial, VatTreatment>;

/** Residential buildings run by a body: a reception, offices or a workshop are left out. */
export const isCareBuilding = (special: VatSpecial | null): boolean =>
  special === 'care' || special === 'let-care' || special === 'disability';
/** At 12%, unless the building is old enough for the 6% of heading XXXI. */
export const asksAge = ({ customer, special }: VatAnswers): boolean =>
  special === 'care' ||
  special === 'public' ||
  (customer === 'end-user' && (special === 'letting' || special === 'let-care'));

/** Royal decree no. 20, table A, headings XXXII, XXXIII, XXXVI and XL; table B, X and XI. */
function suggestSpecial(answers: VatAnswers, work: VatWork, invoiceYear: number): VatSuggestion {
  const { special, use, occupiedIn, notOccupied } = answers;
  if (special === null) return MISSING;
  const unclear = suggest(null, 'special-unclear');
  // Only heading XL does not leave out what lies outside; circular 2018/C/6, points 6 and 36.
  if (work === 'outside')
    return special === 'school'
      ? suggest('education', 'school-outside')
      : suggest('normal', 'outside');
  if (work === 'demolition') return unclear;
  // The main use of a school decides for the whole building (the same circular, points 17 and 24);
  // elsewhere only housing counts.
  if (work === 'business-rooms' && special !== 'school') return suggest('normal', 'business-rooms');
  if (special !== 'school' && work !== 'private-part') {
    if (use === null) return MISSING;
    if (use === 'mixed') return splitFor(work, isCareBuilding(special) ? 'split-care' : 'split');
  }
  const treatment = SPECIAL_TREATMENTS[special];
  if (asksAge(answers)) {
    if (occupiedIn === null && !notOccupied) return MISSING;
    // Headings XXXI, § 2, and art. 1quater/1, § 2, 1°, take in those who run a care building.
    if (!notOccupied && occupiedIn !== null && occupiedIn <= invoiceYear - 10) {
      if (work !== 'fossil-heating') return suggest('renovation', 'renovation');
      // The circular on heading XI sends smaller work on an old home to heading XXXI.
      if (treatment === 'social-letting') return unclear;
    } else if (heatPumpYear(work, invoiceYear))
      return suggest('heat-pump', notOccupied ? 'heat-pump-new-home' : 'heat-pump');
  }
  return suggest(treatment, work === 'fossil-heating' ? 'special-fossil' : treatment);
}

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
  // These buildings have rules of their own, also for what the next lines leave out.
  if (job === 'special') return suggestSpecial(answers, work, invoiceYear);
  if (work === 'fossil-heating' || work === 'outside' || work === 'business-rooms')
    return suggest('normal', work);
  if (job === 'rebuild') return suggest('rebuild', 'rebuild');
  if (work === 'demolition') return suggest('normal', 'demolition');
  if (customer === 'other') return suggest('normal', 'customer-other');
  if (job === 'other') return suggest('normal', 'job-other');
  const heatPump = heatPumpYear(work, invoiceYear);
  if (job !== 'existing-home') {
    if (!heatPump) return suggest('normal', 'new-home');
    if (use === null) return MISSING;
    return use === 'mixed' ? splitFor(work, 'split') : suggest('heat-pump', 'heat-pump-new-home');
  }
  if (occupiedIn === null) return MISSING;
  const old = occupiedIn <= invoiceYear - 10;
  if (!old && !heatPump) return suggest('normal', 'young-home');
  if (work !== 'private-part') {
    if (use === null) return MISSING;
    if (use === 'mixed') return splitFor(work, 'split');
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
): Pick<VatAnswers, 'customer' | 'job' | 'special'> {
  const given = lines.map((line) => line.vat?.treatment);
  const nothing = { customer: null, job: null, special: null };
  if (given.includes('reverse-charge')) return { ...nothing, customer: 'returns' };
  if (given.includes('rebuild')) return { ...nothing, job: 'rebuild' };
  // These two stand for two kinds of building each, so that question is asked again.
  if (given.includes('public-housing') || given.includes('social-letting'))
    return { ...nothing, job: 'special' };
  for (const special of ['school', 'social', 'adapted', 'disability'] as const)
    if (given.includes(SPECIAL_TREATMENTS[special])) return { ...nothing, job: 'special', special };
  // A home or a care building of ten years: what the work is done on is asked again.
  if (given.includes('renovation') || given.includes('heat-pump'))
    return { ...nothing, customer: 'end-user' };
  return nothing;
}

const RATES: Readonly<Record<VatTreatment, number>> = {
  normal: 2100,
  'reverse-charge': 0,
  renovation: 600,
  rebuild: 600,
  'heat-pump': 600,
  education: 600,
  'social-housing': 600,
  'adapted-home': 600,
  'disability-housing': 600,
  'public-housing': 1200,
  'social-letting': 1200,
};
/** What to say when the company has no active tax code at the rate of a treatment. */
export const noVatCodeKey = (treatment: VatTreatment): MessageKey =>
  treatment === 'normal'
    ? 'invoiceVat.noCode.normal'
    : treatment === 'reverse-charge'
      ? 'invoiceVat.noCode.reverse-charge'
      : RATES[treatment] === 1200
        ? 'invoiceVat.noCode.twelve'
        : 'invoiceVat.noCode.reduced';
/** Words in a tax code's own label or statement that name one treatment. */
const NAMED: Readonly<Partial<Record<VatTreatment, RegExp>>> = {
  'reverse-charge': /verlegd|verlegging|medecontractant|autoliquidation|co-?contractant|reverse/i,
  renovation: /ten minste tien jaar|au moins dix ans|renovat|rénovat/i,
  rebuild: /afbraak|heropbouw|démolition|reconstruction|rebuil/i,
  'heat-pump': /minder dan tien jaar|moins de dix ans|warmtepomp|pompes? à chaleur|heat pump/i,
  education: /onderwijs|\bschool|enseignement|scolaire|\bécole|education/i,
  'social-housing': /XXXVI(?!I)|sociale huisvest|sociale woning|logements? socia|social housing/i,
  'adapted-home': /XXXII(?!I)|aangepaste? (?:privé)?woning|logements? adapté|adapted home/i,
  'disability-housing': /XXXIII|woningcomplex|complexes? d.habitation/i,
  'public-housing': /rubriek X\b|rubrique X\b/i,
  'social-letting': /rubriek XI\b|rubrique XI\b|privé-initiatief|initiative privée/i,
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
