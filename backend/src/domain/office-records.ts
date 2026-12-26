/**
 * What the office's registers about workers share (ADRs 0141 to 0144): reading a body's fields and
 * comparing two versions of a record. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export type Body = Readonly<Record<string, unknown>>;
export type FieldProblem = {
  readonly ok: false;
  readonly field: string;
  readonly reason: string;
};
export type ReadFields<F> = { readonly ok: true; readonly fields: F } | FieldProblem;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export const isUuid = (value: unknown): value is string =>
  typeof value === 'string' && UUID.test(value);

export const bad = (field: string, reason: string): FieldProblem => ({ ok: false, field, reason });

export const oneOf = <T extends string>(values: readonly T[], value: unknown): T | undefined =>
  values.find((known) => known === value);

/** Null when left out or empty, undefined when it is no date. */
export const optionalDate = (value: unknown): LocalDate | null | undefined =>
  value === undefined || value === null || value === ''
    ? null
    : isLocalDate(value)
      ? value
      : undefined;

/** One line of text: null when left out or empty, undefined when it is no text or too long. */
export const shortText = (value: unknown, max: number): string | null | undefined => {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return undefined;
  const text = value.trim().replace(/\s+/g, ' ');
  return text === '' ? null : text.length <= max ? text : undefined;
};

/** Whether a stored record holds exactly these fields; `fields` carries nothing else. */
export const sameFields = <F extends object>(stored: F, fields: F): boolean =>
  (Object.keys(fields) as (keyof F)[]).every(
    (key) => JSON.stringify(stored[key]) === JSON.stringify(fields[key]),
  );
