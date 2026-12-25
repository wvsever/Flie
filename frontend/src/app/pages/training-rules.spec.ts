import {
  claimAmount,
  sectorYear,
  trainingRemarks,
  trainingsOf,
  yearHours,
  type Training,
} from './training-rules';

// BC74, ADR 0143; synthetic data.
const training = (over: Partial<Training> = {}): Training => ({
  title: 'Formwork (demo)',
  provider: null,
  kind: 'weekday',
  formal: true,
  startsOn: '2026-11-02',
  endsOn: '2026-11-03',
  plannedPeople: null,
  planSentOn: '2026-08-20',
  planApprovedOn: '2026-08-31',
  proof: 'Folder 3',
  askedOn: null,
  outcome: null,
  outcomeOn: null,
  attendance: [{ workerId: 'an', date: '2026-11-02', minutes: 480 }],
  ...over,
});
const TODAY = '2026-12-24';
const kinds = (one: Training, all = [one]): string[] =>
  trainingRemarks(one, all, TODAY).map(({ kind }) => kind);

describe('trainingRemarks', () => {
  it('says nothing for a complete claim, a settled one or a training without a refund', () => {
    expect(kinds(training())).toEqual([]);
    const bare = { planSentOn: null, planApprovedOn: null, proof: null };
    expect(kinds(training({ ...bare, kind: 'other' }))).toEqual([]);
    expect(kinds(training({ ...bare, outcome: 'refused', outcomeOn: TODAY }))).toEqual([]);
  });

  it('names a plan that is not sent or approved, missing proof and too few hours', () => {
    expect(kinds(training({ planSentOn: null, planApprovedOn: null }))).toEqual(['plan-not-sent']);
    expect(kinds(training({ planApprovedOn: null }))).toEqual(['plan-not-approved']);
    const short = training({
      proof: null,
      attendance: [
        { workerId: 'an', date: '2026-11-02', minutes: 120 },
        { workerId: 'an', date: '2026-11-03', minutes: 120 },
        { workerId: 'bo', date: '2026-11-02', minutes: 225 },
      ],
    });
    expect(trainingRemarks(short, [short], TODAY)).toEqual([
      { kind: 'no-proof' },
      { kind: 'too-short', workerIds: ['bo'] },
    ]);
    // Neither can be said while the training still runs.
    expect(trainingRemarks(short, [short], '2026-11-03')).toEqual([]);
  });

  it('says when a training passes the agreement’s last day or lies outside the winter', () => {
    const winter = (startsOn: string, endsOn: string): string[] =>
      kinds(training({ kind: 'winter', startsOn, endsOn }));
    expect(winter('2026-12-01', '2026-12-31')).toEqual([]);
    expect(winter('2026-12-28', '2027-03-31')).toEqual(['after-agreement']);
    expect(winter('2026-11-30', '2026-12-04')).toEqual(['winter-dates']);
    expect(winter('2026-02-02', '2026-12-04')).toEqual(['winter-dates']);
  });

  it('adds up a worker’s hours within Constructiv’s year, over weekday and in-company trainings', () => {
    const lines = (month: string, days: number) =>
      Array.from({ length: days }, (_, day) => ({
        workerId: 'an',
        date: `${month}-${String(day + 1).padStart(2, '0')}`,
        minutes: 480,
      }));
    const august = training({ attendance: lines('2026-08', 10) });
    const october = training({ attendance: lines('2026-10', 17) });
    const one = training();
    expect(kinds(one, [one, august, october])).toEqual(['over-most']);
    expect(kinds(one, [one, august, { ...october, kind: 'other' }])).toEqual([]);
    expect(kinds(august, [one, august, october])).toEqual([]);
    // Winter, evening and Saturday hours have their own limits.
    expect(kinds(one, [one, { ...october, kind: 'in-company' }])).toEqual(['over-most']);
    for (const kind of ['winter', 'evening', 'saturday'] as const)
      expect(kinds(one, [one, { ...october, kind }])).toEqual([]);
  });

  it('caps winter at 160 hours, evenings at 40 and Saturdays not at all', () => {
    const of = (kind: Training['kind'], hours: number): string[] =>
      kinds(
        training({
          kind,
          startsOn: '2026-12-01',
          endsOn: '2026-12-22',
          attendance: [{ workerId: 'an', date: '2026-12-01', minutes: hours * 60 }],
        }),
      );
    expect([of('winter', 160), of('winter', 161)]).toEqual([[], ['over-winter']]);
    expect([of('evening', 40), of('evening', 41)]).toEqual([[], ['over-evening']]);
    expect(of('saturday', 200)).toEqual([]);
  });
});

it('starts Constructiv’s year on 1 September', () => {
  expect([sectorYear('2026-08-31'), sectorYear('2026-09-01')]).toEqual([2025, 2026]);
});

it('works out the claim at the published rate, and none for other training', () => {
  const attendance = [{ workerId: 'an', date: '2026-11-02', minutes: 435 }];
  expect(claimAmount(training({ attendance }))).toEqual({ rate: 25, euro: 181.25 });
  expect(claimAmount(training({ kind: 'saturday' }))).toEqual({ rate: 10, euro: 80 });
  expect(claimAmount(training({ kind: 'evening' }))).toEqual({ rate: 10, euro: 80 });
  expect(claimAmount(training({ kind: 'other' }))).toBeNull();
});

it('puts each day of a training over the turn of the year in its own year', () => {
  const attendance = [
    { workerId: 'an', date: '2026-12-31', minutes: 480 },
    { workerId: 'an', date: '2027-01-04', minutes: 240 },
  ];
  const over = training({ startsOn: '2026-12-31', endsOn: '2027-01-04', attendance });
  const informal = training({ title: 'A', formal: false });
  expect(yearHours([over, informal], 2026)).toEqual([
    { workerId: 'an', formal: 480, informal: 480 },
  ]);
  expect(yearHours([over, informal], 2027)).toEqual([{ workerId: 'an', formal: 240, informal: 0 }]);
  expect(trainingsOf([over, informal], 2026)).toEqual([informal, over]);
  expect(trainingsOf([over, informal], 2027)).toEqual([over]);
});
