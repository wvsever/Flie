import { describe, expect, it } from 'vitest';
import { readFlexiJob } from '../../src/domain/flexi-jobs';
import { quarterRange, readQuarters } from '../../src/domain/quarters';
import { readStudentContract, studentHours } from '../../src/domain/student-contracts';
import type { EventType, TimeEvent } from '../../src/domain/time';
import {
  noticeNumberKeptFrom,
  readWeatherNoticeNumber,
} from '../../src/domain/weather-notice-numbers';
import { readWorkerRequest, requestKeptFrom, requestOpen } from '../../src/domain/worker-requests';

const today = '2027-07-20';
const A = 'aaaaaaaa-1111-4222-8333-000000000001';
const E = 'aaaaaaaa-1111-4222-8333-000000000002';
type Over = Record<string, unknown>;
const outcome = (
  read: { ok: true; fields: unknown } | { ok: false; field: string; reason: string },
): unknown => (read.ok ? read.fields : [read.field, read.reason]);

describe('quarters', () => {
  it('knows the first and last day', () => {
    expect(quarterRange('2028-Q1')).toEqual({ from: '2028-01-01', to: '2028-03-31' });
    expect(quarterRange('2027-Q4')).toEqual({ from: '2027-10-01', to: '2027-12-31' });
    expect(readQuarters(['2027-Q2', '2027-Q1', '2027-Q2'])).toEqual(['2027-Q1', '2027-Q2']);
    for (const wrong of ['2027-Q1', ['2027-Q5'], ['27-Q1'], [1]])
      expect(readQuarters(wrong)).toBeNull();
  });
});

describe('a flexi-job (BC89)', () => {
  const read = (over: Over = {}) =>
    outcome(readFlexiJob({ workerId: A, engagementId: E, ...over }, today));
  it('holds three facts and nothing about the other job or the wage', () => {
    expect(read({ otherEmployer: 'Demo', wage: 20 })).toEqual({
      workerId: A,
      engagementId: E,
      agreementSignedOn: null,
      checkedQuarters: [],
      pensioner: 'unknown',
    });
    expect(read({ engagementId: 'x' })).toEqual(['engagementId', 'uuid']);
    expect(read({ agreementSignedOn: '2027-07-21' })).toEqual([
      'agreementSignedOn',
      'not-after-today',
    ]);
    expect(read({ checkedQuarters: ['Q1'] })).toEqual(['checkedQuarters', 'quarter']);
    expect(read({ pensioner: true })).toEqual(['pensioner', 'unknown']);
  });
});

describe('a student contract (BC90)', () => {
  const read = (over: Over = {}) =>
    outcome(readStudentContract({ workerId: A, engagementId: E, ...over }, today));
  it('has no field for a birth date, a school or a certificate', () => {
    expect(read({ bornOn: '2008-01-01', school: 'Demo', certificate: 'x' })).toEqual({
      workerId: A,
      engagementId: E,
      contractSignedOn: null,
      declared: [],
      chairLetterOn: null,
      riskTalkOn: null,
    });
  });
  it('takes whole hours once per quarter', () => {
    const line = (hours: unknown, quarter = '2027-Q3') => ({ quarter, hours });
    expect(read({ declared: [line(40), line(10, '2027-Q2')] })).toMatchObject({
      declared: [line(10, '2027-Q2'), line(40)],
    });
    expect(read({ declared: [line(40), line(10)] })).toEqual(['declared', 'repeated']);
    for (const hours of [0, 1.5, 651, '40'])
      expect(read({ declared: [line(hours)] })).toEqual(['declared', 'hours']);
    expect(read({ declared: [line(1, 'Q3')] })).toEqual(['declared', 'quarter']);
    expect(read({ declared: 'x' })).toEqual(['declared', 'list']);
    expect(read({ riskTalkOn: '2027-08-01' })).toEqual(['riskTalkOn', 'not-after-today']);
  });
});

describe('the hours of a student (BC90)', () => {
  const event = (type: EventType, occurredAt: string): TimeEvent => ({
    id: occurredAt,
    workerId: A,
    sequence: 1,
    type,
    occurredAt,
    receivedAt: occurredAt,
    worksiteId: null,
    recordedBy: A,
  });
  const hours = (
    timeline: TimeEvent[],
    shifts: { date: string; startsAt: string; endsAt: string }[],
    approved: string[],
    quarters = ['2027-Q3'],
  ) =>
    studentHours(
      quarters.map((quarter) => ({ quarter, hours: 160 })),
      timeline,
      shifts,
      new Set(approved),
      'Europe/Brussels',
      today,
    ).map((line) => [line.approvedMinutes, line.plannedMinutes]);

  it('takes breaks out and counts approved weeks only', () => {
    const day = [
      event('start', '2027-07-05T06:00:00Z'),
      event('break', '2027-07-05T10:00:00Z'),
      event('resume', '2027-07-05T10:30:00Z'),
      event('stop', '2027-07-05T14:00:00Z'),
    ];
    expect(hours(day, [], ['2027-07-05'])).toEqual([[450, 0]]);
    expect(hours(day, [], [])).toEqual([[0, 0]]);
    // The tail of a session that started before what was read counts for nothing.
    expect(hours(day.slice(1), [], ['2027-07-05'])).toEqual([[0, 0]]);
  });

  it('counts a planned shift until its week is approved, and always when it is ahead', () => {
    const shifts = ['2027-07-05', '2027-07-20', '2027-07-21'].map((date) => ({
      date,
      startsAt: '08:00',
      endsAt: '12:00',
    }));
    expect(hours([], shifts, [])).toEqual([[0, 720]]);
    expect(hours([], shifts, ['2027-07-05', '2027-07-19'])).toEqual([[0, 240]]);
  });

  it('splits a night across the end of a quarter', () => {
    const night = [event('start', '2027-09-30T20:00:00Z'), event('stop', '2027-10-01T00:00:00Z')];
    expect(hours(night, [], ['2027-09-27'], ['2027-Q3', '2027-Q4'])).toEqual([
      [120, 0],
      [120, 0],
    ]);
    const planned = [{ date: '2027-09-30', startsAt: '22:00', endsAt: '06:00' }];
    expect(hours([], planned, [], ['2027-Q3', '2027-Q4'])).toEqual([
      [0, 120],
      [0, 360],
    ]);
  });
});

describe('a written request (BC91)', () => {
  const read = (over: Over = {}) =>
    outcome(
      readWorkerRequest({ workerId: A, kind: 'time-credit', madeOn: '2027-03-10', ...over }, today),
    );
  it('has no field for the motive, the reason or the letter', () => {
    expect(read({ motive: 'care', reason: 'x', scan: 'x', alreadyGiven: true })).toEqual({
      workerId: A,
      kind: 'time-credit',
      madeOn: '2027-03-10',
      size: null,
      answeredOn: null,
      alreadyGiven: false,
      adviserConfirmed: false,
    });
  });
  it('checks the days and the groups', () => {
    expect(read({ madeOn: '' })).toEqual(['madeOn', 'required']);
    expect(read({ madeOn: '2027-07-21' })).toEqual(['madeOn', 'not-after-today']);
    expect(read({ answeredOn: '2027-03-09' })).toEqual(['answeredOn', 'before-request']);
    expect(read({ kind: 'parental-leave' })).toEqual(['kind', 'unknown']);
    expect(read({ size: '15' })).toEqual(['size', 'unknown']);
    expect(read({ alreadyGiven: 'yes' })).toEqual(['alreadyGiven', 'boolean']);
  });
  it('is open until it is answered or the reasons were given', () => {
    expect(requestOpen({ answeredOn: null, alreadyGiven: false })).toBe(true);
    expect(requestOpen({ answeredOn: today, alreadyGiven: false })).toBe(false);
    expect(requestOpen({ answeredOn: null, alreadyGiven: true })).toBe(false);
    expect(requestKeptFrom({ madeOn: '2027-03-10' })).toBe('2027-12-31');
  });
});

describe('the RVA receipt number of a bad-weather notice (BC6)', () => {
  const read = (over: Over = {}) =>
    outcome(
      readWeatherNoticeNumber(
        { workerId: A, month: '2027-03', number: ' DEMO-1 ', ...over },
        today,
      ),
    );
  it('takes a month up to this one and a number of at most 40 characters', () => {
    expect(read()).toEqual({ workerId: A, month: '2027-03', number: 'DEMO-1' });
    expect(read({ month: today.slice(0, 7) })).toMatchObject({ month: today.slice(0, 7) });
    expect(read({ month: '2027-13' })).toEqual(['month', 'month']);
    expect(read({ month: '2099-01' })).toEqual(['month', 'not-after-today']);
    expect(read({ number: ' ' })).toEqual(['number', 'required']);
    expect(read({ number: 5 })).toEqual(['number', 'required']);
    expect(read({ number: 'x'.repeat(41) })).toEqual(['number', 'too-long']);
    expect(noticeNumberKeptFrom({ month: '2027-03' })).toBe('2027-12-31');
  });
});
