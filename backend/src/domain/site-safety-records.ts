/**
 * References to a site's risk assessments and toolbox talks (BC37, ADR 0089): the subject, the
 * day and where the office keeps it. Never a copy, an attendance list or a person's name, and
 * nothing says that a site needs one. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export const SITE_SAFETY_KINDS = ['risk-assessment', 'toolbox-talk'] as const;
export type SiteSafetyKind = (typeof SITE_SAFETY_KINDS)[number];
/** A weekly talk for several years; it only bounds the listing. */
export const SITE_SAFETY_RECORDS_MAX = 300;

export interface SiteSafetyFields {
  readonly kind: SiteSafetyKind;
  readonly subject: string;
  readonly reference: string | null;
  readonly doneOn: LocalDate;
  readonly reviewOn: LocalDate | null;
}
export interface SiteSafetyRecord extends SiteSafetyFields {
  readonly id: string;
  /** When Flie received it. */
  readonly recordedAt: string;
}

/** One line of text: trimmed, inner whitespace collapsed; undefined when not text or too long. */
export const textLine = (raw: unknown, max: number): string | null | undefined => {
  if (raw === undefined || raw === null) return null;
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim().replace(/\s+/g, ' ');
  return value === '' ? null : value.length <= max ? value : undefined;
};

export function readSiteSafetyRecord(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: SiteSafetyFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const kind = SITE_SAFETY_KINDS.find((known) => known === body['kind']);
  if (kind === undefined) return bad('kind', 'unknown');
  const subject = textLine(body['subject'], 120);
  if (subject === undefined) return bad('subject', 'length');
  if (subject === null) return bad('subject', 'required');
  const reference = textLine(body['reference'], 60);
  if (reference === undefined) return bad('reference', 'length');
  const doneOn = body['doneOn'];
  if (!isLocalDate(doneOn)) return bad('doneOn', 'date');
  // It records what was done, not what is planned.
  if (doneOn > today) return bad('doneOn', 'not-after-today');
  const reviewOn = body['reviewOn'] ?? null;
  if (reviewOn !== null && kind !== 'risk-assessment') return bad('reviewOn', 'not-allowed');
  if (reviewOn !== null && !isLocalDate(reviewOn)) return bad('reviewOn', 'date');
  if (reviewOn !== null && reviewOn < doneOn) return bad('reviewOn', 'order');
  return { ok: true, fields: { kind, subject, reference, doneOn, reviewOn } };
}

export const sameSiteSafetyFields = (a: SiteSafetyFields, b: SiteSafetyFields): boolean =>
  (['kind', 'subject', 'reference', 'doneOn', 'reviewOn'] as const).every(
    (key) => a[key] === b[key],
  );
