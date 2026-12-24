import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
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

// BC16, ADR 0167: the permit itself as a sealed PDF, and the choice for the signal person's list.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const KEYED: EnvOverrides = { OFFICIAL_ID_KEY: KEY };
const TEXT = '%PDF-1.7 synthetic permit for Alex Example';
const PDF = new TextEncoder().encode(TEXT);
const today = localDateIn(new Date(), 'Europe/Brussels');

interface Permit {
  id: string;
  hasFile: boolean;
  version: number;
}

let admin = '';
let supervisor = '';
let employee = '';
beforeEach(async () => {
  await resetDatabase();
  for (const { key } of (await env.FILES.list()).objects) await env.FILES.delete(key);
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

const file = (
  method: string,
  id: string,
  cookie = admin,
  overrides: EnvOverrides = KEYED,
  bytes: Uint8Array = PDF,
): Promise<Response> =>
  Promise.resolve(
    worker.fetch(
      new Request(`${ORIGIN}/api/v1/site-permits/${id}/file`, {
        method,
        headers: { cookie, 'content-type': 'application/pdf', 'sec-fetch-site': 'same-origin' },
        ...(method === 'PUT' ? { body: bytes } : {}),
      }),
      workerEnv(overrides),
    ),
  );
const reasonOf = async (response: Response): Promise<unknown[]> => {
  const problem = await json<{ reason?: string }>(response);
  return [response.status, problem.reason];
};
async function add(worksiteId = HARBOUR, validUntil = addDays(today, 10)): Promise<Permit> {
  const response = await call('/api/v1/site-permits', {
    method: 'POST',
    cookie: admin,
    body: {
      id: crypto.randomUUID(),
      worksiteId,
      kind: 'container',
      validFrom: addDays(validUntil, -30),
      validUntil,
    },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ permit: Permit }>(response)).permit;
}
const listed = async (worksiteId = HARBOUR): Promise<Permit[]> =>
  (
    await json<{ permits: Permit[] }>(
      await call(`/api/v1/site-permits?worksiteId=${worksiteId}`, { cookie: admin }),
    )
  ).permits;
const keys = async (): Promise<string[]> => (await env.FILES.list()).objects.map(({ key }) => key);
const nightly = (): Promise<void> =>
  worker.scheduled(
    { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
    workerEnv(),
  );

describe('the file of a permit', () => {
  it('is stored sealed, replaced under the same key, and opened by the office and the supervisor', async () => {
    const permit = await add();
    expect(permit.hasFile).toBe(false);
    expect((await file('GET', permit.id)).status).toBe(404);
    const stored = await file('PUT', permit.id);
    expect(stored.status, await stored.clone().text()).toBe(200);
    expect(await json(stored)).toMatchObject({ id: permit.id, hasFile: true, version: 1 });
    const [key = ''] = await keys();
    expect(key).toMatch(/^permit-files\//);
    // Neither the bucket nor the database holds the text in clear.
    const raw = new Uint8Array((await (await env.FILES.get(key))?.arrayBuffer()) ?? []);
    expect(raw.length).toBeGreaterThan(0);
    expect(new TextDecoder().decode(raw)).not.toContain('Alex');
    for (const reader of [admin, supervisor]) {
      const read = await file('GET', permit.id, reader);
      expect(read.headers.get('content-disposition')).toContain('attachment');
      expect(read.headers.get('cache-control')).toContain('no-store');
      expect(await read.text()).toBe(TEXT);
    }
    const next = new TextEncoder().encode('%PDF-1.7 extended');
    expect((await file('PUT', permit.id, admin, KEYED, next)).status).toBe(200);
    expect(await keys()).toEqual([key]);
    expect(await (await file('GET', permit.id)).text()).toBe('%PDF-1.7 extended');
    // An extension keeps the file, and the audit says only that a file was stored.
    const extended = await call(`/api/v1/site-permits/${permit.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { validUntil: addDays(today, 40), version: 1 },
    });
    expect(await json(extended)).toMatchObject({ hasFile: true, version: 2 });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'site-permit.file-stored'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(2);
    expect(audit.results[0]?.metadata).not.toContain('permit-files');
  });

  it('is closed to the crew, to other sites and to anyone but the office for changes', async () => {
    const [here, elsewhere] = [await add(), await add(YARD)];
    for (const { id } of [here, elsewhere]) expect((await file('PUT', id)).status).toBe(200);
    expect((await file('GET', elsewhere.id, supervisor)).status).toBe(404);
    expect((await file('GET', elsewhere.id, employee)).status).toBeGreaterThanOrEqual(403);
    expect((await file('GET', here.id, employee)).status).toBeGreaterThanOrEqual(403);
    for (const method of ['PUT', 'DELETE'])
      for (const cookie of [supervisor, employee])
        expect((await file(method, here.id, cookie)).status).toBe(403);
    expect((await file('GET', here.id, '')).status).toBe(401);
    // The crew's own view never says that there is a file.
    const crew = await call('/api/v1/me/site-permits', { cookie: employee });
    expect(await crew.text()).not.toContain('hasFile');
  });

  it('refuses what is no PDF or too large, and stores nothing without a key', async () => {
    const { id } = await add();
    const text = new TextEncoder().encode('hello');
    expect(await reasonOf(await file('PUT', id, admin, KEYED, text))).toEqual([422, 'type']);
    expect(await reasonOf(await file('PUT', id, admin, KEYED, new Uint8Array()))).toEqual([
      422,
      'size',
    ]);
    const large = new Uint8Array(5 * 1024 * 1024 + 1);
    expect((await file('PUT', id, admin, KEYED, large)).status).toBe(413);
    expect(await reasonOf(await file('PUT', id, admin, {}))).toEqual([
      503,
      'personal-data-key-missing',
    ]);
    expect(await keys()).toEqual([]);
    expect((await listed())[0]?.hasFile).toBe(false);
  });

  it('says that a file does not open with another key, and still deletes it', async () => {
    const { id } = await add();
    await file('PUT', id);
    const other: EnvOverrides = { OFFICIAL_ID_KEY: btoa('x'.repeat(32)) };
    expect(await reasonOf(await file('GET', id, admin, other))).toEqual([
      503,
      'personal-data-unreadable',
    ]);
    const removed = await file('DELETE', id, admin, {});
    expect(await json(removed)).toMatchObject({ id, hasFile: false });
    expect(await keys()).toEqual([]);
    expect((await file('DELETE', id, admin, {})).status).toBe(404);
    expect(await listed()).toHaveLength(1);
  });

  it('goes with its permit, and a stale version leaves both', async () => {
    const { id } = await add();
    await file('PUT', id);
    const remove = (version: number) =>
      call(`/api/v1/site-permits/${id}`, { method: 'DELETE', cookie: admin, body: { version } });
    expect((await remove(7)).status).toBe(409);
    expect(await keys()).toHaveLength(1);
    expect((await remove(1)).status).toBe(200);
    expect(await keys()).toEqual([]);
  });

  it('goes by night five years after the last day, and with a set period together with its permit', async () => {
    const old = await add(HARBOUR, addDays(yearsBefore(today, 5), -1));
    const recent = await add(HARBOUR, yearsBefore(today, 5));
    for (const { id } of [old, recent]) expect((await file('PUT', id)).status).toBe(200);
    await nightly();
    expect((await listed()).map(({ id, hasFile }) => [id, hasFile]).sort()).toEqual(
      [
        [old.id, false],
        [recent.id, true],
      ].sort(),
    );
    expect(await keys()).toHaveLength(1);

    const policy = await json(await call('/api/v1/retention-policy', { cookie: admin }));
    await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { ...policy, endedRecordYears: 1 },
    });
    await nightly();
    await nightly();
    expect(await keys()).toEqual([]);
    expect(await listed()).toEqual([]);
  });
});

describe("the signal person's checklist", () => {
  it('is offered to the crew and on the site only once the company chose it', async () => {
    await add();
    const offered = async (path: string, cookie: string) =>
      (await json<{ signalChecklist?: boolean }>(await call(`/api/v1${path}`, { cookie })))
        .signalChecklist;
    expect(await offered('/me/site-permits', employee)).toBe(false);
    expect(await offered(`/site-permits?worksiteId=${HARBOUR}`, admin)).toBe(false);
    expect(await offered('/site-permits', admin)).toBeUndefined();
    const current = await json(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, signalChecklist: true },
    });
    expect(saved.status).toBe(200);
    expect(await offered('/me/site-permits', supervisor)).toBe(true);
    expect(await offered(`/site-permits?worksiteId=${HARBOUR}`, supervisor)).toBe(true);
  });
});
