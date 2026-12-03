import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC14 first slice, ADR 0036: expense receipts by photo, decided by a site's supervisor.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
/** A supervisor of the yard only, and an employee on the yard only. */
const ALEX = {
  user: 'c1d2e3f4-0000-4000-8000-0000000000a1',
  worker: 'c1d2e3f4-0000-4000-8000-0000000000b1',
};
const LEE = {
  user: 'c1d2e3f4-0000-4000-8000-0000000000a2',
  worker: 'c1d2e3f4-0000-4000-8000-0000000000b2',
};
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const DAY = 86_400_000;

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

async function addPerson(
  person: { user: string; worker: string },
  name: string,
  role: 'supervisor' | 'employee',
  siteRole: 'supervisor' | 'crew',
): Promise<void> {
  const at = '2026-01-05T08:00:00Z';
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, ?, ?, 'active', ?, ?)",
    ).bind(person.user, name, role, at, at),
    env.DB.prepare(
      'INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
    ).bind(person.worker, name, person.user, at, at),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), person.worker, EMPLOYER, at, at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, ?, '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), person.worker, YARD, siteRole, at, at),
  ]);
}

interface Receipt {
  id: string;
  worksiteId: string;
  worksiteLabel: string;
  projectId: string | null;
  projectLabel: string | null;
  workOrderId: string | null;
  spentOn: string;
  amountCents: number;
  category: string;
  note: string | null;
  hasImage: boolean;
  state: string;
  decisionReason: string | null;
  decidedByName: string | null;
  version: number;
  submitterName: string;
  workerId: string | null;
  mine: boolean;
}
interface Outcome {
  receipt: Receipt;
  replayed: boolean;
}

function form(
  fields: Record<string, unknown>,
  image: Uint8Array | null = JPEG,
  type = 'image/jpeg',
): FormData {
  const data = new FormData();
  data.set(
    'receipt',
    JSON.stringify({
      worksiteId: HARBOUR,
      spentOn: today(),
      amountCents: 1250,
      category: 'parking',
      note: 'Car park near the quay (demo)',
      ...fields,
    }),
  );
  if (image !== null) data.set('image', new Blob([image], { type }), 'receipt.jpg');
  return data;
}

async function submit(
  cookie: string,
  fields: Record<string, unknown> = {},
  image: Uint8Array | null = JPEG,
  type = 'image/jpeg',
  envOverrides = {},
): Promise<Response> {
  return call('/api/v1/expense-receipts', {
    method: 'POST',
    cookie,
    env: envOverrides,
    body: form({ id: crypto.randomUUID(), ...fields }, image, type),
  });
}

async function created(response: Response, status = 201): Promise<Receipt> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<Outcome>(response)).receipt;
}

async function decide(
  cookie: string,
  receipt: Pick<Receipt, 'id' | 'version'>,
  decision: 'approve' | 'reject',
  reason?: string,
): Promise<Response> {
  return call(`/api/v1/expense-receipts/${receipt.id}/decision`, {
    method: 'POST',
    cookie,
    body: { decision, version: receipt.version, ...(reason === undefined ? {} : { reason }) },
  });
}

async function review(cookie: string, from = today(), to = today()): Promise<Response> {
  return call(`/api/v1/expense-receipts?from=${from}&to=${to}`, { cookie });
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

let admin = '';
let sam = '';
let robin = '';
let alex = '';
let lee = '';

beforeEach(async () => {
  await resetDatabase();
  await addPerson(ALEX, 'Alex Yard Supervisor (demo)', 'supervisor', 'supervisor');
  await addPerson(LEE, 'Lee Yard (demo)', 'employee', 'crew');
  [admin, sam, robin, alex, lee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
    signIn(ALEX.user),
    signIn(LEE.user),
  ]);
});

describe('submitting a receipt', () => {
  it('stores it once, and a resend is a replay', async () => {
    const id = crypto.randomUUID();
    const body = (): FormData => form({ id });
    const first = await created(
      await call('/api/v1/expense-receipts', { method: 'POST', cookie: robin, body: body() }),
    );
    expect(first).toMatchObject({
      id,
      state: 'submitted',
      amountCents: 1250,
      category: 'parking',
      worksiteLabel: 'Harbour Lane 12 (demo)',
      projectId: PROJECT,
      hasImage: true,
      workerId: ROBIN,
      mine: true,
      version: 1,
    });
    const again = await call('/api/v1/expense-receipts', {
      method: 'POST',
      cookie: robin,
      body: body(),
    });
    expect(again.status).toBe(200);
    expect((await json<Outcome>(again)).replayed).toBe(true);

    const mine = await json<{ receipts: Receipt[] }>(
      await call('/api/v1/expense-receipts/mine', { cookie: robin }),
    );
    expect(mine.receipts.map((receipt) => receipt.id)).toEqual([id]);
    const rows = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'expense-receipt'",
    ).first<{ n: number }>();
    expect(rows?.n).toBe(1);
    const key = await env.DB.prepare('SELECT object_key FROM expense_receipts WHERE id = ?')
      .bind(id)
      .first<{ object_key: string }>();
    expect(key?.object_key).toMatch(/^receipts\/[0-9a-f-]{36}$/);
  });

  it('refuses other details or another image under the same id', async () => {
    const id = crypto.randomUUID();
    await created(await submit(robin, { id }));
    const other = await submit(robin, { id, amountCents: 999 });
    expect(other.status).toBe(409);
    expect(await reason(other)).toBe('mutation-reused');
    const image = await submit(robin, { id }, new Uint8Array([...JPEG, 1]));
    expect(await reason(image)).toBe('mutation-reused');
    // Another person cannot take the id either.
    const sams = await submit(sam, { id });
    expect(await reason(sams)).toBe('mutation-reused');
  });

  it('only for a site the person was assigned to that day, and their own work order there', async () => {
    const yard = await submit(robin, { worksiteId: YARD });
    expect(yard.status).toBe(404);
    // The depot assignment ended on 31 March 2026: a receipt for a later day is refused.
    const depot = await submit(robin, {
      worksiteId: '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b03',
      spentOn: '2026-04-02',
    });
    expect(depot.status).toBe(404);
    const order = crypto.randomUUID();
    const at = new Date().toISOString();
    await env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Gutter (demo)', ?, ?, 'in-progress', ?, ?, ?)",
    )
      .bind(order, HARBOUR, today(), LEE.worker, DEMO.admin, at, at)
      .run();
    expect((await submit(robin, { workOrderId: order })).status).toBe(404);
    await env.DB.prepare('UPDATE work_orders SET assignee_worker_id = ? WHERE id = ?')
      .bind(ROBIN, order)
      .run();
    const mine = await created(await submit(robin, { workOrderId: order }));
    expect(mine.workOrderId).toBe(order);
  });

  it('checks the details and the image', async () => {
    const cases: [Record<string, unknown>, string][] = [
      [{ amountCents: 0 }, 'amountCents'],
      [{ amountCents: 12.5 }, 'amountCents'],
      [{ category: 'vat-deductible' }, 'category'],
      [{ spentOn: '2099-01-01' }, 'spentOn'],
      [{ worksiteId: 'harbour' }, 'worksiteId'],
      [{ note: 'x'.repeat(201) }, 'note'],
    ];
    for (const [fields, field] of cases) {
      const response = await submit(robin, fields);
      expect(response.status, field).toBe(422);
      expect((await json<{ field?: string }>(response)).field).toBe(field);
    }
    const svg = await submit(robin, {}, new TextEncoder().encode('<svg></svg>'), 'image/svg+xml');
    expect(svg.status).toBe(422);
    const mislabelled = await submit(robin, {}, JPEG, 'image/png');
    expect(mislabelled.status).toBe(422);
    expect((await submit(robin, {}, null)).status).toBe(422);
    const notForm = await call('/api/v1/expense-receipts', {
      method: 'POST',
      cookie: robin,
      body: { id: crypto.randomUUID() },
    });
    expect(notForm.status).toBe(415);
    expect(await env.DB.prepare('SELECT count(*) AS n FROM expense_receipts').first('n')).toBe(0);
  });

  it('needs a signed-in member with an active worker record', async () => {
    expect((await submit('')).status).toBe(401);
    // The administrator of the seed has no worker record.
    expect((await submit(admin)).status).toBe(403);
    await env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(ROBIN).run();
    expect(await reason(await submit(robin))).toBe('worker-inactive');
  });

  it('counts in the photo storage budget', async () => {
    const first = await created(await submit(robin));
    expect(first.hasImage).toBe(true);
    const policy = await json<{ storedBytes: number; photoCount: number }>(
      await call('/api/v1/photo-policy', { cookie: admin }),
    );
    expect(policy).toMatchObject({ storedBytes: JPEG.byteLength, photoCount: 0 });
    // Fill the smallest budget (100 MiB) with work-order photos: the next receipt is refused.
    await env.DB.prepare(
      "INSERT INTO photo_policy (id, retention_days, budget_bytes, version, updated_by, updated_at) VALUES (1, 730, 104857600, 1, ?, '2026-01-05T08:00:00Z')",
    )
      .bind(DEMO.admin)
      .run();
    const order = crypto.randomUUID();
    const at = new Date().toISOString();
    await env.DB.prepare(
      "INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, 'Gutter (demo)', ?, ?, 'in-progress', ?, ?, ?)",
    )
      .bind(order, HARBOUR, today(), ROBIN, DEMO.admin, at, at)
      .run();
    await env.DB.batch(
      Array.from({ length: 50 }, () =>
        env.DB.prepare(
          "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', 2097152, ?, 'stored', ?, ?)",
        ).bind(
          crypto.randomUUID(),
          order,
          DEMO.employee,
          `photos/${crypto.randomUUID()}`,
          'b'.repeat(64),
          at,
          at,
        ),
      ),
    );
    const refused = await submit(robin);
    expect(refused.status).toBe(409);
    expect(await reason(refused)).toBe('storage-budget');
  });

  it('is refused on a demo installation', async () => {
    const response = await submit(robin, {}, JPEG, 'image/jpeg', {
      DEMO_MODE: 'public-demo',
      DEV_SIGN_IN: undefined,
    });
    expect(response.status).toBe(403);
    expect(await reason(response)).toBe('demo-disabled');
  });
});

describe('who sees a receipt', () => {
  it('the worker, a supervisor of its site and administrators; nobody else', async () => {
    const receipt = await created(await submit(robin));
    const image = (cookie: string): Promise<Response> =>
      call(`/api/v1/expense-receipts/${receipt.id}/image`, { cookie });

    for (const cookie of [robin, sam, admin]) {
      const response = await image(cookie);
      expect(response.status).toBe(200);
      expect(response.headers.get('cache-control')).toBe('private, no-store');
      expect(response.headers.get('content-type')).toBe('image/jpeg');
      expect(new Uint8Array(await response.arrayBuffer())).toEqual(JPEG);
    }
    // A supervisor of another site, and another worker, get 404 as for an unknown id.
    for (const cookie of [alex, lee]) expect((await image(cookie)).status).toBe(404);
    expect(
      (await call(`/api/v1/expense-receipts/${crypto.randomUUID()}/image`, { cookie: admin }))
        .status,
    ).toBe(404);

    const alexList = await json<{ receipts: Receipt[] }>(await review(alex));
    expect(alexList.receipts).toEqual([]);
    const samList = await json<{ receipts: Receipt[] }>(await review(sam));
    expect(samList.receipts.map((item) => item.id)).toEqual([receipt.id]);
    expect((await review(robin)).status).toBe(403);
    expect((await review(lee)).status).toBe(403);
    expect(
      (
        await json<{ receipts: Receipt[] }>(
          await call('/api/v1/expense-receipts/mine', { cookie: lee }),
        )
      ).receipts,
    ).toEqual([]);

    // Deciding follows seeing: another site's supervisor gets 404, the worker 403.
    expect((await decide(alex, receipt, 'approve')).status).toBe(404);
    expect((await decide(lee, receipt, 'approve')).status).toBe(404);
    expect((await decide(robin, receipt, 'approve')).status).toBe(403);
  });
});

describe('deciding', () => {
  it('a rejection keeps its reason and adds no cost; a decision is bound to the version', async () => {
    const receipt = await created(await submit(robin, { amountCents: 4200, category: 'fuel' }));
    const noReason = await decide(sam, receipt, 'reject');
    expect(noReason.status).toBe(422);
    expect((await json<{ field?: string }>(noReason)).field).toBe('reason');
    const stale = await decide(sam, { id: receipt.id, version: 2 }, 'reject', 'No ticket (demo)');
    expect(await reason(stale)).toBe('version-mismatch');

    const rejected = await call(`/api/v1/expense-receipts/${receipt.id}/decision`, {
      method: 'POST',
      cookie: sam,
      body: { decision: 'reject', version: 1, reason: 'Private trip (demo)' },
    });
    expect(rejected.status).toBe(200);
    const outcome = await json<Outcome>(rejected);
    expect(outcome.receipt).toMatchObject({
      state: 'rejected',
      decisionReason: 'Private trip (demo)',
      decidedByName: 'Sam Supervisor (demo)',
      version: 2,
    });
    // The same decision again is a replay; another is refused.
    const replay = await decide(sam, receipt, 'reject', 'Private trip (demo)');
    expect(replay.status).toBe(200);
    expect((await json<Outcome>(replay)).replayed).toBe(true);
    const late = await decide(admin, { id: receipt.id, version: 2 }, 'approve');
    expect(await reason(late)).toBe('already-decided');

    const approved = await created(await submit(robin, { amountCents: 1500 }));
    expect((await decide(admin, approved, 'approve')).status).toBe(200);

    const mine = await json<{ receipts: Receipt[] }>(
      await call('/api/v1/expense-receipts/mine', { cookie: robin }),
    );
    expect(mine.receipts.find((item) => item.id === receipt.id)).toMatchObject({
      state: 'rejected',
      decisionReason: 'Private trip (demo)',
    });
    const list = await json<{ receipts: Receipt[]; complete: boolean }>(await review(admin));
    expect(list.complete).toBe(true);
    const approvedCost = list.receipts
      .filter((item) => item.state === 'approved' && item.projectId === PROJECT)
      .reduce((sum, item) => sum + item.amountCents, 0);
    expect(approvedCost).toBe(1500);
  });

  it('nobody but an administrator decides their own receipt', async () => {
    const own = await created(await submit(sam));
    expect((await decide(sam, own, 'approve')).status).toBe(403);
    expect((await decide(admin, own, 'approve')).status).toBe(200);
  });

  it('lists waiting receipts whatever their day, decided ones by their day', async () => {
    const old = await created(await submit(robin, { spentOn: '2026-01-06' }));
    const recent = await created(await submit(robin));
    await decide(sam, recent, 'approve');
    const list = await json<{ receipts: Receipt[] }>(await review(sam, '2026-02-01', '2026-02-28'));
    expect(list.receipts.map((item) => item.id)).toEqual([old.id]);
    expect((await review(sam, '2026-01-01', '2027-06-01')).status).toBe(422);
  });
});

describe('retention and erasure', () => {
  async function runMaintenance(): Promise<void> {
    const controller: ScheduledController = {
      cron: '17 3 * * *',
      scheduledTime: Date.now(),
      noRetry: () => undefined,
    };
    await worker.scheduled(controller, workerEnv());
  }

  it('deletes a decided receipt and its photo once the photo period has passed', async () => {
    const decided = await created(await submit(robin));
    await decide(sam, decided, 'approve');
    const waiting = await created(await submit(robin));
    const key = async (id: string): Promise<string | null> =>
      (
        await env.DB.prepare('SELECT object_key FROM expense_receipts WHERE id = ?')
          .bind(id)
          .first<{ object_key: string }>()
      )?.object_key ?? null;
    const decidedKey = await key(decided.id);
    const old = new Date(Date.now() - 731 * DAY).toISOString();
    await env.DB.batch([
      env.DB.prepare('UPDATE expense_receipts SET decided_at = ? WHERE id = ?').bind(
        old,
        decided.id,
      ),
      env.DB.prepare('UPDATE expense_receipts SET created_at = ? WHERE id = ?').bind(
        old,
        waiting.id,
      ),
    ]);
    await runMaintenance();
    expect(await key(decided.id)).toBeNull();
    expect(await env.FILES.get(decidedKey ?? '')).toBeNull();
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'expense-receipt' AND resource_id = ?",
      )
        .bind(decided.id)
        .first('n'),
    ).toBe(0);
    // A receipt waiting for a decision is never deleted by age.
    expect(await key(waiting.id)).not.toBeNull();
  });

  it('sweeps an abandoned upload with its object', async () => {
    const id = crypto.randomUUID();
    const objectKey = `receipts/${crypto.randomUUID()}`;
    await env.FILES.put(objectKey, JPEG);
    await env.DB.prepare(
      "INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category, object_key, content_type, size_bytes, sha256, state, created_at) VALUES (?, ?, ?, ?, 100, 'fuel', ?, 'image/jpeg', ?, ?, 'reserved', ?)",
    )
      .bind(
        id,
        DEMO.employee,
        HARBOUR,
        today(),
        objectKey,
        JPEG.byteLength,
        'a'.repeat(64),
        new Date(Date.now() - 2 * DAY).toISOString(),
      )
      .run();
    await runMaintenance();
    expect(
      await env.DB.prepare('SELECT id FROM expense_receipts WHERE id = ?').bind(id).first(),
    ).toBeNull();
    expect(await env.FILES.get(objectKey)).toBeNull();
  });

  it("lists the person's receipts in their data export", async () => {
    const receipt = await created(await submit(robin));
    const response = await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin });
    const data = await json<{ sections: Record<string, Record<string, unknown>[]> }>(response);
    expect(data.sections['expenseReceipts']).toEqual([
      expect.objectContaining({
        id: receipt.id,
        amountCents: 1250,
        state: 'submitted',
        download: `/api/v1/expense-receipts/${receipt.id}/image`,
      }),
    ]);
  });

  it('erasure removes the photos, keeps an approved cost under the label and deletes the rest', async () => {
    const userId = crypto.randomUUID();
    const workerId = crypto.randomUUID();
    const name = 'Jordan Receipt (synthetic)';
    const at = '2026-03-03T07:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at, deactivated_at) VALUES (?, ?, 'employee', 'deactivated', ?, ?, ?)",
      ).bind(userId, name, at, at, at),
      env.DB.prepare(
        'INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?)',
      ).bind(workerId, name, userId, at, at),
    ]);
    const keys: string[] = [];
    for (const state of ['approved', 'rejected', 'submitted']) {
      const key = `receipts/${crypto.randomUUID()}`;
      keys.push(key);
      await env.FILES.put(key, JPEG);
      const decided = state === 'submitted' ? null : at;
      await env.DB.prepare(
        "INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category, note, object_key, content_type, size_bytes, sha256, state, decision_reason, decided_by, decided_at, created_at, submitted_at) VALUES (?, ?, ?, '2026-03-03', 900, 'parking', 'Note (synthetic)', ?, 'image/jpeg', ?, ?, ?, ?, ?, ?, ?, ?)",
      )
        .bind(
          crypto.randomUUID(),
          userId,
          HARBOUR,
          key,
          JPEG.byteLength,
          'a'.repeat(64),
          state,
          state === 'rejected' ? 'No ticket (synthetic)' : null,
          decided === null ? null : DEMO.supervisor,
          decided,
          at,
          at,
        )
        .run();
    }
    const response = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId, confirmName: name },
    });
    expect(response.status, await response.clone().text()).toBe(200);
    const rows = await env.DB.prepare(
      'SELECT state, object_key, note, amount_cents FROM expense_receipts WHERE submitted_by = ?',
    )
      .bind(userId)
      .all();
    expect(rows.results).toEqual([
      { state: 'approved', object_key: null, note: null, amount_cents: 900 },
    ]);
    for (const key of keys) expect(await env.FILES.get(key)).toBeNull();
  });
});
