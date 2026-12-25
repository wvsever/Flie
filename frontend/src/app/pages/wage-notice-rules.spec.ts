import {
  employerOf,
  hourMonths,
  liabilityPeriod,
  placesOf,
  type ChainCompany,
} from './wage-notice-rules';

// BC46, ADR 0098: Wage Protection Act of 12 April 1965, art. 35/3, § 4. Synthetic data.
describe('a notice about unpaid wages', () => {
  it('starts after fourteen working days, with and without Saturday', () => {
    // A Monday without public holidays after it.
    expect(liabilityPeriod('2026-03-02')).toEqual({
      earliest: '2026-03-19',
      latest: '2026-03-21',
      longestUntil: '2027-03-20',
    });
  });

  it('leaves public holidays out, also those of the next year', () => {
    // 25 December and 1 January fall inside the count.
    expect(liabilityPeriod('2026-12-21')).toMatchObject({
      earliest: '2027-01-09',
      latest: '2027-01-13',
    });
  });

  it('finds the company by its number, and by its name when a number is missing', () => {
    const at = (over: Partial<ChainCompany>): ChainCompany => ({
      name: 'Dak & Co',
      companyNumber: null,
      projectId: 'p1',
      projectLabel: 'Town hall',
      direct: false,
      ...over,
    });
    const notice = { companyName: 'DAK & CO', companyNumber: '0876543270' };
    const companies = [
      at({ projectId: 'p1' }),
      at({ projectId: 'p2', name: 'Other name', companyNumber: '0876543270' }),
      at({ projectId: 'p3', companyNumber: '0123456749' }),
    ];
    expect(placesOf(notice, companies).map(({ projectId }) => projectId)).toEqual(['p1', 'p2']);
  });

  it('names no employer when several fit', () => {
    const notice = { companyName: 'Dak', companyNumber: null };
    const one = { id: 'e1', name: 'dak', companyNumber: null };
    expect(employerOf(notice, [one])).toBe(one);
    expect(employerOf(notice, [one, { ...one, id: 'e2' }])).toBeNull();
    expect(employerOf(notice, [])).toBeNull();
  });

  it('asks hours from the month before the notice', () => {
    expect(hourMonths('2026-12-05', '2027-01-20')).toEqual(['2027-01', '2026-12', '2026-11']);
    expect(hourMonths('2020-01-05', '2026-01-20')).toHaveLength(15);
  });
});
