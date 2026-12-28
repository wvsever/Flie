import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC15, ADR 0038: temporary agency workers and the hours on agency invoices, for administrators
// only. Hours are typed from the invoice; nothing is received from an agency.
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const UNKNOWN = '00000000-0000-4000-8000-000000000000';
const WEEK = '2026-06-08';
const HOUR = 3_600_000;

interface Employer {
  id: string;
  temporaryAgency: boolean;
  version: number;
}
interface Line {
  id: string;
  employerId: string;
  weekStart: string;
  workerId: string;
  invoiceReference: string;
  invoicedMinutes: number;
  decision: string;
  decisionNote: string | null;
  decidedApprovedMinutes: number | null;
  decidedByName?: string | null;
  withdrawnAt: string | null;
  version: number;
}

let admin = '';
let supervisor = '';
let worker = '';
let agency = '';
let placed = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
  const created = await call('/api/v1/employers', {
    method: 'POST',
    cookie: admin,
    body: { displayName: 'Example Temp Agency (demo)', temporaryAgency: true },
  });
  expect(created.status).toBe(201);
  agency = (await json<Employer>(created)).id;
  const hired = await call('/api/v1/workers', {
    method: 'POST',
    cookie: admin,
    body: {
      displayName: 'Pat Placed (demo, no login)',
      employerId: agency,
      startsOn: '2026-06-01',
    },
  });
  expect(hired.status).toBe(201);
  placed = (await json<{ id: string }>(hired)).id;
});

/** An approved week whose snapshot holds `hours` of work: on Monday, or per day from Monday. */
async function approve(workerId: string, week: string, hours: number | number[]): Promise<void> {
  const at = `${week}T17:00:00.000Z`;
  const dailyMs = [hours].flat().map((day) => day * HOUR);
  const snapshot = JSON.stringify({ dailyMs, totalMs: dailyMs.reduce((sum, ms) => sum + ms, 0) });
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO timesheets (worker_id, week_start, state, revision, approved_by, approved_at, snapshot, version, updated_at)
       VALUES (?, ?, 'approved', 'r1', ?, ?, ?, 1, ?)
       ON CONFLICT (worker_id, week_start) DO UPDATE SET state = 'approved', snapshot = excluded.snapshot, version = version + 1`,
    ).bind(workerId, week, DEMO.admin, at, snapshot, at),
  ]);
}

async function addLine(
  body: Record<string, unknown> = {},
  cookie = admin,
  id: string = crypto.randomUUID(),
): Promise<Response> {
  return call('/api/v1/agency-invoice-lines', {
    method: 'POST',
    cookie,
    body: {
      id,
      employerId: agency,
      week: WEEK,
      workerId: placed,
      invoiceReference: 'SYNTH-INV-2026-0042',
      invoicedMinutes: 40 * 60,
      ...body,
    },
  });
}

async function line(response: Response, status = 201): Promise<Line> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ line: Line }>(response)).line;
}

const decide = (id: string, body: Record<string, unknown>, cookie = admin): Promise<Response> =>
  call(`/api/v1/agency-invoice-lines/${id}/decision`, { method: 'PUT', cookie, body });

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

describe('agency invoices', () => {
  it('lists 38 approved against 40 invoiced, and the office disputes the two hours with a note', async () => {
    await approve(placed, WEEK, 38);
    const added = await line(await addLine());
    expect(added).toMatchObject({ invoicedMinutes: 2400, decision: 'open', version: 1 });

    const week = await json<{ lines: Line[] }>(
      await call(`/api/v1/agency-invoices?week=${WEEK}`, { cookie: admin }),
    );
    expect(week.lines).toHaveLength(1);
    // The approved figure the browser compares with comes from the payroll week (ADR 0023).
    const payroll = await json<{ workers: { workerId: string; totalMs: number | null }[] }>(
      await call(`/api/v1/payroll/week?week=${WEEK}`, { cookie: admin }),
    );
    expect(payroll.workers.find((w) => w.workerId === placed)?.totalMs).toBe(38 * HOUR);

    // A dispute needs a note.
    const bare = await decide(added.id, {
      version: 1,
      decision: 'disputed',
      approvedMinutes: 2280,
    });
    expect(bare.status).toBe(422);
    const disputed = await decide(added.id, {
      version: 1,
      decision: 'disputed',
      note: 'Two hours more than approved; asked the agency for a credit note.',
      approvedMinutes: 2280,
    });
    expect(disputed.status, await disputed.clone().text()).toBe(200);
    expect(await json<Line>(disputed)).toMatchObject({
      decision: 'disputed',
      decidedApprovedMinutes: 2280,
      version: 2,
    });
    const listed = await json<{ lines: Line[] }>(
      await call(`/api/v1/agency-invoices?week=${WEEK}`, { cookie: admin }),
    );
    expect(listed.lines[0]?.decidedByName).toBe('Alex Admin (demo)');

    // No reference, hours or note in the audit trail.
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'agency-invoice-line'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((r) => r.action)).toEqual([
      'agency-invoice.line-added',
      'agency-invoice.decided',
    ]);
    const metadata = audit.results.map((r) => r.metadata).join();
    expect(metadata).not.toContain('SYNTH');
    expect(metadata).not.toContain('credit');
  });

  it('accepts a line, with or without a note, and a week with nothing approved', async () => {
    await approve(placed, WEEK, 40);
    const matching = await line(await addLine());
    const accepted = await decide(matching.id, {
      version: 1,
      decision: 'accepted',
      approvedMinutes: 2400,
    });
    expect(await json<Line>(accepted)).toMatchObject({ decision: 'accepted', decisionNote: null });

    // A week without approved time: the office decides against nothing approved.
    const later = await line(await addLine({ week: '2026-06-15', invoicedMinutes: 480 }));
    const refused = await decide(later.id, {
      version: 1,
      decision: 'disputed',
      note: 'Not on site that week.',
      approvedMinutes: 0,
    });
    expect(await reason(refused)).toBe('stale-approval');
    const disputed = await decide(later.id, {
      version: 1,
      decision: 'disputed',
      note: 'Not on site that week.',
      approvedMinutes: null,
    });
    expect(await json<Line>(disputed)).toMatchObject({ decidedApprovedMinutes: null });
  });

  it('refuses a decision made on approved hours that changed since', async () => {
    await approve(placed, WEEK, 38);
    const added = await line(await addLine());
    await approve(placed, WEEK, 39);
    const stale = await decide(added.id, {
      version: 1,
      decision: 'accepted',
      approvedMinutes: 2280,
    });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-approval');
  });

  it('compares only the days the agency engaged the worker in a mixed week', async () => {
    // Eight hours a day from Monday to Thursday; the agency's engagement ends on Tuesday.
    await approve(placed, WEEK, [8, 8, 8, 8]);
    const added = await line(await addLine({ invoicedMinutes: 16 * 60 }));
    const { workers } = await json<{
      workers: { id: string; engagements: { id: string; version: number }[] }[];
    }>(await call('/api/v1/workers', { cookie: admin }));
    const engagement = workers.find((w) => w.id === placed)?.engagements[0];
    const ended = await call(`/api/v1/engagements/${engagement?.id ?? ''}/end`, {
      method: 'POST',
      cookie: admin,
      body: { endsOn: '2026-06-09', version: engagement?.version ?? 0 },
    });
    expect(ended.status).toBe(200);
    const whole = await decide(added.id, {
      version: 1,
      decision: 'accepted',
      approvedMinutes: 32 * 60,
    });
    expect(whole.status).toBe(409);
    expect(await reason(whole)).toBe('stale-approval');
    const own = await decide(added.id, {
      version: 1,
      decision: 'accepted',
      approvedMinutes: 16 * 60,
    });
    expect(own.status, await own.clone().text()).toBe(200);
    expect(await json<Line>(own)).toMatchObject({
      decision: 'accepted',
      decidedApprovedMinutes: 16 * 60,
    });
  });

  it('is safe to replay, and refuses a stale version and a reused id', async () => {
    await approve(placed, WEEK, 38);
    const id = crypto.randomUUID();
    const first = await line(await addLine({}, admin, id));
    const again = await line(await addLine({}, admin, id), 200);
    expect(again).toEqual(first);
    expect(await reason(await addLine({ invoicedMinutes: 100 }, admin, id))).toBe(
      'mutation-reused',
    );
    // A second line for the same agency, week and worker is refused.
    expect(await reason(await addLine())).toBe('line-exists');

    const body = {
      version: 1,
      decision: 'disputed',
      note: 'Two hours too many.',
      approvedMinutes: 2280,
    };
    const decided = await decide(id, body);
    const replayed = await decide(id, body);
    expect(replayed.status).toBe(200);
    expect(await json(replayed)).toEqual(await json(decided));
    // Another decision on the version already used is stale.
    const stale = await decide(id, { ...body, decision: 'accepted' });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');

    // Correcting the hours opens the decision again; the same correction replays.
    const change = { version: 2, invoicedMinutes: 38 * 60 };
    const corrected = await call(`/api/v1/agency-invoice-lines/${id}`, {
      method: 'PATCH',
      cookie: admin,
      body: change,
    });
    expect(await json<Line>(corrected)).toMatchObject({
      invoicedMinutes: 2280,
      decision: 'open',
      decisionNote: null,
      version: 3,
    });
    const correctedAgain = await call(`/api/v1/agency-invoice-lines/${id}`, {
      method: 'PATCH',
      cookie: admin,
      body: change,
    });
    expect(correctedAgain.status).toBe(200);
    const staleChange = await call(`/api/v1/agency-invoice-lines/${id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: 2, invoicedMinutes: 100 },
    });
    expect(await reason(staleChange)).toBe('stale-version');

    // Withdrawn by mistake: it leaves the week and makes room for a new line.
    const withdrawn = await call(`/api/v1/agency-invoice-lines/${id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: 3, withdrawn: true },
    });
    expect((await json<Line>(withdrawn)).withdrawnAt).not.toBeNull();
    expect(
      (
        await json<{ lines: Line[] }>(
          await call(`/api/v1/agency-invoices?week=${WEEK}`, { cookie: admin }),
        )
      ).lines,
    ).toEqual([]);
    expect(await reason(await decide(id, { ...body, version: 4 }))).toBe('withdrawn');
    await line(await addLine());
  });

  it('needs an agency and a worker it engaged that week; ending the engagement keeps the history', async () => {
    // Not an agency.
    expect(await reason(await addLine({ employerId: ROOFING }))).toBe('not-an-agency');
    // Robin works for the company, not for the agency.
    expect(await reason(await addLine({ workerId: ROBIN }))).toBe('no-agency-engagement');
    // Before the engagement started.
    expect(await reason(await addLine({ week: '2026-05-25' }))).toBe('no-agency-engagement');

    const before = await line(await addLine());
    const { workers } = await json<{
      workers: { id: string; engagements: { id: string; version: number }[] }[];
    }>(await call('/api/v1/workers', { cookie: admin }));
    const engagement = workers.find((w) => w.id === placed)?.engagements[0];
    const ended = await call(`/api/v1/engagements/${engagement?.id ?? ''}/end`, {
      method: 'POST',
      cookie: admin,
      body: { endsOn: '2026-06-10', version: engagement?.version ?? 0 },
    });
    expect(ended.status).toBe(200);
    // The line stays, and the week the engagement ended in can still be invoiced.
    const listed = await json<{ lines: Line[] }>(
      await call(`/api/v1/agency-invoices?week=${WEEK}`, { cookie: admin }),
    );
    expect(listed.lines.map((l) => l.id)).toEqual([before.id]);
    expect(await reason(await addLine({ week: '2026-06-15' }))).toBe('no-agency-engagement');
  });

  it('marks an employer as an agency, but never the company itself', async () => {
    const { employers } = await json<{ employers: Employer[] }>(
      await call('/api/v1/employers', { cookie: admin }),
    );
    const own = employers.find((e) => e.id === OWN);
    const refused = await call(`/api/v1/employers/${OWN}`, {
      method: 'PATCH',
      cookie: admin,
      body: { temporaryAgency: true, version: own?.version ?? 1 },
    });
    expect(await reason(refused)).toBe('own-company');
    const roofing = employers.find((e) => e.id === ROOFING);
    expect(roofing?.temporaryAgency).toBe(false);
    const marked = await call(`/api/v1/employers/${ROOFING}`, {
      method: 'PATCH',
      cookie: admin,
      body: { temporaryAgency: true, version: roofing?.version ?? 1 },
    });
    expect(await json<Employer>(marked)).toMatchObject({ temporaryAgency: true });
    const wrong = await call(`/api/v1/employers/${ROOFING}`, {
      method: 'PATCH',
      cookie: admin,
      body: { temporaryAgency: 'yes', version: 2 },
    });
    expect(wrong.status).toBe(422);
  });

  it('answers 404 to supervisors and workers, and for unknown identifiers', async () => {
    const created = await line(await addLine());
    for (const cookie of [supervisor, worker]) {
      expect((await call(`/api/v1/agency-invoices?week=${WEEK}`, { cookie })).status).toBe(404);
      expect((await addLine({}, cookie)).status).toBe(404);
      const patch = await call(`/api/v1/agency-invoice-lines/${created.id}`, {
        method: 'PATCH',
        cookie,
        body: { version: 1, invoicedMinutes: 1 },
      });
      expect(patch.status).toBe(404);
      const decision = await decide(
        created.id,
        { version: 1, decision: 'accepted', approvedMinutes: null },
        cookie,
      );
      expect(decision.status).toBe(404);
    }
    expect((await call(`/api/v1/agency-invoices?week=${WEEK}`)).status).toBe(401);

    expect((await addLine({ employerId: UNKNOWN })).status).toBe(404);
    expect((await addLine({ workerId: UNKNOWN })).status).toBe(404);
    expect(
      (await decide(UNKNOWN, { version: 1, decision: 'accepted', approvedMinutes: null })).status,
    ).toBe(404);
    const unknownPatch = await call(`/api/v1/agency-invoice-lines/${UNKNOWN}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: 1, withdrawn: true },
    });
    expect(unknownPatch.status).toBe(404);
  });

  it('checks what is typed', async () => {
    expect((await call('/api/v1/agency-invoices?week=2026-06-09', { cookie: admin })).status).toBe(
      422,
    );
    for (const body of [
      { week: '2026-06-09' },
      { invoicedMinutes: -1 },
      { invoicedMinutes: 10_081 },
      { invoicedMinutes: 1.5 },
      { invoiceReference: '' },
      { invoiceReference: 'x'.repeat(41) },
      { id: 'not-a-uuid' },
    ])
      expect((await addLine(body)).status, JSON.stringify(body)).toBe(422);
  });

  it('puts the lines in the worker’s data export', async () => {
    await approve(placed, WEEK, 38);
    await line(await addLine());
    const exported = await json<{ sections: Record<string, unknown[]> }>(
      await call(`/api/v1/privacy/export?workerId=${placed}`, { cookie: admin }),
    );
    expect(exported.sections['agencyInvoiceLines']).toEqual([
      expect.objectContaining({ invoicedMinutes: 2400, invoiceReference: 'SYNTH-INV-2026-0042' }),
    ]);
  });
});
