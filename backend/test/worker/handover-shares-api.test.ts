import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC40 and BC18, ADR 0164: the handover file shared with the project's customers, by version.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const today = localDateIn(new Date(), 'Europe/Brussels');
let admin = '';
let dana = { id: '', cookie: '' };

const send = async (
  method: 'GET' | 'POST' | 'PUT',
  path: string,
  body?: unknown,
  status = 200,
  cookie = admin,
): Promise<Record<string, unknown>> => {
  const response = await call(`/api/v1${path}`, { method, cookie, body });
  expect(response.status, `${method} ${path}: ${await response.clone().text()}`).toBe(status);
  return json(response);
};
const rows = async (sql: string): Promise<Record<string, unknown>[]> =>
  (await env.DB.prepare(sql).all()).results;

async function customer(name: string, projectId: string | null): Promise<typeof dana> {
  const id = crypto.randomUUID();
  await send('POST', '/customers', { id, displayName: name, email: 'c@example.invalid' }, 201);
  if (projectId !== null)
    await send(
      'POST',
      `/customers/${id}/projects`,
      { id: crypto.randomUUID(), projectId, startsOn: today, endsOn: null },
      201,
    );
  const signedIn = await call('/api/v1/dev/customer-sign-in', {
    method: 'POST',
    body: { customerId: id },
  });
  return { id, cookie: (signedIn.headers.get('set-cookie') ?? '').split(';')[0] ?? '' };
}

const line = (state = 'not-recorded', over: Record<string, unknown> = {}) => ({
  section: 'certificates',
  key: 'electrical',
  name: 'electrical',
  state,
  detail: '',
  ...over,
});
const file = (lines: unknown[] = [line()], sections: unknown[] = ['certificates']) => ({
  id: crypto.randomUUID(),
  sections,
  lines,
});
const share = (body: unknown, status = 201) =>
  send('POST', `/projects/${PROJECT}/handover-shares`, body, status);
const read = (who = dana, status = 200, project = PROJECT) =>
  send('GET', `/customer/projects/${project}/handover`, undefined, status, who.cookie);
const receive = (id: string, status = 200, who = dana) =>
  send('POST', `/customer/handovers/${id}/received`, {}, status, who.cookie);

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  dana = await customer('Dana Homeowner (synthetic)', PROJECT);
});

describe('the handover file shared with the customer', () => {
  it('shows the newest version with the one before it, and withdraws at once', async () => {
    expect(await read()).toEqual({ handover: null, previous: null });
    const first = file();
    expect(await share(first)).toMatchObject({ number: 1, lineCount: 1, withdrawnAt: null });
    // The same request again; another under its id.
    await share(first, 200);
    await share({ ...first, lines: [line('present')] }, 409);
    const second = file([line('present', { detail: 'EL-1' })]);
    expect(await share(second)).toMatchObject({ number: 2 });
    expect(await read()).toMatchObject({
      handover: { id: second.id, number: 2, lines: second.lines, receivedAt: null },
      previous: { number: 1, lines: first.lines },
    });
    const withdrawn = await send('POST', `/handover-shares/${second.id}/withdraw`, {});
    expect(withdrawn['withdrawnAt']).not.toBeNull();
    expect(await send('POST', `/handover-shares/${second.id}/withdraw`, {})).toEqual(withdrawn);
    expect(await read()).toMatchObject({ handover: { number: 1 }, previous: null });
    await receive(second.id, 404);
    // Its lines are gone, so a name shared by mistake is too.
    expect(
      (
        await env.DB.prepare('SELECT lines, line_count FROM handover_shares WHERE id = ?')
          .bind(second.id)
          .all()
      ).results,
    ).toEqual([{ lines: '[]', line_count: 1 }]);
    // A withdrawn number is never used again.
    expect(await share(file())).toMatchObject({ number: 3 });
  });

  it('keeps once that a customer received the version shown', async () => {
    const [first, second] = [file(), file([line('present')])];
    await share(first);
    const { receivedAt } = await receive(first.id);
    expect(await receive(first.id)).toEqual({ receivedAt });
    await share(second);
    expect(await read()).toMatchObject({ handover: { number: 2, receivedAt: null } });
    const noor = await customer('Noor Owner (synthetic)', PROJECT);
    await receive(first.id, 409, noor);
    expect(await send('GET', `/projects/${PROJECT}/handover-shares`)).toMatchObject({
      shares: [{ number: 2 }, { number: 1 }],
      receipts: [{ shareId: first.id, customerName: 'Dana Homeowner (synthetic)', receivedAt }],
    });
    expect(
      await rows("SELECT action, metadata FROM audit_events WHERE action LIKE '%.received'"),
    ).toEqual([
      {
        action: 'handover-share.received',
        metadata: JSON.stringify({ projectId: PROJECT, number: 1, customerId: dana.id }),
      },
    ]);
  });

  it('refuses what is not a dossier line', async () => {
    for (const body of [
      file([]),
      file([line()], []),
      file([line()], ['certificates', 'wages']),
      file([line()], ['work']),
      file([line(), line()]),
      file([line('present', { name: '' })]),
      file([line('present', { detail: 7 })]),
      file(Array.from({ length: 2001 }, (_, i) => line('present', { key: String(i) }))),
      { ...file(), id: 'x' },
    ])
      await share(body, 422);
    expect(await rows('SELECT id FROM handover_shares')).toEqual([]);
  });

  it('stores a full file of 2,000 lines', async () => {
    const lines = Array.from({ length: 2000 }, (_, i) =>
      line('present', { key: String(i), name: 'n'.repeat(300) }),
    );
    expect(await share(file(lines))).toMatchObject({ lineCount: 2000 });
    expect(((await read())['handover'] as { lines: unknown[] }).lines).toHaveLength(2000);
  });

  it('keeps projects and roles apart', async () => {
    const body = file();
    await share(body);
    const other = crypto.randomUUID();
    const at = '2026-01-01T00:00:00.000Z';
    await env.DB.prepare(
      "INSERT INTO projects (id, label, created_at, updated_at) VALUES (?, 'Other (demo)', ?, ?)",
    )
      .bind(other, at, at)
      .run();
    const noor = await customer('Noor Elsewhere (synthetic)', other);
    await read(noor, 404);
    expect(await read(noor, 200, other)).toEqual({ handover: null, previous: null });
    await receive(body.id, 404, noor);
    await read({ id: '', cookie: admin }, 401);
    for (const who of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(who);
      const path = `/projects/${PROJECT}/handover-shares`;
      await send('GET', path, undefined, 403, cookie);
      await send('POST', path, file(), 403, cookie);
      await send('POST', `/handover-shares/${body.id}/withdraw`, {}, 403, cookie);
    }
  });

  it('exports a receipt, and deletes it with the customer and the file with the project', async () => {
    const other = crypto.randomUUID();
    const old = '2001-01-01T00:00:00.000Z';
    await env.DB.prepare(
      "INSERT INTO projects (id, label, created_at, updated_at) VALUES (?, 'Old (demo)', ?, ?)",
    )
      .bind(other, old, old)
      .run();
    const noor = await customer('Noor Elsewhere (synthetic)', other);
    const body = file();
    await send('POST', `/projects/${other}/handover-shares`, body, 201);
    await receive(body.id, 200, noor);
    const { sections } = (await send('GET', `/customers/${noor.id}/export`)) as {
      sections: Record<string, unknown[]>;
    };
    expect(sections['handoverReceipts']).toMatchObject([{ project: 'Old (demo)', version: 1 }]);
    await env.DB.batch([
      env.DB.prepare(
        "UPDATE customers SET state = 'deactivated', deactivated_at = ? WHERE id = ?",
      ).bind(old, noor.id),
      env.DB.prepare("UPDATE projects SET state = 'archived' WHERE id = ?").bind(other),
    ]);
    await send('POST', `/projects/${other}/handover-shares`, file(), 409);
    const { version } = await send('GET', '/retention-policy');
    await send('PUT', '/retention-policy', { endedRecordYears: 5, version });
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(await rows('SELECT * FROM handover_receipts')).toEqual([]);
    expect(await rows('SELECT id FROM handover_shares')).toEqual([]);
    expect(await rows(`SELECT id FROM customers WHERE id = '${noor.id}'`)).toEqual([]);
    expect(await rows(`SELECT id FROM projects WHERE id = '${other}'`)).toEqual([]);
  });
});
