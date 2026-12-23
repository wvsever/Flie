/**
 * Reads the company's declarations from RSZ's Catena (BC33, ADR 0043, first step): searches only,
 * so nothing is created or changed there. Off unless an installation configures it with its own
 * access, and not exercised against RSZ.
 */
import type {
  CatenaAnswer,
  CatenaChain,
  CatenaDeclaration,
  CatenaMode,
  CatenaPage,
  CatenaReader,
} from '../../application/catena-ports';
import { problemCode } from '../rsz/rsz-problem';
import {
  CATENA_BASE_URL,
  CATENA_PAGE_SIZE,
  declarationBody,
  declarationsOfBody,
  readContract,
  readDeclaration,
  readPage,
  readRelationship,
  underDeclarationBody,
  type CatenaEnvironment,
} from './catena-contract';

export interface CatenaProviderDeps {
  readonly environment: CatenaEnvironment;
  /** What the page calls it; the mock passes `mock`. */
  readonly mode?: CatenaMode;
  readonly accessToken: () => Promise<string>;
  readonly fetch: typeof fetch;
  readonly timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 15_000;
/** Pages read of one declaration's contracts or relationships; more is said, not hidden. */
const MAX_PAGES = 4;

export class CatenaProvider implements CatenaReader {
  readonly mode: CatenaMode;

  constructor(private readonly deps: CatenaProviderDeps) {
    this.mode = deps.mode ?? deps.environment;
  }

  private async searchPage<T>(
    path: string,
    body: unknown,
    page: number,
    read: (item: unknown) => T | null,
  ): Promise<CatenaAnswer<CatenaPage<T>>> {
    let token: string;
    try {
      token = await this.deps.accessToken();
    } catch {
      return { kind: 'unavailable', note: 'no-token' };
    }
    let response: Response;
    let answer: unknown;
    try {
      response = await this.deps.fetch(
        `${CATENA_BASE_URL[this.deps.environment]}${path}?page=${String(page)}&pageSize=${String(CATENA_PAGE_SIZE)}`,
        {
          method: 'POST',
          headers: {
            authorization: `Bearer ${token}`,
            'content-type': 'application/json',
            accept: 'application/json, application/problem+json',
          },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(this.deps.timeoutMs ?? DEFAULT_TIMEOUT_MS),
        },
      );
      const raw = await response.text();
      try {
        answer = JSON.parse(raw) as unknown;
      } catch {
        answer = null;
      }
    } catch (error: unknown) {
      const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
      return { kind: 'unavailable', note: timedOut ? 'timeout' : 'transport-error' };
    }
    if (response.status >= 500) return { kind: 'unavailable', note: 'server-error' };
    if (response.status >= 400)
      return { kind: 'refused', code: problemCode(answer, response.status) };
    const value = response.status === 200 ? readPage(answer, read) : null;
    return value === null ? { kind: 'unreadable' } : { kind: 'read', value };
  }

  /** Every page up to the limit; `total` tells when there were more. */
  private async searchAll<T>(
    path: string,
    body: unknown,
    read: (item: unknown) => T | null,
  ): Promise<CatenaAnswer<CatenaPage<T>>> {
    const items: T[] = [];
    let total: number | null = null;
    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const answer = await this.searchPage(path, body, page, read);
      if (answer.kind !== 'read') return answer;
      items.push(...answer.value.items);
      total = answer.value.total;
      if (answer.value.items.length < CATENA_PAGE_SIZE || items.length === total) break;
    }
    return { kind: 'read', value: { items, total } };
  }

  declarationsOf(companyNumber: string): Promise<CatenaAnswer<CatenaPage<CatenaDeclaration>>> {
    return this.searchPage(
      '/declarations/search',
      declarationsOfBody(companyNumber),
      1,
      readDeclaration,
    );
  }

  async chainOf(reference: string): Promise<CatenaAnswer<CatenaChain | null>> {
    const found = await this.searchPage(
      '/declarations/search',
      declarationBody(reference),
      1,
      readDeclaration,
    );
    if (found.kind !== 'read') return found;
    const declaration = found.value.items.find((item) => item.reference === reference);
    if (declaration === undefined) return { kind: 'read', value: null };
    const under = underDeclarationBody(reference);
    const contracts = await this.searchAll('/contracts/search', under, readContract);
    if (contracts.kind !== 'read') return contracts;
    const relationships = await this.searchAll(
      '/subcontractingRelationships/search',
      under,
      readRelationship,
    );
    if (relationships.kind !== 'read') return relationships;
    return {
      kind: 'read',
      value: { declaration, contracts: contracts.value, relationships: relationships.value },
    };
  }
}
