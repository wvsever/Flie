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
      receiptRetentionDays: number;
      version: number;
      storedBytes: number;
      photoCount: number;
    }>(await call('/api/v1/photo-policy', { cookie: admin }));
    expect(before).toEqual({
      retentionDays: 730,
      budgetBytes: 8 * 1024 ** 3,
      receiptRetentionDays: 2922,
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
      // A form that does not send the receipt period keeps it.
      receiptRetentionDays: 2922,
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

/** A decided receipt with its stored photo, decided `ageDays` ago. */
async function decidedReceipt(
  ageDays: number,
  state: 'approved' | 'rejected' = 'approved',
): Promise<{ id: string; key: string }> {
  const id = crypto.randomUUID();
  const key = `receipts/${crypto.randomUUID()}`;
  const at = new Date(Date.now() - ageDays * DAY).toISOString();
  await env.FILES.put(key, JPEG);
  await env.DB.prepare(
    "INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category, object_key, content_type, size_bytes, sha256, state, decision_reason, decided_by, decided_at, created_at, submitted_at) VALUES (?, ?, ?, ?, 1250, 'parking', ?, 'image/jpeg', ?, ?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(
      id,
      DEMO.employee,
      HARBOUR,
      at.slice(0, 10),
      key,
      JPEG.byteLength,
      'c'.repeat(64),
      state,
      state === 'rejected' ? 'Not a company cost (demo)' : null,
      DEMO.admin,
      at,
      at,
      at,
    )
    .run();
  return { id, key };
}

const receiptExists = async (id: string): Promise<boolean> =>
  (await env.DB.prepare('SELECT id FROM expense_receipts WHERE id = ?').bind(id).first()) !== null;

describe('receipt retention setting (ADR 0037 amendment of 5 December 2026)', () => {
  it('only an administrator changes it, within 30 to 3650 whole days, and the change is audited', async () => {
    const put = (cookie: string, receiptRetentionDays: unknown, version: number) =>
      call('/api/v1/photo-policy', {
        method: 'PUT',
        cookie,
        body: { retentionDays: 730, budgetMb: 8192, receiptRetentionDays, version },
      });
    for (const userId of [DEMO.supervisor, DEMO.employee])
      expect((await put(await signIn(userId), 30, 0)).status).toBe(403);
    expect((await put('', 30, 0)).status).toBe(401);
    for (const days of [29, 3651, 2922.5, '2922', null]) {
      const refused = await put(admin, days, 0);
      expect(refused.status).toBe(422);
      expect(await json(refused)).toMatchObject({ field: 'receiptRetentionDays' });
    }
    expect(await env.DB.prepare('SELECT count(*) AS n FROM photo_policy').first('n')).toBe(0);

    expect(await json(await put(admin, 30, 0))).toMatchObject({
      retentionDays: 730,
      receiptRetentionDays: 30,
      version: 1,
    });
    expect(await json(await put(admin, 3650, 1))).toMatchObject({
      receiptRetentionDays: 3650,
      version: 2,
    });
    // Saving the photo settings without the receipt period keeps it.
    const kept = await call('/api/v1/photo-policy', {
      method: 'PUT',
      cookie: admin,
      body: { retentionDays: 400, budgetMb: 8192, version: 2 },
    });
    expect(await json(kept)).toMatchObject({ retentionDays: 400, receiptRetentionDays: 3650 });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'photo-policy.update' ORDER BY occurred_at, rowid",
    ).all<{ metadata: string }>();
    expect(
      audit.results.map(
        (row) =>
          (JSON.parse(row.metadata) as { receiptRetentionDays: number }).receiptRetentionDays,
      ),
    ).toEqual([30, 3650, 3650]);
  });

  it('an installation that saved photo settings before migration 0063 keeps receipts eight years', async () => {
    await env.DB.prepare(
      "INSERT INTO photo_policy (id, retention_days, budget_bytes, version, updated_by, updated_at) VALUES (1, 365, 104857600, 1, ?, '2026-01-05T08:00:00Z')",
    )
      .bind(DEMO.admin)
      .run();
    expect(await json(await call('/api/v1/photo-policy', { cookie: admin }))).toMatchObject({
      retentionDays: 365,
      receiptRetentionDays: 2922,
    });
  });

  it('the cleanup deletes receipts only after the receipt period, and photos after the photo period', async () => {
    const accepted = await order('accepted');
    // Defaults: photos 730 days, receipts 2,922 days.
    const oldPhoto = await storedPhoto(accepted, 731);
    const youngPhoto = await storedPhoto(accepted, 729);
    const pastPhotoPeriod = await decidedReceipt(731);
    const rejectedPastPhotoPeriod = await decidedReceipt(2000, 'rejected');
    const pastReceiptPeriod = await decidedReceipt(2923);
    const rejectedPastReceiptPeriod = await decidedReceipt(2923, 'rejected');
    const justInside = await decidedReceipt(2921);

    await runMaintenance();
    expect(await exists(oldPhoto.id)).toBe(false);
    expect(await env.FILES.head(oldPhoto.key)).toBeNull();
    expect(await exists(youngPhoto.id)).toBe(true);
    for (const kept of [pastPhotoPeriod, rejectedPastPhotoPeriod, justInside]) {
      expect(await receiptExists(kept.id)).toBe(true);
      expect(await env.FILES.head(kept.key)).not.toBeNull();
    }
    for (const gone of [pastReceiptPeriod, rejectedPastReceiptPeriod]) {
      expect(await receiptExists(gone.id)).toBe(false);
      expect(await env.FILES.head(gone.key)).toBeNull();
    }

    // A shorter receipt period than the photos': receipts go first, photos stay.
    await call('/api/v1/photo-policy', {
      method: 'PUT',
      cookie: admin,
      body: { retentionDays: 3650, budgetMb: 8192, receiptRetentionDays: 30, version: 0 },
    });
    const recent = await decidedReceipt(29);
    await runMaintenance();
    expect(await receiptExists(pastPhotoPeriod.id)).toBe(false);
    expect(await env.FILES.head(pastPhotoPeriod.key)).toBeNull();
    expect(await receiptExists(justInside.id)).toBe(false);
    expect(await receiptExists(recent.id)).toBe(true);
    expect(await exists(youngPhoto.id)).toBe(true);
  });
});
