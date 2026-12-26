import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC81, ADR 0157: the facts about an advance on a public works contract, for administrators. What
// follows from them is the browser's (public-advance-rules.spec.ts).
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const CONTRACT = `/api/v1/projects/${PROJECT}/public-contract`;
const PATH = `/api/v1/projects/${PROJECT}/public-advance`;
const CLAIM = '/api/v1/public-claims/3b1a7c52-0d4e-4f6a-8b9c-1d2e3f4a5b81';
const today = localDateIn(new Date(), 'Europe/Brussels');

type Fields = Record<string, unknown>;
const facts = (over: Fields = {}): Fields => ({
  version: 0,
  authorityKind: 'public',
  procedure: 'published',
  excludedKind: false,
  durationTenths: 180,
  documentsBasisPoints: null,
  vat: '21',
  ownSetOff: false,
  higherAdvance: false,
  higherBasisPoints: null,
  askedOn: null,
  receivedOn: null,
  receivedCents: null,
  ...over,
});

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const put = (path: string, body: Fields, cookie = admin) =>
  call(path, { method: 'PUT', cookie, body });
const remove = (path: string, cookie = admin) => call(path, { method: 'DELETE', cookie });
const read = async (): Promise<Fields> => json(await call(PATH, { cookie: admin }));
const refusal = async (response: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(response);
  return [response.status, field, reason];
};
const mark = async (): Promise<void> => {
  const response = await put(CONTRACT, {
    version: 0,
    authority: 'Town of Example (synthetic)',
    reference: 'SYNTH-2026-81',
    guaranteeBasisPoints: 500,
    warrantyMonths: 12,
    processingDays: 30,
    estimatedValueCents: 40_000_000,
    orderedOn: null,
    completedOn: null,
    provisionalOn: null,
    finalOn: null,
    category: null,
  });
  expect(response.status).toBe(200);
};

describe('the advance on a public contract', () => {
  it('exists only beside a public contract', async () => {
    expect((await call(PATH, { cookie: admin })).status).toBe(404);
    expect((await put(PATH, facts())).status).toBe(404);
    expect((await remove(PATH)).status).toBe(404);
  });

  it('shows the facts with what other pages hold: the estimate, the claims and the size', async () => {
    await mark();
    expect(await read()).toMatchObject({
      authority: 'Town of Example (synthetic)',
      reference: 'SYNTH-2026-81',
      estimatedValueCents: 40_000_000,
      claimedCents: 0,
      advance: null,
      size: null,
    });
    const claim = {
      projectId: PROJECT,
      version: 0,
      label: '1',
      amountCents: 12_000_000,
      receivedOn: '2026-03-02',
      recordOn: null,
      invoiceOn: null,
      suspendedDays: 0,
      paidOn: null,
    };
    expect((await put(CLAIM, claim)).status).toBe(200);
    const choices = await json<Fields>(await call('/api/v1/company-choices', { cookie: admin }));
    const chosen = await put('/api/v1/company-choices', { ...choices, companySize: 'small' });
    expect(chosen.status).toBe(200);
    expect((await put(PATH, facts())).status).toBe(200);
    expect(await read()).toMatchObject({
      claimedCents: 12_000_000,
      size: 'small',
      advance: facts({ projectId: PROJECT, version: 1 }),
    });
  });

  it('saves against the version read and writes no amount in the audit', async () => {
    await mark();
    expect((await put(PATH, facts())).status).toBe(200);
    // The same request again changes nothing.
    expect(await json(await put(PATH, facts()))).toMatchObject({ advance: { version: 1 } });
    expect(await refusal(await put(PATH, facts({ vat: '6' })))).toEqual([
      409,
      undefined,
      'stale-version',
    ]);
    const received = { askedOn: addDays(today, -9), receivedOn: today, receivedCents: 3_226_667 };
    expect((await put(PATH, facts({ version: 1, ...received }))).status).toBe(200);
    expect(await read()).toMatchObject({ advance: { version: 2, ...received } });
    expect((await remove(PATH)).status).toBe(200);
    expect(await read()).toMatchObject({ advance: null });
    const { results } = await env.DB.prepare(
      `SELECT action, metadata FROM audit_events WHERE action LIKE 'project.public-advance%'
       ORDER BY rowid`,
    ).all<{ action: string; metadata: string }>();
    expect(results).toEqual([
      { action: 'project.public-advance-saved', metadata: '{"version":1}' },
      { action: 'project.public-advance-saved', metadata: '{"version":2}' },
      { action: 'project.public-advance-removed', metadata: '{}' },
    ]);
  });

  it.each([
    [{ version: undefined }, 'version', 'required'],
    [{ authorityKind: 'town' }, 'authorityKind', 'unknown'],
    [{ procedure: 'open' }, 'procedure', 'unknown'],
    [{ excludedKind: null }, 'excludedKind', 'required'],
    [{ durationTenths: 0 }, 'durationTenths', 'range'],
    [{ documentsBasisPoints: 2001 }, 'documentsBasisPoints', 'range'],
    [{ vat: null }, 'vat', 'required'],
    [{ ownSetOff: 'no' }, 'ownSetOff', 'boolean'],
    [{ higherAdvance: 'no' }, 'higherAdvance', 'boolean'],
    [{ higherBasisPoints: 3000 }, 'higherBasisPoints', 'not-allowed'],
    [{ higherAdvance: true, higherBasisPoints: 5001 }, 'higherBasisPoints', 'range'],
    [{ askedOn: addDays(today, 1) }, 'askedOn', 'not-after-today'],
    [{ receivedOn: today }, 'receivedCents', 'required'],
    [{ receivedCents: 100 }, 'receivedOn', 'required'],
    [{ askedOn: today, receivedOn: addDays(today, -1), receivedCents: 100 }, 'receivedOn', 'order'],
  ])('refuses %j', async (over: Fields, field, reason) => {
    await mark();
    expect(await refusal(await put(PATH, facts(over)))).toEqual([422, field, reason]);
  });

  it('keeps a higher advance, and takes a request without it as none', async () => {
    await mark();
    const higher = { higherAdvance: true, higherBasisPoints: 5000 };
    expect(await json(await put(PATH, facts(higher)))).toMatchObject({ advance: higher });
    expect(await read()).toMatchObject({ advance: { ...higher, version: 1 } });
    const { higherAdvance, higherBasisPoints, ...older } = facts({ version: 1 });
    expect((await put(PATH, older)).status).toBe(200);
    expect(await read()).toMatchObject({ advance: { higherAdvance, higherBasisPoints } });
  });

  it('is for administrators, and keeps the contract marked while it is there', async () => {
    await mark();
    expect((await put(PATH, facts())).status).toBe(200);
    for (const persona of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(persona);
      expect((await call(PATH, { cookie })).status).toBe(403);
      expect((await put(PATH, facts({ version: 1 }), cookie)).status).toBe(403);
      expect((await remove(PATH, cookie)).status).toBe(403);
    }
    expect((await call(PATH)).status).toBe(401);
    expect(await refusal(await remove(CONTRACT))).toEqual([409, undefined, 'has-claims']);
    expect((await remove(PATH)).status).toBe(200);
    expect((await remove(CONTRACT)).status).toBe(200);
  });
});
