/**
 * The log of accidents and first aid (BC37, from BC8, ADR 0112): the facts an office can know that
 * the insurer's form asks, and what the office decided. A named worker's accident is health data,
 * so injury, care, incapacity, health fund, pay and the witnesses' names have no field here.
 * Flie decides nothing about an accident and declares nothing. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';

/** Protective equipment as field 45 of the insurer's form lists it, in its order. */
export const PROTECTION = [
  'helmet',
  'gloves',
  'glasses',
  'face-shield',
  'vest',
  'high-visibility',
  'hearing',
  'shoes',
  'fresh-air-mask',
  'filter-mask',
  'face-mask',
  'fall-protection',
  'other',
] as const;
export type Protection = (typeof PROTECTION)[number];
export const KNOWN = ['yes', 'no', 'unknown'] as const;
export type Known = (typeof KNOWN)[number];
export const HANDLINGS = ['undecided', 'first-aid', 'declare'] as const;
export type Handling = (typeof HANDLINGS)[number];
/** It only bounds the listing. */
export const ACCIDENTS_MAX = 1000;

export interface AccidentFields {
  readonly workerId: string;
  readonly worksiteId: string | null;
  readonly place: string;
  readonly happenedOn: LocalDate;
  readonly happenedAt: string;
  readonly toldOn: LocalDate;
  readonly commuting: boolean;
  readonly activity: string;
  readonly event: string;
  readonly protection: readonly Protection[];
  readonly police: Known;
  readonly thirdParty: Known;
  readonly witnesses: Known;
  readonly measures: string | null;
  readonly handling: Handling;
  readonly worsenedOn: LocalDate | null;
  readonly declaredOn: LocalDate | null;
  readonly insurerReference: string | null;
}
export interface Accident extends AccidentFields {
  readonly id: string;
  readonly version: number;
  /** When Flie received the first version. */
  readonly recordedAt: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const CLOCK = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;

export function readAccident(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: AccidentFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const { workerId, happenedOn, happenedAt, toldOn, commuting } = body;
  if (typeof workerId !== 'string' || !UUID.test(workerId)) return bad('workerId', 'uuid');
  const worksiteId = body['worksiteId'] ?? null;
  if (worksiteId !== null && (typeof worksiteId !== 'string' || !UUID.test(worksiteId)))
    return bad('worksiteId', 'uuid');
  if (!isLocalDate(happenedOn)) return bad('happenedOn', 'date');
  if (happenedOn > today) return bad('happenedOn', 'not-after-today');
  if (typeof happenedAt !== 'string' || !CLOCK.test(happenedAt)) return bad('happenedAt', 'time');
  if (typeof commuting !== 'boolean') return bad('commuting', 'boolean');

  /** A day after the accident, not in the future. */
  const later = (field: string, value: unknown): string | null =>
    !isLocalDate(value)
      ? 'date'
      : value > today
        ? 'not-after-today'
        : value < happenedOn
          ? 'before-accident'
          : null;
  const told = later('toldOn', toldOn);
  if (told !== null) return bad('toldOn', told);

  const texts: Record<
    'place' | 'activity' | 'event' | 'measures' | 'insurerReference',
    string | null
  > = { place: null, activity: null, event: null, measures: null, insurerReference: null };
  for (const [field, max, required] of [
    ['place', 200, true],
    ['activity', 300, true],
    ['event', 500, true],
    ['measures', 300, false],
    ['insurerReference', 60, false],
  ] as const) {
    const value = textLine(body[field], max);
    if (value === undefined) return bad(field, 'length');
    if (value === null && required) return bad(field, 'required');
    texts[field] = value;
  }

  const worn = body['protection'];
  if (
    !Array.isArray(worn) ||
    !worn.every((code) => (PROTECTION as readonly unknown[]).includes(code))
  )
    return bad('protection', 'unknown');
  const answers = {} as Record<'police' | 'thirdParty' | 'witnesses', Known>;
  for (const field of ['police', 'thirdParty', 'witnesses'] as const) {
    const value = KNOWN.find((known) => known === body[field]);
    if (value === undefined) return bad(field, 'unknown');
    answers[field] = value;
  }

  const handling = HANDLINGS.find((known) => known === body['handling']);
  if (handling === undefined) return bad('handling', 'unknown');
  const days: Record<'worsenedOn' | 'declaredOn', LocalDate | null> = {
    worsenedOn: null,
    declaredOn: null,
  };
  for (const field of ['worsenedOn', 'declaredOn'] as const) {
    const value = body[field] ?? null;
    if (value === null) continue;
    if (handling !== 'declare') return bad(field, 'not-allowed');
    const reason = later(field, value);
    if (reason !== null) return bad(field, reason);
    days[field] = value as LocalDate;
  }
  return {
    ok: true,
    fields: {
      workerId,
      worksiteId,
      place: texts.place ?? '',
      happenedOn,
      happenedAt,
      toldOn: toldOn as LocalDate,
      commuting,
      activity: texts.activity ?? '',
      event: texts.event ?? '',
      protection: PROTECTION.filter((code) => worn.includes(code)),
      ...answers,
      measures: texts.measures,
      handling,
      ...days,
      insurerReference: texts.insurerReference,
    },
  };
}

/** Whether a stored line holds exactly these fields; `b` carries nothing else. */
export const sameAccident = (a: AccidentFields, b: AccidentFields): boolean =>
  (Object.keys(b) as (keyof AccidentFields)[]).every((key) =>
    key === 'protection' ? a[key].join() === b[key].join() : a[key] === b[key],
  );
