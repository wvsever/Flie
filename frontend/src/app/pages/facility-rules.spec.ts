import { facilitySteps, needsFor } from './facility-rules';

// BC80, ADR 0149: the numbers of the agreement of 10 March 2016 of joint committee 124.
describe('needsFor', () => {
  it('rounds up at 1, 10, 11, 15 and 16 people', () => {
    expect(needsFor(1)).toEqual({ toilets: 1, urinals: 1, taps: 1, showers: 1, canteen: 1.5 });
    expect(needsFor(10)).toMatchObject({ toilets: 1, urinals: 1, taps: 4, showers: 2 });
    expect(needsFor(11)).toMatchObject({ toilets: 1, urinals: 2 });
    expect(needsFor(15)).toEqual({ toilets: 1, urinals: 2, taps: 5, showers: 3, canteen: 22.5 });
    expect(needsFor(16)).toMatchObject({ toilets: 2, urinals: 2 });
  });
});

describe('facilitySteps', () => {
  it('counts the other companies’ people, and only a day with more than before is a step', () => {
    const planned = [
      { date: '2027-03-01', workers: 9 },
      { date: '2027-03-02', workers: 4 },
      { date: '2027-03-03', workers: 10 },
      { date: '2027-03-04', workers: 10 },
    ];
    expect(
      facilitySteps(planned, 6).map(({ from, people, needs }) => [from, people, needs.toilets]),
    ).toEqual([
      ['2027-03-01', 15, 1],
      ['2027-03-03', 16, 2],
    ]);
  });

  it('is empty without a plan: not counted, not zero', () => {
    expect(facilitySteps([], 6)).toEqual([]);
  });
});
