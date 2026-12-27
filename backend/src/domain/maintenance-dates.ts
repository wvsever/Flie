/**
 * How many maintenance jobs the weekly office e-mail counts (BC57, ADR 0116): the ones the Overview
 * counts, which the browser works out in `maintenance-rules.ts`. The nightly run has no browser, so
 * the rules that decide the last days stand here too; `maintenance-dates.test.ts` compares the two.
 * The articles are explained in the browser's file. An appliance whose next day is unknown is not
 * counted. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { monthsFrom } from './inspection-visits';
import type { ApplianceFields, ApplianceVisit, VisitKind } from './maintained-appliances';
import type { SiteRegion } from './sites';
import { addDays } from './timesheets';

export type DatedVisit = Pick<ApplianceVisit, 'kind' | 'doneOn' | 'reportedOn'>;
export type DatedAppliance = Pick<
  ApplianceFields,
  | 'kind'
  | 'fuel'
  | 'powerWatts'
  | 'gasGroup'
  | 'chargeGrams'
  | 'co2eKg'
  | 'sealed'
  | 'residential'
  | 'leakDetection'
  | 'endedOn'
> & { readonly region: SiteRegion | null; readonly visits: readonly DatedVisit[] };

/** The same day `months` later; the last day of the month when that month is shorter. */
export const monthsLater = (from: LocalDate, months: number): LocalDate =>
  addDays(monthsFrom(from, months), 1);

/** Days of one kind, earliest first. */
const daysOf = (visits: readonly DatedVisit[], kind: VisitKind): LocalDate[] =>
  visits
    .filter((visit) => visit.kind === kind)
    .map((visit) => visit.doneOn)
    .sort();

/** The next full service of a boiler; null without a rule, a fact or a visit to count from. */
function serviceDay({ region, fuel, powerWatts, visits }: DatedAppliance): LocalDate | null {
  if (fuel === null || (region !== 'brussels' && region !== 'flanders')) return null;
  const months = fuel === 'gas' ? 24 : 12;
  const services = daysOf(visits, 'full-service');
  const inspected = daysOf(visits, 'first-inspection').at(-1);
  if (region === 'brussels') {
    const start = services.at(-1) ?? (fuel === 'solid' ? undefined : inspected);
    return start === undefined ? null : monthsLater(start, months);
  }
  if (fuel !== 'solid' && (powerWatts === null || powerWatts < 20_000)) return null;
  const start = services[0] ?? inspected;
  if (start === undefined) return null;
  let due = monthsLater(start, months);
  // A service in the three months of margin does not move the rhythm.
  for (const day of services.slice(1))
    due = monthsLater(day >= due && day <= monthsLater(due, 3) ? due : day, months);
  return due;
}

const REPORTED_FROM = { flanders: '2024-07-01', brussels: '2024-12-01' } as const;
/** The last day to report a visit to a boiler; null when no report is asked, or it was made. */
function reportDay({ kind, fuel, region }: DatedAppliance, visit: DatedVisit): LocalDate | null {
  if (kind !== 'boiler' || (region !== 'flanders' && region !== 'brussels')) return null;
  const asked =
    visit.kind === 'full-service' ||
    (visit.kind === 'first-inspection' && !(region === 'brussels' && fuel === 'solid'));
  return asked && visit.doneOn >= REPORTED_FROM[region] && visit.reportedOn === null
    ? addDays(visit.doneOn, 30)
    : null;
}

/** Months between leak checks for one measure; null when none is asked. */
function rhythm(
  amount: number | null,
  [first, sealedBelow, second, third]: readonly [number, number, number, number],
  { sealed, residential, chargeGrams, leakDetection }: DatedAppliance,
): number | null | 'unknown' {
  if (amount === null) return 'unknown';
  if (amount < first) return null;
  if (sealed !== false) {
    const lightAtHome = chargeGrams === null ? null : chargeGrams < 3000;
    const exempt =
      amount < sealedBelow || (residential === true && lightAtHome === true)
        ? true
        : residential === false || lightAtHome === false
          ? false
          : null;
    if (exempt === null || (exempt && sealed === null)) return 'unknown';
    if (exempt) return null;
  }
  const months = amount < second ? 12 : amount < third ? 6 : 3;
  return leakDetection === true ? months * 2 : months;
}

/** The next leak check, and the check after a repair, as far as they are known. */
function leakDays(appliance: DatedAppliance): LocalDate[] {
  const { gasGroup, co2eKg, chargeGrams, visits } = appliance;
  if (gasGroup === null || gasGroup === 'none') return [];
  const byCo2 = rhythm(co2eKg, [5_000, 10_000, 50_000, 500_000], appliance);
  const byWeight = rhythm(chargeGrams, [1_000, 2_000, 10_000, 100_000], appliance);
  const months =
    gasGroup === 'hfc' ? byCo2 : gasGroup === 'hfo' || byCo2 === byWeight ? byWeight : 'unknown';
  if (months === null || months === 'unknown') return [];
  const checked = daysOf(visits, 'leak-check').at(-1);
  const from = checked ?? daysOf(visits, 'installed').at(-1);
  const repaired = daysOf(visits, 'leak-repair').at(-1);
  return [
    ...(from === undefined ? [] : [monthsLater(from, months)]),
    ...(repaired !== undefined && (checked === undefined || checked <= repaired)
      ? [monthsLater(repaired, 1)]
      : []),
  ];
}

/** How many jobs of an appliance have a last day up to and including `until`, or passed. */
export function maintenanceDue(appliance: DatedAppliance, until: LocalDate): number {
  const days: (LocalDate | null)[] = appliance.visits.map((visit) => reportDay(appliance, visit));
  // A visit is reported also when the appliance went out of service afterwards.
  if (appliance.endedOn === null)
    days.push(...(appliance.kind === 'boiler' ? [serviceDay(appliance)] : leakDays(appliance)));
  return days.filter((day) => day !== null && day <= until).length;
}
