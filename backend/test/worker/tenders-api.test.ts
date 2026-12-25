import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC58, ADR 0126: the dates of a public tender on its quotation. Synthetic data; administrators only.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';
const FACTS = {
  authority: 'Example Town (synthetic)',
  reference: 'SYNTH-2027-1',
  procedure: 'open',
  closesOn: '2027-03-10',
  estimateCents: 22_000_000,
  bindingDays: 90,
  priceCheck: 'unknown',
  specialSectors: 'yes',
  priceQuestionOn: '2027-04-21',
  priceAnswerDays: 12,
  priceAnsweredOn: null,
  refusedOn: '2027-04-12',
  awardCents: 12_000_000,
  reasonsAskedOn: null,
  reasonsSentOn: null,
};

let admin = '';
let quotation = '';

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  quotation = crypto.randomUUID();
  const made = await call('/api/v1/quotations', {
    method: 'POST',
    cookie: admin,
    body: {
      id: quotation,
      revisionId: crypto.randomUUID(),
      projectId: PROJECT,
      title: 'School (synthetic)',
    },
  });
  expect(made.status).toBe(201);
});

const path = (id = quotation): string => `/api/v1/quotations/${id}/tender`;
const put = (body: Record<string, unknown>, cookie = admin, id = quotation) =>
  call(path(id), { method: 'PUT', cookie, body });
const read = async () => json<{ tender: unknown }>(await call(path(), { cookie: admin }));

describe('public tenders', () => {
  it('stores every field against its version and lists it with its project', async () => {
    expect(await read()).toEqual({ tender: null });
    const saved = await put({ version: 0, ...FACTS });
    expect(saved.status, await saved.clone().text()).toBe(200);
    const tender = { quotationId: quotation, ...FACTS, version: 1 };
    expect(await json(saved)).toEqual({ tender });
    expect(await read()).toEqual({ tender });
    expect(await json(await call('/api/v1/tenders', { cookie: admin }))).toEqual({
      tenders: [{ ...tender, projectId: PROJECT }],
    });

    // The same request again answers the stored record; another with that version is stale.
    expect((await put({ version: 0, ...FACTS })).status).toBe(200);
    const stale = await put({ version: 0, ...FACTS, procedure: 'restricted' });
    expect(stale.status).toBe(409);
    expect(await json(stale)).toMatchObject({ reason: 'stale-version' });
    expect(await json(await put({ version: 1, ...FACTS, closesOn: null }))).toMatchObject({
      tender: { version: 2, closesOn: null },
    });
  });

  it('fills in 90 and 12 days when the documents say nothing', async () => {
    const saved = await put({ version: 0, authority: 'Example Town', procedure: 'unknown' });
    expect(await json(saved)).toMatchObject({
      tender: {
        bindingDays: 90,
        priceAnswerDays: 12,
        specialSectors: 'unknown',
        priceCheck: 'unknown',
        estimateCents: null,
      },
    });
  });

  it.each([
    ['authority', { authority: ' ' }],
    ['reference', { reference: 'x'.repeat(61) }],
    ['procedure', { procedure: 'auction' }],
    ['closesOn', { closesOn: '10 March' }],
    ['estimateCents', { estimateCents: -1 }],
    ['bindingDays', { bindingDays: 0 }],
    ['priceCheck', { priceCheck: 'maybe' }],
    ['specialSectors', { specialSectors: 'water' }],
    ['priceAnswerDays', { priceAnswerDays: 1.5 }],
    ['priceAnsweredOn', { priceAnsweredOn: '2027-04-20' }],
    ['reasonsAskedOn', { refusedOn: null, reasonsAskedOn: '2027-04-20' }],
    ['reasonsSentOn', { reasonsSentOn: '2027-04-11' }],
    ['version', { version: null }],
  ])('refuses a wrong %s', async (field, patch) => {
    const refused = await put({ version: 0, ...FACTS, ...patch });
    expect(refused.status).toBe(422);
    expect(await json(refused)).toMatchObject({ field });
  });

  it('removes the marking and leaves the quotation', async () => {
    await put({ version: 0, ...FACTS });
    const remove = () => call(path(), { method: 'DELETE', cookie: admin });
    expect((await remove()).status).toBe(200);
    expect((await remove()).status).toBe(404);
    expect(await read()).toEqual({ tender: null });
    expect((await call(`/api/v1/quotations/${quotation}`, { cookie: admin })).status).toBe(200);
  });

  it('is for administrators only, and does not know an unknown quotation', async () => {
    for (const user of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(user);
      expect((await call(path(), { cookie })).status).toBe(403);
      expect((await call('/api/v1/tenders', { cookie })).status).toBe(403);
      expect((await put({ version: 0, ...FACTS }, cookie)).status).toBe(403);
      expect((await call(path(), { method: 'DELETE', cookie })).status).toBe(403);
    }
    expect((await call(path())).status).toBe(401);
    expect((await call('/api/v1/tenders')).status).toBe(401);
    expect((await call(path(UNKNOWN), { cookie: admin })).status).toBe(404);
    expect((await put({ version: 0, ...FACTS }, admin, UNKNOWN)).status).toBe(404);
  });

  it('audits the version only', async () => {
    await put({ version: 0, ...FACTS });
    await put({ version: 0, ...FACTS, reference: null });
    await call(path(), { method: 'DELETE', cookie: admin });
    const events = await env.DB.prepare(
      `SELECT action, resource_id, metadata FROM audit_events
       WHERE action LIKE 'quotation.tender-%' ORDER BY rowid`,
    ).all();
    expect(events.results).toEqual([
      { action: 'quotation.tender-saved', resource_id: quotation, metadata: '{"version":1}' },
      { action: 'quotation.tender-removed', resource_id: quotation, metadata: '{}' },
    ]);
  });
});
