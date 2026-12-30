import { describe, expect, it } from 'vitest';
import {
  readCompetentPerson,
  readOrderRisk,
  scaffoldReason,
  type ScaffoldFacts,
} from '../../src/domain/risky-work';
import { addDays } from '../../src/domain/timesheets';

// BC102, ADR 0237. The dates are those of the ticket's acceptance examples.
describe('the inspection of a scaffold', () => {
  const facts: ScaffoldFacts = {
    last: { inspectedOn: '2027-02-01', result: 'in-order', recordedAt: '2027-02-01T07:00:00Z' },
    stop: null,
    repeatDays: null,
  };
  const reason = (change: Partial<ScaffoldFacts>, on = '2027-02-05') =>
    scaffoldReason({ ...facts, ...change }, on, addDays)?.reason ?? null;

  it('is asked for after a weather stop, on the day itself by the hour it was noted', () => {
    expect(reason({})).toBeNull();
    expect(reason({ stop: { date: '2027-02-04', recordedAt: '2027-02-04T10:00:00Z' } })).toBe(
      'weather',
    );
    expect(reason({ stop: { date: '2027-02-01', recordedAt: '2027-02-01T10:00:00Z' } })).toBe(
      'weather',
    );
    expect(reason({ stop: { date: '2027-02-01', recordedAt: '2027-02-01T06:00:00Z' } })).toBeNull();
  });

  it('follows the company’s own interval, and none without one', () => {
    expect(reason({ repeatDays: 7 }, '2027-02-08')).toBeNull();
    expect(reason({ repeatDays: 7 }, '2027-02-09')).toBe('interval');
    expect(reason({}, '2028-02-09')).toBeNull();
  });

  it('is asked for when none is recorded or the last one said not to use it', () => {
    expect(reason({ last: null })).toBe('never');
    expect(reason({ last: { ...facts.last, result: 'do-not-use' } as ScaffoldFacts['last'] })).toBe(
      'do-not-use',
    );
  });
});

describe('what the office records about risky work', () => {
  it('keeps an interval for a scaffold only', () => {
    const read = (kind: string) =>
      readOrderRisk({ kind, marked: true, repeatDays: 7 }, '2027-02-08');
    expect(read('scaffold')).toMatchObject({ ok: true, fields: { repeatDays: 7 } });
    expect(read('demolition')).toMatchObject({ ok: true, fields: { repeatDays: null } });
  });

  it('names a person for at least one known kind of work', () => {
    const id = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
    const read = (kinds: unknown) => readCompetentPerson({ workerId: id, engagementId: id, kinds });
    expect(read([])).toMatchObject({ ok: false, field: 'kinds' });
    expect(read(['dust'])).toMatchObject({ ok: false, field: 'kinds' });
    expect(read(['scaffold', 'demolition'])).toMatchObject({
      fields: { kinds: ['demolition', 'scaffold'], reason: null },
    });
  });
});
