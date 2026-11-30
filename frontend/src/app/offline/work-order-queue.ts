import type { WorkOrder } from '../api/models';
import type { OutboxAction } from './outbox';

/** The worker's own actions that may wait offline; accepting and assigning stay online. */
export type QueuedWorkOrderAction = 'start' | 'complete';

const PATH = /^\/work-orders\/([^/]+)\/actions$/;

export function workOrderActionPath(orderId: string): string {
  return `/work-orders/${orderId}/actions`;
}

/** The work order an outbox action belongs to, or null for a time action. */
export function workOrderIdOf(action: OutboxAction): string | null {
  return PATH.exec(action.path)?.[1] ?? null;
}

export function queuedAction(action: OutboxAction): QueuedWorkOrderAction | null {
  const kind = action.body['action'];
  return kind === 'start' || kind === 'complete' ? kind : null;
}

/**
 * Shows the worker's waiting actions on top of the last orders the server sent.
 * An action applies only to the version it was made against, so once the server's
 * list already includes it (a higher version) it is not applied twice. This is a
 * display convenience: the server checks every action again when it arrives.
 */
export function withQueuedActions(
  orders: readonly WorkOrder[],
  actions: readonly OutboxAction[],
): WorkOrder[] {
  const byId = new Map(orders.map((order) => [order.id, order]));
  for (const action of actions) {
    const id = workOrderIdOf(action);
    const kind = queuedAction(action);
    const order = id === null ? undefined : byId.get(id);
    if (order === undefined || kind === null || order.version !== action.body['version']) continue;
    if (kind === 'start' && order.state === 'assigned')
      byId.set(order.id, { ...order, state: 'in-progress', version: order.version + 1 });
    if (kind === 'complete' && order.state === 'in-progress') {
      const note = action.body['note'];
      byId.set(order.id, {
        ...order,
        state: 'completed',
        completionNote: typeof note === 'string' ? note : null,
        version: order.version + 1,
      });
    }
  }
  return orders.map((order) => byId.get(order.id) ?? order);
}
