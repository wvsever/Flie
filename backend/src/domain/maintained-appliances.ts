/**
 * Boilers, heat pumps and cooling the company keeps in service (BC57, ADR 0116): what the plate says
 * and what was done at each visit. A fact nobody knows is null and stays unknown. Certificates are
 * references, never copies. No date or duty is worked out here: the browser does that, as advice.
 * Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';

export const APPLIANCE_KINDS = ['boiler', 'heat-pump', 'air-conditioner', 'refrigeration'] as const;
export type ApplianceKind = (typeof APPLIANCE_KINDS)[number];
export const FUELS = ['gas', 'liquid', 'solid'] as const;
export type Fuel = (typeof FUELS)[number];
/** The refrigerant's list in Regulation (EU) 2024/573: annex I, annex II part 1, both, neither. */
export const GAS_GROUPS = ['hfc', 'hfo', 'blend', 'none'] as const;
export type GasGroup = (typeof GAS_GROUPS)[number];

export const BOILER_VISITS = ['first-inspection', 'full-service', 'partial-service'] as const;
export const COOLING_VISITS = [
  'installed',
  'leak-check',
  'leak-repair',
  'refrigerant-added',
  'refrigerant-recovered',
  'taken-out',
] as const;
export type VisitKind = (typeof BOILER_VISITS)[number] | (typeof COOLING_VISITS)[number];
/** The visits whoever did them reports to the Flemish energy agency (decree of 8 December 2006, art. 15 § 7). */
export const REPORTED_VISITS: readonly VisitKind[] = ['first-inspection', 'full-service'];
export const GAS_ORIGINS = ['new', 'recycled', 'reclaimed'] as const;
export type GasOrigin = (typeof GAS_ORIGINS)[number];

/** They only bound the listing. */
export const APPLIANCES_MAX = 1000;
export const VISITS_PER_APPLIANCE = 200;

export interface ApplianceFields {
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
  readonly endedOn: LocalDate | null;
}
export interface VisitFields {
  readonly doneOn: LocalDate;
  readonly kind: VisitKind;
  readonly workerId: string | null;
  readonly workerNumber: string | null;
  readonly companyNumber: string | null;
  readonly reference: string | null;
  readonly refrigerant: string | null;
  readonly quantityGrams: number | null;
  readonly reason: string | null;
  readonly gasOrigin: GasOrigin | null;
  readonly gasSource: string | null;
  readonly findings: string | null;
  /** Parts used, in one free line. */
  readonly parts: string | null;
}
export interface ApplianceVisit extends VisitFields {
  readonly id: string;
  readonly applianceId: string;
  readonly reportedOn: LocalDate | null;
  /** When Flie received it. */
  readonly recordedAt: string;
}
export interface MaintainedAppliance extends ApplianceFields {
  readonly id: string;
  readonly version: number;
}

type Body = Readonly<Record<string, unknown>>;
interface Bad {
  readonly ok: false;
  readonly field: string;
  readonly reason: string;
}
type Read<T> = { readonly ok: true; readonly fields: T } | Bad;
const bad = (field: string, reason: string): Bad => ({ ok: false, field, reason });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** A refusal while reading one field, so that the readers below stay a list of fields. */
class Refused extends Error {
  constructor(readonly answer: Bad) {
    super(answer.reason);
  }
}
const refuse = (field: string, reason: string): never => {
  throw new Refused(bad(field, reason));
};
function reading<T>(read: () => T): Read<T> {
  try {
    return { ok: true, fields: read() };
  } catch (error: unknown) {
    if (error instanceof Refused) return error.answer;
    throw error;
  }
}

function oneOf<T extends string>(body: Body, field: string, known: readonly T[]): T | null {
  const value = body[field] ?? null;
  if (value === null) return null;
  return known.find((one) => one === value) ?? refuse(field, 'unknown');
}
function text(body: Body, field: string, max: number): string | null {
  const value = textLine(body[field], max);
  return value === undefined ? refuse(field, 'length') : value;
}
function whole(body: Body, field: string, min: number, max: number): number | null {
  const value = body[field] ?? null;
  if (value === null) return null;
  return typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max
    ? value
    : refuse(field, 'range');
}
function answer(body: Body, field: string): boolean | null {
  const value = body[field] ?? null;
  return value === null || typeof value === 'boolean' ? value : refuse(field, 'boolean');
}
/** Only fields that belong to the kind may be filled in. */
function onlyWhen<T>(allowed: boolean, field: string, value: T | null): T | null {
  return value !== null && !allowed ? refuse(field, 'not-allowed') : value;
}

export function readAppliance(body: Body, today: LocalDate): Read<ApplianceFields> {
  return reading(() => {
    const worksiteId = body['worksiteId'];
    if (typeof worksiteId !== 'string' || !UUID.test(worksiteId))
      return refuse('worksiteId', 'uuid');
    const kind = oneOf(body, 'kind', APPLIANCE_KINDS) ?? refuse('kind', 'required');
    const boiler = kind === 'boiler';
    const endedOn = body['endedOn'] ?? null;
    if (endedOn !== null && !isLocalDate(endedOn)) return refuse('endedOn', 'date');
    if (endedOn !== null && endedOn > today) return refuse('endedOn', 'not-after-today');
    const cooling = <T>(field: string, value: T | null): T | null =>
      onlyWhen(!boiler, field, value);
    return {
      worksiteId,
      kind,
      label: text(body, 'label', 80) ?? refuse('label', 'required'),
      identifier: text(body, 'identifier', 40),
      buildYear: whole(body, 'buildYear', 1900, Number(today.slice(0, 4)) + 1),
      fuel: onlyWhen(boiler, 'fuel', oneOf(body, 'fuel', FUELS)),
      powerWatts: onlyWhen(boiler, 'powerWatts', whole(body, 'powerWatts', 1, 100_000_000)),
      refrigerant: cooling('refrigerant', text(body, 'refrigerant', 30)),
      gasGroup: cooling('gasGroup', oneOf(body, 'gasGroup', GAS_GROUPS)),
      chargeGrams: cooling('chargeGrams', whole(body, 'chargeGrams', 1, 100_000_000)),
      co2eKg: cooling('co2eKg', whole(body, 'co2eKg', 1, 1_000_000_000)),
      sealed: cooling('sealed', answer(body, 'sealed')),
      residential: cooling('residential', answer(body, 'residential')),
      leakDetection: cooling('leakDetection', answer(body, 'leakDetection')),
      marketProof: cooling('marketProof', text(body, 'marketProof', 120)),
      endedOn,
    };
  });
}

export function readVisit(
  body: Body,
  appliance: ApplianceKind,
  today: LocalDate,
): Read<VisitFields> {
  return reading(() => {
    const doneOn = body['doneOn'];
    if (!isLocalDate(doneOn)) return refuse('doneOn', 'date');
    // It records what was done, not what is planned.
    if (doneOn > today) return refuse('doneOn', 'not-after-today');
    const kinds: readonly VisitKind[] = appliance === 'boiler' ? BOILER_VISITS : COOLING_VISITS;
    const kind = oneOf(body, 'kind', kinds) ?? refuse('kind', 'required');
    const workerId = body['workerId'] ?? null;
    if (workerId !== null && (typeof workerId !== 'string' || !UUID.test(workerId)))
      return refuse('workerId', 'uuid');
    const filled = kind === 'installed' || kind === 'refrigerant-added';
    const moved = filled || kind === 'refrigerant-recovered' || kind === 'taken-out';
    const explained = kind === 'refrigerant-added' || kind === 'refrigerant-recovered';
    const gasOrigin = onlyWhen(filled, 'gasOrigin', oneOf(body, 'gasOrigin', GAS_ORIGINS));
    return {
      doneOn,
      kind,
      workerId,
      workerNumber: text(body, 'workerNumber', 40),
      companyNumber: text(body, 'companyNumber', 40),
      reference: text(body, 'reference', 60),
      refrigerant: onlyWhen(moved, 'refrigerant', text(body, 'refrigerant', 30)),
      quantityGrams: onlyWhen(moved, 'quantityGrams', whole(body, 'quantityGrams', 1, 100_000_000)),
      reason: onlyWhen(explained, 'reason', text(body, 'reason', 200)),
      gasOrigin,
      gasSource: onlyWhen(
        gasOrigin === 'recycled' || gasOrigin === 'reclaimed',
        'gasSource',
        text(body, 'gasSource', 200),
      ),
      findings: text(body, 'findings', 500),
      parts: text(body, 'parts', 500),
    };
  });
}

/** Whether a stored record holds exactly these fields: the same request again. */
export function holds<T extends object>(stored: T, fields: T): boolean {
  return (Object.keys(fields) as (keyof T)[]).every((key) => stored[key] === fields[key]);
}
