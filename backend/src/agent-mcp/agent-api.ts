/** The agent routes as the tools see them, whichever way they are reached. */

export interface AgentApi {
  /** `path` is under /api/v1/agent. */
  get(path: string): Promise<Record<string, unknown>>;
  post(path: string, body: unknown): Promise<Record<string, unknown>>;
  proposalId(content: Readonly<Record<string, unknown>>): Promise<string>;
}

/** What Flie refused, or why it could not be asked, in words for the agent. */
export class FlieError extends Error {}

const REASONS: Readonly<Record<string, string>> = {
  'mutation-reused': 'Flie already has another proposal under this id.',
  'too-many-proposals':
    'Too many of your proposals are waiting. Stop, and tell the person that some must be decided under To review first.',
  'proposal-decided': 'This proposal no longer waits, so it cannot be withdrawn.',
};

export function explain(status: number, problem: Readonly<Record<string, unknown>>): string {
  const word = (key: string): string => {
    const value = problem[key];
    return typeof value === 'string' && /^[\w.-]{1,60}$/.test(value) ? value : 'unknown';
  };
  switch (status) {
    case 401:
      return 'Flie does not accept this key: it ended, was replaced or was revoked. An administrator can make a new one under Settings, Agents.';
    case 404:
      return 'Flie does not know this id, or this agent may not see it. Take ids from list_subjects or list_my_proposals.';
    case 409:
      return REASONS[word('reason')] ?? `Flie refused this: ${word('reason')}.`;
    case 422:
      return `Flie refused the field ${word('field')}: ${word('reason')}. Nothing was proposed.`;
    case 429:
      return 'Too many requests. Wait a minute, then continue.';
    default:
      return `Flie could not answer (status ${String(status)}). Try again later.`;
  }
}

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * The id of a proposal follows from its contents and a secret of the agent, so proposing the same
 * paper again, also after a lost answer or in a later conversation, returns the first proposal.
 * Without the secret the id says nothing about the contents.
 */
export async function proposalIdFrom(
  secret: string,
  content: Readonly<Record<string, unknown>>,
): Promise<string> {
  const fields = Object.keys(content)
    .filter((name) => content[name] !== null && content[name] !== undefined)
    .sort()
    .map((name) => {
      const value = content[name];
      return [name, typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : value];
    });
  const text = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    text.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signed = await crypto.subtle.sign('HMAC', key, text.encode(JSON.stringify(fields)));
  const bytes = new Uint8Array(signed).slice(0, 16);
  // RFC 9562, version 8: an id made by the application's own rule.
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x80;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  return [...bytes]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
}
