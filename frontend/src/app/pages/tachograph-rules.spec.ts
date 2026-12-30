import {
  cardsDue,
  downloadFirst,
  dueState,
  nextCardDownload,
  nextDownload,
  nextInspection,
  vehiclesDue,
  type Tachograph,
} from './tachograph-rules';

// BC119, ADR 0248: the examples of the ticket.
const tachograph = (fields: Partial<Tachograph>): Tachograph => ({
  needed: true,
  downloadedOn: null,
  inspectedOn: null,
  version: 1,
  ...fields,
});
const line = (vehicleId: string, one: Tachograph | null) => ({
  vehicleId,
  label: `Lorry ${vehicleId} (demo)`,
  plate: null,
  tachograph: one,
});

describe('tachographs', () => {
  it('counts two months, two years and 21 days', () => {
    expect(nextDownload('2027-01-04')).toBe('2027-03-04');
    expect(nextDownload('2026-12-31')).toBe('2027-02-28');
    expect(nextInspection('2027-01-04')).toBe('2029-01-04');
    expect(nextCardDownload('2027-01-04')).toBe('2027-01-25');
  });

  it('shows a day as near within its own number of days', () => {
    expect(dueState('2027-03-04', 'download', '2027-02-24')).toBe('later');
    expect(dueState('2027-03-04', 'download', '2027-02-25')).toBe('near');
    expect(dueState('2027-03-04', 'download', '2027-03-04')).toBe('near');
    expect(dueState('2027-03-04', 'download', '2027-03-05')).toBe('past');
  });

  it('lists the vehicles and cards to look at', () => {
    const today = '2027-02-25';
    const vehicles = [
      line('a', tachograph({ downloadedOn: '2027-01-04' })),
      line('b', tachograph({ downloadedOn: '2027-02-20', inspectedOn: '2026-06-01' })),
      line('c', tachograph({ needed: false })),
      line('d', null),
      line('e', tachograph({ downloadedOn: '2027-02-20', inspectedOn: '2025-03-01' })),
      line('f', tachograph({})),
      // Never inspected, as far as recorded.
      line('g', tachograph({ downloadedOn: '2027-02-20' })),
    ];
    expect(vehiclesDue({ today, vehicles }).map(({ vehicleId }) => vehicleId)).toEqual([
      'a',
      'e',
      'f',
      'g',
    ]);
    const card = { workerId: 'w', engagementId: 'e', endsOn: null };
    expect(
      cardsDue(
        [
          { ...card, downloadedOn: '2027-02-24' },
          { ...card, downloadedOn: '2027-02-01' },
          { ...card, downloadedOn: null },
          { ...card, downloadedOn: '2027-02-24', endsOn: '2027-04-01' },
        ],
        today,
      ),
    ).toHaveLength(3);
  });

  it('asks for a download before a lorry leaves the company', () => {
    expect(downloadFirst(tachograph({ downloadedOn: '2027-01-04' }), '2027-02-10')).toBe(true);
    expect(downloadFirst(tachograph({ downloadedOn: '2027-02-10' }), '2027-02-10')).toBe(false);
    expect(downloadFirst(tachograph({ needed: false }), '2027-02-10')).toBe(false);
    expect(downloadFirst(undefined, '2027-02-10')).toBe(false);
  });
});
