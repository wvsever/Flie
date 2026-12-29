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

/**
 * As a list: 'euro-vi-d' and 'euro-vi-e' are a heavy vehicle's Euro VI with that letter
 * (Regulation (EU) 582/2011); the browser decides which standard is at least another.
 */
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
  'euro-6e',
  'euro-6e-bis',
  'euro-vi-d',
  'euro-vi-e',
  'euro-7',
] as const;
export type EuroStandard = (typeof EURO_STANDARDS)[number];

export const ZONE_ACCESS = ['allowed', 'banned', 'minimum', 'derogation'] as const;

/**
 * The N1 weight classes by reference mass (Regulation (EC) No 715/2007, annex I): I up to
 * 1,305 kg, II up to 1,760 kg, III above. The class the administrator types is the one that counts.
 */
export const N1_CLASSES = ['i', 'ii', 'iii'] as const;
export type N1Class = (typeof N1_CLASSES)[number];

/** A lorry of category N2 up to ('light') or above ('heavy') a reference mass of 2,610 kg. */
export const N2_MASSES = ['light', 'heavy'] as const;
export type N2Mass = (typeof N2_MASSES)[number];
/** A hybrid's CO2 in g/km, from the papers or in a criterion. */
export const CO2_MAX = 999;

/** The region whose instrument a zone follows; it names the table an estimate is read from. */
export const REGIONS = ['flanders', 'brussels', 'wallonia'] as const;
export type Region = (typeof REGIONS)[number];
export type ZoneAccess = (typeof ZONE_ACCESS)[number];

export const ZONE_NAME_MAX = 80;
export const SOURCE_TITLE_RANGE = [3, 200] as const;
export const SOURCE_URL_MAX = 500;
export const MAX_CRITERIA = 40;
export const EXCEPTION_REASON_RANGE = [3, 500] as const;
/** Day passes per vehicle and calendar year, as the office read the number in the source. */
export const DAY_PASSES_MAX = 366;
export const DAY_PASS_REFERENCE_MAX = 100;
/** The longest reason a day pass is withdrawn for; the reason is optional. */
export const DAY_PASS_WITHDRAWAL_REASON_MAX = 200;
/** No vehicle on the road was first registered before this day. */
export const FIRST_REGISTRATION_MIN = '1900-01-01';

/** What one criterion of a rule version says about a fuel in some vehicle categories. */
export interface ZoneCriterion {
  readonly fuel: Fuel;
  readonly categories: readonly VehicleCategory[];
  readonly access: ZoneAccess;
  /** Set only, and always, when the access is 'minimum'. */
  readonly minimumEuro: EuroStandard | null;
  /**
   * Only for a criterion on vans (N1) alone: the weight classes it covers. Absent, it covers
   * every class, so versions recorded before classes existed read as they did.
   */
  readonly n1Classes?: readonly N1Class[];
  /** Only for a criterion on N2 lorries alone; absent, it covers both masses. */
  readonly n2Masses?: readonly N2Mass[];
  /**
   * Only for N3 alone: the criterion is about mobile cranes, which may enter, may not, or only
   * with a derogation. Without one, a crane is checked like any other lorry.
   */
  readonly kind?: 'mobile-crane';
  /** The criterion is about hybrids with at most this CO2 in g/km. */
  readonly hybridMaxCo2?: number;
}

export interface ZoneRule {
  readonly id: string;
  readonly zoneId: string;
  readonly effectiveFrom: LocalDate;
  readonly sourceTitle: string;
  readonly sourceUrl: string;
  readonly sourceCheckedOn: LocalDate;
  readonly criteria: readonly ZoneCriterion[];
  /** Day passes per vehicle and calendar year as the office read it; null when not recorded. */
  readonly dayPassesPerYear: number | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
}

export interface LowEmissionZone {
  readonly id: string;
  readonly name: string;
  readonly state: 'active' | 'archived';
  /** Null when not recorded. */
  readonly region: Region | null;
  readonly version: number;
}

/** A vehicle's emission facts; each null until an administrator records it. */
export interface EmissionFacts {
  readonly fuel: Fuel | null;
  readonly category: VehicleCategory | null;
  readonly euroStandard: EuroStandard | null;
  readonly n1Class: N1Class | null;
  readonly n2Mass: N2Mass | null;
  /** Ticked from the papers (royal decree of 15 March 1968, art. 1, § 2, 74). */
  readonly mobileCrane: boolean;
  /** Null for a vehicle that is no hybrid, or whose CO2 is not recorded. */
  readonly hybridCo2: number | null;
  readonly firstRegisteredOn: LocalDate | null;
}

const isOneOf =
  <T extends string>(values: readonly T[]) =>
  (value: unknown): value is T =>
    typeof value === 'string' && (values as readonly string[]).includes(value);

export const isFuel = isOneOf(FUELS);
export const isVehicleCategory = isOneOf(VEHICLE_CATEGORIES);
export const isEuroStandard = isOneOf(EURO_STANDARDS);
export const isN1Class = isOneOf(N1_CLASSES);
export const isN2Mass = isOneOf(N2_MASSES);
export const isFlag = (value: unknown): value is boolean => typeof value === 'boolean';
export const isCo2 = (value: unknown): value is number =>
  Number.isSafeInteger(value) && (value as number) >= 0 && (value as number) <= CO2_MAX;
export const isRegion = isOneOf(REGIONS);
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
 * access, a minimum Euro standard exactly when the access is 'minimum', weight classes only on a
 * criterion for vans (N1) alone, masses only for N2 alone, mobile cranes only for N3 alone, and no
 * fuel, category and part covered twice. Cranes and hybrids each count apart from the rest.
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
    const rawClasses = item['n1Classes'] ?? null;
    let classes: readonly N1Class[] | null = null;
    if (rawClasses !== null) {
      if (
        !Array.isArray(rawClasses) ||
        rawClasses.length === 0 ||
        !(rawClasses as unknown[]).every(isN1Class)
      )
        return { field: 'criteria.n1Classes', reason: 'unknown-value' };
      if (unique.length !== 1 || unique[0] !== 'n1')
        return { field: 'criteria.n1Classes', reason: 'only-for-n1' };
      const chosen = new Set(rawClasses as N1Class[]);
      classes = N1_CLASSES.filter((value) => chosen.has(value));
    }
    const rawMasses = item['n2Masses'] ?? null;
    let masses: readonly N2Mass[] | null = null;
    if (rawMasses !== null) {
      if (
        !Array.isArray(rawMasses) ||
        rawMasses.length === 0 ||
        !(rawMasses as unknown[]).every(isN2Mass)
      )
        return { field: 'criteria.n2Masses', reason: 'unknown-value' };
      if (unique.length !== 1 || unique[0] !== 'n2')
        return { field: 'criteria.n2Masses', reason: 'only-for-n2' };
      masses = N2_MASSES.filter((value) => rawMasses.includes(value));
    }
    const kind = item['kind'] ?? null;
    if (kind !== null && kind !== 'mobile-crane')
      return { field: 'criteria.kind', reason: 'unknown-value' };
    if (kind !== null && (unique.length !== 1 || unique[0] !== 'n3'))
      return { field: 'criteria.kind', reason: 'only-for-n3' };
    // A crane may enter, may not, or only with a derogation; nothing else needs a derogation here.
    if (kind === null ? item['access'] === 'derogation' : item['access'] === 'minimum')
      return { field: 'criteria.access', reason: 'access-for-kind' };
    const hybrid = item['hybridMaxCo2'] ?? null;
    if (hybrid !== null && !isCo2(hybrid))
      return { field: 'criteria.hybridMaxCo2', reason: 'range' };
    if (hybrid !== null && kind !== null)
      return { field: 'criteria.hybridMaxCo2', reason: 'not-for-kind' };
    const about = kind ?? (hybrid === null ? '' : 'hybrid');
    for (const category of unique) {
      const parts: readonly string[] =
        category === 'n1'
          ? (classes ?? N1_CLASSES)
          : category === 'n2'
            ? (masses ?? N2_MASSES)
            : [''];
      for (const part of parts) {
        const key = `${item['fuel']}/${category}/${part}/${about}`;
        if (covered.has(key)) return { field: 'criteria', reason: 'overlapping-criteria' };
        covered.add(key);
      }
    }
    criteria.push({
      fuel: item['fuel'],
      categories: VEHICLE_CATEGORIES.filter((category) => unique.includes(category)),
      access: item['access'],
      minimumEuro: item['access'] === 'minimum' ? (minimum as EuroStandard) : null,
      // Every class is the same as none named: stored without, as before classes existed.
      ...(classes === null || classes.length === N1_CLASSES.length ? {} : { n1Classes: classes }),
      ...(masses === null || masses.length === N2_MASSES.length ? {} : { n2Masses: masses }),
      ...(kind === null ? {} : { kind }),
      ...(hybrid === null ? {} : { hybridMaxCo2: hybrid }),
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

/** The number of day passes per vehicle and year: absent or null for not recorded, else 0 to 366. */
export function readDayPassesPerYear(value: unknown): { readonly value: number | null } | null {
  if (value === undefined || value === null) return { value: null };
  return typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value >= 0 &&
    value <= DAY_PASSES_MAX
    ? { value }
    : null;
}

/** An optional reference of a day pass: trimmed, 1 to 100 characters, or null when empty. */
export function readDayPassReference(value: unknown): { readonly value: string | null } | null {
  if (value === undefined || value === null) return { value: null };
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (text === '') return { value: null };
  return text.length > DAY_PASS_REFERENCE_MAX ? null : { value: text };
}

/** An optional reason a day pass is withdrawn: trimmed, 1 to 200 characters, or null when empty. */
export function readWithdrawalReason(value: unknown): { readonly value: string | null } | null {
  if (value === undefined || value === null) return { value: null };
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (text === '') return { value: null };
  return text.length > DAY_PASS_WITHDRAWAL_REASON_MAX ? null : { value: text };
}

/** A first registration date: absent leaves it, null clears it; a day from 1900 to today. */
export function readFirstRegistration(
  value: unknown,
  today: LocalDate,
): { readonly value: LocalDate | null | undefined } | FieldProblem {
  if (value === undefined) return { value: undefined };
  if (value === null) return { value: null };
  if (!isLocalDate(value) || value < FIRST_REGISTRATION_MIN)
    return { field: 'firstRegisteredOn', reason: 'date' };
  return value > today ? { field: 'firstRegisteredOn', reason: 'in-the-future' } : { value };
}
