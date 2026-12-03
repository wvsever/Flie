/**
 * Snag list at handover (BC19, ADR 0037). A snag is one defect on a site: where it is, what is
 * wrong and who must fix it. It moves open -> fixed -> accepted; a fixed or accepted snag can be
 * reopened. Pure rules, so they are tested without a database.
 */
export const SNAG_STATES = ['open', 'fixed', 'accepted'] as const;
export type SnagState = (typeof SNAG_STATES)[number];

export const SNAG_ACTIONS = ['assign', 'fix', 'accept', 'reopen'] as const;
export type SnagAction = (typeof SNAG_ACTIONS)[number];

export const LOCATION_MAX = 200;
export const DESCRIPTION_MAX = 1000;
/** Photos per snag: the defect and its repair, from a few sides. */
export const PHOTOS_PER_SNAG = 6;
/** Snags per site: a handover list, not a ticket system. */
export const SNAGS_PER_SITE = 500;

/**
 * What a person may do on a site's snags. Everyone in scope records, names who must fix a
 * snag and reports it fixed; only a manager (an administrator, or the site's supervisor today)
 * accepts or reopens.
 */
export interface SnagScope {
  readonly manage: boolean;
}

export function isSnagAction(value: unknown): value is SnagAction {
  return typeof value === 'string' && (SNAG_ACTIONS as readonly string[]).includes(value);
}

/** The state an action leads to, or null when it does not apply in this state. */
export function nextSnagState(state: SnagState, action: SnagAction): SnagState | null {
  switch (action) {
    case 'assign':
      return state === 'accepted' ? null : state;
    case 'fix':
      return state === 'open' ? 'fixed' : null;
    case 'accept':
      return state === 'fixed' ? 'accepted' : null;
    case 'reopen':
      return state === 'open' ? null : 'open';
  }
}

/** True when the scope allows the action; the state is checked separately. */
export function mayActOnSnag(action: SnagAction, scope: SnagScope): boolean {
  return action === 'accept' || action === 'reopen' ? scope.manage : true;
}

export interface SnagText {
  readonly location: string;
  readonly description: string;
}

export type TextRefusal = { readonly field: 'location' | 'description'; readonly reason: 'length' };

/** Reads and trims the location and description; both are required. */
export function readSnagText(
  body: Readonly<Record<string, unknown>>,
): { ok: true; text: SnagText } | { ok: false; refusal: TextRefusal } {
  const location = body['location'];
  if (typeof location !== 'string' || !within(location.trim(), LOCATION_MAX))
    return { ok: false, refusal: { field: 'location', reason: 'length' } };
  const description = body['description'];
  if (typeof description !== 'string' || !within(description.trim(), DESCRIPTION_MAX))
    return { ok: false, refusal: { field: 'description', reason: 'length' } };
  return { ok: true, text: { location: location.trim(), description: description.trim() } };
}

const within = (text: string, max: number): boolean => text.length >= 1 && text.length <= max;
