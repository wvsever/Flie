import { describe, expect, it } from 'vitest';
import {
  CATENA_BASE_URL,
  readContract,
  readDeclaration,
  readRelationship,
} from '../../src/integrations/catena/catena-contract';
import { CatenaProvider } from '../../src/integrations/catena/catena-provider';
import { mockCatena, MOCK_REFERENCE } from '../../src/integrations/mock/mock-catena';
import { catenaReader } from '../../src/worker/catena-reader';
import contracts from '../fixtures/catena/contracts.json?raw';
import declarations from '../fixtures/catena/declarations.json?raw';
import problem from '../fixtures/catena/problem.json?raw';
import relationships from '../fixtures/catena/relationships.json?raw';

// BC33, ADR 0043, first step: searches only, against invented answers through an injected fetch.
// Nothing is sent to RSZ (test/fixtures/catena/README.md).

const REFERENCE = '1Y1SYNTHCAT09';

interface Call {
  readonly path: string;
  readonly method: string | undefined;
  readonly authorization: string | null;
  readonly body: unknown;
}

function reader(answer: (path: string, page: number) => Response | Promise<Response>) {
  const calls: Call[] = [];
  const provider = new CatenaProvider({
    environment: 'simulation',
    accessToken: () => Promise.resolve('synthetic-token'),
    timeoutMs: 50,
    fetch: async (input, init) => {
      const url = new URL(input instanceof Request ? input.url : input);
      expect(url.href.startsWith(CATENA_BASE_URL.simulation)).toBe(true);
      calls.push({
        path: url.pathname.split('/v1')[1] ?? '',
        method: init?.method,
        authorization: new Headers(init?.headers).get('authorization'),
        body: JSON.parse(init?.body as string) as unknown,
      });
      return answer(calls.at(-1)?.path ?? '', Number(url.searchParams.get('page')));
    },
  });
  return { provider, calls };
}

const json = (body: string, status = 200): Response => new Response(body, { status });
const usual = (path: string): Response =>
  json(
    path === '/declarations/search'
      ? declarations
      : path === '/contracts/search'
        ? contracts
        : relationships,
  );

describe('reading Catena', () => {
  it('finds the declarations a company takes part in, in any role', async () => {
    const { provider, calls } = reader(usual);
    const answer = await provider.declarationsOf('0123456749');
    expect(answer).toEqual({
      kind: 'read',
      value: {
        total: 1,
        items: [
          {
            reference: REFERENCE,
            status: 'active',
            sector: 'real_estate',
            purpose: 'specific',
            place: 'Harbour Lane 12, 9000 Gent',
            client: {
              name: 'Synthetic Client',
              companyNumber: '0123456700',
              foreignNumber: null,
            },
            startsOn: '2026-11-02',
            endsOn: null,
          },
        ],
      },
    });
    expect(calls).toEqual([
      {
        path: '/declarations/search',
        method: 'POST',
        authorization: 'Bearer synthetic-token',
        body: {
          criteria: {
            actor: [
              {
                type: 'organization',
                identifier: { type: 'enterpriseNumber', value: '0123456749' },
                role: 'any',
              },
            ],
          },
        },
      },
    ]);
  });

  it('reads one declaration with searches only, and passes on no contact person or coordinator', async () => {
    const { provider, calls } = reader(usual);
    const answer = await provider.chainOf(REFERENCE);
    expect(answer).toMatchObject({
      kind: 'read',
      value: {
        contracts: { items: [{ reference: `${REFERENCE}/1`, amountCents: 1234567 }] },
        relationships: {
          items: [
            { id: 'syn1', parentId: null },
            {
              id: 'syn1.a',
              parentId: 'syn1',
              company: { name: 'Synthetic Abroad', companyNumber: null, foreignNumber: 'PL000' },
            },
          ],
        },
      },
    });
    expect(calls.map((call) => call.path)).toEqual([
      '/declarations/search',
      '/contracts/search',
      '/subcontractingRelationships/search',
    ]);
    expect(JSON.stringify(answer)).not.toMatch(/SECRET|example\.invalid|\+32/);
  });

  it('says so when Catena does not show the declaration, and asks no further', async () => {
    const { provider, calls } = reader(() => json('{"items":[],"total":0}'));
    expect(await provider.chainOf(REFERENCE)).toEqual({ kind: 'read', value: null });
    expect(calls).toHaveLength(1);
  });

  it('reads at most four pages of companies and keeps the total', async () => {
    const full = JSON.stringify({
      total: 1000,
      items: Array.from({ length: 50 }, (_, index) => ({ id: `syn${String(index)}` })),
    });
    const { provider, calls } = reader((path) =>
      path === '/subcontractingRelationships/search' ? json(full) : usual(path),
    );
    const answer = await provider.chainOf(REFERENCE);
    if (answer.kind !== 'read' || answer.value === null) throw new Error('not read');
    expect(answer.value.relationships.items).toHaveLength(200);
    expect(answer.value.relationships.total).toBe(1000);
    expect(calls).toHaveLength(6);
  });

  it.each([
    ['a refusal', () => json(problem, 403), { kind: 'refused', code: 'missingScope' }],
    ['an error at RSZ', () => json('{}', 503), { kind: 'unavailable', note: 'server-error' }],
    ['another shape', () => json('{"declarations":[]}'), { kind: 'unreadable' }],
    ['no JSON', () => json('<html>'), { kind: 'unreadable' }],
    ['a reference in another form', () => json('{"items":[{"id":"OIL"}]}'), { kind: 'unreadable' }],
    [
      'a lost connection',
      () => Promise.reject(new TypeError('network')),
      { kind: 'unavailable', note: 'transport-error' },
    ],
    [
      'no answer in time',
      () => Promise.reject(new DOMException('late', 'TimeoutError')),
      { kind: 'unavailable', note: 'timeout' },
    ],
  ])('reports %s as it is, once', async (_name, answer, expected) => {
    const { provider, calls } = reader(answer);
    expect(await provider.declarationsOf('0123456749')).toEqual(expected);
    expect(calls).toHaveLength(1);
  });

  it('sends nothing without a token', async () => {
    let sent = 0;
    const provider = new CatenaProvider({
      environment: 'simulation',
      accessToken: () => Promise.reject(new Error('refused')),
      fetch: () => {
        sent += 1;
        return Promise.resolve(json('{}'));
      },
    });
    expect(await provider.declarationsOf('0123456749')).toEqual({
      kind: 'unavailable',
      note: 'no-token',
    });
    expect(sent).toBe(0);
  });

  it('leaves out what is absent or not in the published form, and guesses nothing', () => {
    expect(
      readDeclaration({ id: REFERENCE, status: 'not a code', startDate: '2026-02-30' }),
    ).toEqual({
      reference: REFERENCE,
      status: null,
      sector: null,
      purpose: null,
      place: null,
      client: null,
      startsOn: null,
      endsOn: null,
    });
    expect(readContract({ id: `${REFERENCE}/1`, amount: 12.5 })?.amountCents).toBeNull();
    expect(readRelationship({ id: 'NOT VALID' })).toBeNull();
  });
});

describe('the configuration', () => {
  const full = {
    CATENA_ADAPTER: 'enabled',
    CATENA_ENVIRONMENT: 'simulation',
    CATENA_CLIENT_ID: 'synthetic',
    CATENA_KEY_ALGORITHM: 'RS256',
    // Put together here, so the secret scan does not take it for a key.
    CATENA_PRIVATE_KEY: ['-----BEGIN', 'PRIVATE KEY-----'].join(' '),
  };

  it('needs every setting', () => {
    expect(catenaReader(full, 'flie.example.invalid')?.mode).toBe('simulation');
    for (const missing of [
      { CATENA_ADAPTER: 'yes' },
      { CATENA_ENVIRONMENT: 'staging' },
      { CATENA_CLIENT_ID: ' ' },
      { CATENA_KEY_ALGORITHM: 'HS256' },
      { CATENA_PRIVATE_KEY: 'none' },
    ])
      expect(catenaReader({ ...full, ...missing }, 'flie.example.invalid')).toBeNull();
    expect(catenaReader({}, 'flie.example.invalid')).toBeNull();
  });

  it('uses the mock on a loopback host only', async () => {
    const mock = { OFFICIAL_ATTENDANCE_MOCK: 'enabled' };
    expect(catenaReader(mock, 'localhost')?.mode).toBe('mock');
    expect(catenaReader(mock, 'flie.example.invalid')).toBeNull();
    const answer = await mockCatena().chainOf(MOCK_REFERENCE);
    expect(answer.kind === 'read' && answer.value?.relationships.items.length).toBe(3);
  });
});
