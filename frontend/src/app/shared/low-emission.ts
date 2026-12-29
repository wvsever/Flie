/**
 * The low-emission zone check (BC21, ADR 0035), worked out in the browser for the Plan page.
 * Flie ships no zone rule: it checks planned vehicles against the versions the company recorded.
 * Unknown never counts as allowed and never warns; it is shown as not checked, with why. A Euro
 * standard estimated from the first registration date may warn but never counts as allowed
 * (ADR 0035 amendment of 5 December 2026).
 */
import type {
  DayPass,
  Derogation,
  EmissionFacts,
  EuroStandard,
  Fuel,
  LezRegion,
  LowEmissionZone,
  N1Class,
  N2Mass,
  VehicleCategory,
  VehicleView,
  ZoneCriterion,
  ZoneException,
  ZoneRule,
} from '../api/models';

export const FUELS: readonly Fuel[] = ['diesel', 'petrol', 'gas', 'electric', 'hydrogen'];
export const VEHICLE_CATEGORIES: readonly VehicleCategory[] = ['m1', 'n1', 'n2', 'n3'];
export const N1_CLASSES: readonly N1Class[] = ['i', 'ii', 'iii'];
export const N2_MASSES: readonly N2Mass[] = ['light', 'heavy'];
export const REGIONS: readonly LezRegion[] = ['flanders', 'brussels', 'wallonia'];
/**
 * Least clean first; the heavy Euro VI letters stand where they rank against the light steps. No
 * saved zone text names Euro 6e or 6e-bis: that they are at least 6d is an assumption (ADR 0035).
 */
export const EURO_STANDARDS: readonly EuroStandard[] = [
  'euro-0',
  'euro-1',
  'euro-2',
  'euro-3',
  'euro-4',
  'euro-5',
  'euro-6',
  'euro-6d-temp',
  'euro-6d',
  'euro-6e',
  'euro-6e-bis',
  'euro-vi-d',
  'euro-vi-e',
  'euro-7',
];

/**
 * The version of a zone's criteria in force on a day: the latest `effectiveFrom` on or before
 * it, and on equal days the one recorded last. The server decides the same way.
 */
export function ruleInForce(rules: readonly ZoneRule[], day: string): ZoneRule | null {
  let found: ZoneRule | null = null;
  for (const rule of rules) {
    if (rule.effectiveFrom > day) continue;
    if (
      found === null ||
      rule.effectiveFrom > found.effectiveFrom ||
      (rule.effectiveFrom === found.effectiveFrom && rule.recordedAt > found.recordedAt)
    )
      found = rule;
  }
  return found;
}

/**
 * Why a vehicle at a site in a zone could not be checked. A site in no recorded zone has nothing
 * to check and is not listed (ADR 0035 amendment of 4 December 2026). 'estimated' is a standard
 * estimated from the first registration date that would let the vehicle in: it never counts as
 * allowed, so the office reads the standard from the registration certificate.
 */
export type NotChecked =
  | 'no-rule'
  | 'vehicle-facts'
  | 'not-covered'
  | 'n1-class'
  | 'n2-mass'
  | 'no-estimate'
  | 'estimated';

/** A Euro standard estimated from the first registration date. */
export interface Estimate {
  readonly standard: EuroStandard;
  /** The region whose table it was read from; null where the three regions' tables agree. */
  readonly region: LezRegion | null;
}

export type ZoneOutcome =
  | { readonly kind: 'allowed'; readonly rule: ZoneRule }
  | {
      readonly kind: 'not-allowed';
      readonly rule: ZoneRule;
      readonly criterion: ZoneCriterion;
      /** Set when the warning rests on an estimated standard. */
      readonly estimate: Estimate | null;
    }
  | {
      readonly kind: 'unknown';
      readonly why: NotChecked;
      readonly rule: ZoneRule | null;
      readonly estimate?: Estimate;
    };

/** The facts the check reads; the amendment's facts are optional for older callers. */
export type CheckedFacts = Pick<EmissionFacts, 'fuel' | 'category' | 'euroStandard'> &
  Partial<
    Pick<EmissionFacts, 'n1Class' | 'n2Mass' | 'mobileCrane' | 'hybridCo2' | 'firstRegisteredOn'>
  >;

/**
 * One table of first registration dates: from each day on, the standard a new vehicle had to
 * meet; null where the saved texts leave the cell in doubt or name a step the vehicle's Euro fact
 * cannot hold. Before the first row there is no estimate.
 */
type Table = readonly (readonly [from: string, standard: EuroStandard | null])[];

/*
 * The dates read from the regional texts (ADR 0035 amendment of 5 December 2026): an AI reading
 * of the saved copies, not validated figures (D-f7c4af95-289d-4999-aaf3-792c8f543e82). The
 * Flemish tables (government decree of 26 February 2016, art. 2, § 3, version from 15 December
 * 2025; flemish-lez-government-decree-2016), Brussels annex 1 (decree of 25 January 2018, tables
 * 1 to 5, replaced by art. 12 of the decree of 30 June 2022, Gazette of 11 July 2022, pp. 55410 to
 * 55416, brussels-lez-gazette-2022-07-11; table 5's last row changed by art. 7 of the decree of
 * 14 March 2024) and the Walloon annex 1 (decree of 17 January 2019, walloon-lez-decree-2019-fr)
 * agree for cars (M1) and vans of class I from Euro 1 on. Rule check, 6 December 2026: every row
 * below matches the saved texts; the Brussels rows were read from the Gazette's page images
 * (the annex is printed as an image and its text layer is not readable), Dutch and French.
 */
const LIGHT_FROM_EURO_4: Table = [
  ['2006-01-01', 'euro-4'],
  ['2011-01-01', 'euro-5'],
  ['2015-09-01', 'euro-6'],
  ['2019-09-01', 'euro-6d-temp'],
  ['2021-01-01', 'euro-6d'],
];
const M1: Table = [
  ['1992-07-01', 'euro-1'],
  ['1997-01-01', 'euro-2'],
  ['2001-01-01', 'euro-3'],
  ...LIGHT_FROM_EURO_4,
];
const N1_CLASS_I: Table = [
  ['1994-10-01', 'euro-1'],
  ['1998-01-01', 'euro-2'],
  ['2001-01-01', 'euro-3'],
  ...LIGHT_FROM_EURO_4,
];
/** N1 class II or III (and M2), Flanders and Brussels. */
const N1_CLASS_II_III: Table = [
  ['1994-10-01', 'euro-1'],
  ['1998-01-01', 'euro-2'],
  ['2002-01-01', 'euro-3'],
  ['2007-01-01', 'euro-4'],
  ['2012-01-01', 'euro-5'],
  ['2016-09-01', 'euro-6'],
  ['2020-09-01', 'euro-6d-temp'],
  ['2022-01-01', 'euro-6d'],
];
/**
 * The Walloon annex dates Euro 6d from 1 January 2021, while its 6d-TEMP row runs to 31 December
 * 2021: in doubt for 2021, Euro 6d alone from 1 January 2022.
 */
const N1_CLASS_II_III_WALLONIA: Table = [
  ...N1_CLASS_II_III.slice(0, 7),
  ['2021-01-01', null],
  ['2022-01-01', 'euro-6d'],
];
/** N3 lorries and N2 above 2,610 kg, Flanders; every lorry in Wallonia, whose annex has one column. */
const HEAVY: Table = [
  ['1993-10-01', 'euro-1'],
  ['1996-10-01', 'euro-2'],
  ['2001-10-01', 'euro-3'],
  ['2006-10-01', 'euro-4'],
  ['2009-10-01', 'euro-5'],
  ['2014-01-01', 'euro-6'],
];
/**
 * Brussels table 5: no Euro standard before the first row; its Dutch Euro II row is misprinted
 * ("vanaf 1 oktober 1996 tot en met 30 september 1996", where the French reads 30 September 2001),
 * and from 1 September 2019 it names Euro VId and VIe, whose dates do not match the regulation's
 * letters D and E, so a first registration date cannot tell them apart (ADR 0035, fifth reading).
 */
const HEAVY_BRUSSELS: Table = [
  ['0000-01-01', 'euro-0'],
  ['1993-10-01', 'euro-1'],
  ['1996-10-01', null],
  ['2001-10-01', 'euro-3'],
  ['2006-10-01', 'euro-4'],
  ['2009-10-01', 'euro-5'],
  ['2014-01-01', 'euro-6'],
  ['2019-09-01', null],
];
/**
 * N2 up to 2,610 kg: the Flemish table (art. 2, § 3, 4°) and Brussels table 4, whose Euro II row
 * has the same misprint as table 5. Brussels names the last step "Euro VId"; the papers of such a
 * lorry show the light-duty Euro 6d from the same day (ADR 0035, Euro codes on the papers).
 */
const N2_LIGHT: Table = [
  ['1993-10-01', 'euro-1'],
  ['1996-10-01', 'euro-2'],
  ['2001-10-01', 'euro-3'],
  ['2006-10-01', 'euro-4'],
  ['2012-01-01', 'euro-5'],
  ['2016-09-01', 'euro-6'],
  ['2022-01-01', 'euro-6d'],
];
const N2_LIGHT_BRUSSELS: Table = [
  ['0000-01-01', 'euro-0'],
  ['1993-10-01', 'euro-1'],
  ['1996-10-01', null],
  ...N2_LIGHT.slice(2),
];
/** Only Brussels has rows for vehicles older than the first Euro standard. */
const withoutStandard = (table: Table): Table => [['0000-01-01', 'euro-0'], ...table];

function read(table: Table, day: string): EuroStandard | null {
  let found: EuroStandard | null = null;
  for (const [from, standard] of table) if (from <= day) found = standard;
  return found;
}

function tableFor(
  category: VehicleCategory,
  n1Class: N1Class | null,
  n2Mass: N2Mass | null,
  region: LezRegion | null,
): { readonly table: Table; readonly region: LezRegion | null } | null {
  if (category === 'n2') {
    if (region === 'wallonia') return { table: HEAVY, region };
    // Flanders and Brussels split these lorries at a reference mass of 2,610 kg.
    if (region === null || n2Mass === null) return null;
    if (n2Mass === 'light')
      return { table: region === 'brussels' ? N2_LIGHT_BRUSSELS : N2_LIGHT, region };
    return { table: region === 'brussels' ? HEAVY_BRUSSELS : HEAVY, region };
  }
  if (category === 'n1' && n1Class === null) return null;
  const light = category === 'm1' ? M1 : n1Class === 'i' && category === 'n1' ? N1_CLASS_I : null;
  // Without a region, only where the three regions agree: cars and class I vans from Euro 1.
  if (region === null) return light === null ? null : { table: light, region: null };
  if (category === 'n3') return { table: region === 'brussels' ? HEAVY_BRUSSELS : HEAVY, region };
  const table = light ?? (region === 'wallonia' ? N1_CLASS_II_III_WALLONIA : N1_CLASS_II_III);
  return { table: region === 'brussels' ? withoutStandard(table) : table, region };
}

/**
 * A Euro standard estimated from the first registration date, with the table of the zone's
 * region. Null when the vehicle has a standard recorded, has no date, or lacks the class the
 * tables need; when the tables differ and the zone has no region; or when the cell is in doubt.
 */
export function estimateEuro(facts: CheckedFacts, region: LezRegion | null): Estimate | null {
  const day = facts.firstRegisteredOn ?? null;
  if (facts.euroStandard !== null || day === null || facts.category === null) return null;
  const found = tableFor(facts.category, facts.n1Class ?? null, facts.n2Mass ?? null, region);
  if (found === null) return null;
  const standard = read(found.table, day);
  return standard === null ? null : { standard, region: found.region };
}

/**
 * The criterion for a fuel and category: for a mobile crane the one for cranes, for a hybrid the
 * one for hybrids up to its CO2, else the one for a van's weight class or an N2 lorry's mass. A
 * crane or hybrid without a criterion of its own is checked like any other vehicle.
 */
function criterionFor(
  facts: CheckedFacts,
  rule: ZoneRule,
): ZoneCriterion | 'n1-class' | 'n2-mass' | 'not-covered' {
  const covering = rule.criteria.filter(
    (item) =>
      item.fuel === facts.fuel && item.categories.includes(facts.category as VehicleCategory),
  );
  const crane = covering.find((item) => item.kind === 'mobile-crane');
  if (facts.mobileCrane === true && crane !== undefined) return crane;
  const co2 = facts.hybridCo2 ?? null;
  const applies = (item: ZoneCriterion): boolean =>
    (item.n1Classes === undefined ||
      (facts.n1Class != null && item.n1Classes.includes(facts.n1Class))) &&
    (item.n2Masses === undefined || (facts.n2Mass != null && item.n2Masses.includes(facts.n2Mass)));
  const hybrid = covering.find(
    (item) =>
      item.hybridMaxCo2 !== undefined && co2 !== null && co2 <= item.hybridMaxCo2 && applies(item),
  );
  if (hybrid !== undefined) return hybrid;
  const matches = covering.filter(
    (item) => item.kind === undefined && item.hybridMaxCo2 === undefined,
  );
  const found = matches.find(applies);
  if (found !== undefined) return found;
  if (matches.length === 0) return 'not-covered';
  // The version splits vans by class or N2 lorries by mass, and the vehicle's is not recorded.
  if (facts.category === 'n1' && (facts.n1Class ?? null) === null) return 'n1-class';
  if (facts.category === 'n2' && (facts.n2Mass ?? null) === null) return 'n2-mass';
  return 'not-covered';
}

/**
 * Light Euro 6d and heavy Euro VI-D rank the same: Brussels calls a light N2's 6d "Euro VId". That
 * VId and VIe mean the letters D and E is an inference (ADR 0035, fifth reading).
 */
const rank = (standard: EuroStandard): number =>
  EURO_STANDARDS.indexOf(standard === 'euro-vi-d' ? 'euro-6d' : standard);
const atLeast = (standard: EuroStandard, minimum: EuroStandard): boolean =>
  rank(standard) >= rank(minimum);

/**
 * Whether a version of a zone's criteria lets a vehicle with these facts in. Without a recorded
 * standard, one estimated from the first registration date with the zone region's table may warn,
 * but never counts as allowed.
 */
export function zoneAccess(
  facts: CheckedFacts,
  rule: ZoneRule,
  region: LezRegion | null = null,
): ZoneOutcome {
  if (facts.fuel === null || facts.category === null)
    return { kind: 'unknown', why: 'vehicle-facts', rule };
  const criterion = criterionFor(facts, rule);
  if (typeof criterion === 'string') return { kind: 'unknown', why: criterion, rule };
  if (criterion.access === 'allowed') return { kind: 'allowed', rule };
  if (criterion.access === 'banned' || criterion.access === 'derogation')
    return { kind: 'not-allowed', rule, criterion, estimate: null };
  if (criterion.minimumEuro === null) return { kind: 'unknown', why: 'vehicle-facts', rule };
  if (facts.euroStandard !== null)
    return atLeast(facts.euroStandard, criterion.minimumEuro)
      ? { kind: 'allowed', rule }
      : { kind: 'not-allowed', rule, criterion, estimate: null };
  const estimate = estimateEuro(facts, region);
  if (estimate === null)
    return {
      kind: 'unknown',
      why: (facts.firstRegisteredOn ?? null) === null ? 'vehicle-facts' : 'no-estimate',
      rule,
    };
  return atLeast(estimate.standard, criterion.minimumEuro)
    ? { kind: 'unknown', why: 'estimated', rule, estimate }
    : { kind: 'not-allowed', rule, criterion, estimate };
}

/** The part of a planned shift the check reads. */
export interface PlannedVisit {
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

/** One vehicle at one site on one day, with the people planned there who hold it. */
export interface ZoneCheck {
  readonly key: string;
  readonly vehicle: VehicleView;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
  readonly workerNames: readonly string[];
  readonly zone: LowEmissionZone | null;
  readonly outcome: ZoneOutcome;
  /** A plan kept against this warning under the same rule version; null otherwise. */
  readonly kept: ZoneException | null;
  /** A day pass recorded for this vehicle, zone and day, for a warning; null otherwise. */
  readonly dayPass: DayPass | null;
  /** A derogation or permit that covers this day, the one that lasts longest; null otherwise. */
  readonly derogation: Derogation | null;
  /**
   * For a warning: the passes recorded for this vehicle in this zone in that calendar year, and
   * the number per year the version in force holds, null when it holds none (unknown).
   */
  readonly passes: { readonly used: number; readonly limit: number | null } | null;
}

const holds = (
  assignment: {
    readonly workerId: string;
    readonly startsOn: string;
    readonly endsOn: string | null;
  },
  workerId: string,
  date: string,
): boolean =>
  assignment.workerId === workerId &&
  assignment.startsOn <= date &&
  (assignment.endsOn === null || assignment.endsOn >= date);

/**
 * For every planned shift at a site in a recorded zone whose worker holds a vehicle that day, the
 * vehicle at that site on that day: allowed, not allowed or unknown. A kept exception counts only
 * for the rule version it answered, so a newer version warns again. A recorded day pass answers a
 * warning for its vehicle, zone and day, and is counted per calendar year; a withdrawn pass does neither.
 * A derogation or permit answers a warning on each day from its first to its last.
 * Sorted by day, site and vehicle.
 */
export function planChecks(
  shifts: readonly PlannedVisit[],
  vehicles: readonly VehicleView[],
  zones: readonly LowEmissionZone[],
  exceptions: readonly ZoneException[],
  dayPasses: readonly DayPass[] = [],
  derogations: readonly Derogation[] = [],
): ZoneCheck[] {
  const zoneOfSite = new Map<string, LowEmissionZone>();
  for (const zone of zones) for (const site of zone.worksiteIds) zoneOfSite.set(site, zone);
  const checks = new Map<string, ZoneCheck>();
  for (const shift of shifts) {
    for (const vehicle of vehicles) {
      if (!vehicle.assignments.some((a) => holds(a, shift.workerId, shift.date))) continue;
      const key = `${shift.date}/${shift.worksiteId}/${vehicle.id}`;
      const existing = checks.get(key);
      if (existing !== undefined) {
        if (!existing.workerNames.includes(shift.workerName))
          checks.set(key, {
            ...existing,
            workerNames: [...existing.workerNames, shift.workerName],
          });
        continue;
      }
      const zone = zoneOfSite.get(shift.worksiteId) ?? null;
      // A site in no recorded zone has nothing to check: most sites, every day.
      if (zone === null) continue;
      const rule = ruleInForce(zone.rules, shift.date);
      const outcome: ZoneOutcome =
        rule === null
          ? { kind: 'unknown', why: 'no-rule', rule: null }
          : zoneAccess(vehicle, rule, zone.region);
      const warned = outcome.kind === 'not-allowed' ? outcome : null;
      const kept =
        warned === null
          ? null
          : (exceptions.find(
              (e) =>
                e.vehicleId === vehicle.id &&
                e.worksiteId === shift.worksiteId &&
                e.date === shift.date &&
                e.ruleId === warned.rule.id,
            ) ?? null);
      const passes =
        warned === null
          ? []
          : dayPasses.filter(
              (pass) =>
                pass.vehicleId === vehicle.id &&
                pass.zoneId === zone.id &&
                (pass.withdrawnAt ?? null) === null,
            );
      const year = shift.date.slice(0, 4);
      checks.set(key, {
        key,
        vehicle,
        worksiteId: shift.worksiteId,
        worksiteLabel: shift.worksiteLabel,
        date: shift.date,
        workerNames: [shift.workerName],
        zone,
        outcome,
        kept,
        dayPass: passes.find((pass) => pass.date === shift.date) ?? null,
        derogation:
          warned === null
            ? null
            : (derogations
                .filter(
                  (d) =>
                    d.vehicleId === vehicle.id &&
                    d.zoneId === zone.id &&
                    d.firstDay <= shift.date &&
                    d.lastDay >= shift.date,
                )
                .sort((a, b) => b.lastDay.localeCompare(a.lastDay))[0] ?? null),
        passes:
          warned === null
            ? null
            : {
                used: passes.filter((pass) => pass.date.startsWith(year)).length,
                limit: warned.rule.dayPassesPerYear,
              },
      });
    }
  }
  return [...checks.values()].sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      a.worksiteLabel.localeCompare(b.worksiteLabel) ||
      a.vehicle.label.localeCompare(b.vehicle.label),
  );
}
