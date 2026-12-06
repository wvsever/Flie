import { describe, expect, it } from 'vitest';
import {
  CHECK_OUTCOMES,
  checkCutoffDay,
  checkKeptUntil,
  checkPastPeriod,
  readCheck,
  readInstant,
  readStaleAfterDays,
  sameCheck,
} from '../../src/domain/withholding-checks';

// BC3, ADR 0041: a counterparty check as the person read it from the official service.
const NOW = '2026-12-03T10:00:00.000Z';
const check = {
  companyNumber: '0876.543.270',
  counterpartyName: '  Roofing  Example (synthetic) ',
  checkedAt: '2026-12-03T09:30:00+01:00',
  outcome: 'no-obligation',
  evidenceReference: 'SYNTH-CHECK-0001',
};

describe('withholding checks', () => {
  it('reads a check, with the company number as digits and the time in UTC', () => {
    expect(readCheck(check, NOW)).toEqual({
      ok: true,
      fields: {
        companyNumber: '0876543270',
        counterpartyName: 'Roofing Example (synthetic)',
        checkedAt: '2026-12-03T08:30:00.000Z',
        outcome: 'no-obligation',
        evidenceReference: 'SYNTH-CHECK-0001',
        projectId: null,
      },
    });
  });

  it('takes the project as optional, and refuses one that is not an identifier', () => {
    // ADR 0041 update of 5 December 2026: the project justifies the consultation; whether it
    // exists is the application's check against the store.
    const project = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
    expect(readCheck({ ...check, projectId: project }, NOW)).toMatchObject({
      ok: true,
      fields: { projectId: project },
    });
    for (const none of [undefined, null, ''])
      expect(readCheck({ ...check, projectId: none }, NOW)).toMatchObject({
        ok: true,
        fields: { projectId: null },
      });
    for (const bad of [42, 'two words', 'x'.repeat(65), ['a']])
      expect(readCheck({ ...check, projectId: bad }, NOW)).toEqual({
        ok: false,
        field: 'projectId',
        reason: 'format',
      });
  });

  it('knows only the outcomes the official service can report, and none that clears a payment', () => {
    expect(CHECK_OUTCOMES).toEqual(['obligation', 'no-obligation', 'unavailable']);
    for (const outcome of ['cleared', 'paid', '', null])
      expect(readCheck({ ...check, outcome }, NOW)).toMatchObject({
        field: 'outcome',
        reason: 'unknown-outcome',
      });
  });

  it('refuses a company number with wrong check digits, or none', () => {
    expect(readCheck({ ...check, companyNumber: '0876543271' }, NOW)).toMatchObject({
      field: 'companyNumber',
      reason: 'company-number',
    });
    expect(readCheck({ ...check, companyNumber: undefined }, NOW)).toMatchObject({
      field: 'companyNumber',
      reason: 'required',
    });
  });

  it('needs the moment of the check, not in the future and with a zone', () => {
    expect(readCheck({ ...check, checkedAt: undefined }, NOW)).toMatchObject({
      field: 'checkedAt',
      reason: 'required',
    });
    expect(readCheck({ ...check, checkedAt: '2026-12-03T09:30' }, NOW)).toMatchObject({
      field: 'checkedAt',
      reason: 'instant',
    });
    expect(readCheck({ ...check, checkedAt: '2026-12-03T10:30:00Z' }, NOW)).toMatchObject({
      field: 'checkedAt',
      reason: 'future',
    });
    // A phone a few minutes ahead of the server is not refused.
    expect(readCheck({ ...check, checkedAt: '2026-12-03T10:04:00Z' }, NOW)).toMatchObject({
      ok: true,
    });
    expect(readCheck({ ...check, checkedAt: '1999-12-31T23:00:00Z' }, NOW)).toMatchObject({
      field: 'checkedAt',
      reason: 'range',
    });
    expect(readInstant('2026-02-30T10:00:00Z')).toBeNull();
  });

  it('takes the evidence as optional for every outcome', () => {
    for (const outcome of ['obligation', 'no-obligation'])
      expect(readCheck({ ...check, outcome, evidenceReference: ' ' }, NOW)).toMatchObject({
        ok: true,
        fields: { outcome, evidenceReference: null },
      });
    expect(
      readCheck({ ...check, outcome: 'unavailable', evidenceReference: null }, NOW),
    ).toMatchObject({ ok: true, fields: { evidenceReference: null } });
    expect(readCheck({ ...check, evidenceReference: 'x'.repeat(201) }, NOW)).toMatchObject({
      field: 'evidenceReference',
      reason: 'length',
    });
    expect(readCheck({ ...check, counterpartyName: 'x'.repeat(121) }, NOW)).toMatchObject({
      field: 'counterpartyName',
      reason: 'length',
    });
  });

  it('reads the stale period from 1 to 365 whole days', () => {
    expect(readStaleAfterDays(1)).toBe(1);
    expect(readStaleAfterDays(365)).toBe(365);
    for (const bad of [0, 366, 7.5, '7', null]) expect(readStaleAfterDays(bad)).toBeNull();
  });

  it('recognises the same check sent again, and not a different one under the same id', () => {
    const read = readCheck(check, NOW);
    if (!read.ok) throw new Error('fixture');
    expect(sameCheck(read.fields, read.fields)).toBe(true);
    expect(sameCheck(read.fields, { ...read.fields, outcome: 'obligation' })).toBe(false);
    expect(sameCheck(read.fields, { ...read.fields, projectId: 'another-project' })).toBe(false);
  });
});

// ADR 0045 follow-up: checks are kept the chosen years, counted to the end of a year.
describe('withholding check retention', () => {
  it('keeps a check until 31 December of the year that many years after its consultation', () => {
    expect(checkKeptUntil('2026-01-01', 7)).toBe('2033-12-31');
    expect(checkKeptUntil('2026-12-31', 7)).toBe('2033-12-31');
    expect(checkKeptUntil('2026-06-15', 1)).toBe('2027-12-31');
    expect(checkKeptUntil('2026-06-15', 30)).toBe('2056-12-31');
  });

  it('deletes from 1 January after, never on 31 December itself', () => {
    expect(checkPastPeriod('2026-06-15', '2033-12-31', 7)).toBe(false);
    expect(checkPastPeriod('2026-06-15', '2034-01-01', 7)).toBe(true);
    expect(checkPastPeriod('2026-12-31', '2034-01-01', 7)).toBe(true);
    expect(checkPastPeriod('2027-01-01', '2034-01-01', 7)).toBe(false);
  });

  it('gives the first day still kept, the same on every day of a year', () => {
    expect(checkCutoffDay('2034-01-01', 7)).toBe('2027-01-01');
    expect(checkCutoffDay('2034-12-31', 7)).toBe('2027-01-01');
    expect(checkCutoffDay('2026-12-06', 30)).toBe('1996-01-01');
    // The cutoff agrees with the kept-until day for every consultation day around it.
    for (const day of ['2026-12-31', '2027-01-01'])
      expect(checkPastPeriod(day, '2034-03-01', 7)).toBe(day < checkCutoffDay('2034-03-01', 7));
  });

  it('keeps more when the years go up and less when they go down', () => {
    expect(checkPastPeriod('2020-05-05', '2026-12-06', 7)).toBe(false);
    expect(checkPastPeriod('2020-05-05', '2026-12-06', 5)).toBe(true);
  });
});
