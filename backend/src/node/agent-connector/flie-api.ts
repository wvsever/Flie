/**
 * The agent routes of one Flie installation (ADR 0071), as the connector calls them. The key goes
 * to that installation only: never over plain http, never along a redirect, never in a message.
 */
import { createHmac } from 'node:crypto';

export interface FlieSettings {
  /** The address people open Flie at, without a path. */
  readonly origin: string;
  readonly key: string;
}

export class SettingsError extends Error {}

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]']);

/** Reads FLIE_URL and FLIE_AGENT_KEY. The messages never repeat a value: one could be the key. */
export function readSettings(env: Readonly<Record<string, string | undefined>>): FlieSettings {
  const address = env['FLIE_URL']?.trim() ?? '';
  const key = env['FLIE_AGENT_KEY']?.trim() ?? '';
  if (address === '') throw new SettingsError('FLIE_URL is not set: the address you open Flie at.');
  if (key === '')
    throw new SettingsError('FLIE_AGENT_KEY is not set: make one in Flie under Settings, Agents.');
  if (!/^flie_agent_[A-Za-z0-9_-]+$/.test(key))
    throw new SettingsError('FLIE_AGENT_KEY is not an agent key: it starts with flie_agent_.');
  let url: URL;
  try {
    url = new URL(address);
  } catch {
    throw new SettingsError('FLIE_URL is not an address, such as https://flie.example.invalid.');
  }
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && LOOPBACK.has(url.hostname)))
    throw new SettingsError('FLIE_URL must start with https://, or the key could be read.');
  if (url.username !== '' || url.password !== '' || url.pathname !== '/' || url.search !== '')
    throw new SettingsError('FLIE_URL must be the address only, without a path or password.');
  return { origin: url.origin, key };
}

/** What Flie refused, or why it could not be asked, in words for the agent. */
export class FlieError extends Error {}

const REASONS: Readonly<Record<string, string>> = {
  'mutation-reused': 'Flie already has another proposal under this id.',
  'too-many-proposals':
    'Too many of your proposals are waiting. Stop, and tell the person that some must be decided under To review first.',
  'proposal-decided': 'This proposal no longer waits, so it cannot be withdrawn.',
};

function explain(status: number, problem: Readonly<Record<string, unknown>>): string {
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

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export class FlieApi {
  constructor(
    private readonly settings: FlieSettings,
    private readonly timeoutMs = 20_000,
  ) {}

  /**
   * The id of a proposal follows from its contents and the key, so proposing the same paper again,
   * also after a lost answer or in a later conversation, returns the first proposal. Without the
   * key the id says nothing about the contents.
   */
  proposalId(content: Readonly<Record<string, unknown>>): string {
    const fields = Object.keys(content)
      .filter((name) => content[name] !== null && content[name] !== undefined)
      .sort()
      .map((name) => {
        const value = content[name];
        return [name, typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : value];
      });
    const bytes = createHmac('sha256', this.settings.key)
      .update(JSON.stringify(fields))
      .digest()
      .subarray(0, 16);
    // RFC 9562, version 8: an id made by the application's own rule.
    bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x80;
    bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
    return bytes.toString('hex').replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
  }

  async get(path: string): Promise<Record<string, unknown>> {
    return this.call('GET', path);
  }

  async post(path: string, body: unknown): Promise<Record<string, unknown>> {
    return this.call('POST', path, body);
  }

  /** Every agent route may safely be asked twice, so a lost answer is asked for once more. */
  private async call(
    method: string,
    path: string,
    body?: unknown,
  ): Promise<Record<string, unknown>> {
    let response: Response;
    try {
      response = await this.send(method, path, body);
    } catch {
      try {
        response = await this.send(method, path, body);
      } catch {
        throw new FlieError(
          `Flie did not answer at ${this.settings.origin}. Check FLIE_URL and the connection, then try again.`,
        );
      }
    }
    const answer: unknown = await response.json().catch(() => null);
    if (!response.ok) throw new FlieError(explain(response.status, isRecord(answer) ? answer : {}));
    if (!isRecord(answer))
      throw new FlieError(`${this.settings.origin} did not answer like Flie. Check FLIE_URL.`);
    return answer;
  }

  private send(method: string, path: string, body: unknown): Promise<Response> {
    return fetch(`${this.settings.origin}/api/v1/agent${path}`, {
      method,
      headers: {
        authorization: `Bearer ${this.settings.key}`,
        accept: 'application/json',
        ...(body === undefined ? {} : { 'content-type': 'application/json' }),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      // A redirect could take the key to another address.
      redirect: 'error',
      signal: AbortSignal.timeout(this.timeoutMs),
    });
  }
}
