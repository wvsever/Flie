import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC14 first slice, ADR 0037: expense receipts by photo, decided by a site's supervisor.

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
const shift = (date: string, days: number): string =>
  new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);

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

describe('resubmitting a rejected receipt (ADR 0037 amendment)', () => {
  interface Rejection {
    round: number;
    worksiteLabel: string;
    spentOn: string;
    amountCents: number;
    category: string;
    reason: string;
    decidedByName: string | null;
    decidedAt: string;
    resubmittedAt: string;
  }
  type WithHistory = Receipt & { rejections: Rejection[]; submittedAt: string };

  const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 5, 6, 7, 8]);

  function resubmit(
    cookie: string,
    receipt: Pick<Receipt, 'id' | 'version'>,
    fields: Record<string, unknown> = {},
    image: Uint8Array | null = null,
    envOverrides = {},
  ): Promise<Response> {
    const details = {
      mutationId: crypto.randomUUID(),
      version: receipt.version,
      worksiteId: HARBOUR,
      spentOn: today(),
      amountCents: 1250,
      category: 'parking',
      note: null,
      ...fields,
    };
    if (image === null)
      return call(`/api/v1/expense-receipts/${receipt.id}/resubmission`, {
        method: 'POST',
        cookie,
        env: envOverrides,
        body: details,
      });
    const data = new FormData();
    data.set('receipt', JSON.stringify(details));
    data.set('image', new Blob([image], { type: 'image/png' }), 'receipt.png');
    return call(`/api/v1/expense-receipts/${receipt.id}/resubmission`, {
      method: 'POST',
      cookie,
      env: envOverrides,
      body: data,
    });
  }

  async function rejectedReceipt(): Promise<Receipt> {
    const receipt = await created(await submit(robin, { amountCents: 4120, category: 'fuel' }));
    const response = await decide(sam, receipt, 'reject', 'Amount does not match (demo)');
    return (await json<Outcome>(response)).receipt;
  }

  it('lets the submitter correct it, keeps the rejection and waits for a decision again', async () => {
    const rejected = await rejectedReceipt();
    const mutationId = crypto.randomUUID();
    const response = await resubmit(robin, rejected, { mutationId, amountCents: 4210 });
    expect(response.status, await response.clone().text()).toBe(200);
    const outcome = await json<{ receipt: WithHistory; replayed: boolean }>(response);
    expect(outcome.replayed).toBe(false);
    expect(outcome.receipt).toMatchObject({
      id: rejected.id,
      state: 'submitted',
      amountCents: 4210,
      category: 'parking',
      decisionReason: null,
      decidedByName: null,
      hasImage: true,
      version: 3,
    });
    expect(outcome.receipt.rejections).toEqual([
      expect.objectContaining({
        round: 1,
        amountCents: 4120,
        category: 'fuel',
        reason: 'Amount does not match (demo)',
        decidedByName: 'Sam Supervisor (demo)',
        worksiteLabel: 'Harbour Lane 12 (demo)',
      }),
    ]);

    // The reviewer sees it waiting again, with its history, and decides it on its new version.
    const list = await json<{ receipts: WithHistory[] }>(await review(sam));
    expect(list.receipts.find((item) => item.id === rejected.id)?.rejections).toHaveLength(1);
    expect((await decide(sam, { id: rejected.id, version: 2 }, 'approve')).status).toBe(409);
    expect((await decide(sam, outcome.receipt, 'approve')).status).toBe(200);
    const audit = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_id = ? AND action = 'expense-receipt.resubmitted'",
    )
      .bind(rejected.id)
      .all();
    expect(audit.results).toHaveLength(1);
  });

  it('a resend is a replay; the same mutation with other details or for another receipt is refused', async () => {
    const rejected = await rejectedReceipt();
    const mutationId = crypto.randomUUID();
    const first = await resubmit(robin, rejected, { mutationId, amountCents: 4210 });
    expect(first.status).toBe(200);
    const again = await resubmit(robin, rejected, { mutationId, amountCents: 4210 });
    expect(again.status).toBe(200);
    expect((await json<Outcome>(again)).replayed).toBe(true);
    const other = await resubmit(robin, rejected, { mutationId, amountCents: 999 });
    expect(other.status).toBe(409);
    expect(await reason(other)).toBe('mutation-reused');
    const second = await rejectedReceipt();
    const elsewhere = await resubmit(robin, second, { mutationId, amountCents: 4210 });
    expect(await reason(elsewhere)).toBe('mutation-reused');

    // Rejected again: replaying the first resubmission changes nothing and adds no round.
    const current = await json<{ receipts: WithHistory[] }>(
      await call('/api/v1/expense-receipts/mine', { cookie: robin }),
    );
    const waiting = current.receipts.find((item) => item.id === rejected.id);
    await decide(sam, waiting ?? rejected, 'reject', 'Still no ticket (demo)');
    const replayed = await resubmit(robin, rejected, { mutationId, amountCents: 4210 });
    expect(replayed.status).toBe(200);
    const after = (await json<{ receipt: WithHistory; replayed: boolean }>(replayed)).receipt;
    expect(after.state).toBe('rejected');
    expect(after.rejections).toHaveLength(1);
    const rounds = await env.DB.prepare(
      'SELECT count(*) AS n FROM expense_receipt_rejections WHERE receipt_id = ?',
    )
      .bind(rejected.id)
      .first('n');
    expect(rounds).toBe(1);
  });

  it('takes back a waiting receipt with its photo, and never one somebody decided about', async () => {
    const withdraw = (cookie: string, { id, version }: Pick<Receipt, 'id' | 'version'>) =>
      call(`/api/v1/expense-receipts/${id}/withdrawal`, {
        method: 'POST',
        cookie,
        body: { version },
      });
    const objects = async () => (await env.FILES.list({ prefix: 'receipts/' })).objects.length;
    const rows = async (id: string) =>
      (
        await env.DB.prepare(
          `SELECT (SELECT count(*) FROM expense_receipts WHERE id = ?1)
             + (SELECT count(*) FROM audit_events WHERE resource_id = ?1) AS n`,
        )
          .bind(id)
          .first<{ n: number }>()
      )?.n;
    const before = await objects();
    const waiting = await created(await submit(robin));
    expect(await rows(waiting.id)).toBe(2);
    expect((await withdraw('', waiting)).status).toBe(401);
    expect((await withdraw(lee, waiting)).status).toBe(404);
    expect((await withdraw(sam, waiting)).status).toBe(403);
    expect((await withdraw(admin, waiting)).status).toBe(403);
    expect((await withdraw(robin, { ...waiting, version: 0 })).status).toBe(422);
    expect(await reason(await withdraw(robin, { ...waiting, version: 2 }))).toBe(
      'version-mismatch',
    );
    expect(await rows(waiting.id)).toBe(2);
    expect(await objects()).toBe(before + 1);

    expect((await withdraw(robin, waiting)).status).toBe(200);
    expect(await rows(waiting.id)).toBe(0);
    expect(await objects()).toBe(before);
    expect((await withdraw(robin, waiting)).status).toBe(404);
    expect((await decide(sam, waiting, 'approve')).status).toBe(404);

    const approved = await created(await submit(robin));
    await decide(sam, approved, 'approve');
    expect(await reason(await withdraw(robin, { ...approved, version: 2 }))).toBe(
      'already-decided',
    );
    // Sent again after a rejection: the history stays.
    const rejected = await rejectedReceipt();
    expect(await reason(await withdraw(robin, rejected))).toBe('already-decided');
    const again = (await json<Outcome>(await resubmit(robin, rejected))).receipt;
    expect(again.state).toBe('submitted');
    expect(await reason(await withdraw(robin, again))).toBe('already-decided');
  });

  it('only the submitter, only from rejected and only on the version they saw', async () => {
    const rejected = await rejectedReceipt();
    // Another worker cannot see it; a reviewer who sees it may not change it.
    expect((await resubmit(lee, rejected)).status).toBe(404);
    expect((await resubmit(alex, rejected)).status).toBe(404);
    expect((await resubmit(sam, rejected)).status).toBe(403);
    expect((await resubmit(admin, rejected)).status).toBe(403);
    expect((await resubmit('', rejected)).status).toBe(401);
    expect(await reason(await resubmit(robin, { id: rejected.id, version: 1 }))).toBe(
      'version-mismatch',
    );

    const waiting = await created(await submit(robin));
    expect(await reason(await resubmit(robin, waiting))).toBe('not-rejected');
    const approved = await created(await submit(robin));
    const decided = (await json<Outcome>(await decide(sam, approved, 'approve'))).receipt;
    expect(await reason(await resubmit(robin, decided))).toBe('not-rejected');

    // Nothing changed on the rejected receipt.
    const row = await env.DB.prepare('SELECT state, version FROM expense_receipts WHERE id = ?')
      .bind(rejected.id)
      .first();
    expect(row).toEqual({ state: 'rejected', version: 2 });
  });

  it('checks the corrected day and site against the assignments, never a later day', async () => {
    const rejected = await rejectedReceipt();
    expect((await resubmit(robin, rejected, { worksiteId: YARD })).status).toBe(404);
    expect((await resubmit(robin, rejected, { spentOn: '2099-01-01' })).status).toBe(422);
    expect((await resubmit(robin, rejected, { amountCents: 0 })).status).toBe(422);
    expect((await resubmit(robin, rejected, { mutationId: 'x' })).status).toBe(422);
  });

  it('replaces the photo when a new one is sent, and keeps it otherwise', async () => {
    const rejected = await rejectedReceipt();
    const keyOf = async (): Promise<string | null> =>
      (
        await env.DB.prepare('SELECT object_key FROM expense_receipts WHERE id = ?')
          .bind(rejected.id)
          .first<{ object_key: string }>()
      )?.object_key ?? null;
    const oldKey = await keyOf();
    const response = await resubmit(robin, rejected, {}, PNG);
    expect(response.status, await response.clone().text()).toBe(200);
    const newKey = await keyOf();
    expect(newKey).not.toBe(oldKey);
    expect(await env.FILES.get(oldKey ?? '')).toBeNull();
    expect(await env.FILES.get(newKey ?? '')).not.toBeNull();
    const image = await call(`/api/v1/expense-receipts/${rejected.id}/image`, { cookie: sam });
    expect(image.headers.get('content-type')).toBe('image/png');

    const svg = await resubmit(robin, rejected, {}, new TextEncoder().encode('<svg></svg>'));
    expect(svg.status).toBe(422);
  });

  it('a new photo is refused on a demo; corrected details alone are not an upload', async () => {
    const rejected = await rejectedReceipt();
    const demo = { DEMO_MODE: 'public-demo', DEV_SIGN_IN: undefined };
    const photo = await resubmit(robin, rejected, {}, PNG, demo);
    expect(photo.status).toBe(403);
    expect(await reason(photo)).toBe('demo-disabled');
    expect((await resubmit(robin, rejected, { amountCents: 4210 }, null, demo)).status).toBe(200);
  });

  it('stops after five resubmissions', async () => {
    let receipt = await rejectedReceipt();
    for (let round = 1; round <= 5; round += 1) {
      const sent = (await json<Outcome>(await resubmit(robin, receipt))).receipt;
      receipt = (await json<Outcome>(await decide(sam, sent, 'reject', `Round ${String(round)}`)))
        .receipt;
    }
    expect(await reason(await resubmit(robin, receipt))).toBe('too-many-resubmissions');
  });

  it('history goes with the receipt under retention, and is in the export', async () => {
    const rejected = await rejectedReceipt();
    const sent = (await json<Outcome>(await resubmit(robin, rejected))).receipt;
    const exported = await json<{ sections: Record<string, Record<string, unknown>[]> }>(
      await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin }),
    );
    expect(exported.sections['expenseReceiptRejections']).toEqual([
      expect.objectContaining({ receiptId: rejected.id, round: 1, amountCents: 4120 }),
    ]);

    await decide(sam, sent, 'approve');
    await env.DB.prepare('UPDATE expense_receipts SET decided_at = ? WHERE id = ?')
      .bind(new Date(Date.now() - 2923 * DAY).toISOString(), rejected.id)
      .run();
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM expense_receipt_rejections').first('n'),
    ).toBe(0);
    expect(
      await env.DB.prepare('SELECT id FROM expense_receipts WHERE id = ?')
        .bind(rejected.id)
        .first(),
    ).toBeNull();
  });
});

describe('the days a receipt may be for', () => {
  it("lists the person's own assignment periods, and a past day on a site is accepted", async () => {
    const from = shift(today(), -10);
    const to = shift(today(), -5);
    const at = '2026-01-05T08:00:00Z';
    await env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, 'crew', ?, ?, ?, ?)",
    )
      .bind(crypto.randomUUID(), ROBIN, YARD, from, to, at, at)
      .run();
    const response = await call('/api/v1/expense-receipts/sites', { cookie: robin });
    expect(response.status).toBe(200);
    const sites = await json<{
      to: string;
      periods: { worksiteId: string; worksiteLabel: string; from: string; to: string }[];
    }>(response);
    expect(sites.to).toBe(today());
    expect(sites.periods).toContainEqual({
      worksiteId: YARD,
      worksiteLabel: expect.any(String) as string,
      from,
      to,
    });
    expect(sites.periods).toContainEqual(
      expect.objectContaining({ worksiteId: HARBOUR, to: today() }),
    );
    // Lee sees only Lee's own periods.
    const lees = await json<{ periods: { worksiteId: string }[] }>(
      await call('/api/v1/expense-receipts/sites', { cookie: lee }),
    );
    expect(lees.periods.map((period) => period.worksiteId)).toEqual([YARD]);

    // A day inside the period is accepted, and the submission time is recorded separately.
    const past = await created(
      await submit(robin, { worksiteId: YARD, spentOn: shift(today(), -7) }),
    );
    expect(past.spentOn).toBe(shift(today(), -7));
    const row = await env.DB.prepare('SELECT submitted_at FROM expense_receipts WHERE id = ?')
      .bind(past.id)
      .first<{ submitted_at: string }>();
    expect(Date.now() - Date.parse(row?.submitted_at ?? '')).toBeLessThan(60_000);
    // A day after the period ended is not.
    expect((await submit(robin, { worksiteId: YARD, spentOn: shift(today(), -2) })).status).toBe(
      404,
    );
    expect((await call('/api/v1/expense-receipts/sites', { cookie: '' })).status).toBe(401);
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

  it('deletes a decided receipt and its photo once the receipt period has passed', async () => {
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
    const old = new Date(Date.now() - 2923 * DAY).toISOString();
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
        supplierName: null,
        invoiceNumber: null,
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
        "INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category, note, supplier_name, invoice_number, object_key, content_type, size_bytes, sha256, state, decision_reason, decided_by, decided_at, created_at, submitted_at) VALUES (?, ?, ?, '2026-03-03', 900, 'parking', 'Note (synthetic)', 'Quayside Parking (synthetic)', 'QP-0042', ?, 'image/jpeg', ?, ?, ?, ?, ?, ?, ?, ?)",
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
    // An earlier rejection of the approved one (ADR 0037 amendment) says what they once claimed.
    await env.DB.prepare(
      "INSERT INTO expense_receipt_rejections (receipt_id, round, worksite_id, spent_on, amount_cents, category, decision_reason, decided_by, decided_at, mutation_id, request_sha256, resubmitted_at) SELECT id, 1, worksite_id, spent_on, 990, category, 'Wrong amount (synthetic)', ?, ?, ?, ?, ? FROM expense_receipts WHERE submitted_by = ? AND state = 'approved'",
    )
      .bind(DEMO.supervisor, at, crypto.randomUUID(), 'b'.repeat(64), at, userId)
      .run();
    const response = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId, confirmName: name },
    });
    expect(response.status, await response.clone().text()).toBe(200);
    const rows = await env.DB.prepare(
      'SELECT state, object_key, note, amount_cents, supplier_name, invoice_number FROM expense_receipts WHERE submitted_by = ?',
    )
      .bind(userId)
      .all();
    // The supplier and invoice number describe the purchase, not the person: they stay with the cost.
    expect(rows.results).toEqual([
      {
        state: 'approved',
        object_key: null,
        note: null,
        amount_cents: 900,
        supplier_name: 'Quayside Parking (synthetic)',
        invoice_number: 'QP-0042',
      },
    ]);
    for (const key of keys) expect(await env.FILES.get(key)).toBeNull();
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM expense_receipt_rejections').first('n'),
    ).toBe(0);
  });

  it('erasure keeps an invoice the archive still keeps, and erases one past its period (VAT Code art. 60 § 3)', async () => {
    const userId = crypto.randomUUID();
    const workerId = crypto.randomUUID();
    const name = 'Sam Archive (synthetic)';
    const at = '2026-03-03T07:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at, deactivated_at) VALUES (?, ?, 'employee', 'deactivated', ?, ?, ?)",
      ).bind(userId, name, at, at, at),
      env.DB.prepare(
        'INSERT INTO workers (id, display_name, user_id, active, created_at, updated_at) VALUES (?, ?, ?, 0, ?, ?)',
      ).bind(workerId, name, userId, at, at),
    ]);
    // The archive keeps a file until 31 December of its last year. The comparison allows one
    // day for a time zone behind UTC, which the database's clock cannot show here.
    const year = new Date().getUTCFullYear();
    const ids: Record<string, string> = {};
    for (const [label, until] of [
      ['lastDay', `${String(year)}-12-31`],
      ['past', `${String(year - 2)}-12-31`],
    ] as const) {
      const id = crypto.randomUUID();
      ids[label] = id;
      const key = `receipts/${id}`;
      await env.FILES.put(key, JPEG);
      await env.DB.prepare(
        "INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category, object_key, content_type, size_bytes, sha256, state, decided_by, decided_at, created_at, submitted_at, archive_until) VALUES (?, ?, ?, '2019-03-03', 900, 'parking', ?, 'image/jpeg', ?, ?, 'approved', ?, ?, ?, ?, ?)",
      )
        .bind(
          id,
          userId,
          HARBOUR,
          key,
          JPEG.byteLength,
          'a'.repeat(64),
          DEMO.supervisor,
          at,
          at,
          at,
          until,
        )
        .run();
    }
    const response = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId, confirmName: name },
    });
    expect(response.status, await response.clone().text()).toBe(200);
    const key = async (id: string | undefined): Promise<unknown> =>
      env.DB.prepare('SELECT object_key FROM expense_receipts WHERE id = ?')
        .bind(id)
        .first('object_key');
    expect(await key(ids['lastDay'])).toBe(`receipts/${String(ids['lastDay'])}`);
    expect(await env.FILES.get(`receipts/${String(ids['lastDay'])}`)).not.toBeNull();
    expect(await key(ids['past'])).toBeNull();
    expect(await env.FILES.get(`receipts/${String(ids['past'])}`)).toBeNull();
  });
});

describe('the supplier and invoice number (ADR 0037 amendment of 6 December 2026)', () => {
  const SUPPLIER = 'Quayside Parking BV (synthetic)';
  type WithInvoice = Receipt & { supplierName: string | null; invoiceNumber: string | null };

  async function auditOf(id: string, action: string): Promise<Record<string, unknown>> {
    const row = await env.DB.prepare(
      'SELECT metadata FROM audit_events WHERE resource_id = ? AND action = ?',
    )
      .bind(id, action)
      .first<{ metadata: string }>();
    return JSON.parse(row?.metadata ?? '{}') as Record<string, unknown>;
  }

  it('are optional, trimmed, and a resend with or without them is a replay of the same receipt', async () => {
    const id = crypto.randomUUID();
    const withFields = (): FormData =>
      form({ id, supplierName: `  ${SUPPLIER} `, invoiceNumber: ' QP-2026-0042 ' });
    const first = await call('/api/v1/expense-receipts', {
      method: 'POST',
      cookie: robin,
      body: withFields(),
    });
    expect(await created(first)).toMatchObject({
      supplierName: SUPPLIER,
      invoiceNumber: 'QP-2026-0042',
    });
    const again = await call('/api/v1/expense-receipts', {
      method: 'POST',
      cookie: robin,
      body: withFields(),
    });
    expect((await json<Outcome>(again)).replayed).toBe(true);
    // Another supplier under the same id is another receipt.
    const other = await call('/api/v1/expense-receipts', {
      method: 'POST',
      cookie: robin,
      body: form({ id, supplierName: 'Other (synthetic)', invoiceNumber: 'QP-2026-0042' }),
    });
    expect(await reason(other)).toBe('mutation-reused');

    // An older queued submission carries neither field: it is stored and replayed as before.
    const older = crypto.randomUUID();
    const plain = await created(
      await call('/api/v1/expense-receipts', {
        method: 'POST',
        cookie: robin,
        body: form({ id: older }),
      }),
    );
    expect(plain).toMatchObject({ supplierName: null, invoiceNumber: null });
    const replay = await call('/api/v1/expense-receipts', {
      method: 'POST',
      cookie: robin,
      body: form({ id: older, supplierName: '', invoiceNumber: null }),
    });
    expect(replay.status).toBe(200);
    expect((await json<Outcome>(replay)).replayed).toBe(true);
  });

  it('refuses text that is too long, not a string or holds control characters', async () => {
    for (const [field, value, why] of [
      ['supplierName', 'S'.repeat(121), 'too-long'],
      ['invoiceNumber', '9'.repeat(61), 'too-long'],
      ['supplierName', 'Line\nbreak (synthetic)', 'control'],
      ['invoiceNumber', 'QP\u00070042', 'control'],
      ['supplierName', 42, 'text'],
    ] as const) {
      const response = await submit(robin, { [field]: value });
      expect(response.status).toBe(422);
      expect(await json(response)).toMatchObject({ field, reason: why });
    }
    // At the limits, accepted.
    expect(
      (await submit(robin, { supplierName: 'S'.repeat(120), invoiceNumber: '9'.repeat(60) }))
        .status,
    ).toBe(201);
  });

  it('the approver fills them in or corrects them at approval, audited; nobody else and not by rejecting', async () => {
    const receipt = await created(await submit(robin, { invoiceNumber: 'QP-42' }));
    const decision = (cookie: string, body: Record<string, unknown>) =>
      call(`/api/v1/expense-receipts/${receipt.id}/decision`, { method: 'POST', cookie, body });
    // The worker decides nothing; a supervisor of another site does not see it.
    expect(
      (await decision(robin, { decision: 'approve', version: 1, supplierName: SUPPLIER })).status,
    ).toBe(403);
    expect(
      (await decision(alex, { decision: 'approve', version: 1, supplierName: SUPPLIER })).status,
    ).toBe(404);
    const rejecting = await decision(sam, {
      decision: 'reject',
      reason: 'No (synthetic)',
      version: 1,
      supplierName: SUPPLIER,
    });
    expect(rejecting.status).toBe(422);
    expect(await json(rejecting)).toMatchObject({ field: 'supplierName', reason: 'approve-only' });
    const invalid = await decision(sam, {
      decision: 'approve',
      version: 1,
      invoiceNumber: 'x'.repeat(61),
    });
    expect(await json(invalid)).toMatchObject({ field: 'invoiceNumber', reason: 'too-long' });

    const body = {
      decision: 'approve',
      version: 1,
      supplierName: SUPPLIER,
      invoiceNumber: 'QP-2026-0042',
    };
    const approved = await decision(sam, body);
    expect(approved.status).toBe(200);
    expect((await json<{ receipt: WithInvoice }>(approved)).receipt).toMatchObject({
      state: 'approved',
      supplierName: SUPPLIER,
      invoiceNumber: 'QP-2026-0042',
    });
    expect(await auditOf(receipt.id, 'expense-receipt.approved')).toEqual({
      version: 2,
      corrected: {
        supplierName: { from: null, to: SUPPLIER },
        invoiceNumber: { from: 'QP-42', to: 'QP-2026-0042' },
      },
    });
    // The same approval again is a replay; other values on it are not.
    expect((await json<Outcome>(await decision(sam, body))).replayed).toBe(true);
    expect(await reason(await decision(sam, { ...body, invoiceNumber: 'QP-9' }))).toBe(
      'already-decided',
    );

    const listed = await json<{ receipts: WithInvoice[] }>(await review(sam));
    expect(listed.receipts.find((item) => item.id === receipt.id)).toMatchObject({
      supplierName: SUPPLIER,
      invoiceNumber: 'QP-2026-0042',
    });
    const page = await json<{ invoices: { id: string; supplierName: string | null }[] }>(
      await call(`/api/v1/expense-receipts/invoices?from=${today()}&to=${today()}`, {
        cookie: admin,
      }),
    );
    expect(page.invoices.find((item) => item.id === receipt.id)).toMatchObject({
      supplierName: SUPPLIER,
      invoiceNumber: 'QP-2026-0042',
    });
  });

  it("a resent first submission after the approver's correction is still a replay", async () => {
    const id = crypto.randomUUID();
    const sent = (): Promise<Response> =>
      call('/api/v1/expense-receipts', { method: 'POST', cookie: robin, body: form({ id }) });
    const receipt = await created(await sent());
    expect(
      (
        await call(`/api/v1/expense-receipts/${id}/decision`, {
          method: 'POST',
          cookie: sam,
          body: { decision: 'approve', version: receipt.version, supplierName: SUPPLIER },
        })
      ).status,
    ).toBe(200);
    const again = await sent();
    expect(again.status).toBe(200);
    expect((await json<Outcome>(again)).replayed).toBe(true);
  });

  it('an approval without them keeps what the worker typed and records no correction', async () => {
    const receipt = await created(await submit(robin, { supplierName: SUPPLIER }));
    const approved = await decide(sam, receipt, 'approve');
    expect((await json<{ receipt: WithInvoice }>(approved)).receipt).toMatchObject({
      supplierName: SUPPLIER,
      invoiceNumber: null,
    });
    expect(await auditOf(receipt.id, 'expense-receipt.approved')).toEqual({ version: 2 });
    const exported = await json<{ sections: Record<string, Record<string, unknown>[]> }>(
      await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin }),
    );
    expect(exported.sections['expenseReceipts']).toEqual([
      expect.objectContaining({ id: receipt.id, supplierName: SUPPLIER, invoiceNumber: null }),
    ]);
  });

  it('a resubmission may set them; its resend with or without them stays one replay', async () => {
    const send = (receipt: Pick<Receipt, 'id' | 'version'>, fields: Record<string, unknown>) =>
      call(`/api/v1/expense-receipts/${receipt.id}/resubmission`, {
        method: 'POST',
        cookie: robin,
        body: {
          version: receipt.version,
          worksiteId: HARBOUR,
          spentOn: today(),
          amountCents: 1250,
          category: 'parking',
          note: null,
          ...fields,
        },
      });
    const rejected = async (): Promise<Receipt> =>
      (
        await json<Outcome>(
          await decide(sam, await created(await submit(robin)), 'reject', 'No ticket (synthetic)'),
        )
      ).receipt;

    const one = await rejected();
    const fields = {
      mutationId: crypto.randomUUID(),
      supplierName: SUPPLIER,
      invoiceNumber: 'QP-7',
    };
    const first = await send(one, fields);
    expect(first.status).toBe(200);
    expect((await json<{ receipt: WithInvoice }>(first)).receipt).toMatchObject({
      state: 'submitted',
      supplierName: SUPPLIER,
      invoiceNumber: 'QP-7',
    });
    expect((await json<Outcome>(await send(one, fields))).replayed).toBe(true);
    expect(await reason(await send(one, { ...fields, invoiceNumber: 'QP-8' }))).toBe(
      'mutation-reused',
    );

    // Queued before the fields existed: no keys at all, replayed as before.
    const two = await rejected();
    const older = { mutationId: crypto.randomUUID() };
    expect((await send(two, older)).status).toBe(200);
    expect((await json<Outcome>(await send(two, older))).replayed).toBe(true);
    expect((await json<Outcome>(await send(two, { ...older, supplierName: null }))).replayed).toBe(
      true,
    );
    expect(await reason(await send(two, { ...older, supplierName: SUPPLIER }))).toBe(
      'mutation-reused',
    );
  });
});

describe('paying receipts back (ADR 0037 amendment of 24 December 2026)', () => {
  const repay = (cookie: string, receiptIds: string[], repaidOn: string | null) =>
    call('/api/v1/expense-receipts/repayment', {
      method: 'POST',
      cookie,
      body: { receiptIds, repaidOn },
    });
  const events = async (id: string) =>
    (
      await env.DB.prepare(
        "SELECT metadata FROM audit_events WHERE resource_id = ? AND action = 'expense-receipt.repaid' ORDER BY rowid",
      )
        .bind(id)
        .all<{ metadata: string }>()
    ).results.map((row) => JSON.parse(row.metadata) as unknown);

  it('an administrator records the day once, the person sees it, and it can be cleared', async () => {
    const receipt = await created(await submit(robin));
    expect((await repay(admin, [receipt.id], today())).status).toBe(409);
    await decide(admin, receipt, 'approve');
    for (let i = 0; i < 2; i += 1)
      expect((await repay(admin, [receipt.id, receipt.id], today())).status).toBe(200);
    const mine = await json<{ receipts: { repaidOn: string | null }[] }>(
      await call('/api/v1/expense-receipts/mine', { cookie: robin }),
    );
    expect(mine.receipts[0]?.repaidOn).toBe(today());
    const exported = await json<{ sections: Record<string, { repaidOn: string }[]> }>(
      await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin }),
    );
    expect(exported.sections['expenseReceipts']?.[0]?.repaidOn).toBe(today());
    expect((await repay(admin, [receipt.id], null)).status).toBe(200);
    expect(
      await env.DB.prepare('SELECT repaid_on, repaid_by, repaid_at FROM expense_receipts').first(),
    ).toEqual({ repaid_on: null, repaid_by: null, repaid_at: null });
    expect(await events(receipt.id)).toEqual([
      { repaidOn: today(), before: null, notNeeded: 0, notNeededBefore: 0 },
      { repaidOn: null, before: today(), notNeeded: 0, notNeededBefore: 0 },
    ]);
  });

  it('names what each person got back lately, per day (ADR 0178)', async () => {
    const ids: string[] = [];
    for (const amountCents of [1_250, 2_000]) {
      const receipt = await created(await submit(robin));
      await decide(admin, receipt, 'approve');
      await env.DB.prepare('UPDATE expense_receipts SET amount_cents = ?1 WHERE id = ?2')
        .bind(amountCents, receipt.id)
        .run();
      ids.push(receipt.id);
    }
    const repaid = async () =>
      (
        await json<{ repaid: { name: string; repaidOn: string; amountCents: number }[] }>(
          await call('/api/v1/expense-receipts/repayment', { cookie: admin }),
        )
      ).repaid;
    expect((await repay(admin, ids, today())).status).toBe(200);
    const [one, ...rest] = await repaid();
    expect(rest).toEqual([]);
    expect(one).toMatchObject({ repaidOn: today(), amountCents: 3_250 });
    expect(one?.name).toContain('Robin');
    await env.DB.prepare("UPDATE expense_receipts SET repaid_on = '2024-01-05'").run();
    expect(await repaid()).toEqual([]);
  });

  it('names supplier invoices that look like the same purchase, paid or not (ADR 0135)', async () => {
    const receipt = await created(await submit(robin));
    await decide(admin, receipt, 'approve');
    await env.DB.prepare(
      "UPDATE expense_receipts SET spent_on = '2026-03-10', amount_cents = 12100, invoice_number = 'SYNTH 77'",
    ).run();
    const add = async (number: string, issuedOn: string, kind = 'invoice', netCents = 10_000) => {
      expect(
        (
          await call('/api/v1/supplier-invoices', {
            method: 'POST',
            cookie: admin,
            body: {
              id: crypto.randomUUID(),
              kind,
              companyNumber: '0876.543.270',
              supplierName: 'Tool Shop Example (synthetic)',
              number,
              issuedOn,
              dueOn: null,
              netCents,
              vatCents: netCents * 0.21,
            },
          })
        ).status,
      ).toBe(201);
    };
    await add('SYNTH-77', '2026-03-31');
    await add('SYNTH-78', '2026-03-10');
    // Another day and number, a credit note, another amount, and one from long before.
    await add('SYNTH-79', '2026-03-11');
    await add('SYNTH-80', '2026-03-10', 'credit-note');
    await add('SYNTH-81', '2026-03-10', 'invoice', 20_000);
    await add('SYNTH-77', '2025-12-01');
    const { invoices } = await json<{ invoices: unknown[] }>(
      await call('/api/v1/expense-receipts/repayment', { cookie: admin }),
    );
    const like = { receiptId: receipt.id, supplierName: 'Tool Shop Example (synthetic)' };
    expect(invoices).toEqual([
      { ...like, number: 'SYNTH-77', issuedOn: '2026-03-31', amountCents: 12_100 },
      { ...like, number: 'SYNTH-78', issuedOn: '2026-03-10', amountCents: 12_100 },
    ]);
  });

  it('lists what is to pay back from any period, until a day or no need is recorded', async () => {
    const receipt = await created(await submit(robin));
    const open = async () =>
      json<{ complete: boolean; receipts: { id: string }[] }>(
        await call('/api/v1/expense-receipts/repayment', { cookie: admin }),
      );
    expect(await open()).toEqual({ complete: true, receipts: [], invoices: [], repaid: [] });
    await decide(admin, receipt, 'approve');
    await env.DB.prepare("UPDATE expense_receipts SET spent_on = '2024-01-05'").run();
    expect((await open()).receipts.map((one) => one.id)).toEqual([receipt.id]);
    for (const cookie of [robin, sam])
      expect((await call('/api/v1/expense-receipts/repayment', { cookie })).status).toBe(403);

    const mark = (cookie: string, body: Record<string, unknown>) =>
      call('/api/v1/expense-receipts/repayment', {
        method: 'POST',
        cookie,
        body: { receiptIds: [receipt.id], ...body },
      });
    expect((await mark(robin, { repaidOn: null, notNeeded: true })).status).toBe(403);
    expect((await mark(admin, { repaidOn: today(), notNeeded: true })).status).toBe(422);
    expect((await mark(admin, { repaidOn: null, notNeeded: 'yes' })).status).toBe(422);
    for (let i = 0; i < 2; i += 1)
      expect((await mark(admin, { repaidOn: null, notNeeded: true })).status).toBe(200);
    expect((await open()).receipts).toEqual([]);
    const mine = await json<{ receipts: { repaymentNotNeeded: boolean }[] }>(
      await call('/api/v1/expense-receipts/mine', { cookie: robin }),
    );
    expect(mine.receipts[0]?.repaymentNotNeeded).toBe(true);
    const row = () =>
      env.DB.prepare(
        'SELECT repaid_on, repayment_not_needed, repaid_by IS NULL AS nobody FROM expense_receipts',
      ).first();
    expect(await row()).toEqual({ repaid_on: null, repayment_not_needed: 1, nobody: 0 });
    // A day recorded afterwards replaces the mark, and clearing puts it back on the list.
    expect((await mark(admin, { repaidOn: today() })).status).toBe(200);
    expect(await row()).toEqual({ repaid_on: today(), repayment_not_needed: 0, nobody: 0 });
    expect((await mark(admin, { repaidOn: null })).status).toBe(200);
    expect(await row()).toEqual({ repaid_on: null, repayment_not_needed: 0, nobody: 1 });
    expect((await open()).receipts).toHaveLength(1);
    expect(await events(receipt.id)).toEqual([
      { repaidOn: null, before: null, notNeeded: 1, notNeededBefore: 0 },
      { repaidOn: today(), before: null, notNeeded: 0, notNeededBefore: 1 },
      { repaidOn: null, before: today(), notNeeded: 0, notNeededBefore: 0 },
    ]);
  });

  it('refuses everyone else, and changes none when one receipt or the day is wrong', async () => {
    const receipt = await created(await submit(robin));
    await decide(admin, receipt, 'approve');
    expect((await repay(robin, [receipt.id], today())).status).toBe(403);
    expect((await repay(sam, [receipt.id], today())).status).toBe(403);
    expect((await repay('', [receipt.id], today())).status).toBe(401);
    expect((await repay(admin, [receipt.id, crypto.randomUUID()], today())).status).toBe(404);
    expect((await repay(admin, [], today())).status).toBe(422);
    expect((await repay(admin, [receipt.id], shift(today(), 1))).status).toBe(422);
    const early = await repay(admin, [receipt.id], shift(today(), -1));
    expect(early.status).toBe(422);
    expect(await early.text()).toContain('before-expense');
    expect(await env.DB.prepare('SELECT repaid_on FROM expense_receipts').first('repaid_on')).toBe(
      null,
    );
  });
});
