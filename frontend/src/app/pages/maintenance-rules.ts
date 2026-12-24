/**
 * What the saved texts say about an appliance in service (BC57, ADR 0116), worked out in the
 * browser as advice: when a boiler's next service falls, by when a visit is reported, and how often
 * a refrigerant is checked for leaks. A missing fact gives `unknown`, never "no duty". Nothing is
 * refused and nothing says that an appliance is safe or in order. Pure functions.
 */
import type { SiteRegion } from '../api/models';
import { shiftDays } from '../shared/today';

export type ApplianceKind = 'boiler' | 'heat-pump' | 'air-conditioner' | 'refrigeration';
export const APPLIANCE_KINDS: readonly ApplianceKind[] = [
  'boiler',
  'heat-pump',
  'air-conditioner',
  'refrigeration',
];
export type Fuel = 'gas' | 'liquid' | 'solid';
export const FUELS: readonly Fuel[] = ['gas', 'liquid', 'solid'];
export type GasGroup = 'hfc' | 'hfo' | 'blend' | 'none';
export const GAS_GROUPS: readonly GasGroup[] = ['hfc', 'hfo', 'blend', 'none'];
export type VisitKind =
  | 'first-inspection'
  | 'full-service'
  | 'partial-service'
  | 'installed'
  | 'leak-check'
  | 'leak-repair'
  | 'refrigerant-added'
  | 'refrigerant-recovered'
  | 'taken-out';
export const BOILER_VISITS: readonly VisitKind[] = [
  'full-service',
  'partial-service',
  'first-inspection',
];
export const COOLING_VISITS: readonly VisitKind[] = [
  'leak-check',
  'leak-repair',
  'refrigerant-added',
  'refrigerant-recovered',
  'installed',
  'taken-out',
];
export type GasOrigin = 'new' | 'recycled' | 'reclaimed';
export const GAS_ORIGINS: readonly GasOrigin[] = ['new', 'recycled', 'reclaimed'];

export interface ApplianceVisit {
  readonly id: string;
  readonly applianceId: string;
  readonly doneOn: string;
  readonly kind: VisitKind;
  readonly workerId: string | null;
  readonly workerName: string | null;
  readonly workerNumber: string | null;
  readonly companyNumber: string | null;
  readonly reference: string | null;
  readonly refrigerant: string | null;
  readonly quantityGrams: number | null;
  readonly reason: string | null;
  readonly gasOrigin: GasOrigin | null;
  readonly gasSource: string | null;
  readonly findings: string | null;
  readonly reportedOn: string | null;
  readonly recordedAt: string;
}
export interface Appliance {
  readonly id: string;
  readonly worksiteId: string;
  readonly kind: ApplianceKind;
  readonly label: string;
  readonly identifier: string | null;
  readonly buildYear: number | null;
  readonly fuel: Fuel | null;
  readonly powerWatts: number | null;
  readonly refrigerant: string | null;
  readonly gasGroup: GasGroup | null;
  readonly chargeGrams: number | null;
  readonly co2eKg: number | null;
  readonly sealed: boolean | null;
  readonly residential: boolean | null;
  readonly leakDetection: boolean | null;
  readonly endedOn: string | null;
  readonly version: number;
  /** Latest first. */
  readonly visits: readonly ApplianceVisit[];
}

/** The same day `months` later; the last day of the month when that month is shorter. */
export function addMonths(date: string, months: number): string {
  const [year, month, day] = date.split('-').map(Number) as [number, number, number];
  const lastDay = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return new Date(Date.UTC(year, month - 1 + months, Math.min(day, lastDay)))
    .toISOString()
    .slice(0, 10);
}

/** Days of one kind, earliest first. */
const daysOf = (visits: readonly ApplianceVisit[], kinds: readonly VisitKind[]): string[] =>
  visits
    .filter((visit) => kinds.includes(visit.kind))
    .map((visit) => visit.doneOn)
    .sort();

export type ServiceAdvice =
  /** The rule of this region, or of an unrecorded one, is not in Flie. */
  | { readonly kind: 'no-rule' }
  /** The fuel or power decides, and is not recorded. */
  | { readonly kind: 'unknown' }
  /** The Flemish table names no interval for this power. */
  | { readonly kind: 'no-interval' }
  | { readonly kind: 'no-visit'; readonly months: number }
  | {
      readonly kind: 'due';
      readonly months: number;
      readonly due: string;
      /** The decree allows at most three months more, without moving the next due day. */
      readonly latest: string;
      /** Counted from the first inspection, as no full service is recorded. */
      readonly fromInspection: boolean;
    };

/**
 * A central boiler's next full service (Flemish decree of 8 December 2006, art. 8, 4°): every year
 * for solid fuel and for liquid fuel from 20 kW, every two years for gas from 20 kW, with at most
 * three months more between two services, which do not move the rhythm.
 */
export function serviceAdvice(appliance: Appliance, region: SiteRegion | null): ServiceAdvice {
  if (region !== 'flanders') return { kind: 'no-rule' };
  const { fuel, powerWatts } = appliance;
  if (fuel === null || (fuel !== 'solid' && powerWatts === null)) return { kind: 'unknown' };
  if (fuel !== 'solid' && powerWatts !== null && powerWatts < 20_000)
    return { kind: 'no-interval' };
  const months = fuel === 'gas' ? 24 : 12;
  const services = daysOf(appliance.visits, ['full-service']);
  const start = services[0] ?? daysOf(appliance.visits, ['first-inspection']).at(-1);
  if (start === undefined) return { kind: 'no-visit', months };
  let due = addMonths(start, months);
  // A service in the margin counts from the day it was due; any other one from its own day.
  for (const day of services.slice(1))
    due = addMonths(day >= due && day <= addMonths(due, 3) ? due : day, months);
  return {
    kind: 'due',
    months,
    due,
    latest: addMonths(due, 3),
    fromInspection: services.length === 0,
  };
}

/**
 * What the region of the site adds, as a sentence without dates: the Flemish cooling rules, and the
 * Brussels and Walloon ones Flie does not calculate. Null when there is nothing to add.
 */
export function regionNote(
  kind: Appliance['kind'],
  region: SiteRegion | null,
): 'service.brussels' | `leak.${SiteRegion}` | null {
  if (region === null) return null;
  if (kind !== 'boiler') return `leak.${region}`;
  return region === 'brussels' ? 'service.brussels' : null;
}

/** From here on whoever did the visit reports it (art. 15 § 7, as it reads since 1 July 2024). */
const REPORTED_FROM = '2024-07-01';
/**
 * The last day to report a Flemish boiler's first inspection or full service: thirty days after it.
 * Null when the saved rule asks for no report, or when it was reported.
 */
export function reportBy(
  appliance: Appliance,
  visit: ApplianceVisit,
  region: SiteRegion | null,
): string | null {
  const asked =
    region === 'flanders' &&
    appliance.kind === 'boiler' &&
    (visit.kind === 'full-service' || visit.kind === 'first-inspection') &&
    visit.doneOn >= REPORTED_FROM;
  return asked && visit.reportedOn === null ? shiftDays(visit.doneOn, 30) : null;
}

/** Months between leak checks; null when Regulation (EU) 2024/573, art. 5, asks for none. */
type Rhythm = number | null | 'unknown';

/** Art. 5, 1 and 6 for one measure: the first threshold, then the next two tiers. */
function rhythm(
  amount: number | null,
  thresholds: readonly [first: number, sealed: number, second: number, third: number],
  appliance: Appliance,
): Rhythm {
  if (amount === null) return 'unknown';
  const [first, sealedBelow, second, third] = thresholds;
  if (amount < first) return null;
  const { sealed, residential, chargeGrams, leakDetection } = appliance;
  // Labelled as hermetically sealed: exempt below a higher threshold, in a home below 3 kg.
  const small = amount < sealedBelow;
  const lightAtHome = chargeGrams === null ? null : chargeGrams < 3000;
  if (sealed !== false) {
    const exempt =
      small || (residential === true && lightAtHome === true)
        ? true
        : residential === false || lightAtHome === false
          ? false
          : null;
    if (exempt === null || (exempt && sealed === null)) return 'unknown';
    if (exempt) return null;
  }
  const months = amount < second ? 12 : amount < third ? 6 : 3;
  // Detection doubles the interval; unknown detection keeps the shorter one.
  return leakDetection === true ? months * 2 : months;
}

export type LeakAdvice =
  | { readonly kind: 'unknown' }
  /** Under the threshold, or a refrigerant on neither list. */
  | { readonly kind: 'none' }
  | {
      readonly kind: 'due';
      readonly months: number;
      /** Null while no leak check or installation is recorded. */
      readonly due: string | null;
      /** By certified staff within a month of a repair, and after 24 running hours at least (art. 4, 5). */
      readonly recheckBy: string | null;
    };

export function leakAdvice(appliance: Appliance): LeakAdvice {
  const { gasGroup, co2eKg, chargeGrams, visits } = appliance;
  if (gasGroup === null) return { kind: 'unknown' };
  if (gasGroup === 'none') return { kind: 'none' };
  // Annex I by tonnes of CO2 equivalent, annex II part 1 by weight.
  const byCo2 = rhythm(co2eKg, [5_000, 10_000, 50_000, 500_000], appliance);
  const byWeight = rhythm(chargeGrams, [1_000, 2_000, 10_000, 100_000], appliance);
  // A blend's shares are not recorded: when the two measures disagree, Flie does not choose.
  const months =
    gasGroup === 'hfc'
      ? byCo2
      : gasGroup === 'hfo'
        ? byWeight
        : byCo2 === byWeight
          ? byCo2
          : 'unknown';
  if (months === 'unknown') return { kind: 'unknown' };
  if (months === null) return { kind: 'none' };
  const checked = daysOf(visits, ['leak-check']).at(-1);
  const from = checked ?? daysOf(visits, ['installed']).at(-1);
  const repaired = daysOf(visits, ['leak-repair']).at(-1);
  const open = repaired !== undefined && (checked === undefined || checked <= repaired);
  return {
    kind: 'due',
    months,
    due: from === undefined ? null : addMonths(from, months),
    recheckBy: open ? addMonths(repaired, 1) : null,
  };
}

/** What the Flemish copy for the owner names (VLAREL art. 53/7) and this line does not hold. */
export type CopyField =
  | 'refrigerant'
  | 'quantity'
  | 'reason'
  | 'technician'
  | 'workerNumber'
  | 'companyNumber'
  | 'findings'
  | 'gasSource';
export function missingOnCopy(visit: ApplianceVisit): CopyField[] {
  const filled = visit.kind === 'installed' || visit.kind === 'refrigerant-added';
  const moved = filled || visit.kind === 'refrigerant-recovered';
  const asked: readonly (readonly [CopyField, boolean, unknown])[] = [
    ['refrigerant', moved, visit.refrigerant],
    ['quantity', moved, visit.quantityGrams],
    [
      'reason',
      visit.kind === 'refrigerant-added' || visit.kind === 'refrigerant-recovered',
      visit.reason,
    ],
    ['technician', true, visit.workerName],
    ['workerNumber', true, visit.workerNumber],
    ['companyNumber', true, visit.companyNumber],
    [
      'findings',
      visit.kind === 'leak-check' || visit.kind === 'leak-repair' || visit.kind === 'taken-out',
      visit.findings,
    ],
    [
      'gasSource',
      visit.gasOrigin === 'recycled' || visit.gasOrigin === 'reclaimed',
      visit.gasSource,
    ],
  ];
  return asked.filter(([, wanted, value]) => wanted && value === null).map(([field]) => field);
}

export type TaskKind = 'service' | 'report' | 'leak-check' | 'recheck' | 'unknown';
export interface MaintenanceTask {
  readonly appliance: Appliance;
  readonly kind: TaskKind;
  /** Null for an appliance whose next day cannot be worked out. */
  readonly by: string | null;
  readonly visit: ApplianceVisit | null;
}

/** What is still to do for appliances in service, earliest day first, unknown ones last. */
export function maintenanceTasks(
  appliances: readonly Appliance[],
  regionOf: (worksiteId: string) => SiteRegion | null,
): MaintenanceTask[] {
  const tasks = appliances.flatMap((appliance): MaintenanceTask[] => {
    const region = regionOf(appliance.worksiteId);
    const task = (
      kind: TaskKind,
      by: string | null,
      visit: ApplianceVisit | null = null,
    ): MaintenanceTask => ({ appliance, kind, by, visit });
    // A visit is reported also when the appliance went out of service afterwards.
    const reports = appliance.visits.flatMap((visit) => {
      const by = reportBy(appliance, visit, region);
      return by === null ? [] : [task('report', by, visit)];
    });
    if (appliance.endedOn !== null) return reports;
    if (appliance.kind === 'boiler') {
      const advice = serviceAdvice(appliance, region);
      if (advice.kind === 'due') return [...reports, task('service', advice.due)];
      return advice.kind === 'no-interval' ? reports : [...reports, task('unknown', null)];
    }
    const advice = leakAdvice(appliance);
    if (advice.kind === 'none') return reports;
    if (advice.kind === 'unknown') return [task('unknown', null)];
    return [
      ...(advice.recheckBy === null ? [] : [task('recheck', advice.recheckBy)]),
      advice.due === null ? task('unknown', null) : task('leak-check', advice.due),
    ];
  });
  const rank = (task: MaintenanceTask): string => task.by ?? '9999';
  return tasks.sort((a, b) => (rank(a) < rank(b) ? -1 : rank(a) > rank(b) ? 1 : 0));
}
