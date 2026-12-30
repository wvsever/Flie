import type { Engagement } from '../api/models';
import {
  countedWorkers,
  expectedAmount,
  lastNoticeDay,
  latestFacts,
  nextVisit,
  noticeEnd,
  type ServiceYear,
} from './prevention-service-rules';

// BC107, ADR 0234: a synthetic roofer's year with the external prevention service.
const engagement = (startsOn: string, endsOn: string | null, employerId = 'own'): Engagement => ({
  id: `${employerId}-${startsOn}`,
  workerId: '',
  employerId,
  startsOn,
  endsOn,
  postingStatus: 'domestic',
  postingNote: null,
  version: 1,
});
const worker = (id: string, ...engagements: Engagement[]) => ({
  id,
  displayName: `${id} (demo)`,
  engagements,
});
const EMPLOYERS = [
  { id: 'own', ownCompany: true },
  { id: 'agency', ownCompany: false },
];
const line = (over: Partial<ServiceYear>): ServiceYear => ({
  id: 'y',
  version: 1,
  year: 2026,
  tariffGroup: null,
  rateCents: null,
  billedCents: null,
  invoiceNumber: null,
  ownAdviser: null,
  visitedOn: null,
  ...over,
});

describe('the bill of the prevention service', () => {
  const counted = countedWorkers(
    [
      ...Array.from({ length: 12 }, (_, index) =>
        worker(`all-${String(index)}`, engagement('2020-01-01', null)),
      ),
      worker('spring', engagement('2026-03-01', '2026-06-15')),
      worker('late', engagement('2026-10-31', null)),
      worker('agency', engagement('2026-01-01', null, 'agency')),
      worker('gone', engagement('2020-01-01', '2025-12-31')),
    ],
    EMPLOYERS,
    2026,
  );

  it('counts twelve full years, four months and three months', () => {
    expect(counted).toHaveLength(14);
    expect(counted.find(({ id }) => id === 'spring')?.months).toBe(4);
    expect(counted.find(({ id }) => id === 'late')?.months).toBe(3);
    expect(expectedAmount(counted, new Set(), 11_200)).toEqual({
      full: 12,
      twelfths: 7,
      cents: 140_933,
    });
  });

  it('counts a part-year worker with an examination in full', () => {
    expect(expectedAmount(counted, new Set(['late']), 11_200)).toEqual({
      full: 13,
      twelfths: 4,
      cents: 149_333,
    });
  });

  it('counts a month once when a worker left and came back', () => {
    const [one] = countedWorkers(
      [
        worker(
          'back',
          engagement('2026-01-05', '2026-02-10'),
          engagement('2026-02-20', '2026-03-01'),
        ),
      ],
      EMPLOYERS,
      2026,
    );
    expect(one?.months).toBe(3);
  });
});

describe('notice and visits', () => {
  it('ends on 31 December, a year later from 1 July on', () => {
    expect(noticeEnd('2027-06-30')).toBe('2027-12-31');
    expect(noticeEnd('2027-07-01')).toBe('2028-12-31');
    expect(noticeEnd('2027-12-31')).toBe('2028-12-31');
    expect(lastNoticeDay('2027-06-30')).toBe('2027-06-30');
    expect(lastNoticeDay('2027-07-01')).toBe('2028-06-30');
  });

  it('asks before it gives a day', () => {
    const today = '2026-12-30';
    expect(nextVisit(line({ visitedOn: '2025-01-10' }), null, today)).toEqual({ ask: 'group' });
    expect(nextVisit(line({ visitedOn: '2025-01-10', tariffGroup: 2 }), null, today)).toEqual({
      ask: 'adviser',
    });
    expect(nextVisit(line({ tariffGroup: 2 }), null, today)).toEqual({ ask: 'visit' });
  });

  it('gives 24 or 36 months, and the first visit after the contract', () => {
    const today = '2026-12-30';
    const visit = (over: Partial<ServiceYear>, from: string | null = null) =>
      nextVisit(line(over), from, today);
    expect(visit({ visitedOn: '2024-12-29', tariffGroup: 4 })).toEqual({
      by: '2026-12-29',
      first: false,
      late: true,
    });
    expect(visit({ visitedOn: '2025-01-10', tariffGroup: 1, ownAdviser: 'no' })).toMatchObject({
      by: '2028-01-10',
      late: false,
    });
    expect(visit({ visitedOn: '2025-01-10', tariffGroup: 1, ownAdviser: 'yes' })).toMatchObject({
      by: '2027-01-10',
    });
    expect(visit({ tariffGroup: 2 }, '2026-02-01')).toMatchObject({
      by: '2027-02-01',
      first: true,
    });
    expect(visit({ tariffGroup: 3 }, '2026-02-01')).toMatchObject({ by: '2026-08-01', late: true });
  });

  it('takes each fact from the newest year that has it', () => {
    expect(
      latestFacts([
        line({ year: 2024, tariffGroup: 2, ownAdviser: 'no', visitedOn: '2024-05-01' }),
        line({ year: 2026 }),
        line({ year: 2025, tariffGroup: 3 }),
      ]),
    ).toEqual({ tariffGroup: 3, ownAdviser: 'no', visitedOn: '2024-05-01' });
  });
});
