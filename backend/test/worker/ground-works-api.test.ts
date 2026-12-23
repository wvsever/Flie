import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn, startOfLocalDay } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn, workerEnv } from '../support/api';

// BC27 ground works and utility plans, first slice (ADR 0066): records only, no rule. Scope
// follows the work order: administrators, the site's supervisor today and the order's assignee
// see the record and the findings; everyone else gets 404. Only administrators type the office's
// record; administrators and the site's supervisor record whom the office told.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const ZONE = 'Europe/Brussels';
/** A supervisor of the yard only, and a worker assigned to the harbour but not to the order. */
const ALI = {
  user: 'c1d2e3f4-0000-4000-8000-0000000000a1',
  worker: 'c1d2e3f4-0000-4000-8000-0000000000b1',
};
const LEE = {
  user: 'c1d2e3f4-0000-4000-8000-0000000000a2',
  worker: 'c1d2e3f4-0000-4000-8000-0000000000b2',
};
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(9)]);

interface Order {
  id: string;
  version: number;
  groundWorks: boolean;
  groundFindingsOpen: number;
}
interface Record_ {
  flagged: boolean;
  klipReference: string | null;
  requestedOn: string | null;
  plansReceivedOn: string | null;
  version: number;
  updatedByName: string;
}
interface Finding {
  id: string;
  workOrderId: string;
  installation: string;
  situation: string;
  offsetCm: number | null;
  damaged: boolean;
  note: string | null;
  recordedByName: string;
  toldWhom: string | null;
  toldAt: string | null;
  toldByName: string | null;
  version: number;
  photos: { id: string }[];
}
interface Page {
  workOrder: { id: string; title: string };
  record: Record_ | null;
  findings: Finding[];
  canEdit: boolean;
  canReport: boolean;
}

const today = (): string => localDateIn(new Date(), ZONE);

let admin = '';
let sam = '';
let robin = '';
let ali = '';
let lee = '';
let order: Order;

beforeEach(async () => {
  await resetDatabase();
  const at = '2026-01-05T08:00:00Z';
  await env.DB.batch(
    (
      [
        [ALI, 'Ali Yard (demo)', 'supervisor', YARD, 'supervisor'],
        [LEE, 'Lee Harbour (demo)', 'employee', HARBOUR, 'crew'],
      ] as const
    ).flatMap(([person, name, role, site, siteRole]) => [
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, ?, ?, 'active', ?, ?)",
      ).bind(person.user, name, role, at, at),
      env.DB.prepare(
        'INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
      ).bind(person.worker, name, person.user, at, at),
      env.DB.prepare(
        "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', NULL, ?, ?)",
      ).bind(crypto.randomUUID(), person.worker, OWN, at, at),
      env.DB.prepare(
        "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, ?, '2026-01-05', NULL, ?, ?)",
      ).bind(crypto.randomUUID(), person.worker, site, siteRole, at, at),
    ]),
  );
  [admin, sam, robin, ali, lee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
    signIn(ALI.user),
    signIn(LEE.user),
  ]);
  const created = await call(`/api/v1/worksites/${HARBOUR}/work-orders`, {
    method: 'POST',
    cookie: admin,
    body: { id: crypto.randomUUID(), title: 'Trench for a drain (demo)', plannedOn: today() },
  });
  const draft = (await json<{ workOrder: Order }>(created)).workOrder;
  const assigned = await call(`/api/v1/work-orders/${draft.id}/actions`, {
    method: 'POST',
    cookie: admin,
    body: { mutationId: crypto.randomUUID(), action: 'assign', version: 1, workerId: ROBIN },
  });
  order = (await json<{ workOrder: Order }>(assigned)).workOrder;
});

function page(cookie: string, orderId = order.id): Promise<Response> {
  return call(`/api/v1/work-orders/${orderId}/ground-works`, { cookie });
}

function save(cookie: string, fields: Record<string, unknown> = {}): Promise<Response> {
  return call(`/api/v1/work-orders/${order.id}/ground-works`, {
    method: 'PUT',
    cookie,
    body: {
      version: 0,
      flagged: true,
      klipReference: '2026-000123 (demo)',
      requestedOn: addDays(today(), -10),
      plansReceivedOn: null,
      ...fields,
    },
  });
}

function record(cookie: string, fields: Record<string, unknown> = {}): Promise<Response> {
  return call(`/api/v1/work-orders/${order.id}/ground-findings`, {
    method: 'POST',
    cookie,
    body: {
      id: crypto.randomUUID(),
      installation: 'water',
      situation: 'elsewhere',
      offsetCm: 40,
      damaged: false,
      note: 'Water pipe 40 cm west of the plan (demo).',
      ...fields,
    },
  });
}

function report(
  cookie: string,
  finding: Pick<Finding, 'id' | 'version'>,
  fields: Record<string, unknown> = {},
): Promise<Response> {
  return call(`/api/v1/ground-findings/${finding.id}/report`, {
    method: 'POST',
    cookie,
    body: {
      mutationId: crypto.randomUUID(),
      version: finding.version,
      toldWhom: 'Example Water Network (demo), fault line',
      toldAt: new Date(Date.now() - 60_000).toISOString(),
      ...fields,
    },
  });
}

function putPhoto(cookie: string, findingId: string, photoId: string): Promise<Response> {
  const request = new Request(`${ORIGIN}/api/v1/ground-findings/${findingId}/photos/${photoId}`, {
    method: 'PUT',
    headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
    body: JPEG,
  });
  return worker.fetch(request as Request<unknown, IncomingRequestCfProperties>, workerEnv());
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string; field?: string }>(response)).reason;
}

describe("the office's ground-works record", () => {
  it('is typed by an administrator, versioned, replay-safe and shown on the order', async () => {
    const first = await save(admin);
    expect(first.status).toBe(200);
    const saved = await json<Record_>(first);
    expect(saved).toMatchObject({
      flagged: true,
      klipReference: '2026-000123 (demo)',
      plansReceivedOn: null,
      version: 1,
      updatedByName: 'Alex Admin (demo)',
    });
    // The same save again, after a lost answer, changes nothing.
    const again = await save(admin);
    expect(again.status).toBe(200);
    expect((await json<Record_>(again)).version).toBe(1);
    // A save from an older version than the stored one is refused.
    const stale = await save(admin, { plansReceivedOn: today() });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    const received = await save(admin, { version: 1, plansReceivedOn: today() });
    expect((await json<Record_>(received)).version).toBe(2);

    const mine = await json<{ workOrders: Order[] }>(
      await call('/api/v1/me/work-orders', { cookie: robin }),
    );
    expect(mine.workOrders.find((o) => o.id === order.id)?.groundWorks).toBe(true);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'ground-works.save' AND resource_id = ? ORDER BY rowid",
    )
      .bind(order.id)
      .all<{ metadata: string }>();
    expect(audit.results).toHaveLength(2);
    // The audit says which fields were set, never the reference itself.
    expect(audit.results.map((row) => row.metadata).join()).not.toContain('000123');
  });

  it('refuses days in the future and plans received before the request', async () => {
    const future = await save(admin, { requestedOn: addDays(today(), 1) });
    expect(future.status).toBe(422);
    expect(await reason(future)).toBe('future');
    const before = await save(admin, {
      requestedOn: addDays(today(), -3),
      plansReceivedOn: addDays(today(), -5),
    });
    expect(await reason(before)).toBe('before-request');
    const long = await save(admin, { klipReference: 'x'.repeat(41) });
    expect(await reason(long)).toBe('length');
  });

  it('keeps the steps near a transport pipeline, read by the crew, and audits no day (ADR 0090)', async () => {
    const steps = {
      nearPipeline: true,
      operatorsNotifiedOn: addDays(today(), -30),
      operatorsAnsweredOn: addDays(today(), -10),
      startConfirmedOn: null,
      findingsSignedOn: null,
      nearGas: true,
    };
    const first = await save(admin, steps);
    expect(first.status).toBe(200);
    expect(await json(first)).toMatchObject({ ...steps, version: 1 });
    // Sent again after a lost answer: unchanged. Without the fields, from an older page: kept.
    expect((await json<Record_>(await save(admin, steps))).version).toBe(1);
    expect(await json(await save(admin, { version: 1, plansReceivedOn: today() }))).toMatchObject({
      ...steps,
      version: 2,
    });
    expect((await json<{ record: unknown }>(await page(robin))).record).toMatchObject(steps);
    const wrong = await save(admin, {
      ...steps,
      version: 2,
      operatorsAnsweredOn: addDays(today(), -31),
    });
    expect(wrong.status).toBe(422);
    expect(await reason(wrong)).toBe('before-notice');
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'ground-works.save' AND resource_id = ? ORDER BY rowid LIMIT 1",
    )
      .bind(order.id)
      .first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '{}')).toMatchObject({
      nearPipeline: 1,
      operatorsNotified: 1,
      startConfirmed: 0,
      nearGas: 1,
    });
    expect(audit?.metadata).not.toContain(steps.operatorsNotifiedOn);
  });

  it('is typed only by administrators and seen only by those who see the order', async () => {
    expect((await save(sam)).status).toBe(403);
    expect((await save(robin)).status).toBe(403);
    expect((await save(ali)).status).toBe(404);
    expect((await save(lee)).status).toBe(404);
    expect((await save(admin)).status).toBe(200);

    const forSam = await json<Page>(await page(sam));
    expect(forSam).toMatchObject({ canEdit: false, canReport: true });
    const forRobin = await json<Page>(await page(robin));
    expect(forRobin).toMatchObject({ canEdit: false, canReport: false });
    expect(forRobin.record?.klipReference).toBe('2026-000123 (demo)');
    // Another site's supervisor and a worker of the same site who is not the assignee get 404.
    expect((await page(ali)).status).toBe(404);
    expect((await page(lee)).status).toBe(404);
    expect((await page(admin, crypto.randomUUID())).status).toBe(404);
    expect((await call(`/api/v1/work-orders/${order.id}/ground-works`)).status).toBe(401);
  });
});

describe('a finding on site', () => {
  it('is recorded by the assignee, replayed safely and never duplicated', async () => {
    const id = crypto.randomUUID();
    const created = await record(robin, { id });
    expect(created.status).toBe(201);
    const finding = await json<Finding>(created);
    expect(finding).toMatchObject({
      id,
      installation: 'water',
      situation: 'elsewhere',
      offsetCm: 40,
      damaged: false,
      recordedByName: 'Robin Worker (demo)',
      toldWhom: null,
      version: 1,
    });
    // The outbox sends again after a lost answer: the same finding, no second row.
    const replay = await record(robin, { id });
    expect(replay.status).toBe(200);
    expect((await json<Finding>(replay)).id).toBe(id);
    const reused = await record(robin, { id, installation: 'gas' });
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
    // Another person cannot claim the id either.
    expect(await reason(await record(sam, { id }))).toBe('mutation-reused');
    const rows = await env.DB.prepare('SELECT count(*) AS n FROM ground_findings WHERE id = ?')
      .bind(id)
      .first<{ n: number }>();
    expect(rows?.n).toBe(1);

    const listed = await json<{ workOrders: Order[] }>(
      await call(`/api/v1/worksites/${HARBOUR}/work-orders`, { cookie: admin }),
    );
    expect(listed.workOrders.find((o) => o.id === order.id)?.groundFindingsOpen).toBe(1);
  });

  it('is refused to anyone who does not see the order, and checks its fields', async () => {
    expect((await record(lee)).status).toBe(404);
    expect((await record(ali)).status).toBe(404);
    expect((await record(sam)).status).toBe(201);
    expect((await record(admin)).status).toBe(201);
    const offset = await record(robin, { situation: 'not-on-plan', offsetCm: 30 });
    expect(offset.status).toBe(422);
    expect(await reason(offset)).toBe('not-elsewhere');
    expect(await reason(await record(robin, { installation: 'lava' }))).toBe('unknown');
    expect(await reason(await record(robin, { offsetCm: -1 }))).toBe('range');
    expect(await reason(await record(robin, { note: 'x'.repeat(1001) }))).toBe('length');
  });

  it("is refused once the assignee's worker record is no longer active", async () => {
    await env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(ROBIN).run();
    expect((await record(robin)).status).toBe(404);
  });
});

describe('whom the office told', () => {
  it('is recorded by the site supervisor or an administrator, with a replay-safe mutation id', async () => {
    const finding = await json<Finding>(await record(robin));
    expect((await report(robin, finding)).status).toBe(403);
    expect((await report(ali, finding)).status).toBe(404);
    expect((await report(lee, finding)).status).toBe(404);

    const mutationId = crypto.randomUUID();
    const told = await report(sam, finding, { mutationId });
    expect(told.status).toBe(200);
    const after = await json<Finding>(told);
    expect(after).toMatchObject({
      toldWhom: 'Example Water Network (demo), fault line',
      toldByName: 'Sam Supervisor (demo)',
      version: 2,
    });
    const replay = await report(sam, finding, { mutationId });
    expect(replay.status).toBe(200);
    expect((await json<Finding>(replay)).version).toBe(2);
    // The mutation id used by someone else, or for another finding, is refused.
    expect(await reason(await report(admin, finding, { mutationId }))).toBe('mutation-reused');
    expect(await reason(await report(sam, finding))).toBe('stale-version');
    const changes = await env.DB.prepare(
      "SELECT count(*) AS n FROM ground_finding_changes WHERE finding_id = ? AND action = 'report'",
    )
      .bind(finding.id)
      .first<{ n: number }>();
    expect(changes?.n).toBe(1);

    const listed = await json<{ workOrders: Order[] }>(
      await call(`/api/v1/worksites/${HARBOUR}/work-orders`, { cookie: admin }),
    );
    expect(listed.workOrders.find((o) => o.id === order.id)?.groundFindingsOpen).toBe(0);
  });

  it('refuses a time in the future and an empty organisation', async () => {
    const finding = await json<Finding>(await record(robin));
    const future = await report(admin, finding, {
      toldAt: new Date(Date.now() + 3_600_000).toISOString(),
    });
    expect(await reason(future)).toBe('future');
    expect(await reason(await report(admin, finding, { toldWhom: '  ' }))).toBe('length');
    expect(await reason(await report(admin, finding, { toldAt: 'yesterday' }))).toBe('instant');
  });
});

describe('photos of a finding', () => {
  it('are stored once, shown to those who see the order and nobody else', async () => {
    const finding = await json<Finding>(await record(robin));
    const photoId = crypto.randomUUID();
    expect((await putPhoto(robin, finding.id, photoId)).status).toBe(201);
    expect((await putPhoto(robin, finding.id, photoId)).status).toBe(200);
    expect((await putPhoto(lee, finding.id, crypto.randomUUID())).status).toBe(404);

    const shown = await json<Page>(await page(admin));
    expect(shown.findings[0]?.photos.map((p) => p.id)).toEqual([photoId]);
    const bytes = await call(`/api/v1/ground-findings/${finding.id}/photos/${photoId}`, {
      cookie: sam,
    });
    expect(bytes.status).toBe(200);
    expect(new Uint8Array(await bytes.arrayBuffer())).toEqual(JPEG);
    for (const cookie of [ali, lee]) {
      const refused = await call(`/api/v1/ground-findings/${finding.id}/photos/${photoId}`, {
        cookie,
      });
      expect(refused.status).toBe(404);
    }
    // The photo counts in the one storage budget.
    const usage = await json<{ storedBytes: number }>(
      await call('/api/v1/photo-policy', { cookie: admin }),
    );
    expect(usage.storedBytes).toBeGreaterThanOrEqual(JPEG.byteLength);

    // A person's export lists the finding and the photo they took.
    const exported = await json<{ sections: Record<string, unknown[]> }>(
      await call(`/api/v1/privacy/export?workerId=${ROBIN}`, { cookie: admin }),
    );
    expect(exported.sections['groundFindingsRecorded']).toHaveLength(1);
    expect(exported.sections['groundFindingPhotos']).toHaveLength(1);
  });
});

describe('retention', () => {
  it('deletes the record, findings, history and photo objects with an old accepted order', async () => {
    const finding = await json<Finding>(await record(robin));
    expect((await save(admin)).status).toBe(200);
    const photoId = crypto.randomUUID();
    expect((await putPhoto(robin, finding.id, photoId)).status).toBe(201);
    const key = (
      await env.DB.prepare('SELECT object_key FROM ground_finding_photos WHERE id = ?')
        .bind(photoId)
        .first<{ object_key: string }>()
    )?.object_key;
    expect(key).toBeDefined();

    // Accepted long before the one-year work-order period.
    const old = addDays(yearsBefore(today(), 1), -5);
    const at = new Date(Date.parse(startOfLocalDay(old, ZONE)) + 10 * 3_600_000).toISOString();
    await env.DB.prepare(
      "UPDATE work_orders SET state = 'accepted', planned_on = ?, updated_at = ? WHERE id = ?",
    )
      .bind(old, at, order.id)
      .run();
    const policy = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    const set = await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { workOrderYears: 1, version: policy.version },
    });
    expect(set.status).toBe(200);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );

    for (const [table, where] of [
      ['work_orders', 'id = ?'],
      ['work_order_ground_works', 'work_order_id = ?'],
      ['ground_findings', 'work_order_id = ?'],
    ] as const) {
      const row = await env.DB.prepare(`SELECT count(*) AS n FROM ${table} WHERE ${where}`)
        .bind(order.id)
        .first<{ n: number }>();
      expect(row?.n, table).toBe(0);
    }
    for (const table of ['ground_finding_changes', 'ground_finding_photos']) {
      const row = await env.DB.prepare(`SELECT count(*) AS n FROM ${table} WHERE finding_id = ?`)
        .bind(finding.id)
        .first<{ n: number }>();
      expect(row?.n, table).toBe(0);
    }
    expect(await env.FILES.head(key ?? '')).toBeNull();
    const audit = await env.DB.prepare(
      'SELECT count(*) AS n FROM audit_events WHERE resource_id = ?',
    )
      .bind(order.id)
      .first<{ n: number }>();
    expect(audit?.n).toBe(0);
  });
});

// ADR 0069: the page gives the site's region to the office (administrators and the site's
// supervisor) for the Walloon 24-hour note and the KLIP early-request note; the assigned worker's
// page does not change, and others still get 404.
describe("the site's region on the ground-works page", () => {
  it('is given to the office only', async () => {
    await env.DB.prepare('UPDATE worksites SET region = ? WHERE id = ?')
      .bind('wallonia', HARBOUR)
      .run();
    for (const cookie of [admin, sam]) {
      const response = await page(cookie);
      expect(response.status).toBe(200);
      expect(
        (await json<{ workOrder: { region?: string | null } }>(response)).workOrder.region,
      ).toBe('wallonia');
    }
    const own = await json<{ workOrder: Record<string, unknown> }>(await page(robin));
    expect(own.workOrder).not.toHaveProperty('region');
    expect((await page(ali)).status).toBe(404);
    expect((await page(lee)).status).toBe(404);
  });

  it('is null where nobody recorded it', async () => {
    await env.DB.prepare('UPDATE worksites SET region = NULL WHERE id = ?').bind(HARBOUR).run();
    const read = await json<{ workOrder: { region?: string | null } }>(await page(admin));
    expect(read.workOrder.region).toBeNull();
  });
});
