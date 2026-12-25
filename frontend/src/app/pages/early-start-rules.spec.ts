import { earlyStarts, type OpenWithdrawal } from './early-start-rules';

// BC79, ADR 0145: synthetic contract signed at home on Monday 1 March 2027.
const contract: OpenWithdrawal = {
  quotationId: 'q1',
  projectLabel: 'Bathroom (synthetic)',
  worksiteIds: ['s1'],
  signedOn: '2027-03-01',
  withdrawalInfoOn: '2027-03-01',
  earlyStartAskedOn: null,
};
const shift = (date: string, worksiteId = 's1') => ({
  worksiteId,
  worksiteLabel: 'Example Street',
  date,
});

describe('earlyStarts', () => {
  it('goes on for a year while no day is recorded for the information', () => {
    const uninformed = { ...contract, withdrawalInfoOn: null, earlyStartAskedOn: '2027-03-01' };
    const days = ['2027-03-15', '2027-03-16', '2028-03-15', '2028-03-16'].map((day) => shift(day));
    expect(earlyStarts([uninformed], days)).toMatchObject([
      { missing: 'information', until: '2027-03-15', days: ['2027-03-15'] },
      { missing: 'never-informed', until: '2028-03-15', days: ['2027-03-16', '2028-03-15'] },
    ]);
    // Informed on 1 June: fourteen days from there, and nothing after.
    const late = { ...uninformed, withdrawalInfoOn: '2027-06-01' };
    expect(earlyStarts([late], [shift('2027-06-10'), shift('2027-06-20')])).toEqual([]);
  });

  it('names a site planned inside the period, once, with its days', () => {
    expect(
      earlyStarts([contract], [shift('2027-03-05'), shift('2027-03-04'), shift('2027-03-04')]),
    ).toEqual([
      {
        missing: 'request',
        quotationId: 'q1',
        projectLabel: 'Bathroom (synthetic)',
        worksiteId: 's1',
        worksiteLabel: 'Example Street',
        until: '2027-03-15',
        days: ['2027-03-04', '2027-03-05'],
      },
    ]);
  });

  it('is silent once the customer asked, after the last day and for another site', () => {
    const days = (over: Partial<OpenWithdrawal>, ...shifts: ReturnType<typeof shift>[]) =>
      earlyStarts([{ ...contract, ...over }], shifts).flatMap((line) => line.days);
    expect(days({ earlyStartAskedOn: '2027-03-01' }, shift('2027-03-04'))).toEqual([]);
    // Asked on a later day: the days before it stay.
    expect(
      days({ earlyStartAskedOn: '2027-03-05' }, shift('2027-03-04'), shift('2027-03-05')),
    ).toEqual(['2027-03-04']);
    expect(days({}, shift('2027-03-15'), shift('2027-03-16'))).toEqual(['2027-03-15']);
    expect(days({}, shift('2027-02-26'), shift('2027-03-04', 's2'))).toEqual([]);
  });

  it('keeps a line while no day is recorded for the withdrawal information', () => {
    const asked = { ...contract, earlyStartAskedOn: '2027-03-04', withdrawalInfoOn: null };
    expect(earlyStarts([asked], [shift('2027-03-03'), shift('2027-03-04')])).toMatchObject([
      { missing: 'request', days: ['2027-03-03'] },
      { missing: 'information', days: ['2027-03-04'] },
    ]);
  });
});
