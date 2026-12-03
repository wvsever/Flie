/**
 * Read-only project links (BC18 slice 2, ADR 0029). For a small job the office shares a link
 * instead of inviting a customer to an account. Pure rules only: the label, the expiry window
 * and the state a link is in on a local date.
 */
import { isLocalDate, type LocalDate } from './dates';

export const LINK_LABEL_MAX = 80;
/** A link expires at most this many days after the day it is made. */
export const LINK_MAX_DAYS = 90;
/** Ended links (revoked or expired) are deleted this many days after they end. */
export const LINK_GRACE_DAYS = 30;

export type ProjectLinkState = 'active' | 'expired' | 'revoked';

/** The local date `days` days after `date` (negative goes back). */
export function daysAfter(date: LocalDate, days: number): LocalDate {
  const [year, month, day] = date.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

export type LabelReading =
  | { readonly ok: true; readonly label: string }
  | { readonly ok: false; readonly reason: 'required' | 'too-long' };

/** The office's own note on a link: required, trimmed, at most LINK_LABEL_MAX characters. */
export function readLinkLabel(value: unknown): LabelReading {
  if (typeof value !== 'string' || value.trim() === '') return { ok: false, reason: 'required' };
  const label = value.trim();
  return label.length > LINK_LABEL_MAX ? { ok: false, reason: 'too-long' } : { ok: true, label };
}

/**
 * Why an expiry date is refused on `today` (the company's local date), or null when it is
 * allowed: from today through today + LINK_MAX_DAYS, both inclusive.
 */
export function expiryProblem(
  value: unknown,
  today: LocalDate,
): 'date' | 'past' | 'too-far' | null {
  if (!isLocalDate(value)) return 'date';
  if (value < today) return 'past';
  if (value > daysAfter(today, LINK_MAX_DAYS)) return 'too-far';
  return null;
}

interface LinkTimes {
  readonly expiresOn: LocalDate;
  readonly revokedAt: string | null;
}

/** Revoked wins over expired; a link works through its expiry date. */
export function linkState(link: LinkTimes, today: LocalDate): ProjectLinkState {
  if (link.revokedAt !== null) return 'revoked';
  return today > link.expiresOn ? 'expired' : 'active';
}

/** A link token as the app sends it: base64url, 32 to 128 characters. */
export function plausibleLinkToken(value: unknown): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{32,128}$/.test(value);
}
