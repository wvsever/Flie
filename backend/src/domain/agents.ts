/**
 * The company's own agents (ADR 0071): software outside Flie with a key of its own, never a
 * member. Pure functions, no I/O.
 */

/** Agents that are not revoked; an expired one counts until it is revoked. */
export const MAX_AGENTS = 5;
export const AGENT_NAME_MAX = 60;
export const DEFAULT_KEY_DAYS = 90;
export const MAX_KEY_DAYS = 365;
/** Makes a leaked key recognisable to a person and to secret scanners. */
export const AGENT_KEY_PREFIX = 'flie_agent_';

/** Each is given on its own; none is on by default. */
export interface AgentPermissions {
  /** Subcontractors' names and their current papers. */
  readonly companyPapers: boolean;
  /** Names of current and soon-starting workers, their employer and their current papers. */
  readonly workerPapers: boolean;
}

/** Paused: connected by someone who is no longer an active administrator (ADR 0076). */
export type AgentState = 'active' | 'paused' | 'expired' | 'revoked';

export function agentState(
  agent: {
    readonly revokedAt: string | null;
    readonly keyExpiresAt: string;
    readonly clientId: string | null;
    readonly creatorIsAdministrator: boolean;
  },
  now: string,
): AgentState {
  if (agent.revokedAt !== null) return 'revoked';
  if (Date.parse(agent.keyExpiresAt) <= Date.parse(now)) return 'expired';
  return agent.clientId !== null && !agent.creatorIsAdministrator ? 'paused' : 'active';
}

export function keyExpiry(now: string, days: number): string {
  return new Date(Date.parse(now) + days * 86_400_000).toISOString();
}

/** The shape of a key: the prefix and 256 bits in base64url. Nothing else reaches the database. */
export function plausibleAgentKey(key: string): boolean {
  return new RegExp(`^${AGENT_KEY_PREFIX}[A-Za-z0-9_-]{43}$`).test(key);
}

type Problem = { readonly ok: false; readonly field: string; readonly reason: string };
const problem = (field: string, reason: string): Problem => ({ ok: false, field, reason });

/** Whole days from 1 to 365; the default when left out. */
export function readKeyDays(raw: unknown): { readonly ok: true; readonly days: number } | Problem {
  if (raw === undefined) return { ok: true, days: DEFAULT_KEY_DAYS };
  return typeof raw === 'number' && Number.isInteger(raw) && raw >= 1 && raw <= MAX_KEY_DAYS
    ? { ok: true, days: raw }
    : problem('keyDays', 'range');
}

export interface AgentFields extends AgentPermissions {
  readonly displayName: string;
  readonly keyDays: number;
}

/**
 * Reads a new agent. `sharingConfirmed` must be true: the administrator saw which fields go to the
 * agent's provider.
 */
export function readAgent(
  body: Readonly<Record<string, unknown>>,
): { readonly ok: true; readonly fields: AgentFields } | Problem {
  const raw = body['displayName'];
  const displayName = typeof raw === 'string' ? raw.trim().replace(/\s+/g, ' ') : '';
  if (displayName === '' || displayName.length > AGENT_NAME_MAX)
    return problem('displayName', 'length');
  for (const field of ['companyPapers', 'workerPapers'] as const)
    if (typeof body[field] !== 'boolean') return problem(field, 'boolean');
  const companyPapers = body['companyPapers'] === true;
  const workerPapers = body['workerPapers'] === true;
  if (!companyPapers && !workerPapers) return problem('companyPapers', 'one-permission');
  const days = readKeyDays(body['keyDays']);
  if (!days.ok) return days;
  if (body['sharingConfirmed'] !== true) return problem('sharingConfirmed', 'required');
  return { ok: true, fields: { displayName, companyPapers, workerPapers, keyDays: days.days } };
}
