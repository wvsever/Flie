import { describe, expect, it } from 'vitest';
import {
  LINK_LABEL_MAX,
  LINK_MAX_DAYS,
  daysAfter,
  expiryProblem,
  linkState,
  plausibleLinkToken,
  readLinkLabel,
} from '../../src/domain/project-links';

describe('read-only project links (BC18 slice 2)', () => {
  it('counts days across months, leap days and years', () => {
    expect(daysAfter('2026-12-03', 30)).toBe('2027-01-02');
    expect(daysAfter('2028-02-28', 1)).toBe('2028-02-29');
    expect(daysAfter('2026-03-01', -1)).toBe('2026-02-28');
    expect(daysAfter('2026-12-03', 0)).toBe('2026-12-03');
  });

  it('allows an expiry from today through today plus 90 days', () => {
    const today = '2026-12-03';
    expect(LINK_MAX_DAYS).toBe(90);
    expect(expiryProblem(today, today)).toBeNull();
    expect(expiryProblem('2027-03-03', today)).toBeNull();
    expect(expiryProblem('2027-03-04', today)).toBe('too-far');
    expect(expiryProblem('2026-12-02', today)).toBe('past');
    expect(expiryProblem('2026-02-30', today)).toBe('date');
    expect(expiryProblem('3 December', today)).toBe('date');
    expect(expiryProblem(undefined, today)).toBe('date');
  });

  it('is active through its expiry date, then expired, and revoked wins', () => {
    const link = { expiresOn: '2026-12-10', revokedAt: null };
    expect(linkState(link, '2026-12-03')).toBe('active');
    expect(linkState(link, '2026-12-10')).toBe('active');
    expect(linkState(link, '2026-12-11')).toBe('expired');
    const revoked = { ...link, revokedAt: '2026-12-04T09:00:00.000Z' };
    expect(linkState(revoked, '2026-12-03')).toBe('revoked');
    expect(linkState(revoked, '2027-01-01')).toBe('revoked');
  });

  it('requires a trimmed label of at most 80 characters', () => {
    expect(readLinkLabel('  Sent to the homeowner ')).toEqual({
      ok: true,
      label: 'Sent to the homeowner',
    });
    expect(readLinkLabel('   ')).toEqual({ ok: false, reason: 'required' });
    expect(readLinkLabel(42)).toEqual({ ok: false, reason: 'required' });
    expect(readLinkLabel('x'.repeat(LINK_LABEL_MAX))).toMatchObject({ ok: true });
    expect(readLinkLabel('x'.repeat(LINK_LABEL_MAX + 1))).toEqual({
      ok: false,
      reason: 'too-long',
    });
  });

  it('takes only base64url tokens of a sensible length', () => {
    expect(plausibleLinkToken('a'.repeat(43))).toBe(true);
    expect(plausibleLinkToken('A-_9'.repeat(11))).toBe(true);
    expect(plausibleLinkToken('a'.repeat(31))).toBe(false);
    expect(plausibleLinkToken('a'.repeat(129))).toBe(false);
    expect(plausibleLinkToken(`${'a'.repeat(40)}+/=`)).toBe(false);
    expect(plausibleLinkToken(null)).toBe(false);
  });
});
