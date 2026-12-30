import type { Employer, Worker } from '../api/models';
import type { RestOwed } from '../shared/working-time';
import { breakdownDates, crewOf } from './no-work-rules';

// BC113, ADR 0243; synthetic data.
describe('breakdownDates', () => {
  it('counts the day of the breakdown as day 1', () => {
    expect(breakdownDates('2027-03-02')).toEqual({
      lastPaidDay: '2027-03-08',
      noticeBy: '2027-03-03',
      councilBy: '2027-03-06',
      listBy: '2027-03-08',
      suspensionFrom: '2027-03-09',
    });
  });
  it('passes over a Sunday and a public holiday for the first notice', () => {
    expect(breakdownDates('2027-03-27').noticeBy).toBe('2027-03-30');
  });
});

describe('crewOf', () => {
  const worker = (id: string, employerId: string) =>
    ({
      id,
      displayName: id,
      engagements: [{ employerId, startsOn: '2020-01-01', endsOn: null }],
    }) as unknown as Worker;
  const employers = [
    { id: 'own', displayName: 'Example Builders', ownCompany: true },
    { id: 'agency', displayName: 'Example Agency', ownCompany: false },
  ] as unknown as Employer[];
  const shift = (workerId: string, worksiteId = 'site', date = '2027-03-02') => ({
    workerId,
    workerName: workerId,
    worksiteId,
    date,
  });
  const owed = {
    workerId: 'Chris',
    date: '2027-02-28',
    fullDay: true,
    state: 'due',
    grantedOn: null,
  } as unknown as RestOwed;

  it('names who is owed rest first, and agency workers apart', () => {
    const crew = crewOf(
      [
        shift('Bo'),
        shift('Chris'),
        shift('Chris'),
        shift('Dana'),
        shift('Elsewhere', 'other'),
        shift('Later', 'site', '2027-03-03'),
        shift('Nobody'),
      ],
      'site',
      '2027-03-02',
      [worker('Bo', 'own'), worker('Chris', 'own'), worker('Dana', 'agency')],
      employers,
      [owed],
    );
    expect(crew.own.map(({ name, rest }) => [name, rest])).toEqual([
      ['Chris', ['2027-02-28']],
      ['Bo', []],
    ]);
    expect(crew.others).toEqual([
      { name: 'Dana', employer: 'Example Agency' },
      { name: 'Nobody', employer: null },
    ]);
  });
});
