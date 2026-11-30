import { hoursLabel, requestedDays, workerMayCancel, type AbsenceRequest } from './absences';

describe('absence request helpers', () => {
  it('builds consecutive whole or part days, across a month end', () => {
    expect(requestedDays('2026-12-30', '2027-01-02', null)).toEqual([
      { date: '2026-12-30' },
      { date: '2026-12-31' },
      { date: '2027-01-01' },
      { date: '2027-01-02' },
    ]);
    expect(
      requestedDays('2027-01-04', '2027-01-05', { startsAt: '13:00', endsAt: '17:00' }),
    ).toEqual([
      { date: '2027-01-04', startsAt: '13:00', endsAt: '17:00' },
      { date: '2027-01-05', startsAt: '13:00', endsAt: '17:00' },
    ]);
  });

  it('gives nothing for a backwards, empty or too long range', () => {
    expect(requestedDays('2027-01-05', '2027-01-04', null)).toEqual([]);
    expect(requestedDays('', '2027-01-04', null)).toEqual([]);
    expect(requestedDays('2027-01-01', '2027-01-31', null)).toHaveLength(31);
    expect(requestedDays('2027-01-01', '2027-02-01', null)).toEqual([]);
  });

  it('formats hours and tells when the worker may still cancel', () => {
    expect(hoursLabel(1380)).toBe('23:00');
    expect(hoursLabel(90)).toBe('1:30');
    const request = { state: 'approved', firstDate: '2027-01-04' } as AbsenceRequest;
    expect(workerMayCancel(request, '2027-01-03')).toBe(true);
    expect(workerMayCancel(request, '2027-01-04')).toBe(false);
    expect(workerMayCancel({ ...request, state: 'pending' }, '2027-01-10')).toBe(true);
    expect(workerMayCancel({ ...request, state: 'refused' }, '2027-01-01')).toBe(false);
  });
});
