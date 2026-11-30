/**
 * Provisional lifetimes, pending the offline grace-period decision in open
 * question Q-7fad07ed-5906-41c7-b36f-084d1cbc1649. Kept in one place so the
 * decision changes one constant.
 */
export const SESSION_LIFETIME_MS = 14 * 24 * 60 * 60 * 1000;
export const INVITATION_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;
/**
 * A demo reviewer's session (ADR 0016 amendment): one working day at most; the nightly reset
 * ends it earlier.
 */
export const DEMO_SESSION_LIFETIME_MS = 8 * 60 * 60 * 1000;
export const AUTH_FLOW_LIFETIME_MS = 10 * 60 * 1000;

export function addMs(isoTimestamp: string, ms: number): string {
  return new Date(Date.parse(isoTimestamp) + ms).toISOString();
}

export function isExpired(expiresAt: string, now: string): boolean {
  return Date.parse(expiresAt) <= Date.parse(now);
}
