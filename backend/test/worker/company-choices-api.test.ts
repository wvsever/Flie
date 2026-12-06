import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO, call, json, resetDatabase, signIn } from '../support/api';
import { D1ExpenseReceiptStore } from '../../src/worker/adapters/d1-expense-receipt-store';

// ADR 0045: company choices. Administrators change them, supervisors read them without who
// chose, workers are refused. Synthetic data only.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DEFAULTS = {
  subcontractorCounting: 'every-level',
  agencyAttendance: 'rsz-service',
  withholdingYears: 7,
  withholdingEvidence: 'optional',
  invoiceArchive: false,
  workerInvoiceFields: false,
  workerExpenseReceipts: false,
  workerTimeOff: false,
  workerSnags: false,
  workerTrips: false,
  workerMaterials: false,
  workerSignature: false,
};

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const choices = (cookie: string | null, body?: Record<string, unknown>) =>
  call(
    '/api/v1/company-choices',
    body === undefined ? { cookie } : { method: 'PUT', cookie, body },
  );

async function problem(response: Response): Promise<Record<string, unknown>> {
  return { status: response.status, ...(await json(response)) };
}

describe('company choices (ADR 0045)', () => {
  it('starts on the careful reading, version 0, with no change recorded', async () => {
    expect(await json(await choices(admin))).toEqual({
      ...DEFAULTS,
      changes: {
        subcontractorCounting: null,
        agencyAttendance: null,
        withholding: null,
        invoiceArchive: null,
        workerInvoiceFields: null,
        workerScreens: null,
      },
      version: 0,
    });
  });

  it('refuses a worker, lets a supervisor read without names, and only an administrator save', async () => {
    const supervisor = await signIn(DEMO.supervisor);
    const employee = await signIn(DEMO.employee);
    expect((await choices(null)).status).toBe(401);
    expect((await choices(null, { ...DEFAULTS, version: 0 })).status).toBe(401);
    expect((await choices(employee)).status).toBe(403);
    for (const cookie of [supervisor, employee])
      expect(
        (await choices(cookie, { ...DEFAULTS, withholdingYears: 10, version: 0 })).status,
      ).toBe(403);

    expect(
      (await choices(admin, { ...DEFAULTS, subcontractorCounting: 'direct-only', version: 0 }))
        .status,
    ).toBe(200);
    const read = await json<{ changes: Record<string, { at: string; byName: string | null }> }>(
      await choices(supervisor),
    );
    expect(read.changes['subcontractorCounting']?.byName).toBeNull();
    expect(read.changes['subcontractorCounting']?.at).toMatch(/Z$/);
  });

  it('validates every value and the version', async () => {
    for (const [field, value] of [
      ['subcontractorCounting', 'some'],
      ['agencyAttendance', 'agency'],
      ['withholdingYears', 0],
      ['withholdingYears', 31],
      ['withholdingEvidence', 'always'],
      ['invoiceArchive', 1],
      ['workerInvoiceFields', 'yes'],
    ] as const)
      expect(
        await problem(await choices(admin, { ...DEFAULTS, [field]: value, version: 0 })),
      ).toMatchObject({ status: 422, field });
    expect(await problem(await choices(admin, { ...DEFAULTS }))).toMatchObject({
      status: 422,
      field: 'version',
    });
  });

  it('saves against the version read, stamps the changed card and audits each save', async () => {
    const saved = await choices(admin, {
      ...DEFAULTS,
      withholdingYears: 10,
      withholdingEvidence: 'every-check',
      version: 0,
    });
    expect(saved.status).toBe(200);
    const body = await json<Record<string, unknown> & { changes: Record<string, unknown> }>(saved);
    expect(body).toMatchObject({
      withholdingYears: 10,
      withholdingEvidence: 'every-check',
      version: 1,
    });
    expect(body.changes['withholding']).toMatchObject({ byName: expect.any(String) as unknown });
    expect(body.changes['subcontractorCounting']).toBeNull();

    // The same values again change nothing: a retried save answers the stored choices.
    const replay = await choices(admin, {
      ...DEFAULTS,
      withholdingYears: 10,
      withholdingEvidence: 'every-check',
      version: 0,
    });
    expect(replay.status).toBe(200);
    expect(await json(replay)).toMatchObject({ version: 1 });
    // Other values on the version first read are refused; the stored choice stays.
    expect(
      await problem(await choices(admin, { ...DEFAULTS, agencyAttendance: 'flie', version: 0 })),
    ).toMatchObject({ status: 409, reason: 'stale-version' });
    expect(
      (
        await choices(admin, {
          ...DEFAULTS,
          withholdingYears: 10,
          withholdingEvidence: 'every-check',
          agencyAttendance: 'flie',
          version: 1,
        })
      ).status,
    ).toBe(200);

    const audits = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'company-choices.update' ORDER BY occurred_at, metadata",
    ).all<{ metadata: string }>();
    expect(audits.results.map((row) => JSON.parse(row.metadata) as unknown)).toEqual([
      {
        changed: ['withholding'],
        subcontractorCounting: 'every-level',
        agencyAttendance: 'rsz-service',
        withholdingYears: 10,
        withholdingEvidence: 'every-check',
        invoiceArchive: 0,
        workerInvoiceFields: 0,
        workerExpenseReceipts: 0,
        workerTimeOff: 0,
        workerSnags: 0,
        workerTrips: 0,
        workerMaterials: 0,
        workerSignature: 0,
      },
      {
        changed: ['agencyAttendance'],
        subcontractorCounting: 'every-level',
        agencyAttendance: 'flie',
        withholdingYears: 10,
        withholdingEvidence: 'every-check',
        invoiceArchive: 0,
        workerInvoiceFields: 0,
        workerExpenseReceipts: 0,
        workerTimeOff: 0,
        workerSnags: 0,
        workerTrips: 0,
        workerMaterials: 0,
        workerSignature: 0,
      },
    ]);
  });

  it('asks workers for the invoice fields only once switched on, and keeps it from an older page', async () => {
    const employee = await signIn(DEMO.employee);
    const sites = async () =>
      (
        await json<{ askInvoiceFields: boolean }>(
          await call('/api/v1/expense-receipts/sites', { cookie: employee }),
        )
      ).askInvoiceFields;
    // Off by default: a worker's form stays as it was (decision of 6 December 2026).
    expect(await sites()).toBe(false);
    const on = await choices(admin, { ...DEFAULTS, workerInvoiceFields: true, version: 0 });
    expect(on.status).toBe(200);
    expect(await json(on)).toMatchObject({
      workerInvoiceFields: true,
      changes: { workerInvoiceFields: { byName: expect.any(String) as unknown } },
    });
    expect(await sites()).toBe(true);
    // A page saved before the choice existed sends no value for it: the stored one stays.
    const older: Record<string, unknown> = { ...DEFAULTS };
    delete older['workerInvoiceFields'];
    const saved = await choices(admin, { ...older, withholdingYears: 9, version: 1 });
    expect(await json(saved)).toMatchObject({ workerInvoiceFields: true, version: 2 });
    expect(await sites()).toBe(true);
  });
});

describe('the invoice archive (ADR 0045)', () => {
  const receipt = (id: string, state: 'submitted' | 'approved', spentOn: string) =>
    env.DB.prepare(
      `INSERT INTO expense_receipts (id, submitted_by, worksite_id, spent_on, amount_cents, category,
         object_key, content_type, size_bytes, sha256, state, decided_by, decided_at, version,
         created_at, submitted_at)
       VALUES (?, ?, ?, ?, 1250, 'parking', ?, 'image/webp', 100, ?, ?, ?, ?, 1,
         '2020-01-02T08:00:00Z', '2020-01-02T08:00:00Z')`,
    )
      .bind(
        id,
        DEMO.employee,
        HARBOUR,
        spentOn,
        `receipts/${id}`,
        'a'.repeat(64),
        state,
        state === 'approved' ? DEMO.admin : null,
        state === 'approved' ? '2020-01-03T08:00:00Z' : null,
      )
      .run();
  const archiveUntil = async (id: string) =>
    (
      await env.DB.prepare('SELECT archive_until FROM expense_receipts WHERE id = ?')
        .bind(id)
        .first<{ archive_until: string | null }>()
    )?.archive_until;

  it('keeps approved receipts seven years after their year, through retention, once switched on', async () => {
    const before = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b01';
    const after = '6f1d2c3b-4a5e-4f6a-8b7c-9d0e1f2a3b02';
    await receipt(before, 'approved', '2020-01-02');
    await receipt(after, 'submitted', '2020-01-02');
    const store = new D1ExpenseReceiptStore(env.DB);
    // Decided long ago and past the receipt period: retention would take it today.
    expect(
      (await store.expired('2026-01-01T00:00:00Z', '2026-12-06', 10)).map((r) => r.id),
    ).toEqual([before]);

    expect((await choices(admin, { ...DEFAULTS, invoiceArchive: true, version: 0 })).status).toBe(
      200,
    );
    expect(await archiveUntil(before)).toBe('2027-12-31');
    expect(await archiveUntil(after)).toBeNull();
    expect(await store.expired('2026-01-01T00:00:00Z', '2026-12-06', 10)).toEqual([]);
    expect(
      (await store.expired('2026-01-01T00:00:00Z', '2028-01-01', 10)).map((r) => r.id),
    ).toEqual([before]);

    // Approved while the archive is on: kept too.
    const decided = await call(`/api/v1/expense-receipts/${after}/decision`, {
      method: 'POST',
      cookie: admin,
      body: { decision: 'approve', version: 1 },
    });
    expect(decided.status).toBe(200);
    expect(await archiveUntil(after)).toBe('2027-12-31');

    // Switching it off keeps every date already set.
    expect((await choices(admin, { ...DEFAULTS, version: 1 })).status).toBe(200);
    expect(await archiveUntil(before)).toBe('2027-12-31');
  });
});
