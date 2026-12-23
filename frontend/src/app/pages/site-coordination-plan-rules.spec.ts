import {
  chainContractors,
  plannedSize,
  planRanges,
  type SiteShift,
} from './site-coordination-plan-rules';

const shift = (
  workerId: string,
  date: string,
  startsAt = '07:00',
  endsAt = '15:00',
  worksiteId = 's1',
): SiteShift => ({ workerId, worksiteId, date, startsAt, endsAt });

describe('plannedSize (BC23, ADR 0046 amendment)', () => {
  it('counts days, man-days and the most people at once on this site only', () => {
    expect(
      plannedSize(
        [
          shift('w2', '2027-01-21'),
          shift('w1', '2027-01-20'),
          shift('w2', '2027-01-20'),
          shift('w3', '2027-01-20', '07:00', '15:00', 's2'),
        ],
        's1',
      ),
    ).toEqual({
      firstDay: '2027-01-20',
      lastDay: '2027-01-21',
      workingDays: 2,
      peakWorkers: 2,
      manDays: 3,
    });
  });

  it('does not count a crew that leaves as another arrives as together', () => {
    const size = plannedSize(
      [shift('w1', '2027-01-20', '06:00', '12:00'), shift('w2', '2027-01-20', '12:00', '18:00')],
      's1',
    );
    expect(size?.peakWorkers).toBe(1);
    expect(size?.manDays).toBe(2);
  });

  it('counts one person with two shifts on a day once', () => {
    const size = plannedSize(
      [shift('w1', '2027-01-20', '07:00', '11:00'), shift('w1', '2027-01-20', '12:00', '16:00')],
      's1',
    );
    expect(size).toMatchObject({ workingDays: 1, peakWorkers: 1, manDays: 1 });
  });

  it('is null when nothing is planned on the site', () => {
    expect(plannedSize([shift('w1', '2027-01-20', '07:00', '15:00', 's2')], 's1')).toBeNull();
  });
});

describe('planRanges', () => {
  it('covers 36 weeks without a gap or a day twice, each within one request', () => {
    const ranges = planRanges('2027-01-18');
    expect(ranges[0]).toEqual({ from: '2027-01-18', to: '2027-03-21' });
    expect(ranges[1]?.from).toBe('2027-03-22');
    expect(ranges.at(-1)?.to).toBe('2027-09-26');
  });
});

describe('chainContractors', () => {
  const party = (role: 'client' | 'main-contractor' | 'subcontractor', name: string) => ({
    role,
    name,
    companyNumber: null,
  });

  it('counts each contractor once and never the client', () => {
    expect(
      chainContractors([
        party('client', 'Client (demo)'),
        party('main-contractor', 'Flie Demo'),
        party('subcontractor', 'Roofer (demo)'),
        party('subcontractor', 'roofer (demo) '),
      ]),
    ).toBe(2);
  });

  it('is null when the chain names none', () => {
    expect(chainContractors([party('client', 'Client (demo)')])).toBeNull();
    expect(chainContractors([])).toBeNull();
  });
});
