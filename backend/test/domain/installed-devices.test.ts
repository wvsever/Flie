import { describe, expect, it } from 'vitest';
import {
  changedAfterSent,
  readDevice,
  type DeviceFields,
} from '../../src/domain/installed-devices';

const TODAY = '2026-12-01';
const SOLAR = { device: 'solar', installedOn: '2026-11-12' };
const read = (fields: Record<string, unknown> = {}): DeviceFields => {
  const result = readDevice({ ...SOLAR, ...fields }, TODAY);
  if (!result.ok) throw new Error(`${result.field}:${result.reason}`);
  return result.value;
};
const refused = (fields: Record<string, unknown>): string | null => {
  const result = readDevice({ ...SOLAR, ...fields }, TODAY);
  return result.ok ? null : `${result.field}:${result.reason}`;
};

describe('readDevice (BC56, ADR 0122)', () => {
  it('needs only the kind of device; the rest can follow', () => {
    expect(read()).toMatchObject({ device: 'solar', ean: null, customerName: null, sentOn: null });
    expect(refused({ device: 'wind-turbine' })).toBe('device:unknown');
  });

  it('keeps the EAN code as text, digit for digit, and one that is a digit short', () => {
    expect(read({ ean: '5414 4882 0060 591126' }).ean).toBe('541448820060591126');
    expect(read({ ean: '54144882006059112' }).ean).toHaveLength(17);
    expect(refused({ ean: '5414488200605911260' })).toBe('ean:digits');
    // Exactly what a number would lose.
    expect(refused({ ean: Number('541448820060591126') })).toBe('ean:digits');
  });

  it('never takes a national register number', () => {
    expect(refused({ nationalNumber: '00000000097' })).toBe('nationalNumber:not-allowed');
  });

  it('stores VAT numbers as ten digits that add up', () => {
    expect(read({ customerVat: 'BE 0123.456.749' }).customerVat).toBe('0123456749');
    expect(refused({ inspectorVat: '0123.456.780' })).toBe('inspectorVat:number');
  });

  it('refuses a sending day ahead, a reference without a day, and odd amounts', () => {
    expect(refused({ sentOn: '2026-12-02' })).toBe('sentOn:future');
    expect(refused({ sentReference: 'demo' })).toBe('sentOn:required');
    expect(refused({ panelsWp: 4.5 })).toBe('panelsWp:range');
    expect(refused({ panelsWp: 0 })).toBe('panelsWp:range');
    expect(refused({ customerEmail: 'nobody' })).toBe('customerEmail:email');
    expect(read({ installedOn: '2026-12-20' }).installedOn).toBe('2026-12-20');
  });

  it('sees a fact changed after the notice was sent, until it is sent again', () => {
    const sent = { ...read({ sentOn: '2026-11-30' }), changedAfterSent: false };
    expect(changedAfterSent(sent, { ...sent, route: 'own-list' })).toBe(false);
    expect(changedAfterSent(sent, { ...sent, panelsWp: 5000 })).toBe(true);
    expect(changedAfterSent({ ...sent, changedAfterSent: true }, sent)).toBe(true);
    expect(changedAfterSent(sent, { ...sent, panelsWp: 5000, sentOn: TODAY })).toBe(false);
    expect(changedAfterSent(sent, { ...sent, panelsWp: 5000, sentOn: null })).toBe(false);
  });
});
