import { describe, expect, it } from 'vitest';
import { readSitePower } from '../../src/domain/site-power';
import { readNeighbourLetter, readParkingSigns } from '../../src/domain/street-records';
import { readDriverCard, readTachograph } from '../../src/domain/tachographs';

// ADRs 0245 to 0248. Everything is invented.
const TODAY = '2027-03-02';
const PERMIT = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

describe('the letter to the neighbours', () => {
  const letter = {
    permitId: PERMIT,
    startsOn: '2027-03-08',
    endsOn: null,
    work: 'New roof',
    hindrance: null,
    fullClosure: false,
    streetWorks: false,
    executionPermit: null,
    contactName: 'Office',
    contactPhone: '09 000 00 00',
    workerId: null,
    deliveredOn: null,
  };
  it.each([
    [{ startsOn: null }, 'startsOn', 'required'],
    [{ endsOn: '2027-03-07' }, 'endsOn', 'order'],
    [{ work: ' ' }, 'work', 'required'],
    [{ fullClosure: 'no' }, 'fullClosure', 'boolean'],
    [{ contactPhone: null }, 'contactPhone', 'required'],
    [{ deliveredOn: '2027-03-03' }, 'deliveredOn', 'not-after-today'],
    [{ permitId: 'x' }, 'permitId', 'uuid'],
  ])('refuses %o', (change, field, reason) => {
    expect(readNeighbourLetter({ ...letter, ...change }, TODAY)).toEqual({
      ok: false,
      field,
      reason,
    });
  });
  it('keeps the rest as it was sent', () => {
    expect(readNeighbourLetter({ ...letter, extra: 1 }, TODAY)).toEqual({
      ok: true,
      fields: letter,
    });
  });
});

describe('signs for parking places', () => {
  const signs = {
    permitId: PERMIT,
    startsOn: '2027-03-04',
    startsTime: '07:00',
    hoursBefore: null,
    upOn: '2027-03-02',
    upTime: '09:00',
    removedOn: null,
  };
  it.each([
    [{ startsTime: '7:00' }, 'startsTime'],
    [{ hoursBefore: 0 }, 'hoursBefore'],
    [{ upTime: null }, 'upTime'],
    [{ upOn: null }, 'upOn'],
    [{ upOn: '2027-03-01', removedOn: '2027-02-28' }, 'removedOn'],
  ])('refuses %o', (change, field) => {
    expect(readParkingSigns({ ...signs, ...change }, TODAY)).toMatchObject({ ok: false, field });
  });
  it('takes signs that are up', () => {
    expect(readParkingSigns(signs, TODAY)).toEqual({ ok: true, fields: signs });
  });
});

describe('site power', () => {
  it('takes an empty card, and refuses days in the wrong order or to come', () => {
    expect(readSitePower({}, TODAY)).toMatchObject({ ok: true, fields: { kind: null } });
    const asked = { askedOn: '2027-02-10' };
    expect(readSitePower({ ...asked, promisedOn: '2027-04-01' }, TODAY).ok).toBe(true);
    expect(readSitePower({ ...asked, connectedOn: '2027-02-09' }, TODAY)).toMatchObject({
      field: 'connectedOn',
      reason: 'order',
    });
    expect(readSitePower({ checkedOn: '2027-03-03' }, TODAY)).toMatchObject({ field: 'checkedOn' });
    expect(readSitePower({ kind: 'gas' }, TODAY)).toMatchObject({ field: 'kind' });
  });

  it('takes a water card without what only electricity has', () => {
    expect(readSitePower({}, TODAY)).toMatchObject({ fields: { supply: 'electricity' } });
    const water = { supply: 'water', connectedOn: '2027-02-09', reference: 'W-1' };
    expect(readSitePower(water, TODAY)).toMatchObject({ ok: true, fields: water });
    for (const [field, value] of [
      ['kind', 'temporary'],
      ['checkedOn', '2027-02-09'],
      ['claimedOn', '2027-02-09'],
      ['report', 'Binder'],
    ] as const)
      expect(readSitePower({ ...water, [field]: value }, TODAY)).toMatchObject({
        field,
        reason: 'not-allowed',
      });
    expect(readSitePower({ supply: 'gas' }, TODAY)).toMatchObject({ field: 'supply' });
  });
});

describe('tachographs', () => {
  it('needs an answer, and keeps no days without a tachograph', () => {
    expect(readTachograph({}, TODAY)).toMatchObject({ ok: false, field: 'needed' });
    expect(readTachograph({ needed: false, downloadedOn: '2027-01-04' }, TODAY)).toEqual({
      ok: true,
      fields: { needed: false, downloadedOn: null, inspectedOn: null },
    });
  });
  it('refuses a card downloaded tomorrow', () => {
    const card = { workerId: PERMIT, engagementId: PERMIT };
    expect(readDriverCard({ ...card, downloadedOn: '2027-03-03' }, TODAY)).toMatchObject({
      ok: false,
      field: 'downloadedOn',
    });
    expect(readDriverCard({ ...card, endsOn: '2031-01-01' }, TODAY).ok).toBe(true);
  });
});
