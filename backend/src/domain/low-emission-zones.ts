/**
 * Low-emission zones (BC21, ADR 0035). Flie ships no zone rule: an administrator records each
 * zone and each version of its criteria from a day, with the published source they read. The
 * browser checks planned vehicles against the version in force; the server only keeps the facts
 * valid and decides which version is in force when a plan is kept against a warning.
 */
import { isLocalDate, type LocalDate } from './dates';

export const FUELS = ['diesel', 'petrol', 'gas', 'electric', 'hydrogen'] as const;
export type Fuel = (typeof FUELS)[number];

/** M1 car, N1 van, N2 and N3 lorries. */
export const VEHICLE_CATEGORIES = ['m1', 'n1', 'n2', 'n3'] as const;
export type VehicleCategory = (typeof VEHICLE_CATEGORIES)[number];

/** In order: a later standard is cleaner than an earlier one. */
export const EURO_STANDARDS = [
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
] as const;
export type EuroStandard = (typeof EURO_STANDARDS)[number];

export const ZONE_ACCESS = ['allowed', 'banned', 'minimum'] as const;
export type ZoneAccess = (typeof ZONE_ACCESS)[number];

export const ZONE_NAME_MAX = 80;
export const SOURCE_TITLE_RANGE = [3, 200] as const;
export const SOURCE_URL_MAX = 500;
export const MAX_CRITERIA = 40;
export const EXCEPTION_REASON_RANGE = [3, 500] as const;

/** What one criterion of a rule version says about a fuel in some vehicle categories. */
export interface ZoneCriterion {
  readonly fuel: Fuel;
  readonly categories: readonly VehicleCategory[];
  readonly access: ZoneAccess;
  /** Set only, and always, when the access is 'minimum'. */
  readonly minimumEuro: EuroStandard | null;
}

export interface ZoneRule {
  readonly id: string;
  readonly zoneId: string;
  readonly effectiveFrom: LocalDate;
  readonly sourceTitle: string;
  readonly sourceUrl: string;
  readonly sourceCheckedOn: LocalDate;
  readonly criteria: readonly ZoneCriterion[];
  readonly recordedBy: string;
  readonly recordedAt: string;
}

export interface LowEmissionZone {
  readonly id: string;
  readonly name: string;
  readonly state: 'active' | 'archived';
  readonly version: number;
}

/** A vehicle's emission facts; each null until an administrator records it. */
export interface EmissionFacts {
  readonly fuel: Fuel | null;
  readonly category: VehicleCategory | null;
  readonly euroStandard: EuroStandard | null;
}

const isOneOf =
  <T extends string>(values: readonly T[]) =>
  (value: unknown): value is T =>
    typeof value === 'string' && (values as readonly string[]).includes(value);

export const isFuel = isOneOf(FUELS);
export const isVehicleCategory = isOneOf(VEHICLE_CATEGORIES);
export const isEuroStandard = isOneOf(EURO_STANDARDS);
const isZoneAccess = isOneOf(ZONE_ACCESS);

export type FieldProblem = { readonly field: string; readonly reason: string };

/** One fact: absent leaves it unchanged (undefined), null clears it. */
export function readFact<T>(
  value: unknown,
  guard: (value: unknown) => value is T,
  field: string,
): { readonly value: T | null | undefined } | FieldProblem {
  if (value === undefined) return { value: undefined };
  if (value === null) return { value: null };
  return guard(value) ? { value } : { field, reason: 'unknown-value' };
}

/** A source address: https only, as typed, at most 500 characters. */
export function readSourceUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (text.length > SOURCE_URL_MAX) return null;
  try {
    const url = new URL(text);
    return url.protocol === 'https:' && url.hostname !== '' ? text : null;
  } catch {
    return null;
  }
}

/**
 * The criteria of a rule version: one to forty, each a fuel with one or more categories and an
 * access, a minimum Euro standard exactly when the access is 'minimum', and no fuel and
 * category covered twice.
 */
export function readCriteria(value: unknown): readonly ZoneCriterion[] | FieldProblem {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_CRITERIA)
    return { field: 'criteria', reason: 'count' };
  const covered = new Set<string>();
  const criteria: ZoneCriterion[] = [];
  for (const raw of value as unknown[]) {
    if (typeof raw !== 'object' || raw === null) return { field: 'criteria', reason: 'shape' };
    const item = raw as Readonly<Record<string, unknown>>;
    if (!isFuel(item['fuel'])) return { field: 'criteria.fuel', reason: 'unknown-value' };
    const categories = item['categories'];
    if (
      !Array.isArray(categories) ||
      categories.length === 0 ||
      !(categories as unknown[]).every(isVehicleCategory)
    )
      return { field: 'criteria.categories', reason: 'unknown-value' };
    if (!isZoneAccess(item['access'])) return { field: 'criteria.access', reason: 'unknown-value' };
    const minimum = item['minimumEuro'] ?? null;
    if (item['access'] === 'minimum' ? !isEuroStandard(minimum) : minimum !== null)
      return { field: 'criteria.minimumEuro', reason: 'minimum-with-access' };
    const unique = [...new Set(categories as VehicleCategory[])];
    for (const category of unique) {
      const key = `${item['fuel']}/${category}`;
      if (covered.has(key)) return { field: 'criteria', reason: 'overlapping-criteria' };
      covered.add(key);
    }
    criteria.push({
      fuel: item['fuel'],
      categories: VEHICLE_CATEGORIES.filter((category) => unique.includes(category)),
      access: item['access'],
      minimumEuro: item['access'] === 'minimum' ? (minimum as EuroStandard) : null,
    });
  }
  return criteria;
}

/** A date the source was read: a valid day, not after today. */
export function readCheckedOn(value: unknown, today: LocalDate): LocalDate | FieldProblem {
  if (!isLocalDate(value)) return { field: 'sourceCheckedOn', reason: 'date' };
  return value > today ? { field: 'sourceCheckedOn', reason: 'in-the-future' } : value;
}

/**
 * The version of a zone's criteria in force on a day: the latest `effectiveFrom` on or before
 * it, and on equal days the one recorded last. Null when none applies yet.
 */
export function ruleInForce(rules: readonly ZoneRule[], day: LocalDate): ZoneRule | null {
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

/** A reason a plan is kept against a warning: trimmed, 3 to 500 characters. */
export function readExceptionReason(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  return text.length < EXCEPTION_REASON_RANGE[0] || text.length > EXCEPTION_REASON_RANGE[1]
    ? null
    : text;
}
