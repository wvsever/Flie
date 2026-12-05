import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const DAY = 86_400_000;

async function order(state: string): Promise<string> {
  const id = crypto.randomUUID();
  const at = new Date().toISOString();
  await env.DB.prepare(
    'INSERT INTO work_orders (id, worksite_id, title, planned_on, assignee_worker_id, state, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
  )
    .bind(
      id,
      HARBOUR,
      'Gutter (demo)',
      localDateIn(new Date(), 'Europe/Brussels'),
      ROBIN,
      state,
      DEMO.admin,
      at,
      at,
    )
    .run();
  return id;
}

/** A stored photo with its object, created `ageDays` ago. */
async function storedPhoto(
  orderId: string,
  ageDays: number,
  size = JPEG.byteLength,
): Promise<{ id: string; key: string }> {
  const id = crypto.randomUUID();
  const key = `photos/${crypto.randomUUID()}`;
  const at = new Date(Date.now() - ageDays * DAY).toISOString();
  await env.FILES.put(key, JPEG);
  await env.DB.prepare(
    "INSERT INTO work_order_photos (id, work_order_id, uploader_user_id, object_key, content_type, size_bytes, sha256, state, created_at, stored_at) VALUES (?, ?, ?, ?, 'image/jpeg', ?, ?, 'stored', ?, ?)",
  )
    .bind(id, orderId, DEMO.employee, key, size, 'b'.repeat(64), at, at)
    .run();
  return { id, key };
}

async function put(cookie: string, orderId: string): Promise<Response> {
  const request = new Request(
    `${ORIGIN}/api/v1/work-orders/${orderId}/photos/${crypto.randomUUID()}`,
    {
      method: 'PUT',
      headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
      body: JPEG,
    },
  );
  return worker.fetch(request as Request<unknown, IncomingRequestCfProperties>, workerEnv());
}

async function runMaintenance(): Promise<void> {
  const controller: ScheduledController = {
    cron: '17 3 * * *',
    scheduledTime: Date.now(),
    noRetry: () => undefined,
  };
  await worker.scheduled(controller, workerEnv());
}

const exists = async (id: string): Promise<boolean> =>
  (await env.DB.prepare('SELECT id FROM work_order_photos WHERE id = ?').bind(id).first()) !== null;

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

describe('photo policy', () => {
  it('starts with safe defaults, shows usage and saves changes with a version', async () => {
    const accepted = await order('accepted');
    await storedPhoto(accepted, 1, 1000);
    const before = await json<{
      retentionDays: number;
      budgetBytes: number;
      version: number;
      storedBytes: number;
      photoCount: number;
    }>(await call('/api/v1/photo-policy', { cookie: admin }));
    expect(before).toEqual({
      retentionDays: 730,
      budgetBytes: 8 * 1024 ** 3,
      version: 0,
      storedBytes: 1000,
      photoCount: 1,
    });
    const saved = await call('/api/v1/photo-policy', {
      method: 'PUT',
      cookie: admin,
      body: { retentionDays: 365, budgetMb: 500, version: 0 },
    });
    expect(await json(saved)).toMatchObject({
      retentionDays: 365,
      budgetBytes: 500 * 1024 ** 2,
      version: 1,
    });
    const stale = await call('/api/v1/photo-policy', {
      method: 'PUT',
      cookie: admin,
      body: { retentionDays: 90, budgetMb: 500, version: 0 },
    });
    expect(stale.status).toBe(409);
    for (const body of [
      { retentionDays: 29, budgetMb: 500, version: 1 },
      { retentionDays: 90, budgetMb: 99, version: 1 },
    ]) {
      expect(
        (await call('/api/v1/photo-policy', { method: 'PUT', cookie: admin, body })).status,
      ).toBe(422);
    }
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      expect((await call('/api/v1/photo-policy', { cookie: await signIn(userId) })).status).toBe(
        403,
      );
    }
  });

  it('refuses an upload that would pass the budget, and accepts one that fits exactly', async () => {
    await call('/api/v1/photo-policy', {
      method: 'PUT',
      cookie: admin,
      body: { retentionDays: 365, budgetMb: 100, version: 0 },
    });
    const open = await order('in-progress');
    // Other work's photos count towards the same budget (and keep this order under its 20-photo limit).
    const filler = await order('accepted');
    const budget = 100 * 1024 * 1024;
    // Fill the budget to exactly two test photos short, in records of at most 2 MiB each.
    let remaining = budget - 2 * JPEG.byteLength;
    while (remaining > 0) {
      const size = Math.min(remaining, 2 * 1024 * 1024);
      await storedPhoto(filler, 1, size);
      remaining -= size;
    }
    const robin = await signIn(DEMO.employee);
    expect((await put(robin, open)).status).toBe(201);
    expect((await put(robin, open)).status).toBe(201);
    const over = await put(robin, open);
    expect(over.status).toBe(409);
    expect((await json<{ reason: string }>(over)).reason).toBe('storage-budget');
  });
});

describe('photo retention', () => {
  it('deletes old photos of accepted orders at the boundary, keeps open work, and is safe to repeat', async () => {
    await call('/api/v1/photo-policy', {
      method: 'PUT',
      cookie: admin,
      body: { retentionDays: 30, budgetMb: 1000, version: 0 },
    });
    const accepted = await order('accepted');
    const completed = await order('completed');
    const expired = await storedPhoto(accepted, 31);
    const justInside = await storedPhoto(accepted, 29);
    const openWork = await storedPhoto(completed, 400);

    await runMaintenance();
    expect(await exists(expired.id)).toBe(false);
    expect(await env.FILES.head(expired.key)).toBeNull();
    expect(await exists(justInside.id)).toBe(true);
    expect(await exists(openWork.id)).toBe(true);
    expect(await env.FILES.head(openWork.key)).not.toBeNull();
    const audit = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'work-order.photo-expired'",
    ).first<{ n: number }>();
    expect(audit?.n).toBe(1);

    await runMaintenance();
    const again = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM audit_events WHERE action = 'work-order.photo-expired'",
    ).first<{ n: number }>();
    expect(again?.n).toBe(1);
    expect(await exists(justInside.id)).toBe(true);
  });
});

/** A decided receipt with its stored photo and one audit event, decided at `decidedAt`. */
async function decidedReceipt(
  decidedAt: string,
  state: 'approved' | 'rejected' = 'approved',
): Promise<{ id: string; key: string }> {
  const id = crypto.randomUUID();
  const key = `receipts/${crypto.randomUUID()}`;
  await env.FILES.put(key, JPEG);
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category, object_key, content_type, size_bytes, sha256, state, decision_reason, decided_by, decided_at, created_at, submitted_at) VALUES (?, ?, ?, ?, 1250, 'parking', ?, 'image/jpeg', ?, ?, ?, ?, ?, ?, ?, ?)",
    ).bind(
      id,
      DEMO.employee,
      HARBOUR,
      decidedAt.slice(0, 10),
      key,
      JPEG.byteLength,
      'c'.repeat(64),
      state,
      state === 'rejected' ? 'Not a company cost (demo)' : null,
      DEMO.admin,
      decidedAt,
      decidedAt,
      decidedAt,
    ),
    env.DB.prepare(
      "INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at) VALUES (?, ?, 'expense-receipt.approved', 'expense-receipt', ?, ?)",
    ).bind(crypto.randomUUID(), DEMO.admin, id, decidedAt),
  ]);
  return { id, key };
}

const receiptExists = async (id: string): Promise<boolean> =>
  (await env.DB.prepare('SELECT id FROM expense_receipts WHERE id = ?').bind(id).first()) !== null;

const receiptAudit = async (id: string): Promise<number> =>
  (await env.DB.prepare(
    "SELECT count(*) AS n FROM audit_events WHERE resource_type = 'expense-receipt' AND resource_id = ?",
  )
    .bind(id)
    .first<number>('n')) ?? 0;

describe('receipt retention under Record retention (ADR 0037 amendment of 5 December 2026)', () => {
  const putPolicy = (cookie: string, body: Record<string, unknown>): Promise<Response> =>
    call('/api/v1/retention-policy', { method: 'PUT', cookie, body });

  it('is seven years by default; only an administrator changes it, to 1 to 30 whole years, audited', async () => {
    expect(await json(await call('/api/v1/retention-policy', { cookie: admin }))).toMatchObject({
      receiptYears: 7,
      version: 0,
    });
    for (const userId of [DEMO.supervisor, DEMO.employee])
      expect((await putPolicy(await signIn(userId), { receiptYears: 1, version: 0 })).status).toBe(
        403,
      );
    expect((await putPolicy('', { receiptYears: 1, version: 0 })).status).toBe(401);
    for (const value of [0, 31, 7.5, '7', null, true]) {
      const refused = await putPolicy(admin, { receiptYears: value, version: 0 });
      expect(refused.status).toBe(422);
      expect(await json(refused)).toMatchObject({ field: 'receiptYears' });
    }
    expect(await env.DB.prepare('SELECT count(*) AS n FROM retention_policy').first('n')).toBe(0);

    // Nothing blocks: the shortest and the longest period are saved.
    expect(await json(await putPolicy(admin, { receiptYears: 1, version: 0 }))).toMatchObject({
      receiptYears: 1,
      timeRecordYears: null,
      version: 1,
    });
    expect(await json(await putPolicy(admin, { receiptYears: 30, version: 1 }))).toMatchObject({
      receiptYears: 30,
      version: 2,
    });
    // Setting another period keeps the receipt period.
    expect(await json(await putPolicy(admin, { planYears: 2, version: 2 }))).toMatchObject({
      planYears: 2,
      receiptYears: 30,
      version: 3,
    });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'retention-policy.update' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(
      audit.results.map(
        (row) => (JSON.parse(row.metadata) as { receiptYears: number }).receiptYears,
      ),
    ).toEqual([1, 30, 30]);
  });

  it('deletes receipts after 31 December of the receipt period, and photos after the photo period', async () => {
    const year = Number(localDateIn(new Date(), 'Europe/Brussels').slice(0, 4));
    const accepted = await order('accepted');
    // Photo period: 730 days by default.
    const oldPhoto = await storedPhoto(accepted, 731);
    const youngPhoto = await storedPhoto(accepted, 729);
    // Receipt period: seven years after the year of the decision, in Brussels time.
    const pastPeriod = await decidedReceipt(`${String(year - 8)}-12-31T12:00:00.000Z`);
    const rejectedPastPeriod = await decidedReceipt(
      `${String(year - 8)}-06-01T12:00:00.000Z`,
      'rejected',
    );
    // 23:30 UTC on 31 December is already 1 January in Brussels: kept to the end of this year.
    const newYearInBrussels = await decidedReceipt(`${String(year - 8)}-12-31T23:30:00.000Z`);
    const lastYearKept = await decidedReceipt(`${String(year - 7)}-01-01T12:00:00.000Z`);
    const pastPhotoPeriod = await decidedReceipt(new Date(Date.now() - 731 * DAY).toISOString());

    await runMaintenance();
    expect(await exists(oldPhoto.id)).toBe(false);
    expect(await env.FILES.head(oldPhoto.key)).toBeNull();
    expect(await exists(youngPhoto.id)).toBe(true);
    for (const gone of [pastPeriod, rejectedPastPeriod]) {
      expect(await receiptExists(gone.id)).toBe(false);
      expect(await env.FILES.head(gone.key)).toBeNull();
      expect(await receiptAudit(gone.id)).toBe(0);
    }
    for (const kept of [newYearInBrussels, lastYearKept, pastPhotoPeriod]) {
      expect(await receiptExists(kept.id)).toBe(true);
      expect(await env.FILES.head(kept.key)).not.toBeNull();
      expect(await receiptAudit(kept.id)).toBe(1);
    }

    // One year: a receipt decided last year goes, this year's stays; photos keep their own period.
    await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { receiptYears: 1, version: 0 },
    });
    const lastYear = await decidedReceipt(`${String(year - 1)}-07-01T12:00:00.000Z`);
    const twoYearsAgo = await decidedReceipt(`${String(year - 2)}-07-01T12:00:00.000Z`);
    const thisYear = await decidedReceipt(`${String(year)}-01-01T12:00:00.000Z`);
    await runMaintenance();
    expect(await receiptExists(twoYearsAgo.id)).toBe(false);
    expect(await receiptExists(lastYear.id)).toBe(true);
    expect(await receiptExists(thisYear.id)).toBe(true);
    expect(await exists(youngPhoto.id)).toBe(true);
  });
});
