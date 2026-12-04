/**
 * The low-emission zone check (BC21, ADR 0035), worked out in the browser for the Plan page.
 * Flie ships no zone rule: it checks planned vehicles against the versions the company recorded.
 * Unknown never counts as allowed and never warns; it is shown as not checked, with why.
 */
import type {
  EmissionFacts,
  EuroStandard,
  Fuel,
  LowEmissionZone,
  VehicleCategory,
  VehicleView,
  ZoneCriterion,
  ZoneException,
  ZoneRule,
} from '../api/models';

export const FUELS: readonly Fuel[] = ['diesel', 'petrol', 'gas', 'electric', 'hydrogen'];
export const VEHICLE_CATEGORIES: readonly VehicleCategory[] = ['m1', 'n1', 'n2', 'n3'];
/** In order, least clean first. */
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
 * to check and is not listed (ADR 0035 amendment of 4 December 2026).
 */
export type NotChecked = 'no-rule' | 'vehicle-facts' | 'not-covered';

export type ZoneOutcome =
  | { readonly kind: 'allowed'; readonly rule: ZoneRule }
  | { readonly kind: 'not-allowed'; readonly rule: ZoneRule; readonly criterion: ZoneCriterion }
  | { readonly kind: 'unknown'; readonly why: NotChecked; readonly rule: ZoneRule | null };

/** Whether a version of a zone's criteria lets a vehicle with these facts in. */
export function zoneAccess(facts: EmissionFacts, rule: ZoneRule): ZoneOutcome {
  if (facts.fuel === null || facts.category === null)
    return { kind: 'unknown', why: 'vehicle-facts', rule };
  const criterion = rule.criteria.find(
    (item) =>
      item.fuel === facts.fuel && item.categories.includes(facts.category as VehicleCategory),
  );
  if (criterion === undefined) return { kind: 'unknown', why: 'not-covered', rule };
  if (criterion.access === 'allowed') return { kind: 'allowed', rule };
  if (criterion.access === 'banned') return { kind: 'not-allowed', rule, criterion };
  if (facts.euroStandard === null || criterion.minimumEuro === null)
    return { kind: 'unknown', why: 'vehicle-facts', rule };
  return EURO_STANDARDS.indexOf(facts.euroStandard) >= EURO_STANDARDS.indexOf(criterion.minimumEuro)
    ? { kind: 'allowed', rule }
    : { kind: 'not-allowed', rule, criterion };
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
 * vehicle at that site on that day: allowed, not allowed or unknown. A kept exception counts only for the rule version
 * it answered, so a newer version warns again. Sorted by day, site and vehicle.
 */
export function planChecks(
  shifts: readonly PlannedVisit[],
  vehicles: readonly VehicleView[],
  zones: readonly LowEmissionZone[],
  exceptions: readonly ZoneException[],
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
        rule === null ? { kind: 'unknown', why: 'no-rule', rule: null } : zoneAccess(vehicle, rule);
      const kept =
        outcome.kind === 'not-allowed'
          ? (exceptions.find(
              (e) =>
                e.vehicleId === vehicle.id &&
                e.worksiteId === shift.worksiteId &&
                e.date === shift.date &&
                e.ruleId === outcome.rule.id,
            ) ?? null)
          : null;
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
