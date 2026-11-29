import { describe, expect, it } from 'vitest';
import {
  effectiveEvents,
  isConsistent,
  isConsistentAfter,
  type Adjustment,
  type TimeEvent,
} from '../../src/domain/time';

const event = (
  id: string,
  sequence: number,
  type: TimeEvent['type'],
  occurredAt: string,
): TimeEvent => ({
  id,
  workerId: 'w',
  sequence,
  type,
  occurredAt,
  receivedAt: occurredAt,
  worksiteId: type === 'start' ? 's' : null,
  recordedBy: 'u',
});
const adjustment = (overrides: Partial<Adjustment>): Adjustment => ({
  id: 'a',
  workerId: 'w',
  kind: 'add',
  eventType: 'stop',
  occurredAt: '2026-06-01T14:00:00.000Z',
  worksiteId: null,
  targetEventId: null,
  reason: 'Forgot to stop',
  actorUserId: 'r',
  createdAt: '2026-06-02T08:00:00.000Z',
  ...overrides,
});

describe('effective timeline', () => {
  it('adds a missing stop in time order and leaves recorded events untouched', () => {
    const recorded = [
      event('e1', 1, 'start', '2026-06-01T06:00:00.000Z'),
      event('e2', 2, 'start', '2026-06-02T06:00:00.000Z'),
    ];
    const effective = effectiveEvents(recorded, [adjustment({})]);
    expect(effective.map((e) => `${e.type}@${e.occurredAt.slice(5, 13)}`)).toEqual([
      'start@06-01T06',
      'stop@06-01T14',
      'start@06-02T06',
    ]);
    expect(recorded).toHaveLength(2);
  });

  it('drops voided events', () => {
    const recorded = [
      event('e1', 1, 'start', '2026-06-01T06:00:00.000Z'),
      event('e2', 2, 'stop', '2026-06-01T07:00:00.000Z'),
    ];
    const effective = effectiveEvents(recorded, [
      adjustment({
        kind: 'void',
        eventType: null,
        targetEventId: 'e2',
        occurredAt: '2026-06-01T07:00:00.000Z',
      }),
    ]);
    expect(effective.map((e) => e.id)).toEqual(['e1']);
  });

  it('checks consistency from the first start, allowing a window to begin mid-shift', () => {
    expect(
      isConsistent([{ type: 'stop' }, { type: 'start' }, { type: 'break' }, { type: 'stop' }]),
    ).toBe(true);
    expect(isConsistent([{ type: 'start' }, { type: 'stop' }, { type: 'stop' }])).toBe(false);
    expect(isConsistent([{ type: 'start' }, { type: 'start' }])).toBe(false);
    expect(isConsistent([])).toBe(true);
  });

  it('is strict from the first known start, so voiding a start cannot leave an orphan stop', () => {
    const orphan = [{ type: 'stop' as const, occurredAt: '2026-06-01T08:00:00.000Z' }];
    expect(isConsistent(orphan)).toBe(true);
    expect(isConsistentAfter(orphan, '2026-06-01T06:00:00.000Z')).toBe(false);
    expect(isConsistentAfter(orphan, null)).toBe(true);
  });
});
