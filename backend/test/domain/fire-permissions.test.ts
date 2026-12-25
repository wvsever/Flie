import { describe, expect, it } from 'vitest';
import { readFirePermission, sameFirePermission } from '../../src/domain/fire-permissions';

const TODAY = '2027-02-08';
const BODY = {
  inBusiness: true,
  customerEmploys: 'yes',
  fireRisk: true,
  kinds: ['grinding', 'welding', 'welding'],
};

const refused = (fields: Record<string, unknown>): string | null => {
  const read = readFirePermission({ ...BODY, ...fields }, TODAY);
  return read.ok ? null : `${read.field}:${read.reason}`;
};

describe('readFirePermission (BC61, ADR 0121)', () => {
  it('reads two marks and leaves everything else empty', () => {
    expect(readFirePermission(BODY, TODAY)).toEqual({
      ok: true,
      value: {
        inBusiness: true,
        customerEmploys: 'yes',
        fireRisk: true,
        kinds: ['welding', 'grinding'],
        risks: null,
        measures: null,
        risksSentOn: null,
        informationReceivedOn: null,
        crewToldOn: null,
        signedOn: null,
        validFrom: null,
        validUntil: null,
        paperPlace: null,
      },
    });
  });

  it('takes a validity ahead, but no day of something done ahead', () => {
    expect(
      refused({ signedOn: TODAY, validFrom: '2027-02-09', validUntil: '2027-02-09' }),
    ).toBeNull();
    for (const field of ['risksSentOn', 'informationReceivedOn', 'crewToldOn', 'signedOn'])
      expect(refused({ [field]: '2027-02-09' })).toBe(`${field}:future`);
  });

  it('refuses values it does not know', () => {
    expect(refused({ inBusiness: 'yes' })).toBe('inBusiness:boolean');
    expect(refused({ fireRisk: undefined })).toBe('fireRisk:boolean');
    expect(refused({ customerEmploys: 'maybe' })).toBe('customerEmploys:unknown');
    expect(refused({ kinds: ['fireworks'] })).toBe('kinds:unknown');
    expect(refused({ kinds: 'welding' })).toBe('kinds:unknown');
    expect(refused({ risks: 'x'.repeat(2001) })).toBe('risks:length');
    expect(refused({ paperPlace: 'a\nb' })).toBe('paperPlace:length');
    expect(refused({ signedOn: '8/2/2027' })).toBe('signedOn:date');
    expect(refused({ validFrom: '2027-02-10', validUntil: '2027-02-09' })).toBe(
      'validUntil:before-start',
    );
  });

  it('sees the same record whatever the order of the kinds', () => {
    const read = (kinds: string[]) => {
      const result = readFirePermission({ ...BODY, kinds }, TODAY);
      if (!result.ok) throw new Error(result.reason);
      return result.value;
    };
    expect(sameFirePermission(read(['other', 'welding']), read(['welding', 'other']))).toBe(true);
    expect(sameFirePermission(read(['other']), read(['welding']))).toBe(false);
  });
});
