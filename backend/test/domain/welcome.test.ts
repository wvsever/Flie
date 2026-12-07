import { describe, expect, it } from 'vitest';
import { readSheet, readWelcome, WELCOME_BACKDATE_DAYS } from '../../src/domain/welcome';
import { addDays } from '../../src/domain/timesheets';

// BC44, ADR 0056: a welcome names a colleague, a day not after today and not long before it, and
// the tick; a sheet names a number, an optional date and yes, no or unknown, nothing else.
const TODAY = '2026-12-07';
const BODY = { accompaniedByWorkerId: 'worker-2', welcomedOn: TODAY, informationGiven: true };

describe('readWelcome', () => {
  it('reads the colleague and the day', () => {
    expect(readWelcome(BODY, TODAY)).toEqual({
      ok: true,
      accompaniedByWorkerId: 'worker-2',
      welcomedOn: TODAY,
    });
  });

  it('needs the tick that the information and instructions were given', () => {
    expect(readWelcome({ ...BODY, informationGiven: false }, TODAY)).toMatchObject({
      ok: false,
      field: 'informationGiven',
    });
    expect(readWelcome({ ...BODY, informationGiven: 'yes' }, TODAY)).toMatchObject({
      ok: false,
      field: 'informationGiven',
    });
  });

  it('refuses a day in the future or long before today, so nothing is silently backdated', () => {
    expect(readWelcome({ ...BODY, welcomedOn: addDays(TODAY, 1) }, TODAY)).toMatchObject({
      ok: false,
      field: 'welcomedOn',
      reason: 'in-future',
    });
    const earliest = addDays(TODAY, -WELCOME_BACKDATE_DAYS);
    expect(readWelcome({ ...BODY, welcomedOn: earliest }, TODAY).ok).toBe(true);
    expect(readWelcome({ ...BODY, welcomedOn: addDays(earliest, -1) }, TODAY)).toMatchObject({
      ok: false,
      reason: 'too-early',
    });
    expect(readWelcome({ ...BODY, welcomedOn: '2026-02-30' }, TODAY)).toMatchObject({
      ok: false,
      reason: 'date',
    });
  });

  it('needs a colleague', () => {
    expect(readWelcome({ ...BODY, accompaniedByWorkerId: '' }, TODAY)).toMatchObject({
      ok: false,
      field: 'accompaniedByWorkerId',
    });
  });
});

describe('readSheet', () => {
  it('reads a number with health surveillance unknown by default', () => {
    expect(readSheet({ sheetNumber: '  WS  2026-014 ' })).toEqual({
      ok: true,
      sheetNumber: 'WS 2026-014',
      sheetDate: null,
      healthSurveillance: 'unknown',
    });
  });

  it('reads a date and a yes or no', () => {
    expect(
      readSheet({ sheetNumber: 'WS-1', sheetDate: '2026-12-01', healthSurveillance: 'yes' }),
    ).toMatchObject({ ok: true, sheetDate: '2026-12-01', healthSurveillance: 'yes' });
    expect(readSheet({ sheetNumber: 'WS-1', sheetDate: '' })).toMatchObject({
      ok: true,
      sheetDate: null,
    });
  });

  it('refuses a missing or long number, a bad date and any other answer', () => {
    expect(readSheet({})).toMatchObject({ ok: false, field: 'sheetNumber' });
    expect(readSheet({ sheetNumber: '   ' })).toMatchObject({ ok: false, field: 'sheetNumber' });
    expect(readSheet({ sheetNumber: 'x'.repeat(41) })).toMatchObject({
      ok: false,
      reason: 'length',
    });
    expect(readSheet({ sheetNumber: 'WS-1', sheetDate: '1 Dec' })).toMatchObject({
      ok: false,
      field: 'sheetDate',
    });
    expect(readSheet({ sheetNumber: 'WS-1', healthSurveillance: 'fit' })).toMatchObject({
      ok: false,
      field: 'healthSurveillance',
    });
  });
});
