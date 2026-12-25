import {
  combineNotes,
  parseTime,
  supplementCsv,
  toolsOn,
  type OwnTools,
  type SupplementHours,
} from './pay-records';

// BC35, ADR 0118: the rules behind the pay records; synthetic data.
const hours = (id: string, supplement: string, more: Partial<SupplementHours> = {}) => ({
  id,
  workerId: 'w1',
  date: '2027-03-10',
  supplement,
  caseNo: 0,
  minutes: 90,
  ...more,
});

describe('pay record rules', () => {
  it('reads a time as hours and minutes or as a decimal, and nothing over a day', () => {
    expect(['1:30', '1.5', '1,5', ' 24 ', '0:15'].map(parseTime)).toEqual([90, 90, 90, 1440, 15]);
    for (const text of ['', '0', '1:75', '25', '-1', 'one']) expect(parseTime(text)).toBeNull();
  });

  it('notes two supplements of one article, and never one of each article below half', () => {
    expect(combineNotes([hours('a', 'torch')])).toEqual([]);
    expect(combineNotes([hours('a', 'torch'), hours('b', 'breakers')])).toEqual(['same-article']);
    expect(combineNotes([hours('a', 'torch'), hours('b', 'night')])).toEqual([]);
  });

  it('takes the latest tools that have started', () => {
    const from = (startsOn: string, trade: OwnTools['trade']): OwnTools => ({
      id: startsOn,
      workerId: 'w1',
      trade,
      startsOn,
    });
    const values = [from('2027-01-01', 'joinery'), from('2027-06-01', null)];
    expect(toolsOn(values, '2026-12-31')).toBeNull();
    expect(toolsOn(values, '2027-05-31')?.trade).toBe('joinery');
    expect(toolsOn(values, '2027-06-01')?.trade).toBeNull();
  });

  it('writes one line per day and work, with article and percent and no amount', () => {
    const lines = supplementCsv(
      [hours('b', 'night', { date: '2027-03-11', minutes: 60 }), hours('a', 'torch')],
      () => '=Ann',
      'en',
    ).split('\r\n');
    expect(lines).toHaveLength(4);
    expect(lines[1]).toContain('"2027-03-10","w1","\'=Ann","torch"');
    expect(lines[1]).toContain('"123049/CO/124","art. 3, A"');
    expect(lines[1]).toMatch(/"1\.5"$/);
    expect(lines[2]).toContain('"art. 7"');
  });
});
