import { describe, expect, it } from 'vitest';
import { startOfLocalDay } from '../../src/domain/dates';
import {
  checkNextEvent,
  samePayload,
  sessions,
  stateAfter,
  stateAfterLast,
  type TimeEvent,
} from '../../src/domain/time';

let sequence = 0;
function event(
  type: TimeEvent['type'],
  occurredAt: string,
  worksiteId: string | null = null,
): TimeEvent {
  sequence += 1;
  return {
    id: `e${sequence}`,
    workerId: 'w',
    sequence,
    type,
    occurredAt,
    receivedAt: occurredAt,
    worksiteId,
    recordedBy: 'u',
  };
}

const NOW = '2026-06-10T12:00:00.000Z';

describe('timeline transitions', () => {
  it('follows off → working → on-break → working → off', () => {
    expect(stateAfter([])).toBe('off');
    expect(stateAfter([{ type: 'start' }])).toBe('working');
    expect(stateAfter([{ type: 'start' }, { type: 'break' }])).toBe('on-break');
    expect(stateAfter([{ type: 'start' }, { type: 'break' }, { type: 'resume' }])).toBe('working');
    expect(stateAfter([{ type: 'start' }, { type: 'break' }, { type: 'stop' }])).toBe('off');
    expect(stateAfterLast(null)).toBe('off');
    expect(stateAfterLast('resume')).toBe('working');
  });

  it('accepts resume after a break, judging the state from the last event (regression)', () => {
    expect(
      checkNextEvent(
        { type: 'break', occurredAt: '2026-06-10T10:00:00.000Z' },
        { type: 'resume', occurredAt: '2026-06-10T10:30:00.000Z' },
        NOW,
      ),
    ).toBeNull();
    expect(
      checkNextEvent(
        { type: 'break', occurredAt: '2026-06-10T10:00:00.000Z' },
        { type: 'stop', occurredAt: '2026-06-10T10:30:00.000Z' },
        NOW,
      ),
    ).toBeNull();
  });

  it.each([
    [[], 'break'],
    [[], 'stop'],
    [[], 'resume'],
    [['start'], 'start'],
    [['start'], 'resume'],
    [['start', 'break'], 'break'],
    [['start', 'stop'], 'stop'],
  ] as const)('refuses %j then %s', (types, next) => {
    const previous = types.map((type, index) => ({
      type,
      occurredAt: `2026-06-10T0${index + 6}:00:00.000Z`,
    }));
    expect(
      checkNextEvent(
        previous.at(-1) ?? null,
        { type: next, occurredAt: '2026-06-10T11:00:00.000Z' },
        NOW,
      ),
    ).toBe('invalid-transition');
  });

  it('refuses an event earlier than the last one, but accepts the same instant', () => {
    const previous = { type: 'start' as const, occurredAt: '2026-06-10T08:00:00.000Z' };
    expect(
      checkNextEvent(previous, { type: 'stop', occurredAt: '2026-06-10T07:59:59.000Z' }, NOW),
    ).toBe('out-of-order');
    expect(
      checkNextEvent(previous, { type: 'stop', occurredAt: '2026-06-10T08:00:00.000Z' }, NOW),
    ).toBeNull();
  });

  it('refuses device times far in the future or older than the late window', () => {
    expect(
      checkNextEvent(null, { type: 'start', occurredAt: '2026-06-10T12:04:59.000Z' }, NOW),
    ).toBeNull();
    expect(
      checkNextEvent(null, { type: 'start', occurredAt: '2026-06-10T12:05:01.000Z' }, NOW),
    ).toBe('in-the-future');
    expect(
      checkNextEvent(null, { type: 'start', occurredAt: '2026-06-03T12:00:01.000Z' }, NOW),
    ).toBeNull();
    expect(
      checkNextEvent(null, { type: 'start', occurredAt: '2026-06-03T11:59:59.000Z' }, NOW),
    ).toBe('too-old');
  });

  it('treats a retry with the same payload as a replay, regardless of timestamp notation', () => {
    const stored = {
      workerId: 'w',
      type: 'start' as const,
      occurredAt: '2026-06-10T08:00:00.000Z',
      worksiteId: 's',
    };
    expect(samePayload(stored, { ...stored, occurredAt: '2026-06-10T10:00:00+02:00' })).toBe(true);
    expect(samePayload(stored, { ...stored, worksiteId: null })).toBe(false);
    expect(samePayload(stored, { ...stored, workerId: 'other' })).toBe(false);
  });
});

describe('sessions and durations', () => {
  it('sums work and breaks', () => {
    const [session] = sessions(
      [
        event('start', '2026-06-10T06:00:00.000Z', 's'),
        event('break', '2026-06-10T10:00:00.000Z'),
        event('resume', '2026-06-10T10:30:00.000Z'),
        event('stop', '2026-06-10T14:30:00.000Z'),
      ],
      NOW,
    );
    expect(session).toMatchObject({
      worksiteId: 's',
      workedMs: 8 * 3_600_000,
      breakMs: 30 * 60_000,
      endedAt: '2026-06-10T14:30:00.000Z',
    });
  });

  it('counts an open session up to now, and an open break as break time', () => {
    const [working] = sessions([event('start', '2026-06-10T10:00:00.000Z')], NOW);
    expect(working).toMatchObject({ workedMs: 2 * 3_600_000, endedAt: null });
    const [onBreak] = sessions(
      [event('start', '2026-06-10T09:00:00.000Z'), event('break', '2026-06-10T11:00:00.000Z')],
      NOW,
    );
    expect(onBreak).toMatchObject({ workedMs: 2 * 3_600_000, breakMs: 3_600_000 });
  });

  it('never counts negative time when the device clock is ahead of the server', () => {
    const [session] = sessions([event('start', '2026-06-10T12:03:00.000Z')], NOW);
    expect(session?.workedMs).toBe(0);
  });

  it('handles a shift across midnight', () => {
    const [session] = sessions(
      [event('start', '2026-06-09T20:00:00.000Z'), event('stop', '2026-06-10T04:00:00.000Z')],
      NOW,
    );
    expect(session?.workedMs).toBe(8 * 3_600_000);
  });

  it('counts real elapsed time across both daylight-saving changes in Brussels', () => {
    // Spring forward, 28 March 2027: 01:00 to 05:00 local is 3 hours.
    const spring = sessions(
      [event('start', '2027-03-28T00:00:00.000Z'), event('stop', '2027-03-28T03:00:00.000Z')],
      '2027-03-28T12:00:00Z',
    );
    expect(spring[0]?.workedMs).toBe(3 * 3_600_000);
    // Fall back, 25 October 2026: 01:00 to 05:00 local is 5 hours.
    const autumn = sessions(
      [event('start', '2026-10-24T23:00:00.000Z'), event('stop', '2026-10-25T04:00:00.000Z')],
      '2026-10-25T12:00:00Z',
    );
    expect(autumn[0]?.workedMs).toBe(5 * 3_600_000);
  });
});

describe('local midnight', () => {
  it.each([
    ['2026-07-01', 'Europe/Brussels', '2026-06-30T22:00:00.000Z'],
    ['2026-01-15', 'Europe/Brussels', '2026-01-14T23:00:00.000Z'],
    ['2027-03-28', 'Europe/Brussels', '2027-03-27T23:00:00.000Z'],
    ['2026-10-25', 'Europe/Brussels', '2026-10-24T22:00:00.000Z'],
    ['2026-07-01', 'UTC', '2026-07-01T00:00:00.000Z'],
    ['2026-03-08', 'America/New_York', '2026-03-08T05:00:00.000Z'],
  ])('%s in %s begins at %s', (date, zone, expected) => {
    expect(startOfLocalDay(date, zone)).toBe(expected);
  });
});
