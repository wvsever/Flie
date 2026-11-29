import { describe, expect, it } from 'vitest';
import {
  isEditable,
  isOnToday,
  nextState,
  partyFor,
  WORK_ORDER_ACTIONS,
  WORK_ORDER_STATES,
  type WorkOrderAction,
  type WorkOrderState,
} from '../../src/domain/work-orders';

const ALLOWED: Readonly<Record<string, WorkOrderState>> = {
  'draft/assign': 'assigned',
  'assigned/assign': 'assigned',
  'assigned/start': 'in-progress',
  'in-progress/complete': 'completed',
  'completed/accept': 'accepted',
  'completed/return': 'in-progress',
};

describe('work order transitions', () => {
  const pairs = WORK_ORDER_STATES.flatMap((state) =>
    WORK_ORDER_ACTIONS.map((action) => [state, action] as [WorkOrderState, WorkOrderAction]),
  );

  it.each(pairs)('%s then %s', (state, action) => {
    expect(nextState(state, action)).toBe(ALLOWED[`${state}/${action}`] ?? null);
  });

  it('never leaves accepted', () => {
    for (const action of WORK_ORDER_ACTIONS) expect(nextState('accepted', action)).toBeNull();
  });

  it('names who takes each action', () => {
    expect(partyFor('assign')).toBe('admin');
    expect(partyFor('start')).toBe('assignee');
    expect(partyFor('complete')).toBe('assignee');
    expect(partyFor('accept')).toBe('reviewer');
    expect(partyFor('return')).toBe('reviewer');
  });

  it('allows edits only before work starts', () => {
    expect(WORK_ORDER_STATES.filter(isEditable)).toEqual(['draft', 'assigned']);
  });
});

describe('work orders on Today', () => {
  const today = '2026-06-10';
  it.each([
    ['assigned', '2026-06-10', true],
    ['completed', '2026-06-10', true],
    ['accepted', '2026-06-10', true],
    ['assigned', '2026-06-08', true],
    ['in-progress', '2026-06-01', true],
    ['completed', '2026-06-09', false],
    ['accepted', '2026-06-09', false],
    ['assigned', '2026-06-11', false],
  ] as const)('%s planned %s: %s', (state, plannedOn, shown) => {
    expect(isOnToday({ state, plannedOn }, today)).toBe(shown);
  });
});
