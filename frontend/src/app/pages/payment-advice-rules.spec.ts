import { daysBetween, isDay, paymentAdvice } from './payment-advice-rules';
import type { WithholdingCheck } from './withholding-check-rules';

const ZONE = 'Europe/Brussels';
const ROOFER = '0876543270';
const check = (overrides: Partial<WithholdingCheck>): WithholdingCheck => ({
  id: 'c1',
  companyNumber: ROOFER,
  counterpartyName: 'Roofing Example (synthetic)',
  checkedAt: '2026-12-01T09:00:00.000Z',
  outcome: 'no-obligation',
  evidenceReference: null,
  projectId: null,
  checkedBy: 'u1',
  checkedByName: 'Alex Admin (demo)',
  recordedAt: '2026-12-01T09:05:00.000Z',
  ...overrides,
});
const kinds = (advice: ReturnType<typeof paymentAdvice>): string[] =>
  advice.lines.map((line) => line.kind);

describe('payment advice (BC3, ADR 0053)', () => {
  it('counts calendar days and reads only real dates', () => {
    expect(daysBetween('2026-12-01', '2026-12-06')).toBe(5);
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2);
    expect(isDay('2026-12-06')).toBe(true);
    expect(isDay('2026-02-30')).toBe(false);
    expect(isDay('6 December')).toBe(false);
  });

  it('warns when no check is recorded for the company', () => {
    const advice = paymentAdvice(
      [check({ companyNumber: '0417497106' })],
      ROOFER,
      '2026-12-06',
      1,
      ZONE,
    );
    expect(advice.latest).toBeNull();
    expect(advice.ageDays).toBeNull();
    expect(advice.lines).toEqual([{ kind: 'none', warning: true }]);
  });

  it('states a no-obligation check on the payment day as a fact, with no warning', () => {
    const advice = paymentAdvice(
      [check({ checkedAt: '2026-12-06T07:30:00.000Z' })],
      ROOFER,
      '2026-12-06',
      1,
      ZONE,
    );
    expect(advice.ageDays).toBe(0);
    expect(advice.lines).toEqual([{ kind: 'same-day', warning: false }]);
  });

  it('marks a check older than the stale period as stale, and one within it as from another day', () => {
    const checks = [check({ checkedAt: '2026-12-01T09:00:00.000Z' })];
    expect(kinds(paymentAdvice(checks, ROOFER, '2026-12-06', 1, ZONE))).toEqual(['stale']);
    expect(paymentAdvice(checks, ROOFER, '2026-12-06', 1, ZONE).ageDays).toBe(5);
    expect(kinds(paymentAdvice(checks, ROOFER, '2026-12-06', 7, ZONE))).toEqual(['other-day']);
    // Exactly the stale period is not yet stale: stale "after" that many days.
    expect(kinds(paymentAdvice(checks, ROOFER, '2026-12-06', 5, ZONE))).toEqual(['other-day']);
  });

  it('warns of an obligation and of an unavailable answer, even on the payment day', () => {
    const obligation = paymentAdvice(
      [check({ checkedAt: '2026-12-06T08:00:00.000Z', outcome: 'obligation' })],
      ROOFER,
      '2026-12-06',
      1,
      ZONE,
    );
    expect(obligation.lines).toEqual([{ kind: 'obligation', warning: true }]);
    const unavailable = paymentAdvice(
      [check({ checkedAt: '2026-11-20T08:00:00.000Z', outcome: 'unavailable' })],
      ROOFER,
      '2026-12-06',
      1,
      ZONE,
    );
    expect(kinds(unavailable)).toEqual(['stale', 'unavailable']);
    expect(unavailable.lines.every((line) => line.warning)).toBe(true);
  });

  it('judges a payment made earlier by the checks known on that day, and counts later ones', () => {
    const checks = [
      check({ id: 'old', checkedAt: '2026-11-24T08:00:00.000Z', outcome: 'unavailable' }),
      check({ id: 'new', checkedAt: '2026-12-06T08:00:00.000Z', outcome: 'no-obligation' }),
    ];
    const earlier = paymentAdvice(checks, ROOFER, '2026-11-24', 1, ZONE);
    expect(earlier.latest?.id).toBe('old');
    expect(earlier.laterCount).toBe(1);
    expect(kinds(earlier)).toEqual(['unavailable', 'later']);
    const before = paymentAdvice(checks, ROOFER, '2026-11-20', 1, ZONE);
    expect(kinds(before)).toEqual(['none', 'later']);
    expect(paymentAdvice(checks, ROOFER, '2026-12-06', 1, ZONE).latest?.id).toBe('new');
  });

  it('takes the latest check of the day, by moment and then by when it was recorded', () => {
    const checks = [
      check({ id: 'a', checkedAt: '2026-12-06T08:00:00.000Z', outcome: 'obligation' }),
      check({
        id: 'b',
        checkedAt: '2026-12-06T08:00:00.000Z',
        recordedAt: '2026-12-06T08:10:00.000Z',
        outcome: 'no-obligation',
      }),
      check({ id: 'c', checkedAt: '2026-12-06T06:00:00.000Z', outcome: 'unavailable' }),
    ];
    expect(paymentAdvice(checks, ROOFER, '2026-12-06', 1, ZONE).latest?.id).toBe('b');
  });

  it('reads the check’s day in the company’s zone, not in UTC', () => {
    // 23:30 UTC on 5 December is 00:30 on 6 December in Brussels.
    const advice = paymentAdvice(
      [check({ checkedAt: '2026-12-05T23:30:00.000Z' })],
      ROOFER,
      '2026-12-06',
      1,
      ZONE,
    );
    expect(advice.ageDays).toBe(0);
    expect(kinds(advice)).toEqual(['same-day']);
  });
});
