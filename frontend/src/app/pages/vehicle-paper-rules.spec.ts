import {
  certificateNotes,
  paperState,
  papersEndingSoon,
  type PaperShift,
  type PaperVehicle,
  type VehiclePaper,
} from './vehicle-paper-rules';

// BC45, ADR 0049: worked out in the browser from the end dates typed on Vehicles.
const paper = (overrides: Partial<VehiclePaper>): VehiclePaper => ({
  id: 'p1',
  vehicleId: 'v1',
  kind: 'inspection-certificate',
  reference: null,
  category: null,
  validUntil: '2026-12-15',
  version: 1,
  ...overrides,
});
const van: PaperVehicle = {
  id: 'v1',
  label: 'Van 1 (demo)',
  plate: null,
  assignments: [{ workerId: 'w1', startsOn: '2026-01-01', endsOn: null }],
};
const shift = (date: string, workerId = 'w1'): PaperShift => ({
  workerId,
  workerName: workerId === 'w1' ? 'Sam Example' : 'Robin Example',
  date,
});

describe('vehicle paper rules', () => {
  it('reminds from fourteen days before the last day, and not before', () => {
    const certificate = paper({});
    expect(papersEndingSoon([certificate], '2026-11-30', 14)).toEqual([]);
    expect(papersEndingSoon([certificate], '2026-12-01', 14)).toEqual([certificate]);
    expect(papersEndingSoon([certificate], '2026-12-15', 14)).toEqual([certificate]);
    expect(papersEndingSoon([certificate], '2026-12-16', 14)).toEqual([]);
    expect(paperState(certificate, '2026-12-01', 14)).toBe('ending');
    expect(paperState(certificate, '2026-11-01', 14)).toBe('valid');
    expect(paperState(certificate, '2026-12-16', 14)).toBe('ended');
  });

  it('leaves out a paper a later one of the same kind continues', () => {
    const old = paper({});
    const renewed = paper({ id: 'p2', validUntil: '2027-12-15' });
    expect(papersEndingSoon([old, renewed], '2026-12-01', 14)).toEqual([]);
    // An authorisation of another category does not continue it.
    const category3 = paper({
      id: 'a3',
      kind: 'exceptional-transport',
      category: 3,
      validUntil: '2027-04-05',
    });
    const category2 = paper({
      id: 'a2',
      kind: 'exceptional-transport',
      category: 2,
      validUntil: '2027-12-31',
    });
    expect(papersEndingSoon([category3, category2], '2027-03-20', 30)).toEqual([category3]);
  });

  it('keeps only the given vehicles', () => {
    expect(papersEndingSoon([paper({})], '2026-12-01', 14, new Set(['v2']))).toEqual([]);
  });

  it('notes a planned vehicle on the days after its latest certificate ended', () => {
    const notes = certificateNotes(
      [paper({})],
      [van],
      [shift('2026-12-15'), shift('2026-12-16'), shift('2026-12-17'), shift('2026-12-16', 'w2')],
    );
    expect(notes).toEqual([
      {
        vehicleId: 'v1',
        vehicleLabel: 'Van 1 (demo)',
        plate: null,
        endedOn: '2026-12-15',
        dates: ['2026-12-16', '2026-12-17'],
        workerNames: ['Sam Example'],
      },
    ]);
  });

  it('says nothing without a certificate, after a renewal, or for an authorisation', () => {
    expect(certificateNotes([], [van], [shift('2026-12-16')])).toEqual([]);
    expect(
      certificateNotes(
        [paper({}), paper({ id: 'p2', validUntil: '2027-12-15' })],
        [van],
        [shift('2026-12-16')],
      ),
    ).toEqual([]);
    expect(
      certificateNotes(
        [paper({ kind: 'exceptional-transport', category: 3 })],
        [van],
        [shift('2026-12-16')],
      ),
    ).toEqual([]);
  });

  it('says nothing for a day the worker does not hold the vehicle', () => {
    const ended: PaperVehicle = {
      ...van,
      assignments: [{ workerId: 'w1', startsOn: '2026-01-01', endsOn: '2026-12-15' }],
    };
    expect(certificateNotes([paper({})], [ended], [shift('2026-12-16')])).toEqual([]);
  });
});
