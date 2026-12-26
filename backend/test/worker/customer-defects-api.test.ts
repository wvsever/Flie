import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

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
