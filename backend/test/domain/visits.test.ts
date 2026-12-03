import { describe, expect, it } from 'vitest';
import {
  compareVisits,
  customerVisits,
  daysBefore,
  flagRefusal,
  isCustomerVisible,
  isVisitDate,
  isVisitWindow,
  nextVisitState,
  readFlagNote,
  readPrepareNote,
  VISIT_ACTIONS,
  VISIT_STATES,
  type VisitState,
  type VisitWindow,
} from '../../src/domain/visits';

const ALLOWED: Readonly<Record<string, VisitState>> = {
  'planned/confirm': 'confirmed',
  'planned/move': 'planned',
  'confirmed/move': 'confirmed',
  'planned/editNote': 'planned',
  'confirmed/editNote': 'confirmed',
  'confirmed/done': 'done',
  'planned/cancel': 'cancelled',
  'confirmed/cancel': 'cancelled',
};

describe('visit transitions', () => {
  it('allows exactly the listed transitions and nothing from done or cancelled', () => {
    for (const state of VISIT_STATES) {
      for (const action of VISIT_ACTIONS) {
        expect(nextVisitState(state, action), `${state}/${action}`).toBe(
          ALLOWED[`${state}/${action}`] ?? null,
        );
      }
    }
    for (const action of VISIT_ACTIONS) {
      expect(nextVisitState('done', action)).toBeNull();
      expect(nextVisitState('cancelled', action)).toBeNull();
    }
  });
});

describe('visit input', () => {
  it('accepts real calendar dates in range and the three windows', () => {
    expect(isVisitDate('2026-12-03')).toBe(true);
    expect(isVisitDate('2024-02-29')).toBe(true);
    expect(isVisitDate('2026-02-29')).toBe(false);
    expect(isVisitDate('1999-12-31')).toBe(false);
    expect(isVisitDate('2100-01-01')).toBe(false);
    expect(isVisitDate('3 December')).toBe(false);
    expect(isVisitDate(20261203)).toBe(false);
    expect(['morning', 'afternoon', 'day'].every(isVisitWindow)).toBe(true);
    expect(isVisitWindow('evening')).toBe(false);
    expect(isVisitWindow(undefined)).toBe(false);
  });

  it('reads a prepare note: trimmed, empty is none, at most 500 characters', () => {
    expect(readPrepareNote(undefined)).toEqual({ ok: true, note: null });
    expect(readPrepareNote(null)).toEqual({ ok: true, note: null });
    expect(readPrepareNote('   ')).toEqual({ ok: true, note: null });
    expect(readPrepareNote('  Clear the hall  ')).toEqual({ ok: true, note: 'Clear the hall' });
    expect(readPrepareNote('x'.repeat(500))).toEqual({ ok: true, note: 'x'.repeat(500) });
    expect(readPrepareNote('x'.repeat(501))).toEqual({ ok: false, reason: 'too-long' });
    expect(readPrepareNote(12)).toEqual({ ok: false, reason: 'type' });
  });

  it('reads a flag note: required, at most 500 characters', () => {
    expect(readFlagNote('')).toEqual({ ok: false, reason: 'required' });
    expect(readFlagNote('  ')).toEqual({ ok: false, reason: 'required' });
    expect(readFlagNote(undefined)).toEqual({ ok: false, reason: 'required' });
    expect(readFlagNote(' Away that day ')).toEqual({ ok: true, note: 'Away that day' });
    expect(readFlagNote('x'.repeat(501))).toEqual({ ok: false, reason: 'too-long' });
  });
});

const visit = (date: string, window: VisitWindow, state: VisitState = 'confirmed') => ({
  date,
  window,
  state,
});

describe('what a customer sees', () => {
  const today = '2026-12-03';

  it('counts days back across months and years', () => {
    expect(daysBefore('2026-12-03', 30)).toBe('2026-11-03');
    expect(daysBefore('2026-01-10', 30)).toBe('2025-12-11');
    expect(daysBefore('2024-03-01', 1)).toBe('2024-02-29');
  });

  it('shows confirmed, done and cancelled visits from 30 days ago, never planned ones', () => {
    expect(isCustomerVisible(visit('2026-11-03', 'day', 'done'), today)).toBe(true);
    expect(isCustomerVisible(visit('2026-11-02', 'day', 'done'), today)).toBe(false);
    expect(isCustomerVisible(visit('2026-12-10', 'morning', 'cancelled'), today)).toBe(true);
    expect(isCustomerVisible(visit('2026-12-10', 'morning', 'planned'), today)).toBe(false);
  });

  it('orders by date, then morning, afternoon and the whole day', () => {
    const list = [
      visit('2026-12-05', 'day'),
      visit('2026-12-04', 'day'),
      visit('2026-12-04', 'morning'),
      visit('2026-12-04', 'afternoon', 'planned'),
      visit('2026-12-04', 'afternoon'),
    ];
    expect(customerVisits(list, today).map((v) => `${v.date} ${v.window}`)).toEqual([
      '2026-12-04 morning',
      '2026-12-04 afternoon',
      '2026-12-04 day',
      '2026-12-05 day',
    ]);
    expect(compareVisits(visit('2026-12-04', 'day'), visit('2026-12-04', 'day'))).toBe(0);
  });
});

describe('when a customer may flag a visit', () => {
  const today = '2026-12-03';

  it('only on a confirmed visit today or later, once while a flag is open', () => {
    expect(flagRefusal(visit(today, 'morning'), today, false)).toBeNull();
    expect(flagRefusal(visit('2026-12-20', 'day'), today, false)).toBeNull();
    expect(flagRefusal(visit('2026-12-02', 'day'), today, false)).toBe('visit-past');
    expect(flagRefusal(visit(today, 'day', 'planned'), today, false)).toBe('visit-not-confirmed');
    expect(flagRefusal(visit(today, 'day', 'done'), today, false)).toBe('visit-not-confirmed');
    expect(flagRefusal(visit('2026-12-20', 'day', 'cancelled'), today, false)).toBe(
      'visit-not-confirmed',
    );
    expect(flagRefusal(visit('2026-12-20', 'day'), today, true)).toBe('flag-open');
  });
});
