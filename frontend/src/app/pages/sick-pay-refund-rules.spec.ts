import { refundDeadline } from './sick-pay-refund-rules';

// BC50, ADR 0123: agreement 179607/CO/124, art. 6. Easter Monday 2027 is 29 March.
describe('sick-pay refund deadlines', () => {
  const holidays = new Map([['2027-03-29', 'Easter Monday']]);
  const dates = (first: string, kind: 'certificate' | 'specialist' | 'one-day'): string[] => {
    const { safe, latest } = refundDeadline(first, kind, holidays);
    return [safe, latest];
  };

  it('counts five working days for a certificate, with and without the first day and Saturday', () => {
    expect(dates('2027-03-01', 'certificate')).toEqual(['2027-03-05', '2027-03-08']);
    expect(dates('2027-03-04', 'certificate')).toEqual(['2027-03-09', '2027-03-11']);
    expect(refundDeadline('2027-03-04', 'certificate', holidays).passed).toEqual([
      { date: '2027-03-06', reason: 'saturday', name: '' },
      { date: '2027-03-07', reason: 'sunday', name: '' },
    ]);
  });

  it('counts two working days for one day without a certificate', () => {
    expect(dates('2027-03-03', 'one-day')).toEqual(['2027-03-04', '2027-03-05']);
    expect(dates('2027-03-05', 'one-day')).toEqual(['2027-03-06', '2027-03-09']);
  });

  it('gives a month for a hospital doctor or a specialist, within the month’s length', () => {
    expect(dates('2027-03-01', 'specialist')).toEqual(['2027-03-31', '2027-04-01']);
    expect(dates('2027-01-31', 'specialist')).toEqual(['2027-02-27', '2027-02-28']);
  });

  it('passes over a public holiday in both readings and names it', () => {
    const { safe, latest, passed } = refundDeadline('2027-03-26', 'certificate', holidays);
    expect([safe, latest]).toEqual(['2027-04-01', '2027-04-05']);
    expect(passed).toContainEqual({
      date: '2027-03-29',
      reason: 'holiday',
      name: 'Easter Monday',
    });
  });
});
