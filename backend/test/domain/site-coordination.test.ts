import { describe, expect, it } from 'vitest';
import {
  EMPTY_FACTS,
  readCoordinationFacts,
  sameFacts,
  type SiteCoordinationFacts,
} from '../../src/domain/site-coordination';

// BC23, ADR 0046: the server checks the shape of the facts only.
describe('readCoordinationFacts', () => {
  it('reads an empty body as all unknown', () => {
    expect(readCoordinationFacts({})).toEqual({ ok: true, facts: EMPTY_FACTS });
  });

  it('keeps stored values for fields left out and clears fields sent as null or empty', () => {
    const current: SiteCoordinationFacts = {
      ...EMPTY_FACTS,
      startsOn: '2027-01-20',
      workingDays: 8,
      noticeReference: 'SYNTH-1',
    };
    const read = readCoordinationFacts({ workingDays: null, noticeReference: '' }, current);
    expect(read).toEqual({
      ok: true,
      facts: { ...current, workingDays: null, noticeReference: null },
    });
  });

  it('puts risk activities in the decree order and drops repeats', () => {
    const read = readCoordinationFacts({
      riskActivities: ['explosives', 'drowning', 'explosives'],
    });
    expect(read.ok && read.facts.riskActivities).toEqual(['drowning', 'explosives']);
  });

  it('names the field of the first problem', () => {
    expect(readCoordinationFacts({ surface: 'big' })).toMatchObject({
      ok: false,
      field: 'surface',
    });
    expect(readCoordinationFacts({ contractors: 0 })).toMatchObject({
      ok: false,
      field: 'contractors',
      reason: 'range',
    });
    expect(readCoordinationFacts({ coordinatorAppointedOn: '2027-13-01' })).toMatchObject({
      ok: false,
      field: 'coordinatorAppointedOn',
      reason: 'date',
    });
  });
});

describe('sameFacts', () => {
  it('tells no risk activity apart from unknown', () => {
    expect(sameFacts(EMPTY_FACTS, { ...EMPTY_FACTS, riskActivities: [] })).toBe(false);
    expect(
      sameFacts(
        { ...EMPTY_FACTS, riskActivities: ['diving'] },
        { ...EMPTY_FACTS, riskActivities: ['diving'] },
      ),
    ).toBe(true);
  });
});
