/**
 * The facts behind the Flemish premium for an asbestos roof replaced under solar panels, on a
 * building that is not a home (BC111, ADR 0218). The amount and the last days are worked out in the
 * browser, as advice. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { monthsLater } from './maintenance-dates';
import { addDays } from './timesheets';
import { answer, day, reading, refuse, whole, type Body, type Read } from './record-fields';

export const ROOF_ANSWERS = ['home', 'heated', 'before2006', 'rebuilt'] as const;
/** Whole numbers: areas in square decimetres, prices in cents without VAT. */
export const ROOF_NUMBERS = [
  'clearedDm2',
  'underlayDm2',
  'slatesDm2',
  'corrugatedDm2',
  'panelCount',
  'panelDm2',
  'removalCents',
  'disposalCents',
] as const;
/** A day may be planned, so it may lie ahead. */
export const ROOF_DAYS = [
  'quoteSignedOn',
  'firstInvoiceOn',
  'activationOn',
  'serviceOn',
  'notifiedOn',
  'paymentAskedOn',
] as const;
/** What the signed certificate, the invoices and the application must state (art. 6.4.1/5/2, § 3). */
export const ROOF_PAPERS = [
  'removalPrice',
  'disposalPrice',
  'areaPerKind',
  'worksDeclaration',
  'fullyRemoved',
  'roofRenewed',
  'notHeated',
  'handlingCertificate',
  'goodPractice',
  'ownSite',
  'installerCertificate',
] as const;
export type RoofPaper = (typeof ROOF_PAPERS)[number];

export type RoofPremiumFields = Readonly<
  Record<(typeof ROOF_ANSWERS)[number], boolean | null> &
    Record<(typeof ROOF_NUMBERS)[number], number | null> &
    Record<(typeof ROOF_DAYS)[number], LocalDate | null>
> & { readonly papers: readonly RoofPaper[] };

const LAST_ACTIVATION = '2029-12-31';
const LAST_NOTICE = '2031-09-30';
const LAST_REQUEST = '2031-12-31';
/** Days ahead a last day is named, and after it that it stays: a choice, no legal period. */
const NAMED_BEFORE = 60;
const NAMED_AFTER = 30;

export type RoofStep = 'activate' | 'notify' | 'ask';
export interface RoofStepDue {
  readonly step: RoofStep;
  readonly lastOn: LocalDate;
}
/** What decides the next step; the answers rule a building out. */
export type DatedRoof = Pick<
  RoofPremiumFields,
  (typeof ROOF_ANSWERS)[number] | 'activationOn' | 'serviceOn' | 'notifiedOn' | 'paymentAskedOn'
>;

/**
 * The step of the premium whose last day comes first; null for a building without a right to it or
 * when all is asked. `dateLines` in `roof-premium-rules.ts` shows the same days in the browser;
 * `roof-premium-dates.test.ts` compares the two.
 */
export function nextRoofStep(facts: DatedRoof): RoofStepDue | null {
  const { activationOn, serviceOn, notifiedOn, paymentAskedOn } = facts;
  if (facts.home === true || facts.heated === true || facts.rebuilt === true) return null;
  if (facts.before2006 === false || (activationOn ?? '') > LAST_ACTIVATION) return null;
  const earliest = (...days: (LocalDate | null)[]): LocalDate =>
    days.filter((one) => one !== null).sort()[0] ?? '';
  const steps: RoofStepDue[] = [];
  if (activationOn === null) steps.push({ step: 'activate', lastOn: LAST_ACTIVATION });
  if (notifiedOn !== null) {
    if (paymentAskedOn === null)
      steps.push({ step: 'ask', lastOn: earliest(monthsLater(notifiedOn, 3), LAST_REQUEST) });
  } else if (serviceOn !== null || activationOn !== null)
    steps.push({
      step: 'notify',
      lastOn: earliest(
        serviceOn === null ? null : monthsLater(serviceOn, 3),
        activationOn === null ? null : monthsLater(activationOn, 24),
        LAST_NOTICE,
      ),
    });
  return steps.sort((a, b) => a.lastOn.localeCompare(b.lastOn))[0] ?? null;
}

/** The next step from 60 days before its last day until 30 days after it. */
export function roofStepDue(facts: DatedRoof, today: LocalDate): RoofStepDue | null {
  const next = nextRoofStep(facts);
  return next !== null &&
    next.lastOn <= addDays(today, NAMED_BEFORE) &&
    next.lastOn >= addDays(today, -NAMED_AFTER)
    ? next
    : null;
}

const LARGEST = 1_000_000_000;

export function readRoofPremium(body: Body): Read<RoofPremiumFields> {
  return reading(() => {
    const seen: unknown = body['papers'] ?? [];
    if (!Array.isArray(seen) || seen.some((one) => !ROOF_PAPERS.some((known) => known === one)))
      return refuse('papers', 'unknown');
    const facts = Object.fromEntries([
      ...ROOF_ANSWERS.map((field) => [field, answer(body, field)] as const),
      ...ROOF_NUMBERS.map((field) => [field, whole(body, field, 0, LARGEST)] as const),
      ...ROOF_DAYS.map((field) => [field, day(body, field)] as const),
    ]) as Omit<RoofPremiumFields, 'papers'>;
    return { ...facts, papers: ROOF_PAPERS.filter((paper) => seen.includes(paper)) };
  });
}
