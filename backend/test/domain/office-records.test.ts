import { describe, expect, it } from 'vitest';
import { readApprentice } from '../../src/domain/apprentices';
import { readLeaveAllowance } from '../../src/domain/leave-allowances';
import { readSickPayClaim } from '../../src/domain/sick-pay-claims';
import { ATTENDANCE_MAX, readTraining } from '../../src/domain/trainings';

const today = '2026-12-24';
const A = 'aaaaaaaa-1111-4222-8333-000000000001';
const B = 'aaaaaaaa-1111-4222-8333-000000000002';
type Over = Record<string, unknown>;
/** The field and reason of a refusal, or the fields that were read. */
const outcome = (
  read: { ok: true; fields: unknown } | { ok: false; field: string; reason: string },
): unknown => (read.ok ? read.fields : [read.field, read.reason]);

describe('a line of the sick-pay list (ADR 0141)', () => {
  const read = (over: Over = {}) =>
    outcome(
      readSickPayClaim(
        { workerId: A, firstDay: '2026-12-01', kind: 'certificate', ...over },
        today,
      ),
    );

  it('holds the days and nothing about the illness', () => {
    expect(read({ illness: 'flu', doctor: 'Dr Demo', amount: 100 })).toEqual({
      workerId: A,
      firstDay: '2026-12-01',
      kind: 'certificate',
      sentOn: null,
      confirmedOn: null,
      outcome: null,
      outcomeOn: null,
    });
  });

  it('keeps the steps in order', () => {
    const sent = { sentOn: '2026-12-10' };
    expect(read({ firstDay: '2026-12-25' })).toEqual(['firstDay', 'not-after-today']);
    expect(read({ sentOn: '2026-11-30' })).toEqual(['sentOn', 'before-first-day']);
    expect(read({ confirmedOn: '2026-12-11' })).toEqual(['sentOn', 'required']);
    expect(read({ ...sent, confirmedOn: '2026-12-09' })).toEqual(['confirmedOn', 'before-sent']);
    expect(read({ ...sent, outcome: 'refunded' })).toEqual(['outcomeOn', 'required']);
    expect(read({ ...sent, outcomeOn: '2026-12-20' })).toEqual(['outcomeOn', 'not-allowed']);
    expect(read({ outcome: 'refused', outcomeOn: '2026-12-20' })).toEqual(['sentOn', 'required']);
    expect(read({ ...sent, outcome: 'refunded', outcomeOn: '2026-12-09' })).toEqual([
      'outcomeOn',
      'before-sent',
    ]);
    // The office can decide to ask nothing without having sent anything.
    expect(read({ outcome: 'not-asked', outcomeOn: '2026-12-02' })).toMatchObject({
      outcome: 'not-asked',
    });
    expect(read({ kind: 'long' })).toEqual(['kind', 'unknown']);
  });
});

describe('yearly holiday days (BC71)', () => {
  const read = (over: Over = {}) =>
    outcome(readLeaveAllowance({ workerId: A, year: 2026, halfDays: 41, ...over }));

  it('takes half days and a correction either way', () => {
    expect(read()).toEqual({ workerId: A, year: 2026, halfDays: 41, correctionHalfDays: 0 });
    expect(read({ correctionHalfDays: -3 })).toMatchObject({ correctionHalfDays: -3 });
    expect(read({ halfDays: 20.5 })).toEqual(['halfDays', 'range']);
    expect(read({ halfDays: 121 })).toEqual(['halfDays', 'range']);
    expect(read({ correctionHalfDays: 121 })).toEqual(['correctionHalfDays', 'range']);
    expect(read({ year: 1999 })).toEqual(['year', 'range']);
    expect(read({ workerId: 'A' })).toEqual(['workerId', 'uuid']);
  });
});

describe('a training (BC74)', () => {
  const training = {
    title: ' Safe  scaffolds ',
    kind: 'winter',
    formal: true,
    startsOn: '2026-12-21',
    endsOn: '2027-01-08',
  };
  const read = (over: Over = {}) => outcome(readTraining({ ...training, ...over }, today));
  const line = (over: Over = {}) => ({ workerId: A, date: '2026-12-21', minutes: 240, ...over });

  it('may run over the turn of the year, with attendance up to today only', () => {
    expect(read({ attendance: [line({ workerId: B }), line()] })).toMatchObject({
      title: 'Safe scaffolds',
      provider: null,
      plannedPeople: null,
      attendance: [line(), line({ workerId: B })],
    });
    expect(read({ attendance: [line({ date: '2027-01-08' })] })).toEqual([
      'attendance',
      'not-after-today',
    ]);
    expect(read({ attendance: [line({ date: '2026-12-20' })] })).toEqual([
      'attendance',
      'outside-training',
    ]);
    expect(read({ attendance: [line(), line()] })).toEqual(['attendance', 'repeated']);
    expect(read({ attendance: [line({ minutes: 721 })] })).toEqual(['attendance', 'minutes']);
    expect(read({ attendance: Array(ATTENDANCE_MAX + 1).fill(line()) })).toEqual([
      'attendance',
      'too-many',
    ]);
  });

  it('needs the plan sent before its approval, and a claim before its answer', () => {
    expect(read({ planApprovedOn: '2026-12-01' })).toEqual(['planSentOn', 'required']);
    expect(read({ planSentOn: '2026-12-02', planApprovedOn: '2026-12-01' })).toEqual([
      'planApprovedOn',
      'before-sent',
    ]);
    expect(read({ outcome: 'refused', outcomeOn: '2026-12-22' })).toEqual(['askedOn', 'required']);
    expect(
      read({ askedOn: '2026-12-22', outcome: 'refused', outcomeOn: '2026-12-23' }),
    ).toMatchObject({ outcome: 'refused' });
    expect(read({ endsOn: '2026-12-20' })).toEqual(['endsOn', 'before-start']);
    expect(read({ title: ' ' })).toEqual(['title', 'required']);
  });
});

describe('an apprentice or young worker (BC75)', () => {
  const read = (over: Over = {}) =>
    outcome(
      readApprentice(
        { workerId: A, kind: 'alternating', startsOn: '2026-09-01', schoolDays: [5, 1], ...over },
        today,
      ),
    );

  it('keeps an eighteenth birthday only while it is ahead', () => {
    expect(read({ adultOn: '2027-03-01' })).toMatchObject({
      adultOn: '2027-03-01',
      schoolDays: [1, 5],
      mentorWorkerId: null,
    });
    expect(read({ adultOn: today })).toMatchObject({ adultOn: null });
    expect(read({ adultOn: '2031-01-01' })).toEqual(['adultOn', 'too-late']);
  });

  it('refuses a mentor who is the apprentice, and impossible days', () => {
    expect(read({ mentorWorkerId: A })).toEqual(['mentorWorkerId', 'self']);
    expect(read({ mentorWorkerId: B })).toMatchObject({ mentorWorkerId: B });
    expect(read({ endsOn: '2026-08-31' })).toEqual(['endsOn', 'before-start']);
    expect(read({ schoolDays: [7] })).toEqual(['schoolDays', 'range']);
    expect(read({ schoolDays: [1, 1] })).toEqual(['schoolDays', 'repeated']);
  });
});
