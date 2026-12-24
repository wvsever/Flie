import { env } from 'cloudflare:workers';
import { importSPKI, jwtVerify } from 'jose';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { Actor } from '../../src/application/identity-ports';
import type {
  OfficialContextSource,
  OfficialRegistrationContext,
  Submission,
} from '../../src/application/official-attendance-ports';
import {
  reconcileSubmission,
  submitOfficialAttendance,
} from '../../src/application/official-attendance';
import { CIAO_BASE_URL, CIAO_SCOPE, readCreation } from '../../src/integrations/ciao/ciao-contract';
import { CiaoProvider } from '../../src/integrations/ciao/ciao-provider';
import { RSZ_TOKEN_ENDPOINT, RszTokens } from '../../src/integrations/rsz/rsz-tokens';
import { D1SiteStore } from '../../src/worker/adapters/d1-site-store';
import { D1SubmissionStore } from '../../src/worker/adapters/d1-submission-store';
import { ciaoAdapter, officialProviders } from '../../src/worker/official-providers';
import { DEMO, resetDatabase } from '../support/api';
import created from '../fixtures/ciao/created.json?raw';
import notCreatedEnterprise from '../fixtures/ciao/not-created-enterprise.json?raw';
import notCreatedReference from '../fixtures/ciao/not-created-reference.json?raw';
import problemBadRequest from '../fixtures/ciao/problem-bad-request.json?raw';
import problemInternal from '../fixtures/ciao/problem-internal.json?raw';
import problemInvalidToken from '../fixtures/ciao/problem-invalid-token.json?raw';
import problemTooMany from '../fixtures/ciao/problem-too-many.json?raw';
import searchEmpty from '../fixtures/ciao/search-empty.json?raw';
import searchFound from '../fixtures/ciao/search-found.json?raw';
import token from '../fixtures/ciao/token.json?raw';
import simNoAccessToken from '../fixtures/ciao/sim-no-access-token.json?raw';
import simInvalidAccessToken from '../fixtures/ciao/sim-invalid-access-token.json?raw';

// BE2: the CIaO adapter against synthetic fixtures through an injected fetch. Nothing is sent to
// RSZ; the fixtures are invented (test/fixtures/ciao/README.md).

const CLIENT_ID = 'self_service_expeditor_synthetic';
const SIM = CIAO_BASE_URL.simulation;
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

const CONTEXT: OfficialRegistrationContext = {
  nationalNumber: '12345678901',
  employer: { kind: 'enterprise', number: '0123456700' },
  placeOfWork: { kind: 'coordinates', latitude: 51.05, longitude: 3.72 },
};

function submission(overrides: Partial<Submission> = {}): Submission {
  const now = new Date(Date.now() - 1_000).toISOString();
  return {
    id: crypto.randomUUID(),
    provider: 'ciao',
    workerId: ROBIN,
    worksiteId: HARBOUR,
    declarationReference: '1Y1SYNTHETXC0',
    action: 'in',
    occurredAt: now,
    registrationDate: now.slice(0, 10),
    state: 'dispatching',
    leaseUntil: null,
    attempts: 1,
    receiptReference: null,
    problems: [],
    createdBy: DEMO.employee,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

interface Call {
  readonly url: string;
  readonly init: RequestInit | undefined;
}

type Answer = { status: number; body: string; type?: string } | 'hang' | 'network-error';

/** A fetch that answers from fixtures by URL and records every call. Nothing leaves the test. */
class FakeFetch {
  readonly calls: Call[] = [];
  registration: Answer[] = [];
  search: Answer = { status: 200, body: searchEmpty };
  tokenAnswer: Answer = { status: 200, body: token };

  readonly fetch: typeof fetch = (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    this.calls.push({ url, init });
    const answer = url.startsWith(RSZ_TOKEN_ENDPOINT)
      ? this.tokenAnswer
      : url.includes('/registerInBulk')
        ? (this.registration.shift() ?? { status: 201, body: created })
        : this.search;
    if (answer === 'network-error') return Promise.reject(new TypeError('network'));
    if (answer === 'hang')
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          reject(init.signal?.reason as Error);
        });
      });
    return Promise.resolve(
      new Response(answer.body, {
        status: answer.status,
        headers: {
          'content-type':
            answer.type ?? (answer.status >= 400 ? 'application/problem+json' : 'application/json'),
        },
      }),
    );
  };

  only(part: string): Call[] {
    return this.calls.filter((call) => call.url.includes(part));
  }
}

let keys: CryptoKeyPair;
let pem: string;
let publicPem: string;

async function makeKeys(): Promise<void> {
  keys = (await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify'],
  )) as CryptoKeyPair;
  const wrap = (label: string, der: ArrayBuffer): string => {
    const bytes = new Uint8Array(der);
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return `-----BEGIN ${label}-----\n${btoa(binary)}\n-----END ${label}-----\n`;
  };
  pem = wrap(
    'PRIVATE KEY',
    (await crypto.subtle.exportKey('pkcs8', keys.privateKey)) as ArrayBuffer,
  );
  publicPem = wrap(
    'PUBLIC KEY',
    (await crypto.subtle.exportKey('spki', keys.publicKey)) as ArrayBuffer,
  );
}

const contexts = (
  context: OfficialRegistrationContext | null = CONTEXT,
): OfficialContextSource => ({
  forSubmission: () => Promise.resolve(context),
});

function adapter(fake: FakeFetch, context: OfficialRegistrationContext | null = CONTEXT) {
  const tokens = new RszTokens(
    { clientId: CLIENT_ID, privateKeyPem: pem, algorithm: 'RS256', scope: CIAO_SCOPE },
    fake.fetch,
  );
  return new CiaoProvider({
    environment: 'simulation',
    accessToken: () => tokens.accessToken(),
    contexts: contexts(context),
    fetch: fake.fetch,
    timeoutMs: 50,
  });
}

let fake: FakeFetch;

beforeAll(makeKeys);

beforeEach(() => {
  fake = new FakeFetch();
});

describe('the token request', () => {
  it('uses client credentials with an RS256 assertion whose audience is the token endpoint', async () => {
    await adapter(fake).register(submission());
    const [call] = fake.only('/oauth/v5/token');
    expect(call?.url).toBe(RSZ_TOKEN_ENDPOINT);
    const form = new URLSearchParams(call?.init?.body as string);
    expect(form.get('grant_type')).toBe('client_credentials');
    expect(form.get('client_assertion_type')).toBe(
      'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
    );
    expect(form.get('scope')).toBe(CIAO_SCOPE);
    // Verified independently with jose against the public key.
    const { payload, protectedHeader } = await jwtVerify(
      form.get('client_assertion') ?? '',
      await importSPKI(publicPem, 'RS256'),
      { audience: RSZ_TOKEN_ENDPOINT, issuer: CLIENT_ID, subject: CLIENT_ID },
    );
    expect(protectedHeader.alg).toBe('RS256');
    expect(typeof payload.jti).toBe('string');
    expect((payload.exp ?? 0) - (payload.iat ?? 0)).toBeLessThanOrEqual(60);
  });

  it('is reused while more than a minute is left, and renewed after', async () => {
    let now = Date.now();
    const tokens = new RszTokens(
      { clientId: CLIENT_ID, privateKeyPem: pem, algorithm: 'RS256', scope: CIAO_SCOPE },
      fake.fetch,
      () => now,
    );
    await tokens.accessToken();
    now += 8 * 60_000;
    await tokens.accessToken();
    expect(fake.only('/oauth/v5/token')).toHaveLength(1);
    now += 61_000;
    await tokens.accessToken();
    expect(fake.only('/oauth/v5/token')).toHaveLength(2);
  });

  it('that fails stops the send: nothing is registered, and it says so', async () => {
    fake.tokenAnswer = {
      status: 400,
      body: '{"error":"invalid_client"}',
      type: 'application/json',
    };
    const outcome = await adapter(fake).register(submission());
    expect(outcome).toEqual({ kind: 'rejected', problems: ['access-token-unavailable'] });
    expect(fake.only('/registerInBulk')).toHaveLength(0);
  });
});

describe('a registration', () => {
  it('is sent once to the simulation service with the bearer token, and received with its id', async () => {
    const sent = submission({ action: 'out' });
    const outcome = await adapter(fake).register(sent);
    expect(outcome).toEqual({ kind: 'received', receiptReference: '123456' });
    const [call] = fake.only('/registerInBulk');
    expect(call?.url).toBe(`${SIM}/presenceRegistrations/registerInBulk`);
    expect(new Headers(call?.init?.headers).get('authorization')).toBe(
      'Bearer synthetic-access-token',
    );
    expect(JSON.parse(call?.init?.body as string)).toEqual({
      items: [
        {
          registrationDate: sent.occurredAt,
          ssin: '12345678901',
          type: 'out',
          employer: { enterpriseNumber: '0123456700' },
          placeOfWork: { coordinates: { latitude: 51.05, longitude: 3.72 } },
          contractualRelationshipReference: '1Y1SYNTHETXC0',
          customReference: sent.id,
        },
      ],
    });
  });

  it('sends a configured address instead of coordinates, never both', async () => {
    await adapter(fake, {
      ...CONTEXT,
      employer: { kind: 'foreign-vat', number: 'XX999999999' },
      placeOfWork: {
        kind: 'address',
        postCode: '9999',
        municipalityName: 'Exampletown',
        streetName: 'Harbour Lane',
        houseNumber: '12',
        boxNumber: null,
      },
    }).register(submission());
    const item = (
      JSON.parse(fake.only('/registerInBulk')[0]?.init?.body as string) as {
        items: Record<string, unknown>[];
      }
    ).items[0];
    expect(item?.['employer']).toEqual({ foreignVatNumber: 'XX999999999' });
    expect(item?.['placeOfWork']).toEqual({
      address: {
        postCode: '9999',
        municipalityName: 'Exampletown',
        streetName: 'Harbour Lane',
        houseNumber: '12',
      },
    });
  });

  it('is rejected with each documented refusal, and never shown as received', async () => {
    const cases: [Answer, string][] = [
      [
        { status: 201, body: notCreatedEnterprise },
        'error.presence-registration.creation.enterprise-number',
      ],
      [
        { status: 201, body: notCreatedReference },
        'error.presence-registration.creation.contractual-relationship-reference',
      ],
      [{ status: 400, body: problemBadRequest }, 'badRequest'],
      [{ status: 401, body: problemInvalidToken }, 'invalidAccessToken'],
      [{ status: 429, body: problemTooMany }, 'tooManyRequests'],
    ];
    for (const [answer, code] of cases) {
      fake.registration = [answer];
      expect(await adapter(fake).register(submission()), code).toEqual({
        kind: 'rejected',
        problems: [code],
      });
    }
  });

  it('keeps the outcome unknown after a timeout, a network error, a 5xx or a malformed answer', async () => {
    const cases: [Answer, string][] = [
      ['hang', 'timeout'],
      ['network-error', 'transport-error'],
      [{ status: 500, body: problemInternal }, 'http-500'],
      [{ status: 503, body: '' }, 'http-503'],
      [{ status: 201, body: '{}' }, 'malformed-answer'],
      [{ status: 201, body: 'not json', type: 'text/plain' }, 'malformed-answer'],
      [
        { status: 201, body: '{"items":[{"createdPresenceRegistration":{"type":"in"}}]}' },
        'no-registration-id',
      ],
    ];
    for (const [answer, note] of cases) {
      fake.registration = [answer];
      expect(await adapter(fake).register(submission()), note).toEqual({ kind: 'unknown', note });
    }
  });

  it('is never sent without the restricted context, or with an identifier in the wrong form', async () => {
    expect(await adapter(fake, null).register(submission())).toEqual({
      kind: 'rejected',
      problems: ['official-context-missing'],
    });
    expect(
      await adapter(fake, { ...CONTEXT, nationalNumber: '1234' }).register(submission()),
    ).toEqual({ kind: 'rejected', problems: ['national-number-format'] });
    expect(await adapter(fake).register(submission({ action: 'presence' }))).toEqual({
      kind: 'rejected',
      problems: ['not-arrival-or-departure'],
    });
    expect(fake.calls).toHaveLength(0);
  });

  it('keeps no value the provider echoes in a problem, only its type', () => {
    const outcome = readCreation(400, JSON.parse(problemBadRequest));
    expect(JSON.stringify(outcome)).not.toContain('2027-04-01T05:40:00Z');
  });
});

describe('answers recorded from the simulation service', () => {
  it('a missing or invalid token is a refusal with its code, and nothing is registered', async () => {
    // Recorded on 30 November 2026 from services-sim.socialsecurity.be without credentials.
    for (const [body, code] of [
      [simNoAccessToken, 'noAccessToken'],
      [simInvalidAccessToken, 'invalidAccessToken'],
    ] as const) {
      fake.registration = [{ status: 401, body }];
      expect(await adapter(fake).register(submission()), code).toEqual({
        kind: 'rejected',
        problems: [code],
      });
      fake.search = { status: 401, body };
      expect(await adapter(fake).lookup(submission())).toEqual({ kind: 'unavailable' });
    }
  });
});

describe('a lookup', () => {
  it('finds the registration by its custom reference, and only that one', async () => {
    const sent = submission();
    fake.search = { status: 200, body: searchFound.replace('SUBMISSION_ID', sent.id) };
    expect(await adapter(fake).lookup(sent)).toEqual({ kind: 'found', receiptReference: '777002' });
    const [call] = fake.only('/presenceRegistrations/search');
    expect(call?.url).toBe(`${SIM}/presenceRegistrations/search?page=1&pageSize=50`);
    expect(JSON.parse(call?.init?.body as string)).toMatchObject({
      criteria: { ssin: '12345678901', customReference: sent.id },
    });
  });

  it('reports not found, or unavailable on an error, never found by guess', async () => {
    expect(await adapter(fake).lookup(submission())).toEqual({ kind: 'not-found' });
    fake.search = { status: 500, body: problemInternal };
    expect(await adapter(fake).lookup(submission())).toEqual({ kind: 'unavailable' });
    fake.search = 'network-error';
    expect(await adapter(fake).lookup(submission())).toEqual({ kind: 'unavailable' });
  });
});

describe('enabling the adapter', () => {
  const full = {
    CIAO_ADAPTER: 'enabled',
    CIAO_ENVIRONMENT: 'simulation',
    CIAO_CLIENT_ID: CLIENT_ID,
    CIAO_KEY_ALGORITHM: 'RS256',
  };

  it('needs the flag, every setting, the key and a restricted mapping, and makes no request otherwise', () => {
    const runtime = { contexts: contexts(), fetch: fake.fetch };
    expect(ciaoAdapter({ ...full, CIAO_PRIVATE_KEY: pem }, runtime)).toBeInstanceOf(CiaoProvider);
    for (const missing of [
      { CIAO_ADAPTER: '' },
      { CIAO_ADAPTER: 'yes' },
      { CIAO_ENVIRONMENT: 'staging' },
      { CIAO_CLIENT_ID: ' ' },
      { CIAO_KEY_ALGORITHM: 'HS256' },
      { CIAO_PRIVATE_KEY: 'not a key' },
    ])
      expect(ciaoAdapter({ ...full, CIAO_PRIVATE_KEY: pem, ...missing }, runtime)).toBeNull();
    expect(
      ciaoAdapter({ ...full, CIAO_PRIVATE_KEY: pem }, { contexts: null, fetch: fake.fetch }),
    ).toBeNull();
    // The Worker passes no mapping yet, so a fully configured installation still gets none.
    expect(officialProviders({ ...full, CIAO_PRIVATE_KEY: pem }, 'flie.example.invalid')).toEqual(
      [],
    );
    // The local mock replaces any real adapter.
    expect(
      officialProviders(
        { ...full, CIAO_PRIVATE_KEY: pem, OFFICIAL_ATTENDANCE_MOCK: 'enabled' },
        'localhost',
        runtime,
      ).every((provider) => !(provider instanceof CiaoProvider)),
    ).toBe(true);
    expect(fake.calls).toHaveLength(0);
  });
});

describe('through the application', () => {
  const worker: Actor = {
    userId: DEMO.employee,
    role: 'employee',
    displayName: 'Synthetic',
    sessionHash: 'x',
  };
  const admin: Actor = { ...worker, userId: DEMO.admin, role: 'admin' };

  beforeEach(async () => {
    await resetDatabase();
  });

  function deps(provider: CiaoProvider) {
    return {
      submissions: new D1SubmissionStore(env.DB),
      providers: [provider],
      declarations: {
        forSite: () =>
          Promise.resolve({
            activity: 'cleaning' as const,
            declarationReference: '1Y1SYNTHETXC0',
            amountExclVatEur: 40_000,
            subcontractingLevels: 0,
          }),
      },
      store: new D1SiteStore(env.DB),
      clock: { now: () => new Date().toISOString() },
      companyTimeZone: () => Promise.resolve('Europe/Brussels'),
      ciaoStartDate: null,
    };
  }

  it('a timeout stays unknown, is never sent again, and a lookup settles it', async () => {
    const provider = adapter(fake);
    fake.registration = ['hang'];
    const body = {
      id: crypto.randomUUID(),
      workerId: ROBIN,
      worksiteId: HARBOUR,
      action: 'in',
      occurredAt: new Date(Date.now() - 1_000).toISOString(),
    };
    const first = await submitOfficialAttendance(deps(provider), worker, body);
    expect(first.ok && first.value).toMatchObject({
      state: 'outcome-unknown',
      problems: ['timeout'],
    });
    const replay = await submitOfficialAttendance(deps(provider), worker, body);
    expect(replay.ok && replay.value.state).toBe('outcome-unknown');
    fake.search = { status: 200, body: searchFound.replace('SUBMISSION_ID', body.id) };
    const settled = await reconcileSubmission(deps(provider), admin, body.id);
    expect(settled.ok && settled.value).toMatchObject({
      state: 'received',
      receiptReference: '777002',
    });
    expect(fake.only('/registerInBulk')).toHaveLength(1);
  });
});
