/**
 * The agent routes of one Flie installation (ADR 0071), as the connector calls them. The key goes
 * to that installation only: never over plain http, never along a redirect, never in a message.
 */
import {
  explain,
  FlieError,
  isRecord,
  proposalIdFrom,
  type AgentApi,
} from '../../agent-mcp/agent-api';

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

export class FlieApi implements AgentApi {
  constructor(
    private readonly settings: FlieSettings,
    private readonly timeoutMs = 20_000,
  ) {}

  proposalId(content: Readonly<Record<string, unknown>>): Promise<string> {
    return proposalIdFrom(this.settings.key, content);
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
