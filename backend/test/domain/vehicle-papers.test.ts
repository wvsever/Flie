import { describe, expect, it } from 'vitest';
import { paperChangeAction, readVehiclePaper } from '../../src/domain/vehicle-papers';

// BC45, ADR 0049: a vehicle's papers are typed dates; Flie computes no interval.
describe('readVehiclePaper', () => {
  it('reads a certificate with a trimmed reference and no category', () => {
    expect(
      readVehiclePaper({
        kind: 'inspection-certificate',
        reference: '  SYNTH  CERT ',
        validUntil: '2026-12-15',
      }),
    ).toEqual({
      ok: true,
      fields: {
        kind: 'inspection-certificate',
        reference: 'SYNTH CERT',
        category: null,
        validUntil: '2026-12-15',
      },
    });
  });

  it('keeps stored values for fields left out, and clears with null', () => {
    const current = {
      kind: 'exceptional-transport' as const,
      reference: 'SYNTH-AUTH',
      category: 3 as const,
      validUntil: '2027-04-05',
    };
    expect(readVehiclePaper({ validUntil: '2027-06-01' }, current)).toMatchObject({
      ok: true,
      fields: { reference: 'SYNTH-AUTH', category: 3, validUntil: '2027-06-01' },
    });
    expect(readVehiclePaper({ reference: null, category: null }, current)).toMatchObject({
      ok: true,
      fields: { reference: null, category: null },
    });
  });

  it('refuses an unknown kind, a category on a certificate, a bad category and a bad date', () => {
    expect(readVehiclePaper({ kind: 'insurance', validUntil: '2026-12-15' })).toMatchObject({
      ok: false,
      field: 'kind',
    });
    expect(
      readVehiclePaper({ kind: 'inspection-certificate', category: 1, validUntil: '2026-12-15' }),
    ).toMatchObject({ ok: false, field: 'category', reason: 'not-allowed' });
    expect(
      readVehiclePaper({ kind: 'exceptional-transport', category: '2', validUntil: '2026-12-15' }),
    ).toMatchObject({ ok: false, field: 'category', reason: 'range' });
    expect(
      readVehiclePaper({ kind: 'inspection-certificate', validUntil: '15/12/2026' }),
    ).toMatchObject({ ok: false, field: 'validUntil' });
    expect(
      readVehiclePaper({
        kind: 'inspection-certificate',
        reference: 'X'.repeat(41),
        validUntil: '2026-12-15',
      }),
    ).toMatchObject({ ok: false, field: 'reference' });
  });
});

describe('paperChangeAction', () => {
  const before = {
    kind: 'inspection-certificate' as const,
    reference: null,
    category: null,
    validUntil: '2026-12-15',
  };
  it('calls a later last day a renewal and anything else a change', () => {
    expect(paperChangeAction(before, { ...before, validUntil: '2027-12-15' })).toBe(
      'vehicle-paper.extended',
    );
    expect(paperChangeAction(before, { ...before, reference: 'SYNTH' })).toBe(
      'vehicle-paper.changed',
    );
  });
});
