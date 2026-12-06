/**
 * Lending notes (BC26, ADR 0047 amendment of 6 December 2026): an administrator's record that an
 * own worker is lent to another company, for the documentation of art. 32 of the Act of 24 July
 * 1987. A link to the worker's Flie record, the borrowing company (an employer record or a
 * Belgian company number), the first and last day and optionally the reference of the prior
 * permission or of the user's notice. No free text about the person. The Plan page reads a note
 * covering a planned day as the answer to its lending question; the server decides nothing from
 * it. Pure functions, no I/O.
 */
import { readCompanyNumber } from './chain';
import { isLocalDate, type LocalDate } from './dates';
import { yearsBefore } from './retention';

export const LENDING_REFERENCE_KINDS = ['permission', 'notice'] as const;
export type LendingReferenceKind = (typeof LENDING_REFERENCE_KINDS)[number];

export const LENDING_REFERENCE_MAX = 40;
/** Notes per worker, ended ones included; enough for years of short lendings. */
export const NOTES_PER_WORKER = 100;
/**
 * Years a note is kept after its last day while the company has not set the ended-record period
 * (ADR 0012 amendment of 6 December 2026). The agent's choice, not a legal period: as long as the
 * individual account Flie already cites is kept, so the note outlives the payroll it explains.
 */
export const DEFAULT_LENDING_NOTE_YEARS = 5;

export interface LendingNote {
  readonly id: string;
  /** Null once the person was erased or their worker row deleted; the company facts stay. */
  readonly workerId: string | null;
  readonly borrowerEmployerId: string | null;
  /** Ten digits, without dots; null when the borrower is an employer record. */
  readonly borrowerCompanyNumber: string | null;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate;
  readonly referenceKind: LendingReferenceKind | null;
  readonly reference: string | null;
  readonly version: number;
}

export type LendingNoteFields = Omit<LendingNote, 'id' | 'workerId' | 'version'>;
export type LendingProblem = { readonly field: string; readonly reason: string };

export const isLendingReferenceKind = (raw: unknown): raw is LendingReferenceKind =>
  typeof raw === 'string' && (LENDING_REFERENCE_KINDS as readonly string[]).includes(raw);

/**
 * Reads a note's fields over what is stored (`current`, absent for a new note). A field left out
 * keeps its value; null clears an optional one. Naming one kind of borrower clears the other.
 */
export function readLendingNote(
  body: Readonly<Record<string, unknown>>,
  current?: LendingNoteFields,
):
  | { readonly ok: true; readonly fields: LendingNoteFields }
  | ({ readonly ok: false } & LendingProblem) {
  const bad = (field: string, reason: string): { ok: false } & LendingProblem => ({
    ok: false,
    field,
    reason,
  });

  let employerId = current?.borrowerEmployerId ?? null;
  let companyNumber = current?.borrowerCompanyNumber ?? null;
  const rawEmployer = body['borrowerEmployerId'];
  const rawNumber = body['borrowerCompanyNumber'];
  if (
    rawEmployer !== undefined &&
    rawEmployer !== null &&
    rawNumber !== undefined &&
    rawNumber !== null
  )
    return bad('borrowerCompanyNumber', 'one-borrower');
  if (rawEmployer !== undefined) {
    if (rawEmployer === null) employerId = null;
    else if (typeof rawEmployer !== 'string' || rawEmployer === '')
      return bad('borrowerEmployerId', 'required');
    else {
      employerId = rawEmployer;
      companyNumber = null;
    }
  }
  if (rawNumber !== undefined) {
    if (rawNumber === null || rawNumber === '') companyNumber = null;
    else if (typeof rawNumber !== 'string') return bad('borrowerCompanyNumber', 'company-number');
    else {
      companyNumber = readCompanyNumber(rawNumber);
      if (companyNumber === null) return bad('borrowerCompanyNumber', 'company-number');
      employerId = null;
    }
  }
  if ((employerId === null) === (companyNumber === null))
    return bad('borrowerEmployerId', 'one-borrower');

  const startsOn = body['startsOn'] ?? current?.startsOn;
  if (!isLocalDate(startsOn)) return bad('startsOn', 'date');
  const endsOn = body['endsOn'] ?? current?.endsOn;
  if (!isLocalDate(endsOn)) return bad('endsOn', 'date');
  if (endsOn < startsOn) return bad('endsOn', 'before-start');

  let referenceKind = current?.referenceKind ?? null;
  const rawKind = body['referenceKind'];
  if (rawKind !== undefined) {
    if (rawKind === null) referenceKind = null;
    else if (!isLendingReferenceKind(rawKind)) return bad('referenceKind', 'unknown-kind');
    else referenceKind = rawKind;
  }
  let reference = current?.reference ?? null;
  const rawReference = body['reference'];
  if (rawReference !== undefined) {
    if (rawReference === null || rawReference === '') reference = null;
    else if (typeof rawReference !== 'string') return bad('reference', 'length');
    else {
      const value = rawReference.trim().replace(/\s+/g, ' ');
      if (value.length > LENDING_REFERENCE_MAX) return bad('reference', 'length');
      reference = value === '' ? null : value;
    }
  }
  if (reference !== null && referenceKind === null) return bad('referenceKind', 'required');

  return {
    ok: true,
    fields: {
      borrowerEmployerId: employerId,
      borrowerCompanyNumber: companyNumber,
      startsOn,
      endsOn,
      referenceKind,
      reference,
    },
  };
}

/** Notes whose last day is before this day are past their period. */
export function lendingNoteCutoff(today: LocalDate, endedRecordYears: number | null): LocalDate {
  return yearsBefore(today, endedRecordYears ?? DEFAULT_LENDING_NOTE_YEARS);
}
