import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import type { Submission } from '../../src/application/official-attendance-ports';
import { validEnterpriseNumber, validNationalNumber } from '../../src/domain/official-identifiers';
import { D1OfficialContexts } from '../../src/worker/adapters/d1-official-id-store';
import { OfficialIdCipher } from '../../src/worker/adapters/official-id-cipher';
import { officialProviders } from '../../src/worker/official-providers';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';

// BE2: restricted official identifiers (ADR 0019). Synthetic values only: the national number
// has birth month 13, which no Belgian numbering scheme uses, with its check digits computed.

const NATIONAL = '99139900172';
const TYPED = '99.13.99-001.72';
const ENTERPRISE = '0123456749';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const OWN_EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';
/** A synthetic 256-bit test key. */
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, i) => i + 1)));
const WITH_KEY = { OFFICIAL_ID_KEY: KEY } as const;

let admin = '';
let supervisor = '';
let worker = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

const put = (path: string, body: unknown, cookie = admin, envOverrides: object = WITH_KEY) =>
  call(`/api/v1${path}`, { method: 'PUT', cookie, body, env: envOverrides });

async function everything(): Promise<string> {
  const tables = ['worker_official_ids', 'audit_events'];
  const rows = await Promise.all(
    tables.map((table) => env.DB.prepare(`SELECT * FROM ${table}`).all()),
  );
  return JSON.stringify(rows.map((r) => r.results));
}

describe('check digits', () => {
  it('accepts a well-formed national and enterprise number and refuses a wrong check', () => {
    expect(validNationalNumber(NATIONAL)).toBe(true);
    expect(validNationalNumber('99139900173')).toBe(false);
    expect(validNationalNumber('9913990017')).toBe(false);
    expect(validEnterpriseNumber(ENTERPRISE)).toBe(true);
    expect(validEnterpriseNumber('0123456700')).toBe(false);
    expect(validEnterpriseNumber('2123456749')).toBe(false);
  });
});

describe('a national number', () => {
  it('is sealed at rest, answered only by its last four digits, and audited without it', async () => {
    const stored = await put(`/workers/${ROBIN}/national-number`, { nationalNumber: TYPED });
    expect(stored.status).toBe(200);
    expect(await json(stored)).toEqual({ last4: '0172' });
    const row = await env.DB.prepare(
      'SELECT national_number_ciphertext AS sealed, national_number_last4 AS last4 FROM worker_official_ids WHERE worker_id = ?',
    )
      .bind(ROBIN)
      .first<{ sealed: string; last4: string }>();
    expect(row?.sealed).toMatch(/^v1\./);
    expect(row?.last4).toBe('0172');
    expect(await everything()).not.toContain(NATIONAL);

    const summary = await call('/api/v1/official-identifiers', { cookie: admin, env: WITH_KEY });
    const text = await summary.text();
    expect(JSON.parse(text)).toMatchObject({
      workers: [{ workerId: ROBIN, last4: '0172' }],
      canStoreNationalNumbers: true,
    });
    expect(text).not.toContain(NATIONAL);
    expect(text).not.toContain(row?.sealed ?? '-');
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE action = 'official-id.set' AND resource_id = ? AND metadata = '{}'",
      )
        .bind(ROBIN)
        .first('n'),
    ).toBe(1);
  });

  it('is refused with a wrong check, without the key, for an unknown worker, and to non-administrators', async () => {
    const wrong = await put(`/workers/${ROBIN}/national-number`, { nationalNumber: '99139900173' });
    expect(wrong.status).toBe(422);
    expect(await json(wrong)).toMatchObject({ field: 'nationalNumber', reason: 'check-digits' });
    const noKey = await put(
      `/workers/${ROBIN}/national-number`,
      { nationalNumber: NATIONAL },
      admin,
      {},
    );
    expect(noKey.status).toBe(503);
    expect(await json(noKey)).toMatchObject({ reason: 'official-id-key-missing' });
    expect(
      (await put(`/workers/${UNKNOWN}/national-number`, { nationalNumber: NATIONAL })).status,
    ).toBe(404);
    for (const cookie of [supervisor, worker]) {
      expect(
        (await put(`/workers/${ROBIN}/national-number`, { nationalNumber: NATIONAL }, cookie))
          .status,
      ).toBe(403);
      expect((await call('/api/v1/official-identifiers', { cookie, env: WITH_KEY })).status).toBe(
        403,
      );
      expect(
        (await call(`/api/v1/workers/${ROBIN}/national-number`, { method: 'DELETE', cookie }))
          .status,
      ).toBe(403);
    }
    expect(await env.DB.prepare('SELECT count(*) AS n FROM worker_official_ids').first('n')).toBe(
      0,
    );
  });

  it('is removed by an administrator', async () => {
    await put(`/workers/${ROBIN}/national-number`, { nationalNumber: NATIONAL });
    const removed = await call(`/api/v1/workers/${ROBIN}/national-number`, {
      method: 'DELETE',
      cookie: admin,
    });
    expect(await json(removed)).toEqual({ removed: true });
    expect(await env.DB.prepare('SELECT count(*) AS n FROM worker_official_ids').first('n')).toBe(
      0,
    );
  });
});

describe("an employer's number and a site's place", () => {
  it('are checked and stored', async () => {
    expect(
      await json(
        await put(`/employers/${OWN_EMPLOYER}/official-number`, {
          kind: 'enterprise',
          number: '0123.456.749',
        }),
      ),
    ).toEqual({ kind: 'enterprise', number: ENTERPRISE });
    const wrong = await put(`/employers/${OWN_EMPLOYER}/official-number`, {
      kind: 'enterprise',
      number: '0123456700',
    });
    expect(wrong.status).toBe(422);
    expect(
      await json(
        await put(`/employers/${OWN_EMPLOYER}/official-number`, {
          kind: 'foreign-vat',
          number: ' nl999999999b01 ',
        }),
      ),
    ).toEqual({ kind: 'foreign-vat', number: 'NL999999999B01' });

    const address = {
      kind: 'address',
      postCode: '9999',
      municipalityName: 'Exampletown',
      streetName: 'Harbour Lane',
      houseNumber: '12',
    };
    expect(await json(await put(`/worksites/${HARBOUR}/official-place`, address))).toEqual({
      ...address,
      boxNumber: null,
    });
    const badPost = await put(`/worksites/${HARBOUR}/official-place`, {
      ...address,
      postCode: '0999',
    });
    expect(await json(badPost)).toMatchObject({ field: 'postCode', reason: 'post-code' });
    const badPlace = await put(`/worksites/${HARBOUR}/official-place`, {
      kind: 'coordinates',
      latitude: 91,
      longitude: 3,
    });
    expect(badPlace.status).toBe(422);
    for (const cookie of [supervisor, worker])
      expect((await put(`/worksites/${HARBOUR}/official-place`, address, cookie)).status).toBe(403);
  });
});

describe("the adapter's read", () => {
  const submission = (workerId = ROBIN): Submission => ({
    id: crypto.randomUUID(),
    provider: 'ciao',
    workerId,
    worksiteId: HARBOUR,
    declarationReference: '1Y1SYNTHETXC0',
    action: 'in',
    occurredAt: '2026-06-01T07:00:00.000Z',
    registrationDate: '2026-06-01',
    state: 'dispatching',
    leaseUntil: null,
    attempts: 1,
    receiptReference: null,
    problems: [],
    createdBy: DEMO.employee,
    createdAt: '2026-06-01T07:00:00.000Z',
    updatedAt: '2026-06-01T07:00:00.000Z',
  });

  it("gives the full context only when all three are set, and never another worker's number", async () => {
    const cipher = await OfficialIdCipher.fromSecret(KEY);
    if (cipher === null) throw new Error('key');
    const contexts = new D1OfficialContexts(env.DB, cipher);
    expect(await contexts.forSubmission(submission())).toBeNull();
    await put(`/workers/${ROBIN}/national-number`, { nationalNumber: NATIONAL });
    await put(`/employers/${OWN_EMPLOYER}/official-number`, {
      kind: 'enterprise',
      number: ENTERPRISE,
    });
    expect(await contexts.forSubmission(submission())).toBeNull();
    await put(`/worksites/${HARBOUR}/official-place`, {
      kind: 'coordinates',
      latitude: 51.05,
      longitude: 3.72,
    });
    expect(await contexts.forSubmission(submission())).toEqual({
      nationalNumber: NATIONAL,
      employer: { kind: 'enterprise', number: ENTERPRISE },
      placeOfWork: { kind: 'coordinates', latitude: 51.05, longitude: 3.72 },
    });
    // Robin's sealed value copied onto Kim does not decrypt for Kim.
    await env.DB.prepare(
      `INSERT INTO worker_official_ids (worker_id, national_number_ciphertext, national_number_last4, updated_by, updated_at)
       SELECT ?, national_number_ciphertext, national_number_last4, updated_by, updated_at FROM worker_official_ids WHERE worker_id = ?`,
    )
      .bind(KIM, ROBIN)
      .run();
    expect(await contexts.forSubmission(submission(KIM))).toBeNull();
    // Another key does not decrypt either.
    const other = await OfficialIdCipher.fromSecret(btoa('x'.repeat(32)));
    if (other === null) throw new Error('key');
    expect(await new D1OfficialContexts(env.DB, other).forSubmission(submission())).toBeNull();
    expect(await OfficialIdCipher.fromSecret('too-short')).toBeNull();
  });

  it('does not enable the CIaO adapter by itself', () => {
    const contexts = { forSubmission: () => Promise.resolve(null) };
    expect(
      officialProviders({}, 'flie.example.invalid', {
        contexts,
        fetch: () => Promise.reject(new Error('no request may be made')),
      }),
    ).toEqual([]);
  });
});
