/**
 * Work order lifecycle (ticket F1). A draft is planned work with no one on it;
 * an administrator assigns it, the assigned worker starts and completes it, and
 * the site's supervisor accepts it or returns it with a reason.
 */
export const WORK_ORDER_STATES = [
  'draft',
  'assigned',
  'in-progress',
  'completed',
  'accepted',
] as const;
export type WorkOrderState = (typeof WORK_ORDER_STATES)[number];

export const WORK_ORDER_ACTIONS = ['assign', 'start', 'complete', 'accept', 'return'] as const;
export type WorkOrderAction = (typeof WORK_ORDER_ACTIONS)[number];

/** Who may take an action, before the per-order checks (assignee, site scope). */
export type ActionParty = 'admin' | 'assignee' | 'reviewer';

const TRANSITIONS: Readonly<
  Record<
    WorkOrderAction,
    {
      readonly from: readonly WorkOrderState[];
      readonly to: WorkOrderState;
      readonly party: ActionParty;
    }
  >
> = {
  // Reassigning an order nobody has started yet is allowed.
  assign: { from: ['draft', 'assigned'], to: 'assigned', party: 'admin' },
  start: { from: ['assigned'], to: 'in-progress', party: 'assignee' },
  complete: { from: ['in-progress'], to: 'completed', party: 'assignee' },
  accept: { from: ['completed'], to: 'accepted', party: 'reviewer' },
  return: { from: ['completed'], to: 'in-progress', party: 'reviewer' },
};

export const TITLE_MAX = 120;
export const TEXT_MAX = 2000;

export function isWorkOrderAction(value: unknown): value is WorkOrderAction {
  return typeof value === 'string' && (WORK_ORDER_ACTIONS as readonly string[]).includes(value);
}

/** The state after the action, or null when the action is not allowed from this state. */
export function nextState(state: WorkOrderState, action: WorkOrderAction): WorkOrderState | null {
  const transition = TRANSITIONS[action];
  return transition.from.includes(state) ? transition.to : null;
}

export function partyFor(action: WorkOrderAction): ActionParty {
  return TRANSITIONS[action].party;
}

/** Title, description and date can change only before anyone starts the work. */
export function isEditable(state: WorkOrderState): boolean {
  return state === 'draft' || state === 'assigned';
}

/** Orders a worker should see on Today: open work planned up to today, and anything planned today. */
export function isOnToday(
  order: { readonly state: WorkOrderState; readonly plannedOn: string },
  today: string,
): boolean {
  if (order.plannedOn === today) return true;
  return order.plannedOn < today && (order.state === 'assigned' || order.state === 'in-progress');
}
