import type { AbsenceDay } from '../shared/weather-stops';
import type { RestOwed } from '../shared/working-time';
import { noticeFacts, restOwedBefore } from './weather-notice-rules';

// BC6, ADR 0091 amendment of 24 December 2026; synthetic data.
const day = (date: string, more: Partial<AbsenceDay> = {}): AbsenceDay => ({
  workerId: 'w1',
  workerName: 'Robin Worker',
  date,
  worksiteId: 's1',
  siteLabel: 'Harbour Lane 12',
  employerName: null,
  otherStaff: false,
  kind: 'told-not-to-come',
  weather: 'frost',
  planned: [],
  worked: false,
  ...more,
});

describe('noticeFacts', () => {
  it('takes the first whole day per worker and skips Sundays and days off for the due day', () => {
    // 2 January 2027 is a Saturday, which leaflet E21 counts as a working day.
    const facts = noticeFacts(
      [day('2027-01-05'), day('2027-01-01'), day('2027-01-02', { workerId: 'w2' })],
      new Map([['2027-01-04', 'Company rest day']]),
    );
    expect(facts.map((one) => [one.day.workerId, one.day.date, one.dueBy])).toEqual([
      ['w1', '2027-01-01', '2027-01-02'],
      ['w2', '2027-01-02', '2027-01-05'],
    ]);
  });

  it('leaves out other staff and days with recorded time', () => {
    expect(
      noticeFacts(
        [
          day('2027-01-05', { otherStaff: true }),
          day('2027-01-05', { workerId: 'w3', worked: true }),
          day('2027-01-06', { workerId: 'w3' }),
        ],
        new Map(),
      ).map((one) => [one.day.workerId, one.day.date]),
    ).toEqual([['w3', '2027-01-06']]);
  });
});

it('names only full rest days still owed on the day (art. 51bis)', () => {
  const owed = (date: string, more: Partial<RestOwed> = {}): RestOwed => ({
    workerId: 'w1',
    workerName: 'Robin Worker',
    kind: 'sunday',
    date,
    holidayName: null,
    ms: 5 * 3_600_000,
    fullDay: true,
    dueBy: '2027-01-30',
    grantedOn: null,
    halfOn: null,
    workedMs: 0,
    state: 'open',
    ...more,
  });
  expect(
    restOwedBefore(
      [
        owed('2027-01-10', { state: 'overdue' }),
        owed('2027-01-03', { grantedOn: '2027-01-06', state: 'granted' }),
        owed('2027-01-05', { grantedOn: '2027-01-14', state: 'granted' }),
        owed('2027-01-06', { fullDay: false }),
        owed('2027-01-07', { state: 'unsettled' }),
        owed('2027-01-17'),
        owed('2027-01-08', { workerId: 'w2' }),
      ],
      'w1',
      '2027-01-13',
    ),
  ).toEqual(['2027-01-05', '2027-01-10']);
});
