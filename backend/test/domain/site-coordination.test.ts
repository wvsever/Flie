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

  it('keeps the planned days of the activities the site has, in the decree order', () => {
    const both = readCoordinationFacts({
      riskActivities: ['explosives', 'drowning'],
      riskActivityDays: { explosives: 2, drowning: 3, diving: 9 },
    });
    expect(both.ok && JSON.stringify(both.facts.riskActivityDays)).toBe(
      '{"drowning":3,"explosives":2}',
    );
    if (!both.ok) throw new Error('expected facts');
    // An activity taken off the site takes its days along; the other's stay.
    const one = readCoordinationFacts({ riskActivities: ['explosives'] }, both.facts);
    expect(one.ok && one.facts.riskActivityDays).toEqual({ explosives: 2 });
    const none = readCoordinationFacts({ riskActivities: [] }, both.facts);
    expect(none.ok && none.facts.riskActivityDays).toBeNull();
    expect(sameFacts(both.facts, { ...both.facts, riskActivityDays: { drowning: 3 } })).toBe(false);
  });

  it('refuses days that are no whole number from 1 to 3650 or name an unknown activity', () => {
    const cases: [unknown, string][] = [
      [{ diving: 0 }, 'range'],
      [{ diving: 1.5 }, 'range'],
      [{ diving: 3651 }, 'range'],
      [{ diving: '4' }, 'range'],
      [{ roofing: 4 }, 'unknown-activity'],
      [[4], 'unknown-activity'],
      [4, 'unknown-activity'],
    ];
    for (const [riskActivityDays, reason] of cases)
      expect(readCoordinationFacts({ riskActivities: ['diving'], riskActivityDays })).toEqual({
        ok: false,
        field: 'riskActivityDays',
        reason,
      });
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

// ADR 0046 amendment of 6 December 2026: at most one person, by record identifier only.
describe('the coordinator link', () => {
  const WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
  const MEMBER = '8a7f2c1e-5b3d-4e6f-9a1b-2c3d4e5f6a02';

  it('replaces a stored link of the other kind when one kind is sent alone', () => {
    const linked = { ...EMPTY_FACTS, coordinatorWorkerId: WORKER };
    expect(readCoordinationFacts({ coordinatorMemberId: MEMBER }, linked)).toEqual({
      ok: true,
      facts: { ...EMPTY_FACTS, coordinatorMemberId: MEMBER },
    });
    const member = { ...EMPTY_FACTS, coordinatorMemberId: MEMBER };
    expect(readCoordinationFacts({ coordinatorWorkerId: WORKER }, member)).toEqual({
      ok: true,
      facts: { ...EMPTY_FACTS, coordinatorWorkerId: WORKER },
    });
    // Left out, the stored link stays.
    expect(readCoordinationFacts({ workingDays: 3 }, linked)).toEqual({
      ok: true,
      facts: { ...linked, workingDays: 3 },
    });
  });

  it('refuses both kinds at once, and anything but a record identifier', () => {
    expect(
      readCoordinationFacts({ coordinatorWorkerId: WORKER, coordinatorMemberId: MEMBER }),
    ).toMatchObject({ ok: false, field: 'coordinatorMemberId', reason: 'one-person' });
    for (const raw of ['Kim Roofer', '', 7, WORKER.toUpperCase(), 'https://id.example.invalid/sub'])
      expect(readCoordinationFacts({ coordinatorWorkerId: raw })).toMatchObject({
        ok: false,
        field: 'coordinatorWorkerId',
        reason: 'record-id',
      });
  });

  it('tells a changed link apart', () => {
    expect(
      sameFacts(
        { ...EMPTY_FACTS, coordinatorWorkerId: WORKER },
        { ...EMPTY_FACTS, coordinatorMemberId: MEMBER },
      ),
    ).toBe(false);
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
