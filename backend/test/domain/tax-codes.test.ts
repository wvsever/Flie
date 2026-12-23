import { describe, expect, it } from 'vitest';
import { readTaxCode, TAX_NOTE_MAX } from '../../src/domain/tax-codes';

describe('tax codes', () => {
  it('reads a code the company types, with no rate or statement of its own', () => {
    expect(readTaxCode({ label: ' Standard  rate ', rateBasisPoints: 2100 })).toEqual({
      label: 'Standard rate',
      rateBasisPoints: 2100,
      invoiceNote: null,
    });
    expect(readTaxCode({ label: 'Zero', rateBasisPoints: 0, invoiceNote: ' As\n typed ' })).toEqual(
      { label: 'Zero', rateBasisPoints: 0, invoiceNote: 'As typed' },
    );
    expect(readTaxCode({ label: 'x', rateBasisPoints: 10_000, invoiceNote: '  ' })).toMatchObject({
      invoiceNote: null,
    });
  });

  it('refuses a missing label, a rate out of range and a statement that is too long', () => {
    for (const rateBasisPoints of [undefined, '21', -1, 21.5, 10_001])
      expect(readTaxCode({ label: 'x', rateBasisPoints })).toMatchObject({
        field: 'rateBasisPoints',
      });
    for (const label of [undefined, ' ', 7, 'x'.repeat(41)])
      expect(readTaxCode({ label, rateBasisPoints: 600 })).toMatchObject({ field: 'label' });
    for (const invoiceNote of [7, 'x'.repeat(TAX_NOTE_MAX + 1)])
      expect(readTaxCode({ label: 'x', rateBasisPoints: 600, invoiceNote })).toMatchObject({
        field: 'invoiceNote',
      });
  });
});
