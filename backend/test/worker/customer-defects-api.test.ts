import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';
import type { EnvOverrides } from '../support/api';

// BC64, ADR 0193: a customer reports a defect from their own area, which opens a complaint file.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const DEFECTS = `/customer/projects/${PROJECT}/defects`;
const today = localDateIn(new Date(), 'Europe/Brussels');
interface Customer {
  readonly id: string;
  readonly cookie: string;
}
interface Listing {
  enabled: boolean;
  sites: { id: string; label: string }[];
  reports: Record<string, unknown>[];
}

let admin = '';
let dana: Customer;
let site = '';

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
const list = async (who: Customer): Promise<Listing> =>
  (await send('GET', DEFECTS, undefined, 200, who.cookie)) as unknown as Listing;
const report = (
  body: Record<string, unknown>,
  status = 201,
  who = dana,
): Promise<Record<string, unknown>> => send('POST', DEFECTS, body, status, who.cookie);
const aReport = (note = 'Water under the kitchen sink (synthetic)'): Record<string, unknown> => ({
  id: crypto.randomUUID(),
  worksiteId: site,
  note,
});

async function choose(values: Record<string, unknown>): Promise<void> {
  await send('PUT', '/company-choices', {
    ...(await send('GET', '/company-choices')),
    ...values,
  });
}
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
interface OfficeFile extends Record<string, unknown> {
  id: string;
  version: number;
}
const files = async (): Promise<OfficeFile[]> =>
  ((await send('GET', '/after-sales')) as unknown as { files: OfficeFile[] }).files;

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  dana = await customer('Dana Demo');
  await choose({ afterSales: true, customerDefects: true });
  site = (await list(dana)).sites[0]?.id ?? '';
  expect(site).not.toBe('');
});

describe('a defect reported by a customer (BC64, ADR 0193)', () => {
  it('opens a complaint file, and shows the customer only their own words and how far it is', async () => {
    const mine = aReport();
    expect(await report(mine)).toMatchObject({
      replayed: false,
      report: { note: mine['note'], reportedOn: today, progress: 'received' },
    });
    expect(await report(mine, 200)).toMatchObject({ replayed: true });
    await report({ ...mine, note: 'Something else' }, 409);

    const [file] = await files();
    expect(file).toMatchObject({
      id: mine['id'],
      worksiteId: site,
      description: mine['note'],
      reportedBy: null,
      customerName: 'Dana Demo',
      basis: 'undecided',
      state: 'new',
    });
    if (file === undefined) throw new Error('no file');
    await send('PUT', `/after-sales/${file.id}`, {
      ...file,
      description: 'Internal: the plumber forgot the seal',
      state: 'refused',
      refusal: 'Internal reason',
      closedOn: today,
    });
    const shown = await list(dana);
    expect(shown.reports).toMatchObject([{ note: mine['note'], progress: 'not-taken-on' }]);
    expect(JSON.stringify(shown)).not.toContain('nternal');
  });

  it('is off unless both choices are on', async () => {
    await choose({ customerDefects: false });
    expect(await list(dana)).toEqual({ enabled: false, sites: [], reports: [] });
    expect(await report(aReport(), 409)).toMatchObject({ reason: 'switched-off' });
    await choose({ customerDefects: true, afterSales: false });
    expect(await list(dana)).toMatchObject({ enabled: false });
    expect(await report(aReport(), 409)).toMatchObject({ reason: 'switched-off' });
  });

  it('refuses another project, an unknown site, an empty text and a member', async () => {
    const stranger = await customer('Sam Demo', false);
    await send('GET', DEFECTS, undefined, 404, stranger.cookie);
    await report(aReport(), 404, stranger);
    await report({ ...aReport(), worksiteId: crypto.randomUUID() }, 422);
    await report(aReport('  '), 422);
    await send('GET', DEFECTS, undefined, 401, admin);
    expect(await files()).toEqual([]);
  });

  it('keeps one customer’s reports from another, also with the same id', async () => {
    const mine = aReport();
    await report(mine);
    const other = await customer('Sam Demo');
    expect((await list(other)).reports).toEqual([]);
    expect(await report(mine, 409, other)).toMatchObject({ reason: 'mutation-reused' });
  });

  it('stops at ten that the office has not closed', async () => {
    for (let i = 0; i < 10; i += 1) await report(aReport(`Defect ${String(i)}`));
    expect(await report(aReport(), 409)).toMatchObject({ reason: 'too-many-reports' });
  });

  it('goes with the file, is exported, and is deleted when the customer is erased', async () => {
    const [first, second] = [aReport('First'), aReport('Second')];
    await report(first);
    await report(second);
    await send('DELETE', `/after-sales/${String(first['id'])}`);
    expect((await list(dana)).reports).toHaveLength(1);

    const exported = (await send('GET', `/customers/${dana.id}/export`)) as unknown as {
      sections: { defectReports: unknown[] };
    };
    expect(exported.sections.defectReports).toMatchObject([{ note: 'Second' }]);

    const { customers } = (await send('GET', '/customers')) as unknown as {
      customers: { id: string; version: number }[];
    };
    const version = customers.find((each) => each.id === dana.id)?.version;
    await send('POST', `/customers/${dana.id}/deactivate`, { expectedVersion: version });
    await send('POST', `/customers/${dana.id}/erase`, { confirmName: 'Dana Demo' });
    const left = await env.DB.prepare('SELECT count(*) AS n FROM customer_defect_reports').first();
    expect(left).toEqual({ n: 0 });
    // The complaint itself stays with the office, without a name.
    expect(await files()).toMatchObject([{ id: second['id'], customerName: null }]);
  });
});

describe('photos a customer adds to their report (BC64, ADR 0193 amendment)', () => {
  const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
  const KEYED: EnvOverrides = { OFFICIAL_ID_KEY: KEY };
  const jpeg = (fill = 1): Uint8Array =>
    new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(fill)]);
  const raw = (
    method: string,
    path: string,
    { cookie = dana.cookie, overrides = KEYED, bytes = jpeg() } = {},
  ): Promise<Response> =>
    Promise.resolve(
      worker.fetch(
        new Request(`${ORIGIN}/api/v1${path}`, {
          method,
          headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
          ...(method === 'PUT' ? { body: bytes } : {}),
        }),
        workerEnv(overrides),
      ),
    );
  const photo = (file: string, id: string = crypto.randomUUID()): string =>
    `${DEFECTS}/${file}/photos/${id}`;
  const answer = async (response: Response): Promise<unknown[]> => [
    response.status,
    (await json<{ reason?: string }>(response)).reason,
  ];
  const counts = async (overrides = KEYED): Promise<unknown[]> => {
    const { reports } = await json<Listing>(await raw('GET', DEFECTS, { overrides }));
    return reports.map(({ photos, photosLeft }) => [photos, photosLeft]);
  };
  const objects = async (): Promise<string[]> =>
    (await env.FILES.list()).objects.map(({ key }) => key);
  const nightly = (): Promise<void> =>
    worker.scheduled(
      { cron: '17 2 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(KEYED),
    );
  let mine = '';

  beforeEach(async () => {
    for (const key of await objects()) await env.FILES.delete(key);
    await choose({ customerDefectPhotos: true });
    const body = aReport();
    mine = String(body['id']);
    await report(body);
  });

  it('are stored sealed once, and only the office opens them', async () => {
    const id = crypto.randomUUID();
    expect((await raw('PUT', photo(mine, id))).status).toBe(201);
    expect((await raw('PUT', photo(mine, id))).status).toBe(200);
    expect(await answer(await raw('PUT', photo(mine, id), { bytes: jpeg(2) }))).toEqual([
      409,
      'mutation-reused',
    ]);
    expect(await counts()).toEqual([[1, 4]]);

    const [key = ''] = await objects();
    const stored = new Uint8Array((await (await env.FILES.get(key))?.arrayBuffer()) ?? []);
    expect(stored.length).toBeGreaterThan(jpeg().length);
    expect([...stored.slice(0, 4)]).not.toEqual([...jpeg().slice(0, 4)]);

    const office = `/after-sales/${mine}/photos/${id}`;
    const read = await raw('GET', office, { cookie: admin });
    expect([read.status, read.headers.get('content-type')]).toEqual([200, 'image/jpeg']);
    expect(new Uint8Array(await read.arrayBuffer())).toEqual(jpeg());
    expect((await raw('GET', office)).status).toBe(401);
    expect((await raw('GET', office, { cookie: admin, overrides: {} })).status).toBe(503);
    // The office's own photo of the same complaint stays as it was, and needs no key.
    const own = `/after-sales/${mine}/photos/${crypto.randomUUID()}`;
    expect((await raw('PUT', own, { cookie: admin, overrides: {} })).status).toBe(201);
    expect((await raw('GET', own, { cookie: admin, overrides: {} })).status).toBe(200);
    const [file] = await files();
    expect(file?.['photos']).toMatchObject([{ id, byCustomer: true }, { byCustomer: false }]);

    const { results } = await env.DB.prepare(
      "SELECT actor_user_id, action FROM audit_events WHERE action LIKE '%photo-added%' ORDER BY rowid",
    ).all();
    expect(results).toMatchObject([
      { actor_user_id: null, action: 'after-sales-file.photo-added-by-customer' },
      { action: 'after-sales-file.photo-added' },
    ]);
  });

  it('are refused while the choice is off, without the key, over five and once closed', async () => {
    expect(await answer(await raw('PUT', photo(mine), { overrides: {} }))).toEqual([
      503,
      'personal-data-key-missing',
    ]);
    expect(await counts({})).toEqual([[0, 0]]);
    await choose({ customerDefectPhotos: false });
    expect(await answer(await raw('PUT', photo(mine)))).toEqual([409, 'switched-off']);
    expect(await counts()).toEqual([[0, 0]]);
    await choose({ customerDefectPhotos: true });

    expect(
      (await raw('PUT', photo(mine), { bytes: new TextEncoder().encode('<svg>') })).status,
    ).toBe(422);
    const last = crypto.randomUUID();
    for (const id of [1, 2, 3, 4].map(() => crypto.randomUUID()).concat(last))
      expect((await raw('PUT', photo(mine, id))).status).toBe(201);
    expect(await answer(await raw('PUT', photo(mine)))).toEqual([409, 'too-many-photos']);
    expect((await raw('PUT', photo(mine, last))).status).toBe(200);
    expect(await counts()).toEqual([[5, 0]]);

    const second = aReport('Second');
    await report(second);
    const file = (await files()).find(({ id }) => id === second['id']);
    if (file === undefined) throw new Error('no file');
    await send('PUT', `/after-sales/${file.id}`, { ...file, state: 'done', closedOn: today });
    expect(await answer(await raw('PUT', photo(file.id)))).toEqual([409, 'closed']);
  });

  it('are only for the customer’s own report', async () => {
    const other = await customer('Sam Demo');
    expect((await raw('PUT', photo(mine), { cookie: other.cookie })).status).toBe(404);
    expect((await raw('PUT', photo(crypto.randomUUID()))).status).toBe(404);
    expect((await raw('PUT', photo(mine), { cookie: admin })).status).toBe(401);
    expect(await objects()).toEqual([]);
  });

  it('go with the complaint, and in the night after the customer is erased', async () => {
    const gone = aReport('Second');
    await report(gone);
    await raw('PUT', photo(String(gone['id'])));
    await send('DELETE', `/after-sales/${String(gone['id'])}`);
    expect(await objects()).toEqual([]);

    await raw('PUT', photo(mine));
    await raw('PUT', `/after-sales/${mine}/photos/${crypto.randomUUID()}`, { cookie: admin });
    await nightly();
    expect(await objects()).toHaveLength(2);
    const exported = (await send('GET', `/customers/${dana.id}/export`)) as unknown as {
      sections: { defectReports: unknown[] };
    };
    expect(exported.sections.defectReports).toMatchObject([{ id: mine, photos: 1 }]);
    const { customers } = (await send('GET', '/customers')) as unknown as {
      customers: { id: string; version: number }[];
    };
    const version = customers.find((each) => each.id === dana.id)?.version;
    await send('POST', `/customers/${dana.id}/deactivate`, { expectedVersion: version });
    await send('POST', `/customers/${dana.id}/erase`, { confirmName: 'Dana Demo' });
    await nightly();
    // The office's own photo stays with the complaint.
    expect(await objects()).toHaveLength(1);
    expect((await files())[0]?.['photos']).toMatchObject([{ byCustomer: false }]);
  });
});
