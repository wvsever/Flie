import { describe, expect, it } from 'vitest';
import {
  mappingInForce,
  PAYROLL_KINDS,
  readMapping,
  sameMapping,
  type PayrollMappingInput,
} from '../../src/domain/payroll';

const input = (overrides: Record<string, unknown> = {}): Record<string, unknown> => ({
  effectiveFrom: '2026-06-01',
  formatName: '  Example payroll CSV  ',
  codes: { worked: ' X-100 ', holiday: 'X-200', training: '' },
  ...overrides,
});

describe('reading a payroll mapping', () => {
  it('trims the name and codes and treats a blank or missing code as not mapped', () => {
    const read = readMapping(input());
    expect(read).toEqual({
      ok: true,
      mapping: {
        effectiveFrom: '2026-06-01',
        formatName: 'Example payroll CSV',
        codes: {
          worked: 'X-100',
          'weather-stop': null,
          holiday: 'X-200',
          'compensatory-rest': null,
          'unpaid-leave': null,
          'family-event': null,
          training: null,
          'other-leave': null,
          'public-holiday': null,
          'rest-day': null,
          'construction-catch-up-rest': null,
        },
      },
    });
    expect(PAYROLL_KINDS).toEqual([
      'worked',
      'holiday',
      'compensatory-rest',
      'unpaid-leave',
      'family-event',
      'training',
      'other-leave',
      'public-holiday',
      'rest-day',
      'construction-catch-up-rest',
      'weather-stop',
    ]);
  });

  it('takes effect on a Monday only', () => {
    expect(readMapping(input({ effectiveFrom: '2026-06-02' }))).toEqual({
      ok: false,
      violation: { field: 'effectiveFrom', reason: 'monday' },
    });
    expect(readMapping(input({ effectiveFrom: 'next week' }))).toMatchObject({ ok: false });
  });

  it('refuses a missing, long or control-character name', () => {
    expect(readMapping(input({ formatName: ' ' }))).toMatchObject({
      violation: { field: 'formatName', reason: 'required' },
    });
    expect(readMapping(input({ formatName: 'x'.repeat(61) }))).toMatchObject({
      violation: { field: 'formatName', reason: 'too-long' },
    });
    expect(readMapping(input({ formatName: 'a\nb' }))).toMatchObject({
      violation: { field: 'formatName', reason: 'characters' },
    });
  });

  it('refuses codes a spreadsheet could run, long codes, unknown kinds and an empty mapping', () => {
    for (const code of ['=1+1', '+X', '-X', '@X', 'X Y', 'X;Y', 'X"Y'])
      expect(readMapping(input({ codes: { worked: code } }))).toMatchObject({
        violation: { field: 'codes.worked', reason: 'characters' },
      });
    expect(readMapping(input({ codes: { worked: 'X'.repeat(21) } }))).toMatchObject({
      violation: { field: 'codes.worked', reason: 'too-long' },
    });
    expect(readMapping(input({ codes: { worked: 7 } }))).toMatchObject({
      violation: { field: 'codes.worked', reason: 'characters' },
    });
    expect(readMapping(input({ codes: { sickness: 'S1' } }))).toMatchObject({
      violation: { field: 'codes', reason: 'unknown-kind' },
    });
    expect(readMapping(input({ codes: { worked: '', holiday: null } }))).toMatchObject({
      violation: { field: 'codes', reason: 'empty' },
    });
    expect(readMapping(input({ codes: ['X'] }))).toMatchObject({
      violation: { field: 'codes', reason: 'required' },
    });
    expect(readMapping(input({ codes: { worked: 'A.1_b/2-c' } }))).toMatchObject({ ok: true });
  });

  it('compares two mappings field by field', () => {
    const read = readMapping(input());
    if (!read.ok) throw new Error('expected a mapping');
    const changed: PayrollMappingInput = {
      ...read.mapping,
      codes: { ...read.mapping.codes, holiday: 'X-201' },
    };
    expect(sameMapping(read.mapping, { ...read.mapping })).toBe(true);
    expect(sameMapping(read.mapping, changed)).toBe(false);
  });
});

describe('the version in force', () => {
  const versions = [
    { version: 2, effectiveFrom: '2026-06-08' },
    { version: 1, effectiveFrom: '2026-05-25' },
  ];

  it('is the latest version effective on or before the week, and none before the first', () => {
    expect(mappingInForce(versions, '2026-05-18')).toBeNull();
    expect(mappingInForce(versions, '2026-05-25')?.version).toBe(1);
    expect(mappingInForce(versions, '2026-06-01')?.version).toBe(1);
    expect(mappingInForce(versions, '2026-06-08')?.version).toBe(2);
    expect(mappingInForce(versions, '2027-01-04')?.version).toBe(2);
    expect(mappingInForce([], '2026-06-08')).toBeNull();
  });
});
