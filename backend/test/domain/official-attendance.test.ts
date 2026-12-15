import { describe, expect, it } from 'vitest';
import {
  CIAO_MAX_AGE_MS,
  CONSTRUCTION_THRESHOLD_EUR,
  actionsFor,
  isSettled,
  nextState,
  resolveProvider,
  timingProblem,
  type ApplicabilityInput,
} from '../../src/domain/official-attendance';

// A configured start date, as a company that follows RSZ's service might set it; it only
// exercises the boundary. The legal start is 1 January 2027 (D-e2e3ebc9).
const START = '2027-04-01';
const base: ApplicabilityInput = {
  activity: 'construction',
  declarationReference: '1Y1SYNTHETXC0',
  amountExclVatEur: CONSTRUCTION_THRESHOLD_EUR,
  subcontractingLevels: null,
  date: '2027-03-31',
  ciaoStartDate: START,
};

describe('which provider a registration belongs to', () => {
  it('puts covered construction in CIAW before the configured CIaO start and in CIaO from it (Brussels days)', () => {
    expect(resolveProvider(base)).toEqual({
      kind: 'provider',
      provider: 'ciaw',
      model: 'daily-presence',
    });
    expect(resolveProvider({ ...base, date: '2027-04-01' })).toEqual({
      kind: 'provider',
      provider: 'ciao',
      model: 'arrival-departure',
    });
  });

  it('covers works at the €500,000 threshold and not just below it', () => {
    expect(resolveProvider({ ...base, amountExclVatEur: 500_000 }).kind).toBe('provider');
    expect(resolveProvider({ ...base, amountExclVatEur: 499_999.99 })).toEqual({
      kind: 'none',
      reason: 'below-threshold',
    });
  });

  it('leaves an exempt activity alone and sends everything unsettled to a person', () => {
    expect(resolveProvider({ ...base, activity: 'other' })).toEqual({
      kind: 'none',
      reason: 'activity-not-covered',
    });
    expect(resolveProvider({ ...base, activity: null })).toEqual({
      kind: 'review',
      reason: 'activity-unknown',
    });
    expect(resolveProvider({ ...base, activity: 'meat' })).toEqual({
      kind: 'review',
      reason: 'activity-not-modelled',
    });
    for (const unknown of [
      { declarationReference: null },
      { declarationReference: '1Y1-0000001A9' },
      { amountExclVatEur: null },
    ])
      expect(resolveProvider({ ...base, ...unknown })).toEqual({
        kind: 'review',
        reason: 'declaration-unknown',
      });
    expect(resolveProvider({ ...base, ciaoStartDate: null })).toEqual({
      kind: 'review',
      reason: 'start-date-unknown',
    });
  });

  it('settles a known amount below the shared threshold without a start date', () => {
    expect(resolveProvider({ ...base, ciaoStartDate: null, amountExclVatEur: 499_999.99 })).toEqual(
      { kind: 'none', reason: 'below-threshold' },
    );
    // Without a declaration the threshold cannot be read, so the start date does not matter.
    expect(resolveProvider({ ...base, ciaoStartDate: null, declarationReference: null })).toEqual({
      kind: 'review',
      reason: 'declaration-unknown',
    });
  });

  it('puts ready-mixed concrete in CIaO from the start date and asks a person before it', () => {
    const concrete = { ...base, activity: 'ready-mixed-concrete' as const };
    expect(resolveProvider(concrete)).toEqual({
      kind: 'review',
      reason: 'concrete-before-ciao-start',
    });
    expect(resolveProvider({ ...concrete, date: START })).toMatchObject({ provider: 'ciao' });
  });

  it('applies the cleaning thresholds by subcontracting level, from 1 September 2024', () => {
    const cleaning = {
      ...base,
      activity: 'cleaning' as const,
      date: '2026-11-30',
      ciaoStartDate: null,
    };
    expect(
      resolveProvider({ ...cleaning, amountExclVatEur: 30_000, subcontractingLevels: 0 }),
    ).toEqual({ kind: 'provider', provider: 'ciao', model: 'start-end-breaks' });
    expect(
      resolveProvider({ ...cleaning, amountExclVatEur: 29_999, subcontractingLevels: 0 }).kind,
    ).toBe('none');
    expect(
      resolveProvider({ ...cleaning, amountExclVatEur: 5_000, subcontractingLevels: 1 }).kind,
    ).toBe('provider');
    expect(
      resolveProvider({ ...cleaning, amountExclVatEur: 1, subcontractingLevels: 2 }).kind,
    ).toBe('provider');
    expect(resolveProvider({ ...cleaning, subcontractingLevels: null }).kind).toBe('review');
    expect(
      resolveProvider({ ...cleaning, amountExclVatEur: 4_999.99, subcontractingLevels: 1 }).kind,
    ).toBe('none');
  });

  it('starts cleaning with the 2022 chapter on 1 January 2024 and CIaO with its decree on 1 September 2024', () => {
    // Programme Act of 26 December 2022, art. 48; royal decree of 15 May 2024, art. 13.
    const day = (date: string) =>
      resolveProvider({
        ...base,
        activity: 'cleaning',
        amountExclVatEur: 40_000,
        subcontractingLevels: 0,
        ciaoStartDate: null,
        date,
      });
    expect(day('2023-12-31')).toEqual({ kind: 'none', reason: 'before-cleaning-start' });
    // The chapter applied without its decree: a person decides, never "no registration".
    for (const date of ['2024-01-01', '2024-08-31'])
      expect(day(date)).toEqual({ kind: 'review', reason: 'cleaning-before-decree' });
    expect(day('2024-09-01')).toEqual({
      kind: 'provider',
      provider: 'ciao',
      model: 'start-end-breaks',
    });
  });

  it('registers a daily presence with CIAW and arrivals and departures with CIaO', () => {
    expect(actionsFor('daily-presence')).toEqual(['presence']);
    expect(actionsFor('arrival-departure')).toEqual(['in', 'out']);
  });
});

describe('timing: nothing late, nothing backdated', () => {
  const now = '2027-04-01T08:00:00.000Z';
  it('takes a CIaO registration only up to 10 minutes old and never from the future', () => {
    const at = (ms: number) => new Date(Date.parse(now) - ms).toISOString();
    expect(timingProblem('ciao', at(CIAO_MAX_AGE_MS), '2027-04-01', now, '2027-04-01')).toBeNull();
    expect(timingProblem('ciao', at(CIAO_MAX_AGE_MS + 1), '2027-04-01', now, '2027-04-01')).toBe(
      'too-old',
    );
    expect(timingProblem('ciao', at(-1), '2027-04-01', now, '2027-04-01')).toBe('in-the-future');
  });

  it('takes a CIAW presence for today only, with no anticipatory registration', () => {
    expect(timingProblem('ciaw', now, '2027-03-30', now, '2027-03-30')).toBeNull();
    expect(timingProblem('ciaw', now, '2027-03-31', now, '2027-03-30')).toBe('date-not-allowed');
    expect(timingProblem('ciaw', now, '2027-03-29', now, '2027-03-30')).toBe('date-not-allowed');
    expect(timingProblem('ciaw', now, '2027-04-01', now, '2027-03-30')).toBe('date-not-allowed');
  });
});

describe('submission lifecycle', () => {
  const now = '2027-04-01T08:00:00.000Z';
  const until = '2027-04-01T08:00:30.000Z';

  it('sends only from prepared, under a lease', () => {
    expect(nextState('prepared', { kind: 'lease', until, now }, null)).toBe('dispatching');
    for (const state of ['dispatching', 'received', 'rejected', 'outcome-unknown'] as const)
      expect(nextState(state, { kind: 'lease', until, now }, null)).toBeNull();
  });

  it('is received only with a positive receipt', () => {
    expect(nextState('dispatching', { kind: 'receipt', reference: 'R-1' }, until)).toBe('received');
    expect(nextState('dispatching', { kind: 'receipt', reference: '  ' }, until)).toBeNull();
    expect(nextState('prepared', { kind: 'receipt', reference: 'R-1' }, null)).toBeNull();
  });

  it('keeps an unknown outcome until a lookup settles it, and turns an expired lease into one', () => {
    expect(nextState('dispatching', { kind: 'unknown' }, until)).toBe('outcome-unknown');
    expect(nextState('outcome-unknown', { kind: 'receipt', reference: 'R-1' }, null)).toBe(
      'received',
    );
    expect(nextState('outcome-unknown', { kind: 'unknown' }, null)).toBeNull();
    expect(nextState('dispatching', { kind: 'lease-expired', now }, until)).toBeNull();
    expect(nextState('dispatching', { kind: 'lease-expired', now: until }, until)).toBe(
      'outcome-unknown',
    );
    expect(isSettled('received')).toBe(true);
    expect(isSettled('outcome-unknown')).toBe(false);
  });
});
