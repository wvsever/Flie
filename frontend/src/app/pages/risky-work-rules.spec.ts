import { describe, expect, it } from 'vitest';
import { newestFirst, scaffoldState } from './risky-work-rules';

// BC102, ADR 0237: what the site's page says about its scaffold inspections.
describe('scaffold inspections', () => {
  it('stand newest first, and of one day the one added last on top', () => {
    const list = [
      { id: 'a', inspectedOn: '2027-02-01' },
      { id: 'b', inspectedOn: '2027-02-04' },
      { id: 'c', inspectedOn: '2027-02-04' },
    ];
    expect(newestFirst(list).map(({ id }) => id)).toEqual(['c', 'b', 'a']);
  });

  it('are asked for when none is recorded, after a refusal and after a weather stop', () => {
    const last = { inspectedOn: '2027-02-01', result: 'in-order' } as const;
    expect(scaffoldState(undefined, null)).toBe('never');
    expect(scaffoldState(last, null)).toBeNull();
    expect(scaffoldState(last, '2027-01-20')).toBeNull();
    expect(scaffoldState(last, '2027-02-04')).toBe('weather');
    // On the day itself nobody knows which came first.
    expect(scaffoldState(last, last.inspectedOn)).toBe('weather');
    expect(scaffoldState({ ...last, result: 'do-not-use' }, null)).toBe('do-not-use');
  });
});
