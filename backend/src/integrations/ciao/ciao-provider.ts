/**
 * The CIaO adapter (BE2, ADR 0018): sends one arrival or departure through
 * `registerInBulk` and looks a lost one up through `search`. It implements the provider port
 * and decides nothing about applicability, authority or timing; the application does that
 * first. It is off unless an installation enables it with its own credentials, and it has not
 * been exercised against RSZ (BE3).
 */
import type {
  DispatchOutcome,
  LookupOutcome,
  OfficialAttendanceProvider,
  OfficialContextSource,
  Submission,
} from '../../application/official-attendance-ports';
import {
  CIAO_BASE_URL,
  readCreation,
  readSearch,
  registrationBody,
  searchBody,
  type CiaoEnvironment,
} from './ciao-contract';

export interface CiaoProviderDeps {
  readonly environment: CiaoEnvironment;
  readonly accessToken: () => Promise<string>;
  readonly contexts: OfficialContextSource;
  readonly fetch: typeof fetch;
  /** How long one request may take before its outcome counts as unknown. */
  readonly timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 15_000;

export class CiaoProvider implements OfficialAttendanceProvider {
  readonly id = 'ciao' as const;

  constructor(private readonly deps: CiaoProviderDeps) {}

  private async post(path: string, body: unknown, token: string): Promise<Response> {
    return this.deps.fetch(`${CIAO_BASE_URL[this.deps.environment]}${path}`, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${token}`,
        'content-type': 'application/json',
        accept: 'application/json, application/problem+json',
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(this.deps.timeoutMs ?? DEFAULT_TIMEOUT_MS),
    });
  }

  async register(submission: Submission): Promise<DispatchOutcome> {
    // Everything that can stop a send is checked before anything is sent: such a failure is
    // certain to have registered nothing.
    const context = await this.deps.contexts.forSubmission(submission);
    if (context === null) return { kind: 'rejected', problems: ['official-context-missing'] };
    const body = registrationBody(submission, context);
    if ('problem' in body) return { kind: 'rejected', problems: [body.problem] };
    let token: string;
    try {
      token = await this.deps.accessToken();
    } catch {
      return { kind: 'rejected', problems: ['access-token-unavailable'] };
    }

    let response: Response;
    try {
      response = await this.post('/presenceRegistrations/registerInBulk', body, token);
    } catch (error: unknown) {
      // Sent, or perhaps sent: the answer is lost, never retried here.
      const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
      return { kind: 'unknown', note: timedOut ? 'timeout' : 'transport-error' };
    }
    const answer: unknown = await response.json().catch(() => null);
    return readCreation(response.status, answer);
  }

  async lookup(submission: Submission): Promise<LookupOutcome> {
    const context = await this.deps.contexts.forSubmission(submission);
    if (context === null) return { kind: 'unavailable' };
    try {
      const token = await this.deps.accessToken();
      const response = await this.post(
        '/presenceRegistrations/search?page=1&pageSize=50',
        searchBody(submission, context),
        token,
      );
      return readSearch(response.status, await response.json().catch(() => null), submission.id);
    } catch {
      return { kind: 'unavailable' };
    }
  }
}
