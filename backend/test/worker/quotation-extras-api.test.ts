import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import {
  call,
  DEMO,
  json,
  ORIGIN,
  resetDatabase,
  signIn,
  workerEnv,
  type EnvOverrides,
} from '../support/api';

// BC10 and BC18, ADR 0163: extra work with a price, approved by the customer, then billed.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const today = localDateIn(new Date(), 'Europe/Brussels');
const COST = 77_123;

interface Extra {
  id: string;
  number: number;
  state: string;
  version: number;
  lines: Record<string, unknown>[];
  totals: { netCents: number; grossCents: number };
  answer: { answer: string; answeredOn: string } | null;
  digest: string;
}
interface Customer {
  id: string;
  cookie: string;
}

let admin = '';
let quotation = '';
let revision = '';
let dana: Customer;

const send = async (
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  path: string,
  body?: unknown,
  status = 200,
  cookie = admin,
): Promise<Record<string, unknown>> => {
  const response = await call(`/api/v1${path}`, { method, cookie, body });
  expect(response.status, `${method} ${path}: ${await response.clone().text()}`).toBe(status);
  return response.status === 204 ? {} : json(response);
};
const rows = async (sql: string): Promise<Record<string, unknown>[]> =>
  (await env.DB.prepare(sql).all()).results;

async function customer(name: string, access = true): Promise<Customer> {
  const id = crypto.randomUUID();
  await send('POST', '/customers', { id, displayName: name, email: 'c@example.invalid' }, 201);
  if (access)
    await send(
      'POST',
      `/customers/${id}/projects`,
      { id: crypto.randomUUID(), projectId: PROJECT, startsOn: today, endsOn: null },
      201,
    );
  const signedIn = await call('/api/v1/dev/customer-sign-in', {
    method: 'POST',
    body: { customerId: id },
  });
  expect(signedIn.status).toBe(204);
  return { id, cookie: (signedIn.headers.get('set-cookie') ?? '').split(';')[0] ?? '' };
}

/** A sent quotation of 2 × 150.00 at 21%, which the company thinks costs 771.23 each. */
async function sent(title = 'Extra window (synthetic)'): Promise<{ id: string; rev: string }> {
  const [id, rev, tax] = [crypto.randomUUID(), crypto.randomUUID(), crypto.randomUUID()];
  await send(
    'POST',
    '/tax-codes',
    { id: tax, label: `T ${tax.slice(0, 8)}`, rateBasisPoints: 2100 },
    201,
  );
  await send('POST', '/quotations', { id, revisionId: rev, projectId: PROJECT, title }, 201);
  await send('PUT', `/quotation-revisions/${rev}`, {
    version: 1,
    lines: [
      {
        id: crypto.randomUUID(),
        kind: 'other',
        description: 'Window',
        quantityThousandths: 2000,
        unit: 'piece',
        unitPriceCents: 15_000,
        unitCostCents: COST,
        taxCodeId: tax,
      },
    ],
  });
  await send('PUT', `/quotation-revisions/${rev}/state`, { version: 2, state: 'in-review' });
  return { id, rev };
}
const mark = (customerId: string | null, version = 0, id = quotation) =>
  send('PUT', `/quotations/${id}/extra`, { version, customerId });
const shown = async (who = dana): Promise<Extra[]> =>
  (await send('GET', `/customer/projects/${PROJECT}/extras`, undefined, 200, who.cookie))[
    'extras'
  ] as Extra[];
const answer = (
  extra: Extra,
  value: string,
  status = 200,
  who = dana,
  over: Record<string, unknown> = {},
) =>
  send(
    'POST',
    `/customer/extras/${extra.id}/answer`,
    { answer: value, version: extra.version, digest: extra.digest, ...over },
    status,
    who.cookie,
  );
const one = async (who = dana): Promise<Extra> => {
  const [extra] = await shown(who);
  if (extra === undefined) throw new Error('no extra is shown');
  return extra;
};

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  dana = await customer('Dana Homeowner (synthetic)');
  ({ id: quotation, rev: revision } = await sent());
});

describe('extra work the customer approves', () => {
  it('shows only the chosen customer the price, and never what it costs', async () => {
    expect(await shown()).toEqual([]);
    await mark(null);
    expect(await shown()).toEqual([]);
    await mark(dana.id, 1);
    const neighbour = await customer('Noor Neighbour (synthetic)');
    expect(await shown(neighbour)).toEqual([]);
    const extra = await one();
    expect(extra).toMatchObject({
      id: revision,
      number: 1,
      state: 'in-review',
      totals: { netCents: 30_000, grossCents: 36_300 },
      answer: null,
    });
    const text = JSON.stringify(extra);
    expect(text).not.toContain(String(COST));
    expect(text).not.toMatch(/cost|margin|kind/i);
    await answer(extra, 'approved', 404, neighbour);
    expect(await rows('SELECT * FROM quotation_answers')).toEqual([]);
  });

  it('records the version, the day and what was shown, and lets the lines be billed', async () => {
    await mark(dana.id);
    const extra = await one();
    const { extra: after } = (await answer(extra, 'approved')) as { extra: Extra };
    expect(after).toMatchObject({
      state: 'accepted',
      answer: { answer: 'approved', answeredOn: today },
    });
    // The same answer again, as a phone sends it after a lost reply.
    await answer(extra, 'approved');
    await answer(extra, 'refused', 409);
    expect(await rows('SELECT * FROM quotation_answers')).toMatchObject([
      {
        revision_id: revision,
        answer: 'approved',
        way: 'account',
        customer_id: dana.id,
        answered_on: today,
        shown_digest: extra.digest,
        recorded_by: null,
      },
    ]);
    const billable = (await send('GET', `/projects/${PROJECT}/billable`)) as {
      quotationLines: {
        id: string;
        extra: unknown;
        quotationRevision: number;
        taxCodeId: string;
      }[];
    };
    expect(billable.quotationLines).toMatchObject([{ extra: { approvedOn: today } }]);
    const [line] = billable.quotationLines;
    const invoice = crypto.randomUUID();
    await send(
      'POST',
      '/invoices',
      { id: invoice, projectId: PROJECT, billToName: 'Dana Homeowner (synthetic)' },
      201,
    );
    await send(
      'POST',
      `/invoices/${invoice}/lines`,
      {
        id: crypto.randomUUID(),
        version: 1,
        kind: 'fixed',
        quotationLineId: line?.id,
        quotationRevision: line?.quotationRevision,
        quantityThousandths: 2000,
        taxCodeId: line?.taxCodeId,
      },
      201,
    );
    expect(
      await rows("SELECT action, actor_user_id FROM audit_events WHERE action LIKE '%customer'"),
    ).toEqual([{ action: 'quotation-revision.approved-by-customer', actor_user_id: null }]);
  });

  it('refuses an answer to something else than what is stored', async () => {
    await mark(dana.id);
    const extra = await one();
    await answer(extra, 'approved', 409, dana, { digest: 'a'.repeat(64) });
    await answer(extra, 'approved', 409, dana, { version: 2 });
    await answer(extra, 'maybe', 422);
    // The office decided meanwhile.
    await send('PUT', `/quotation-revisions/${revision}/state`, { version: 3, state: 'rejected' });
    await answer(extra, 'approved', 404);
    expect(await rows('SELECT * FROM quotation_answers')).toEqual([]);
  });

  it('asks again for a new version, and keeps the refusal of the first', async () => {
    await mark(dana.id);
    await answer(await one(), 'refused');
    const next = crypto.randomUUID();
    await send(
      'POST',
      `/quotations/${quotation}/revisions`,
      { id: next, basedOnId: revision },
      201,
    );
    // A draft is the office's own.
    expect((await shown()).map((each) => each.number)).toEqual([1]);
    await send('PUT', `/quotation-revisions/${next}/state`, { version: 1, state: 'in-review' });
    expect((await shown()).map((each) => [each.number, each.state]).sort()).toEqual([
      [1, 'rejected'],
      [2, 'in-review'],
    ]);
  });

  it('records an approval on paper, corrects it, and never over the customer’s own answer', async () => {
    const paper = (body: Record<string, unknown>, status = 200) =>
      send('PUT', `/quotation-revisions/${revision}/approval`, body, status);
    const day = addDays(today, -3);
    await paper({ version: 3, answeredOn: day }, 409);
    await mark(null);
    await paper({ version: 3, answeredOn: addDays(today, 1) }, 422);
    await paper({ version: 2, answeredOn: day }, 409);
    const first = { version: 3, answeredOn: day, reference: 'Binder 4' };
    expect(await paper(first)).toMatchObject({
      answers: [{ way: 'paper', answer: 'approved', answeredOn: day, reference: 'Binder 4' }],
    });
    await paper(first);
    expect(await rows('SELECT state, version FROM quotation_revisions')).toEqual([
      { state: 'accepted', version: 4 },
    ]);
    await paper({ version: 4, answeredOn: today, reference: null });
    expect(await rows('SELECT answered_on, reference FROM quotation_answers')).toEqual([
      { answered_on: today, reference: null },
    ]);
    // The mark stays while an answer rests on it.
    await send('DELETE', `/quotations/${quotation}/extra`, undefined, 409);

    ({ id: quotation, rev: revision } = await sent('Second extra (synthetic)'));
    await mark(dana.id);
    await answer(await one(), 'approved');
    await paper({ version: 4, answeredOn: day }, 409);
  });

  it('orders more of a marked measure of an accepted quotation, and lists it there (BC59)', async () => {
    const [plan, rev, tax, marked, plain] = Array.from({ length: 5 }, () => crypto.randomUUID());
    await send('POST', '/tax-codes', { id: tax, label: 'Plan rate', rateBasisPoints: 2100 }, 201);
    await send(
      'POST',
      '/quotations',
      { id: plan, revisionId: rev, projectId: PROJECT, title: 'Roof (synthetic)' },
      201,
    );
    const line = (id: unknown, description: string, prevention: boolean) => ({
      id,
      kind: 'other',
      description,
      quantityThousandths: 1000,
      unit: 'day',
      unitPriceCents: 9000,
      unitCostCents: 7000,
      taxCodeId: tax,
      prevention,
    });
    await send('PUT', `/quotation-revisions/${String(rev)}`, {
      version: 1,
      safetyPlan: { requested: true, reference: null, parts: null, approach: null },
      lines: [line(marked, 'Edge protection', true), line(plain, 'Roofing', false)],
    });
    const link = (measureLineId: unknown, version: number, status = 200) =>
      send(
        'PUT',
        `/quotations/${quotation}/extra`,
        { customerId: null, measureLineId, version },
        status,
      );
    // Not while the version can still change.
    await link(marked, 0, 422);
    await send('PUT', `/quotation-revisions/${String(rev)}/state`, {
      version: 2,
      state: 'in-review',
    });
    await link(marked, 0, 422);
    await send('PUT', `/quotation-revisions/${String(rev)}/state`, {
      version: 3,
      state: 'accepted',
    });
    // Neither a line without the mark nor a measure of the quotation itself.
    await link(plain, 0, 422);
    await send(
      'PUT',
      `/quotations/${String(plan)}/extra`,
      { customerId: null, measureLineId: marked, version: 0 },
      422,
    );
    await link(marked, 0);
    expect(await send('GET', `/quotations/${quotation}/extra`)).toMatchObject({
      extra: { measureLineId: marked, version: 1 },
      measure: {
        lineId: marked,
        description: 'Edge protection',
        quotationId: plan,
        title: 'Roof (synthetic)',
      },
      ordered: [],
    });
    const ordered = async () => (await send('GET', `/quotations/${String(plan)}/extra`))['ordered'];
    expect(await ordered()).toEqual([
      {
        lineId: marked,
        quotationId: quotation,
        title: 'Extra window (synthetic)',
        state: 'in-review',
        netCents: 30_000,
      },
    ]);
    // Choosing the customer later leaves the measure; null takes it away.
    await mark(dana.id, 1);
    expect(await ordered()).toHaveLength(1);
    await link(null, 2);
    expect(await ordered()).toEqual([]);
  });

  it('names no measure of another project', async () => {
    const { id: projectId } = await send('POST', '/projects', { label: 'Other (synthetic)' }, 201);
    const [plan, rev, tax, marked] = Array.from({ length: 4 }, () => crypto.randomUUID());
    await send('POST', '/tax-codes', { id: tax, label: 'Other rate', rateBasisPoints: 600 }, 201);
    await send('POST', '/quotations', { id: plan, revisionId: rev, projectId, title: 'X' }, 201);
    await send('PUT', `/quotation-revisions/${String(rev)}`, {
      version: 1,
      safetyPlan: { requested: true, reference: null, parts: null, approach: null },
      lines: [
        {
          id: marked,
          kind: 'other',
          description: 'Scaffold',
          quantityThousandths: 1000,
          unit: 'day',
          unitPriceCents: 100,
          unitCostCents: 50,
          taxCodeId: tax,
          prevention: true,
        },
      ],
    });
    await send('PUT', `/quotation-revisions/${String(rev)}/state`, {
      version: 2,
      state: 'in-review',
    });
    await send('PUT', `/quotation-revisions/${String(rev)}/state`, {
      version: 3,
      state: 'accepted',
    });
    await send(
      'PUT',
      `/quotations/${quotation}/extra`,
      { customerId: null, measureLineId: marked, version: 0 },
      422,
    );
  });

  it('is for administrators, and names only a customer of the project', async () => {
    const outsider = await customer('Otto Outsider (synthetic)', false);
    await send(
      'PUT',
      `/quotations/${quotation}/extra`,
      { version: 0, customerId: outsider.id },
      422,
    );
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      const path = `/quotations/${quotation}/extra`;
      await send('GET', path, undefined, 403, cookie);
      await send('PUT', path, { version: 0, customerId: null }, 403, cookie);
      await send('DELETE', path, undefined, 403, cookie);
      await send('PUT', `/quotation-revisions/${revision}/approval`, {}, 403, cookie);
    }
    await call(`/api/v1/customer/projects/${PROJECT}/extras`, { cookie: admin }).then((r) => {
      expect(r.status).toBe(401);
    });
    await mark(dana.id);
    await send('PUT', `/quotations/${quotation}/extra`, { version: 0, customerId: null }, 409);
    await send('DELETE', `/quotations/${quotation}/extra`);
    expect(await shown()).toEqual([]);
  });

  it('shows nothing once the customer’s access ended', async () => {
    await mark(dana.id);
    const extra = await one();
    await env.DB.prepare('UPDATE customer_project_access SET starts_on = ?, ends_on = ?')
      .bind(addDays(today, -9), addDays(today, -1))
      .run();
    await answer(extra, 'approved', 404);
    await send('GET', `/customer/projects/${PROJECT}/extras`, undefined, 404, dana.cookie);
  });

  it('is in the export; an erased or deleted customer leaves the approval without a name', async () => {
    await mark(dana.id);
    await answer(await one(), 'approved');
    const { sections } = (await send('GET', `/customers/${dana.id}/export`)) as {
      sections: Record<string, unknown[]>;
    };
    expect(sections['extraAnswers']).toMatchObject([
      { version: 1, answer: 'approved', answeredOn: today },
    ]);
    expect(sections['extrasShown']).toHaveLength(1);
    await env.DB.prepare("UPDATE customers SET state = 'deactivated', deactivated_at = ?")
      .bind('2001-01-01T00:00:00.000Z')
      .run();
    await send('POST', `/customers/${dana.id}/erase`, {
      confirmName: 'Dana Homeowner (synthetic)',
    });
    const answers = async () => (await send('GET', `/quotations/${quotation}/extra`))['answers'];
    expect(await answers()).toMatchObject([
      {
        answer: 'approved',
        customerName: expect.stringMatching(/^Former customer \d+$/) as string,
      },
    ]);
    const { version } = await send('GET', '/retention-policy');
    await send('PUT', '/retention-policy', { endedRecordYears: 5, version });
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(await rows('SELECT id FROM customers')).toEqual([]);
    expect(await answers()).toMatchObject([
      { answer: 'approved', answeredOn: today, customerName: null },
    ]);
  });
});

describe('the signed copy of a quotation (BC69, ADR 0067)', () => {
  const TEXT = '%PDF-1.7 signed by Dana Homeowner (synthetic)';
  const KEYED: EnvOverrides = {
    OFFICIAL_ID_KEY: btoa(
      String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)),
    ),
  };
  const file = (id: string, rev = revision): string => `/quotation-revisions/${rev}/files/${id}`;
  const raw = (method: string, path: string, cookie = admin): Promise<Response> =>
    Promise.resolve(
      worker.fetch(
        new Request(`${ORIGIN}/api/v1${path}`, {
          method,
          headers: { cookie, 'content-type': 'application/pdf', 'sec-fetch-site': 'same-origin' },
          ...(method === 'PUT' ? { body: new TextEncoder().encode(TEXT) } : {}),
        }),
        workerEnv(KEYED),
      ),
    );
  const add = async (rev = revision): Promise<string> => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', file(id, rev))).status).toBe(201);
    return id;
  };
  const list = async (rev = revision) =>
    (await json<{ files: unknown[] }>(await raw('GET', `/quotation-revisions/${rev}/files`))).files;
  const nightly = () =>
    worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(KEYED),
    );
  const left = async (): Promise<number[]> => [
    (await rows('SELECT id FROM quotation_signed_copies')).length,
    (await env.FILES.list()).objects.length,
  ];
  const keepYears = async (): Promise<void> => {
    const { version } = await send('GET', '/retention-policy');
    await send('PUT', '/retention-policy', { endedRecordYears: 1, version });
  };

  beforeEach(async () => {
    for (const { key } of (await env.FILES.list()).objects) await env.FILES.delete(key);
  });

  it('is kept sealed with its own version, downloaded and removed', async () => {
    const other = await sent('Another one (synthetic)');
    const id = await add();
    await add(other.rev);
    expect(await list()).toEqual([
      expect.objectContaining({ id, revisionId: revision, contentType: 'application/pdf' }),
    ]);
    for (const { key } of (await env.FILES.list()).objects)
      expect(await (await env.FILES.get(key))?.text()).not.toContain('Dana');
    const read = await raw('GET', file(id));
    expect(read.headers.get('content-disposition')).toMatch(/^attachment; filename="signed/);
    expect(await read.text()).toBe(TEXT);
    expect((await raw('GET', file(id, other.rev))).status).toBe(404);
    expect((await raw('DELETE', file(id))).status).toBe(200);
    expect([await list(), await left()]).toEqual([[], [1, 1]]);
    expect(
      await rows(
        `SELECT action, metadata FROM audit_events WHERE resource_id = '${revision}'
           AND action LIKE '%signed-copy%' ORDER BY action`,
      ),
    ).toEqual(
      ['added', 'removed'].map((change) => ({
        action: `quotation-revision.signed-copy-${change}`,
        metadata: JSON.stringify({ fileId: id }),
      })),
    );
  });

  it('takes none for a draft, and is for administrators only', async () => {
    const [id, draft] = [crypto.randomUUID(), crypto.randomUUID()];
    await send(
      'POST',
      '/quotations',
      { id, revisionId: draft, projectId: PROJECT, title: 'D' },
      201,
    );
    expect((await raw('PUT', file(crypto.randomUUID(), draft))).status).toBe(404);
    const stored = await add();
    for (const role of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(role);
      const path = `/quotation-revisions/${revision}/files`;
      expect((await raw('GET', path, cookie)).status).toBe(403);
      expect((await raw('GET', file(stored), cookie)).status).toBe(403);
      expect((await raw('PUT', file(crypto.randomUUID()), cookie)).status).toBe(403);
      expect((await raw('DELETE', file(stored), cookie)).status).toBe(403);
    }
    expect((await raw('GET', file(stored), dana.cookie)).status).toBe(401);
  });

  it('is named in the customer’s export and goes when they are erased', async () => {
    const id = await add();
    await nightly();
    expect(await left()).toEqual([1, 1]);
    const { sections } = (await send('GET', `/customers/${dana.id}/export`)) as {
      sections: Record<string, unknown[]>;
    };
    expect(sections['signedQuotations']).toMatchObject([{ version: 1, sizeBytes: TEXT.length }]);
    await env.DB.prepare("UPDATE customers SET state = 'deactivated', deactivated_at = ?")
      .bind(new Date().toISOString())
      .run();
    await send('POST', `/customers/${dana.id}/erase`, {
      confirmName: 'Dana Homeowner (synthetic)',
    });
    expect((await raw('GET', file(id))).status).toBe(404);
    await nightly();
    expect(await left()).toEqual([0, 0]);
  });

  it.each([
    [
      'its customer was deactivated',
      "UPDATE customers SET state = 'deactivated', deactivated_at = '2001-01-01T00:00:00.000Z'",
    ],
    [
      'its project was archived',
      "UPDATE projects SET state = 'archived', updated_at = '2001-01-01T00:00:00.000Z'",
    ],
  ])('goes once %s longer ago than the period of ended records', async (_, change) => {
    await add();
    await env.DB.prepare(change).run();
    await nightly();
    expect(await left()).toEqual([1, 1]);
    await keepYears();
    await nightly();
    await nightly();
    expect(await left()).toEqual([0, 0]);
  });
});
