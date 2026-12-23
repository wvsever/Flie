import { describe, expect, it } from 'vitest';
import { composeVehiclePaperReminder } from '../../src/domain/vehicle-paper-mail';
import { papersDue, type VehiclePaper } from '../../src/domain/vehicle-papers';

// BC45, ADR 0049 amendment of 7 December 2026: the vehicle paper reminder e-mail; synthetic data.
describe('composeVehiclePaperReminder', () => {
  it('names the vehicle, the paper and its last day, in the company language', () => {
    const { subject, text } = composeVehiclePaperReminder({
      language: 'nl',
      company: 'Synthetic Builders',
      vehicle: 'Kraan 1 (demo)',
      kind: 'exceptional-transport',
      reference: 'SYNTH-AUTH-0003',
      category: 3,
      validUntil: '2027-03-31',
    });
    expect(subject).toBe(
      'Synthetic Builders: Vergunning voor uitzonderlijk vervoer van Kraan 1 (demo) loopt af op 31 maart 2027',
    );
    expect(text).toContain('Referentie: SYNTH-AUTH-0003');
    expect(text).toContain('Categorie: 3');
    expect(text).toContain('Alleen advies.');
    expect(text).toContain('Niets blokkeert een rit.');
  });

  it('leaves out what was not typed, and says it computes nothing', () => {
    const { subject, text } = composeVehiclePaperReminder({
      language: 'en',
      company: 'Synthetic Builders',
      vehicle: 'Van 1 (demo)',
      kind: 'inspection-certificate',
      reference: null,
      category: null,
      validUntil: '2026-12-15',
    });
    expect(subject).toBe(
      'Synthetic Builders: Inspection certificate of Van 1 (demo) ends on 15 December 2026',
    );
    expect(text).not.toContain('Reference');
    expect(text).not.toContain('Category');
    expect(text).toContain('works out no inspection interval or validity');
  });

  it('writes French too', () => {
    const { subject } = composeVehiclePaperReminder({
      language: 'fr',
      company: 'Synthetic Builders',
      vehicle: 'Camionnette 2',
      kind: 'inspection-certificate',
      reference: null,
      category: null,
      validUntil: '2026-12-15',
    });
    expect(subject).toBe(
      'Synthetic Builders : Certificat de contrôle technique de Camionnette 2 se termine le 15 décembre 2026',
    );
  });
});

describe('papersDue', () => {
  const paper = (
    id: string,
    validUntil: string,
    extra: Partial<VehiclePaper> = {},
  ): VehiclePaper => ({
    id,
    vehicleId: 'van-1',
    kind: 'inspection-certificate',
    reference: null,
    category: null,
    validUntil,
    version: 1,
    ...extra,
  });

  it('keeps papers ending within the period on active vehicles, soonest first', () => {
    const due = papersDue(
      [
        paper('later', '2026-12-20'),
        paper('soon', '2026-12-10', { vehicleId: 'van-2' }),
        paper('far', '2027-02-01', { vehicleId: 'van-3' }),
        paper('ended', '2026-12-06', { vehicleId: 'van-4' }),
        paper('archived', '2026-12-10', { vehicleId: 'old' }),
      ],
      '2026-12-07',
      14,
      new Set(['van-1', 'van-2', 'van-3', 'van-4']),
    );
    expect(due.map((p) => p.id)).toEqual(['soon', 'later']);
  });

  it('leaves out a paper a later one of the same kind and category continues', () => {
    const due = papersDue(
      [
        paper('old', '2026-12-10'),
        paper('renewed', '2027-12-10'),
        paper('auth-3', '2026-12-12', { kind: 'exceptional-transport', category: 3 }),
        paper('auth-1', '2028-01-01', { kind: 'exceptional-transport', category: 1 }),
      ],
      '2026-12-07',
      14,
      new Set(['van-1']),
    );
    expect(due.map((p) => p.id)).toEqual(['auth-3']);
  });
});
