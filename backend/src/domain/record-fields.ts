/**
 * Reading the fields of a record from an untrusted body, one by one. A reader is a list of calls;
 * the first field that is wrong is the answer. An absent field and null mean the same: not known.
 * Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';

export type Body = Readonly<Record<string, unknown>>;
export type Read<T> =
  | { readonly ok: true; readonly fields: T }
  | { readonly ok: false; readonly field: string; readonly reason: string };

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

class Refused extends Error {
  constructor(
    readonly field: string,
    readonly reason: string,
  ) {
    super(reason);
  }
}

/** Ends the reading with this answer. */
export function refuse(field: string, reason: string): never {
  throw new Refused(field, reason);
}

export function reading<T>(read: () => T): Read<T> {
  try {
    return { ok: true, fields: read() };
  } catch (error: unknown) {
    if (error instanceof Refused) return { ok: false, field: error.field, reason: error.reason };
    throw error;
  }
}

/** The value, or a refusal when it is not there. */
export const required = <T>(field: string, value: T | null): T =>
  value ?? refuse(field, 'required');

export function text(body: Body, field: string, max: number): string | null {
  const value = textLine(body[field], max);
  return value === undefined ? refuse(field, 'length') : value;
}

/** Text that keeps its line breaks. */
export function longText(body: Body, field: string, max: number): string | null {
  const value = body[field] ?? null;
  if (value === null) return null;
  if (typeof value !== 'string') return refuse(field, 'length');
  const trimmed = value.trim();
  if (trimmed === '') return null;
  return trimmed.length <= max ? trimmed : refuse(field, 'length');
}

export function oneOf<T extends string>(body: Body, field: string, known: readonly T[]): T | null {
  const value = body[field] ?? null;
  if (value === null) return null;
  return known.find((one) => one === value) ?? refuse(field, 'unknown');
}

export function whole(body: Body, field: string, min: number, max: number): number | null {
  const value = body[field] ?? null;
  if (value === null) return null;
  return typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max
    ? value
    : refuse(field, 'range');
}

export function answer(body: Body, field: string): boolean | null {
  const value = body[field] ?? null;
  return value === null || typeof value === 'boolean' ? value : refuse(field, 'boolean');
}

export function day(body: Body, field: string): LocalDate | null {
  const value = body[field] ?? null;
  return value === null || isLocalDate(value) ? value : refuse(field, 'date');
}

/** A day something happened: never later than today. */
export function pastDay(body: Body, field: string, today: LocalDate): LocalDate | null {
  const value = day(body, field);
  return value !== null && value > today ? refuse(field, 'not-after-today') : value;
}

export function uuid(body: Body, field: string): string | null {
  const value = body[field] ?? null;
  if (value === null) return null;
  return typeof value === 'string' && UUID.test(value) ? value : refuse(field, 'uuid');
}

/** Whether a stored record holds exactly these fields: the same request again. */
export function holds<T extends object>(stored: T, fields: T): boolean {
  // A list inside a record compares by what it holds: both sides are written in one fixed order.
  return (Object.keys(fields) as (keyof T)[]).every(
    (key) =>
      stored[key] === fields[key] || JSON.stringify(stored[key]) === JSON.stringify(fields[key]),
  );
}
