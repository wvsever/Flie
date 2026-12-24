/**
 * Following up a quotation without an answer (BC69, ADR 0134): until when its price holds, when to
 * ask again, and why it was lost. Flie sends nothing and refuses nothing because a day passed. Pure
 * functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import type { RevisionState } from './quotations';

export const LOST_REASONS = [
  'price',
  'timing',
  'other-contractor',
  'postponed',
  'cancelled',
  'no-answer',
  'other',
] as const;
export type LostReason = (typeof LOST_REASONS)[number];

export interface FollowUpFields {
  readonly validUntil: LocalDate | null;
  readonly askAgainOn: LocalDate | null;
  /** Only on a refused version. */
  readonly lostReason: LostReason | null;
}
export interface FollowUp extends FollowUpFields {
  readonly revisionId: string;
  readonly version: number;
}

export function readFollowUp(
  body: Readonly<Record<string, unknown>>,
  state: RevisionState,
):
  | { readonly ok: true; readonly fields: FollowUpFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const validUntil = body['validUntil'] ?? null;
  if (validUntil !== null && !isLocalDate(validUntil)) return bad('validUntil', 'date');
  const askAgainOn = body['askAgainOn'] ?? null;
  if (askAgainOn !== null && !isLocalDate(askAgainOn)) return bad('askAgainOn', 'date');
  const raw = body['lostReason'] ?? null;
  const lostReason = raw === null ? null : LOST_REASONS.find((known) => known === raw);
  if (lostReason === undefined) return bad('lostReason', 'unknown');
  if (lostReason !== null && state !== 'rejected') return bad('lostReason', 'not-refused');
  return { ok: true, fields: { validUntil, askAgainOn, lostReason } };
}

export const sameFollowUp = (a: FollowUpFields, b: FollowUpFields): boolean =>
  a.validUntil === b.validUntil && a.askAgainOn === b.askAgainOn && a.lostReason === b.lostReason;
