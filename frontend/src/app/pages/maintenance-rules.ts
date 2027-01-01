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
  readonly parts: string | null;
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
  /** Where the proof is that it was on the market before its European end date (BC98). */
  readonly marketProof: string | null;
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
      /** Flanders allows three months more, without moving the next due day; Brussels none (null). */
      readonly latest: string | null;
      /** Counted from the first inspection, as no full service is recorded. */
      readonly fromInspection: boolean;
    };

/**
 * Brussels (decree of 21 June 2018, art. 2.2.1, §§ 2 and 3, version of November 2024): a periodic
 * check every two years for gas and every year for other fuels, whatever the power, counted from the
 * last one or else from the acceptance check, with no margin. A full service stands for the periodic
 * check and a first inspection for the acceptance check; the page says so.
 */
function brusselsService({ fuel, visits }: Appliance): ServiceAdvice {
  if (fuel === null) return { kind: 'unknown' };
  const months = fuel === 'gas' ? 24 : 12;
  const checked = daysOf(visits, ['full-service']).at(-1);
  // Solid fuel has no acceptance check to count from (art. 2.1.1).
  const accepted = fuel === 'solid' ? undefined : daysOf(visits, ['first-inspection']).at(-1);
  const start = checked ?? accepted;
  if (start === undefined) return { kind: 'no-visit', months };
  return {
    kind: 'due',
    months,
    due: addMonths(start, months),
    latest: null,
    fromInspection: checked === undefined,
  };
}

/**
 * A central boiler's next full service (Flemish decree of 8 December 2006, art. 8, 4°): every year
 * for solid fuel and for liquid fuel from 20 kW, every two years for gas from 20 kW, with at most
 * three months more between two services, which do not move the rhythm.
 */
export function serviceAdvice(appliance: Appliance, region: SiteRegion | null): ServiceAdvice {
  if (region === 'brussels') return brusselsService(appliance);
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
 * What the region of the site adds, as a sentence without dates: the cooling rules of the region,
 * and what Brussels asks for a boiler besides the periodic check. Null when there is nothing to add.
 */
export function regionNote(
  kind: Appliance['kind'],
  region: SiteRegion | null,
): 'service.brussels' | `leak.${SiteRegion}` | null {
  if (region === null) return null;
  if (kind !== 'boiler') return `leak.${region}`;
  return region === 'brussels' ? 'service.brussels' : null;
}

/** Regulation (EU) 2024/573, annex IV, 9(b) and 9(c): the first end date a split system can have. */
const MARKET_ENDS = { 'heat-pump': '2027-01-01', 'air-conditioner': '2029-01-01' } as const;
/**
 * The day a heat pump or air conditioner was placed when that start-up may need proof that it was
 * on the market before (art. 13(19)), with the first end date of its kind. The register does not
 * hold whether it is a split system, so it may need none; null when it surely does not.
 */
export function marketProofAsked(
  appliance: Pick<Appliance, 'kind' | 'gasGroup' | 'chargeGrams' | 'co2eKg' | 'visits'>,
): { readonly placedOn: string; readonly from: string } | null {
  const { kind, gasGroup, chargeGrams, co2eKg, visits } = appliance;
  if (kind !== 'heat-pump' && kind !== 'air-conditioner') return null;
  if (gasGroup === 'none') return null;
  // The GWP that follows from the plate; under 150 the first end date is in 2035. The plate rounds.
  if (chargeGrams !== null && co2eKg !== null && (co2eKg * 1000) / chargeGrams < 140) return null;
  const from = MARKET_ENDS[kind];
  const placedOn = visits.find((visit) => visit.kind === 'installed')?.doneOn;
  return placedOn !== undefined && placedOn >= from ? { placedOn, from } : null;
}

/**
 * From here on a visit is reported: in Flanders since art. 15 § 7 reads so, in Brussels since the
 * version that was read (November 2024, art. 2.2.2, § 4, and 4.2.1, 11°). Earlier visits stay out.
 */
const REPORTED_FROM = { flanders: '2024-07-01', brussels: '2024-12-01' } as const;
/**
 * The last day to report a boiler's first inspection or full service in Flanders or Brussels: thirty
 * days after it. Null when the rule asks for no report, or when it was reported.
 */
export function reportBy(
  appliance: Appliance,
  visit: ApplianceVisit,
  region: SiteRegion | null,
): string | null {
  if (region !== 'flanders' && region !== 'brussels') return null;
  const asked =
    appliance.kind === 'boiler' &&
    (visit.kind === 'full-service' ||
      // Brussels asks no acceptance check for solid fuel (art. 2.1.1).
      (visit.kind === 'first-inspection' &&
        !(region === 'brussels' && appliance.fuel === 'solid'))) &&
    visit.doneOn >= REPORTED_FROM[region];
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

export interface LeakLoss {
  readonly year: string;
  readonly addedGrams: number;
  /** A top-up of the year has no quantity, so the loss is at least this. */
  readonly partial: boolean;
  /** Top-ups of the calendar year over the nominal charge, in percent; null without a charge. */
  readonly percent: number | null;
}

/**
 * The relative leak loss of one calendar year, up to and including `until`: every top-up over the
 * nominal charge (VLAREM II, art. 1.1.2, "L = (B/N) x 100%"; the Brussels guide of 6 March 2025 has
 * the same formula, per circuit). Null when the year has no top-up on record.
 */
export function leakLoss(
  { visits, chargeGrams }: Appliance,
  year: string,
  until = `${year}-12-31`,
): LeakLoss | null {
  const added = visits.filter(
    ({ kind, doneOn }) =>
      kind === 'refrigerant-added' && doneOn.startsWith(year) && doneOn <= until,
  );
  if (added.length === 0) return null;
  const addedGrams = added.reduce((sum, visit) => sum + (visit.quantityGrams ?? 0), 0);
  return {
    year,
    addedGrams,
    partial: added.some((visit) => visit.quantityGrams === null),
    percent: chargeGrams === null || chargeGrams === 0 ? null : (addedGrams / chargeGrams) * 100,
  };
}

/**
 * Whether the loss limits of the region apply (VLAREM II, art. 5.16.3.3, § 5, through art. 6.8.1.2
 * also for small sites; in Brussels for HFCs). A refrigerant on neither list may still harm the
 * ozone layer, which has its own threshold in Flanders, so there it stays unknown.
 */
function lossLimited(appliance: Appliance, region: 'flanders' | 'brussels'): boolean | null {
  const { gasGroup, co2eKg, sealed } = appliance;
  if (gasGroup === 'hfo') return false;
  if (gasGroup === 'none') return region === 'flanders' ? null : false;
  if (gasGroup === null || co2eKg === null) return null;
  // Below 5 tonnes Brussels can still ask it, for compressors above 10 kW, which Flie does not hold.
  if (co2eKg < 5_000) return region === 'flanders' ? false : null;
  if (co2eKg >= 10_000 || sealed === false) return true;
  // Labelled as hermetically sealed: exempt in Flanders below 10 tonnes; not read for Brussels.
  return region === 'flanders' && sealed === true ? false : null;
}

export interface LossWarning {
  readonly kind:
    /** Above 5 %, but whether the limit applies to this appliance is not known. */
    | 'perhaps'
    | 'over5'
    /** Above 10 % in each of two calendar years in a row. */
    | 'twice'
    /** Flanders: above 100 % with a charge of more than 30 kg. */
    | 'over100';
  /** The calendar years it is about, earliest first. */
  readonly years: readonly string[];
}
export interface LossAdvice {
  /** The latest two calendar years with a top-up, newest first. */
  readonly years: readonly LeakLoss[];
  readonly warnings: readonly LossWarning[];
}

/** The leak loss per calendar year with the limits it passes; null where Flie holds no such rule. */
export function lossAdvice(appliance: Appliance, region: SiteRegion | null): LossAdvice | null {
  if (appliance.kind === 'boiler' || (region !== 'flanders' && region !== 'brussels')) return null;
  const added = daysOf(appliance.visits, ['refrigerant-added']);
  const all = [...new Set(added.map((day) => day.slice(0, 4)))].flatMap(
    (year) => leakLoss(appliance, year) ?? [],
  );
  if (all.length === 0) return null;
  const above = (losses: readonly LeakLoss[], limit: number): string[] =>
    losses.filter(({ percent }) => (percent ?? 0) > limit).map(({ year }) => year);
  const latest = all.slice(-2);
  const years = [...latest].reverse();
  const limited = lossLimited(appliance, region);
  if (limited === false) return { years, warnings: [] };
  const over5 = above(latest, 5);
  if (limited === null)
    return { years, warnings: over5.length > 0 ? [{ kind: 'perhaps', years: over5 }] : [] };
  // Every pair counts, not only the latest years: the twelve months can still be running.
  const over10 = above(all, 10);
  const second = over10.filter((year) => over10.includes(String(Number(year) - 1))).at(-1);
  const over100 =
    region === 'flanders' && (appliance.chargeGrams ?? 0) > 30_000 ? above(latest, 100) : [];
  const warnings: LossWarning[] = [
    { kind: 'over5', years: over5 },
    { kind: 'twice', years: second === undefined ? [] : [String(Number(second) - 1), second] },
    { kind: 'over100', years: over100 },
  ];
  return { years, warnings: warnings.filter((warning) => warning.years.length > 0) };
}

/** What the Flemish copy for the owner names (VLAREL art. 53/7) and this line does not hold. */
export type CopyField =
  | 'refrigerant'
  | 'quantity'
  | 'charge'
  | 'co2e'
  | 'reason'
  | 'technician'
  | 'workerNumber'
  | 'companyNumber'
  | 'findings'
  | 'gasSource';
export function missingOnCopy(
  visit: ApplianceVisit,
  { chargeGrams, co2eKg }: Pick<Appliance, 'chargeGrams' | 'co2eKg'>,
): CopyField[] {
  const filled = visit.kind === 'installed' || visit.kind === 'refrigerant-added';
  const moved = filled || visit.kind === 'refrigerant-recovered';
  const asked: readonly (readonly [CopyField, boolean, unknown])[] = [
    ['refrigerant', moved, visit.refrigerant],
    ['quantity', moved, visit.quantityGrams],
    // The nominal charge, also in tonnes of CO2 equivalent (2°, a).
    ['charge', visit.kind === 'installed', chargeGrams],
    ['co2e', visit.kind === 'installed', co2eKg],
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
