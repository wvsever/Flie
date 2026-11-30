import type { WorkOrder } from '../api/models';
import type { OutboxAction } from './outbox';
import { withQueuedActions, workOrderActionPath, workOrderIdOf } from './work-order-queue';

const base: WorkOrder = {
  id: 'o1',
  worksiteId: 's1',
  worksiteLabel: 'Harbour Lane 12',
  title: 'Replace gutter',
  description: '',
  plannedOn: '2026-12-01',
  assigneeWorkerId: 'w1',
  assigneeName: 'Robin',
  state: 'assigned',
  completionNote: null,
  version: 2,
  createdAt: '2026-11-30T08:00:00.000Z',
  updatedAt: '2026-11-30T08:00:00.000Z',
};

function queued(action: 'start' | 'complete', version: number, extra = {}): OutboxAction {
  return {
    id: crypto.randomUUID(),
    userId: 'robin',
    path: workOrderActionPath('o1'),
    body: { mutationId: 'm', action, version, ...extra },
    capturedAt: '2026-12-01T07:00:00.000Z',
    order: 1,
    state: 'pending',
    reason: null,
    attempts: 0,
    meta: {},
  };
}

describe('work orders with queued actions', () => {
  it('applies a start and then a completion in order, each to the version it was made against', () => {
    const [order] = withQueuedActions(
      [base],
      [queued('start', 2), queued('complete', 3, { note: 'Done' })],
    );
    expect(order).toMatchObject({ state: 'completed', version: 4, completionNote: 'Done' });
  });

  it('does not apply an action twice once the server list includes it', () => {
    const fromServer = { ...base, state: 'in-progress' as const, version: 3 };
    expect(withQueuedActions([fromServer], [queued('start', 2)])).toEqual([fromServer]);
  });

  it('leaves other orders and time actions alone', () => {
    const other = { ...base, id: 'o2' };
    const time: OutboxAction = {
      ...queued('start', 2),
      path: '/me/time-events',
      body: { id: 't' },
    };
    expect(workOrderIdOf(time)).toBeNull();
    expect(withQueuedActions([other], [queued('start', 2), time])).toEqual([other]);
  });

  it('shows nothing for an action the order no longer allows', () => {
    const accepted = { ...base, state: 'accepted' as const };
    expect(withQueuedActions([accepted], [queued('start', 2)])).toEqual([accepted]);
  });
});
