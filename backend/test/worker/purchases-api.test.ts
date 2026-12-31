import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { D1PrivacyStore } from '../../src/worker/adapters/d1-privacy-store';
import { D1PurchaseStore } from '../../src/worker/adapters/d1-purchase-store';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC13, ADR 0086: purchase requests, orders to suppliers and deliveries.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const ROBIN_WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const EMPLOYER = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
/** A supervisor of the yard only, and an employee on the yard only. */
const ALEX = 'c1d2e3f4-0000-4000-8000-0000000000a1';
const LEE = 'c1d2e3f4-0000-4000-8000-0000000000a2';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

interface Request {
  id: string;
  state: string;
  version: number;
  reason: string | null;
  mine: boolean;
}
interface Delivery {
  id: string;
  state: string;
  hasImage: boolean;
  recordedByName: string | null;
  note: string | null;
  lines: { orderLine: number; quantityThousandths: number }[];
}
interface Order {
  id: string;
  state: string;
  version: number;
  orderedByName: string | null;
  supplierName: string;
  lines: { item: string; quantityThousandths: number; unitPriceCents: number | null }[];
  deliveries: Delivery[];
}
type Fields = Record<string, unknown>;

let admin = '';
let sam = '';
let robin = '';
let alex = '';
let lee = '';

async function addPerson(
  user: string,
  name: string,
  role: string,
  siteRole: string,
): Promise<void> {
  const at = '2026-01-05T08:00:00Z';
  const workerId = crypto.randomUUID();
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, ?, ?, 'active', ?, ?)",
    ).bind(user, name, role, at, at),
    env.DB.prepare(
      'INSERT INTO workers (id, display_name, user_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
    ).bind(workerId, name, user, at, at),
    env.DB.prepare(
      "INSERT INTO engagements (id, worker_id, employer_id, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), workerId, EMPLOYER, at, at),
    env.DB.prepare(
      "INSERT INTO assignments (id, worker_id, worksite_id, site_role, starts_on, ends_on, created_at, updated_at) VALUES (?, ?, ?, ?, '2026-01-05', NULL, ?, ?)",
    ).bind(crypto.randomUUID(), workerId, YARD, siteRole, at, at),
  ]);
}

const post = (cookie: string, path: string, body: unknown): Promise<Response> =>
  call(`/api/v1${path}`, { method: 'POST', cookie, body: body as Fields });
const reasonOf = async (response: Response): Promise<[number, string | undefined]> => [
  response.status,
  (await json<{ reason?: string }>(response)).reason,
];

const TEN = [{ item: 'Cement (demo)', quantityThousandths: 10_000, unit: 'bag' }];

async function ask(cookie = sam, fields: Fields = {}): Promise<Request> {
  const response = await post(cookie, '/purchase-requests', {
    id: crypto.randomUUID(),
    worksiteId: HARBOUR,
    lines: TEN,
    ...fields,
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ request: Request }>(response)).request;
}

const orderBody = (request: Request | null, fields: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  ...(request === null
    ? { worksiteId: HARBOUR }
    : { requestId: request.id, requestVersion: request.version, completesRequest: true }),
  supplierName: 'Example Building Supplies (demo)',
  supplierNumber: 'BE 0123.456.749',
  orderedOn: today(),
  lines: TEN.map((line) => ({
    ...line,
    unitPriceCents: 645,
    ...(request === null ? {} : { requestLine: 1 }),
  })),
  ...fields,
});

async function order(request: Request | null = null, fields: Fields = {}): Promise<Order> {
  const response = await post(admin, '/purchase-orders', orderBody(request, fields));
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ order: Order }>(response)).order;
}

const eight = (fields: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  deliveredOn: today(),
  noteNumber: 'BL 2026-114',
  lines: [{ orderLine: 1, quantityThousandths: 8000 }],
  ...fields,
});

function deliver(
  cookie: string,
  orderId: string,
  fields: Fields,
  image: Uint8Array | null = JPEG,
  envOverrides = {},
): Promise<Response> {
  const path = `/api/v1/purchase-orders/${orderId}/deliveries`;
  if (image === null)
    return call(path, { method: 'POST', cookie, body: fields, env: envOverrides });
  const form = new FormData();
  form.set('receipt', JSON.stringify(fields));
  form.set('image', new Blob([image], { type: 'image/jpeg' }), 'note.jpg');
  return call(path, { method: 'POST', cookie, body: form, env: envOverrides });
}

async function delivered(response: Response, status = 201): Promise<Order> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ order: Order }>(response)).order;
}

const list = async (cookie: string): Promise<{ requests: Request[]; orders: Order[] }> =>
  json(await call(`/api/v1/purchases?from=${today()}&to=${today()}`, { cookie }));

const maintain = (): Promise<void> =>
  worker.scheduled({ scheduledTime: Date.now(), cron: '', noRetry: () => undefined }, workerEnv());

beforeEach(async () => {
  await resetDatabase();
  await addPerson(ALEX, 'Alex Yard Supervisor (demo)', 'supervisor', 'supervisor');
  await addPerson(LEE, 'Lee Yard (demo)', 'employee', 'crew');
  [admin, sam, robin, alex, lee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
    signIn(ALEX),
    signIn(LEE),
  ]);
});

it('follows ten asked, ten ordered and eight delivered, with a photographed note', async () => {
  const request = await ask();
  expect(request).toMatchObject({ state: 'open', version: 1, mine: true });
  const ordered = await order(request);
  expect((await list(admin)).requests).toMatchObject([{ id: request.id, state: 'done' }]);

  const after = await delivered(await deliver(robin, ordered.id, eight()));
  expect(after.deliveries).toMatchObject([
    { state: 'recorded', hasImage: true, lines: [{ orderLine: 1, quantityThousandths: 8000 }] },
  ]);
  const seen = (await list(sam)).orders;
  expect(seen).toMatchObject([
    { state: 'ordered', deliveries: [{ recordedByName: 'Robin Worker (demo)' }] },
  ]);
  const image = `/api/v1/purchase-deliveries/${after.deliveries[0]?.id ?? ''}/image`;
  for (const cookie of [robin, sam, admin])
    expect((await call(image, { cookie })).status).toBe(200);
  for (const cookie of [alex, lee]) expect((await call(image, { cookie })).status).toBe(404);
});

describe('prices', () => {
  it('reach administrators only', async () => {
    const created = await order();
    const prices = (orders: Order[]): (number | null | undefined)[] =>
      orders.map((o) => o.lines[0]?.unitPriceCents);
    expect(prices((await list(admin)).orders)).toEqual([645]);
    expect(prices((await list(sam)).orders)).toEqual([null]);
    const expected = await call('/api/v1/purchase-orders/expected', { cookie: robin });
    const text = await expected.text();
    expect(text).toContain('Cement (demo)');
    // As a value, not as text: a random id can hold the same three digits.
    expect(text).not.toMatch(/:645\b/);
    const answer = await deliver(robin, created.id, eight(), null);
    expect(await answer.text()).not.toMatch(/:645\b/);
  });
});

describe('a delivery', () => {
  it('sent twice counts once; the same id with anything else is refused', async () => {
    const { id } = await order();
    const body = eight();
    await delivered(await deliver(robin, id, body));
    const again = await delivered(await deliver(robin, id, body), 200);
    expect(again.deliveries).toHaveLength(1);
    const other = { ...body, lines: [{ orderLine: 1, quantityThousandths: 9000 }] };
    expect(await reasonOf(await deliver(robin, id, other))).toEqual([409, 'mutation-reused']);
    expect(await reasonOf(await deliver(sam, id, body))).toEqual([409, 'mutation-reused']);
  });

  it('is recorded once per delivery note, also from a second phone, until it is withdrawn', async () => {
    const { id } = await order();
    const first = await delivered(await deliver(robin, id, eight(), null));
    const second = eight({ noteNumber: 'bl2026/114' });
    expect(await reasonOf(await deliver(sam, id, second, null))).toEqual([
      409,
      'delivery-already-recorded',
    ]);
    const path = `/purchase-deliveries/${first.deliveries[0]?.id ?? ''}/withdrawal`;
    expect((await post(lee, path, { reason: 'Not mine' })).status).toBe(404);
    expect((await post(robin, path, {})).status).toBe(422);
    const withdrawn = await delivered(await post(robin, path, { reason: 'Wrong order' }), 200);
    expect(withdrawn.deliveries).toMatchObject([{ state: 'withdrawn' }]);
    expect((await delivered(await deliver(sam, id, second, null))).deliveries).toHaveLength(2);
  });

  it('finishes when an earlier attempt stopped before its photo was stored', async () => {
    const { id } = await order();
    const body = eight();
    await delivered(await deliver(robin, id, body));
    await env.DB.prepare("UPDATE purchase_deliveries SET state = 'reserved'").run();
    expect((await list(sam)).orders[0]?.deliveries).toEqual([]);
    expect((await delivered(await deliver(robin, id, body), 200)).deliveries).toHaveLength(1);
  });

  it('is for people of the site; another site is not found', async () => {
    const { id } = await order();
    for (const cookie of [alex, lee])
      expect((await deliver(cookie, id, eight(), null)).status).toBe(404);
    expect((await deliver(robin, crypto.randomUUID(), eight(), null)).status).toBe(404);
    expect(
      (await call(`/api/v1/purchase-orders/${id}/deliveries`, { method: 'POST', body: eight() }))
        .status,
    ).toBe(401);
    const expected = await call('/api/v1/purchase-orders/expected', { cookie: lee });
    expect(await json(expected)).toEqual({ orders: [] });
  });

  it('refuses a line the order does not have, a later day and a file that is no photo', async () => {
    const { id } = await order();
    const wrong = eight({ lines: [{ orderLine: 2, quantityThousandths: 1000 }] });
    expect((await deliver(robin, id, wrong, null)).status).toBe(422);
    expect((await deliver(robin, id, eight({ deliveredOn: '2999-01-01' }), null)).status).toBe(422);
    expect((await deliver(robin, id, eight(), new Uint8Array(20))).status).toBe(422);
  });

  it('on a demo is recorded without a photo and refused with one', async () => {
    const { id } = await order();
    const demo = { DEMO_MODE: 'public-demo', DEV_SIGN_IN: undefined };
    expect(await reasonOf(await deliver(robin, id, eight(), JPEG, demo))).toEqual([
      403,
      'demo-disabled',
    ]);
    expect((await deliver(robin, id, eight(), null, demo)).status).toBe(201);
  });

  it('hides from a worker who else recorded one and what they noted', async () => {
    const { id } = await order();
    await delivered(await deliver(sam, id, eight({ note: 'Two bags torn (demo)' }), null));
    const seen = await json<{ orders: Order[] }>(
      await call('/api/v1/purchase-orders/expected', { cookie: robin }),
    );
    expect(seen.orders[0]?.deliveries).toMatchObject([
      { recordedByName: null, note: null, hasImage: false, mine: false },
    ]);
  });
});

describe('what arrived for a work order', () => {
  interface Line {
    bookingId: string;
    item: string;
    quantityThousandths: number;
  }
  const arrived = async (cookie: string, workOrderId: string): Promise<Line[]> => {
    const response = await call(`/api/v1/work-orders/${workOrderId}/deliveries`, { cookie });
    expect(response.status).toBe(200);
    return (await json<{ lines: Line[] }>(response)).lines;
  };
  /** Robin's work order on the harbour site, started. */
  async function startedWork(): Promise<string> {
    const made = await post(admin, `/worksites/${HARBOUR}/work-orders`, {
      id: crypto.randomUUID(),
      title: 'Plaster the hall (demo)',
      plannedOn: today(),
    });
    expect(made.status, await made.clone().text()).toBe(201);
    const id = (await json<{ workOrder: { id: string } }>(made)).workOrder.id;
    await env.DB.prepare(
      "UPDATE work_orders SET state = 'in-progress', assignee_worker_id = ? WHERE id = ?",
    )
      .bind(ROBIN_WORKER, id)
      .run();
    return id;
  }

  it('is offered to who sees the order, without prices, and not once withdrawn', async () => {
    const work = await startedWork();
    const other = await order();
    await delivered(await deliver(robin, other.id, eight({ noteNumber: 'BL-other' }), null));
    const mine = await order(null, { workOrderId: work });
    const first = await delivered(await deliver(robin, mine.id, eight(), null));

    const response = await call(`/api/v1/work-orders/${work}/deliveries`, { cookie: robin });
    const text = await response.text();
    expect(text).not.toMatch(/cents|price|note/i);
    expect((JSON.parse(text) as { lines: unknown[] }).lines).toEqual([
      {
        bookingId: expect.stringMatching(/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/) as unknown,
        item: 'Cement (demo)',
        quantityThousandths: 8000,
        unit: 'bag',
        deliveredOn: today(),
        supplierName: 'Example Building Supplies (demo)',
      },
    ]);
    // The same ids for everyone, so the ledger counts a line once.
    expect(await arrived(sam, work)).toEqual(await arrived(robin, work));
    for (const cookie of [alex, lee])
      expect((await call(`/api/v1/work-orders/${work}/deliveries`, { cookie })).status).toBe(404);

    await delivered(
      await deliver(
        robin,
        mine.id,
        eight({ noteNumber: 'BL-2', lines: [{ orderLine: 1, quantityThousandths: 1000 }] }),
        null,
      ),
    );
    expect(await arrived(robin, work)).toHaveLength(2);
    const gone = first.deliveries[0]?.id ?? '';
    expect(
      (await post(robin, `/purchase-deliveries/${gone}/withdrawal`, { reason: 'Wrong site' }))
        .status,
    ).toBe(200);
    expect((await arrived(robin, work)).map((line) => line.quantityThousandths)).toEqual([1000]);
  });

  it('is booked once, whoever takes it over second', async () => {
    const work = await startedWork();
    const mine = await order(null, { workOrderId: work });
    await delivered(await deliver(robin, mine.id, eight(), null));
    const line = (await arrived(robin, work))[0];
    const booking = {
      id: line?.bookingId,
      item: line?.item,
      quantityThousandths: 7000,
      unit: 'bag',
    };
    const path = `/work-orders/${work}/materials`;
    expect((await post(robin, path, booking)).status).toBe(201);
    expect((await post(robin, path, booking)).status).toBe(200);
    expect(await reasonOf(await post(sam, path, booking))).toEqual([409, 'mutation-reused']);
  });
});

describe('a request', () => {
  it('comes from the supervisor of the site or an administrator, and a resend is a replay', async () => {
    const body = { id: crypto.randomUUID(), worksiteId: HARBOUR, lines: TEN };
    expect((await post(robin, '/purchase-requests', body)).status).toBe(403);
    expect((await post(alex, '/purchase-requests', body)).status).toBe(404);
    expect((await post(sam, '/purchase-requests', body)).status).toBe(201);
    expect((await post(sam, '/purchase-requests', body)).status).toBe(200);
    expect(await reasonOf(await post(sam, '/purchase-requests', { ...body, note: 'x' }))).toEqual([
      409,
      'mutation-reused',
    ]);
    expect((await list(alex)).requests).toEqual([]);
    expect(
      (await call(`/api/v1/purchases?from=${today()}&to=${today()}`, { cookie: robin })).status,
    ).toBe(403);
  });

  it('is declined by an administrator with a reason, or withdrawn by whoever asked', async () => {
    const first = await ask();
    const path = `/purchase-requests/${first.id}/decision`;
    expect((await post(admin, path, { action: 'decline', version: 1 })).status).toBe(422);
    expect((await post(sam, path, { action: 'decline', version: 1, reason: 'x' })).status).toBe(
      403,
    );
    expect((await post(admin, path, { action: 'withdraw', version: 1 })).status).toBe(403);
    const decline = { action: 'decline', version: 1, reason: 'In stock (demo)' };
    expect((await post(admin, path, decline)).status).toBe(200);
    expect(await json(await post(admin, path, decline))).toMatchObject({ replayed: true });
    expect(await reasonOf(await post(sam, path, { action: 'withdraw', version: 2 }))).toEqual([
      409,
      'already-decided',
    ]);
    const second = await ask();
    const withdrawal = await post(sam, `/purchase-requests/${second.id}/decision`, {
      action: 'withdraw',
      version: 1,
    });
    expect(await json(withdrawal)).toMatchObject({ request: { state: 'withdrawn' } });
  });

  it('is ordered once from one screen, in parts when the office says so', async () => {
    const request = await ask();
    const part = await order(request, { completesRequest: false });
    expect(await reasonOf(await post(admin, '/purchase-orders', orderBody(request)))).toEqual([
      409,
      'version-mismatch',
    ]);
    await order({ ...request, version: 2 });
    expect((await list(admin)).requests).toMatchObject([{ state: 'done', version: 3 }]);
    // Cancelling an order of which nothing came opens the request again.
    const cancel = await post(admin, `/purchase-orders/${part.id}/state`, {
      action: 'cancel',
      version: 1,
      reason: 'Out of stock (demo)',
    });
    expect(await json(cancel)).toMatchObject({ order: { state: 'cancelled' } });
    expect((await list(admin)).requests).toMatchObject([{ state: 'open', version: 4 }]);
  });
});

describe('an order', () => {
  it('is an administrator’s to make and to change', async () => {
    expect((await post(sam, '/purchase-orders', orderBody(null))).status).toBe(403);
    const { id } = await order();
    const close = { action: 'close', version: 1 };
    expect((await post(sam, `/purchase-orders/${id}/state`, close)).status).toBe(403);
    expect((await post(admin, `/purchase-orders/${id}/state`, close)).status).toBe(200);
    // What a phone still held when the office closed it counts; correcting it needs a reopening.
    const late = await delivered(await deliver(robin, id, eight(), null));
    const withdrawal = `/purchase-deliveries/${late.deliveries[0]?.id ?? ''}/withdrawal`;
    expect(await reasonOf(await post(robin, withdrawal, { reason: 'Mistake' }))).toEqual([
      409,
      'order-closed',
    ]);
    const reopen = await post(admin, `/purchase-orders/${id}/state`, {
      action: 'reopen',
      version: 2,
    });
    expect(await json(reopen)).toMatchObject({ order: { state: 'ordered', version: 3 } });
    const cancel = { action: 'cancel', version: 3, reason: 'Too late' };
    expect(await reasonOf(await post(admin, `/purchase-orders/${id}/state`, cancel))).toEqual([
      409,
      'has-deliveries',
    ]);
  });

  it('that was cancelled takes no delivery', async () => {
    const { id } = await order();
    await post(admin, `/purchase-orders/${id}/state`, {
      action: 'cancel',
      version: 1,
      reason: 'No',
    });
    expect(await reasonOf(await deliver(robin, id, eight(), null))).toEqual([
      409,
      'order-cancelled',
    ]);
  });
});

describe('keeping and erasing', () => {
  it('deletes finished purchases with their photos after the receipt period, never open ones', async () => {
    const open = await ask();
    const request = await ask();
    const finished = await order(request);
    await delivered(await deliver(robin, finished.id, eight()));
    await post(admin, `/purchase-orders/${finished.id}/state`, { action: 'close', version: 1 });
    const key = await env.DB.prepare('SELECT object_key FROM purchase_deliveries').first<string>(
      'object_key',
    );
    await maintain();
    expect((await list(admin)).orders).toHaveLength(1);

    const old = '2010-06-01T08:00:00.000Z';
    await env.DB.batch([
      env.DB.prepare('UPDATE purchase_orders SET closed_at = ?').bind(old),
      env.DB.prepare('UPDATE purchase_requests SET decided_at = ? WHERE id = ?').bind(
        old,
        request.id,
      ),
      env.DB.prepare('UPDATE purchase_requests SET requested_at = ? WHERE id = ?').bind(
        old,
        open.id,
      ),
    ]);
    await maintain();
    expect(await env.FILES.head(key ?? '')).toBeNull();
    for (const table of ['purchase_orders', 'purchase_order_lines', 'purchase_deliveries'])
      expect(await env.DB.prepare(`SELECT count(*) AS n FROM ${table}`).first('n')).toBe(0);
    expect((await list(admin)).requests.map((row) => row.id)).toEqual([open.id]);
    const audit = await env.DB.prepare(
      "SELECT resource_id FROM audit_events WHERE resource_type LIKE 'purchase-%'",
    ).all();
    expect(audit.results).toEqual([{ resource_id: open.id }]);
  });

  it('counts a photo in the storage budget', async () => {
    const { id } = await order();
    const stored = async (): Promise<number> =>
      (await json<{ storedBytes: number }>(await call('/api/v1/photo-policy', { cookie: admin })))
        .storedBytes;
    const before = await stored();
    await delivered(await deliver(robin, id, eight()));
    expect((await stored()) - before).toBe(JPEG.byteLength);
  });

  it('erasing a person takes their notes and photos; the quantities stay', async () => {
    const at = '2026-01-05T08:00:00Z';
    const former = 'c1d2e3f4-0000-4000-8000-0000000000a3';
    const { id } = await order();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, 'Former Member (demo)', 'supervisor', 'deactivated', ?, ?)",
      ).bind(former, at, at),
    ]);
    await delivered(await deliver(robin, id, eight({ note: 'Left at the gate (demo)' })));
    await env.DB.prepare('UPDATE purchase_deliveries SET recorded_by = ?').bind(former).run();
    const key = await env.DB.prepare('SELECT object_key FROM purchase_deliveries').first<string>(
      'object_key',
    );
    const erased = await post(admin, '/privacy/erase', {
      userId: former,
      confirmName: 'Former Member (demo)',
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    expect(await env.FILES.head(key ?? '')).toBeNull();
    const [after] = (await list(admin)).orders;
    expect(after?.deliveries).toMatchObject([
      { note: null, hasImage: false, lines: [{ orderLine: 1, quantityThousandths: 8000 }] },
    ]);
    expect(after?.deliveries[0]?.recordedByName).not.toContain('Former Member');
  });
});

// BC116, ADR 0225.
describe('damage on a delivery', () => {
  const report = (
    cookie: string,
    deliveryId: string,
    fields: Fields = {},
    image: Uint8Array | null = JPEG,
    envOverrides = {},
  ): Promise<Response> => {
    const path = `/api/v1/purchase-deliveries/${deliveryId}/damage`;
    const body = { id: crypto.randomUUID(), foundOn: today(), note: 'Broken pane', ...fields };
    if (image === null) return call(path, { method: 'POST', cookie, body, env: envOverrides });
    const form = new FormData();
    form.set('receipt', JSON.stringify(body));
    form.set('image', new Blob([image], { type: 'image/jpeg' }), 'damage.jpg');
    return call(path, { method: 'POST', cookie, body: form, env: envOverrides });
  };
  const listed = async (cookie = admin): Promise<Record<string, unknown>[]> =>
    (
      await json<{ records: Record<string, unknown>[] }>(
        await call('/api/v1/delivery-damages', { cookie }),
      )
    ).records;
  async function delivered(cookie = robin): Promise<{ orderId: string; id: string }> {
    const placed = await order();
    const fields = eight();
    expect((await deliver(cookie, placed.id, fields, null)).status).toBe(201);
    return { orderId: placed.id, id: String(fields['id']) };
  }
  const waiting = async (): Promise<number> =>
    (
      await json<{ damagesToReport: number }>(
        await call('/api/v1/office-reminders', { cookie: admin }),
      )
    ).damagesToReport;

  it('is reported once by the worker, with a photo, and the office fills in the rest', async () => {
    const { id } = await delivered();
    const mutation = { id: crypto.randomUUID() };
    expect((await report(robin, id, mutation)).status).toBe(201);
    expect((await report(robin, id, mutation)).status).toBe(200);
    expect(await reasonOf(await report(robin, id, { note: 'Other' }))).toEqual([
      409,
      'already-recorded',
    ]);
    const [line] = await listed();
    expect(line).toMatchObject({
      id,
      kind: 'visible',
      foundOn: today(),
      note: 'Broken pane',
      broughtBy: null,
      hasImage: true,
      items: [{ item: 'Cement (demo)', quantityThousandths: 8000, unit: 'bag' }],
    });
    // The price, as a value: an id can hold these digits by chance.
    expect(JSON.stringify(line)).not.toMatch(/:"?645\b/);
    const image = await call(`/api/v1/purchase-deliveries/${id}/damage-image`, { cookie: robin });
    expect(new Uint8Array(await image.arrayBuffer())).toEqual(JPEG);
    expect(await waiting()).toBe(1);

    const put = (cookie: string, fields: Fields): Promise<Response> =>
      call(`/api/v1/delivery-damages/${id}`, {
        method: 'PUT',
        cookie,
        body: {
          kind: 'hidden',
          foundOn: today(),
          note: 'Pane 2',
          broughtBy: 'carrier',
          carrierName: 'Example Transport (demo)',
          inspectionOffered: true,
          sentOn: today(),
          version: 1,
          ...fields,
        },
      });
    expect((await put(sam, {})).status).toBe(403);
    expect((await put(admin, { sentOn: '2020-01-01' })).status).toBe(422);
    expect((await put(admin, {})).status).toBe(200);
    expect(await reasonOf(await put(admin, {}))).toEqual([409, 'stale-version']);
    expect((await listed())[0]).toMatchObject({
      kind: 'hidden',
      inspectionOffered: true,
      carrierName: 'Example Transport (demo)',
      sentOn: today(),
      version: 2,
    });
    expect(await waiting()).toBe(0);
    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE '%damage%' ORDER BY action",
    ).all();
    expect(audit.results).toEqual([
      { action: 'purchase-delivery.damage-changed', metadata: '{}' },
      { action: 'purchase-delivery.damage-reported', metadata: '{}' },
    ]);
  });

  it('is for whoever may see the delivery; the list is the administrator’s', async () => {
    const { id } = await delivered();
    expect((await report(lee, id)).status).toBe(404);
    expect((await report(alex, id)).status).toBe(404);
    expect((await report(robin, id, { foundOn: '2020-01-01' })).status).toBe(422);
    expect((await report(sam, id, {}, null)).status).toBe(201);
    expect((await call('/api/v1/delivery-damages', { cookie: sam })).status).toBe(403);
    expect((await call('/api/v1/delivery-damages', { cookie: robin })).status).toBe(403);
    // Reported by somebody else: the worker cannot take it back, the office can.
    const remove = (cookie: string): Promise<Response> =>
      call(`/api/v1/purchase-deliveries/${id}/damage`, { method: 'DELETE', cookie });
    expect((await remove(robin)).status).toBe(403);
    expect((await remove(sam)).status).toBe(200);
    expect(await listed()).toEqual([]);
    expect((await remove(sam)).status).toBe(404);
  });

  it('is refused with a photo on a demo, and counts in the storage budget', async () => {
    const { id } = await delivered();
    expect(
      (await report(robin, id, {}, JPEG, { DEMO_MODE: 'public-demo', DEV_SIGN_IN: undefined }))
        .status,
    ).toBe(403);
    expect((await report(robin, id)).status).toBe(201);
    const usage = await env.DB.prepare('SELECT size_bytes AS n FROM delivery_damages').first();
    expect(usage).toEqual({ n: JPEG.byteLength });
  });

  it('goes with its photo when the order goes, and the note and photo when the person goes', async () => {
    const { id, orderId } = await delivered();
    expect((await report(robin, id)).status).toBe(201);
    const key = await env.DB.prepare('SELECT object_key FROM delivery_damages').first<string>(
      'object_key',
    );
    const store = new D1PurchaseStore(env.DB);
    await env.DB.prepare(
      "UPDATE purchase_orders SET state = 'closed', closed_at = '2020-01-01T00:00:00Z', closed_by = ordered_by WHERE id = ?",
    )
      .bind(orderId)
      .run();
    const due = await store.maintenanceDue('2021-01-01', '2020-01-01', 10);
    expect(due.orders).toEqual([{ id: orderId, objectKeys: [key] }]);
    const privacy = new D1PrivacyStore(env.DB);
    const reporter = await env.DB.prepare('SELECT reported_by AS u FROM delivery_damages').first<{
      u: string;
    }>();
    expect((await privacy.uploadedPhotos(reporter?.u ?? '')).map((file) => file.objectKey)).toEqual(
      [key],
    );
    await store.deleteOrders([orderId]);
    expect(await env.DB.prepare('SELECT count(*) AS n FROM delivery_damages').first()).toEqual({
      n: 0,
    });
  });

  const more = (
    cookie: string,
    deliveryId: string,
    photoId: string = crypto.randomUUID(),
    options: { method?: string; env?: Parameters<typeof workerEnv>[0] } = {},
  ): Promise<Response> => {
    const method = options.method ?? 'PUT';
    return worker.fetch(
      new Request(
        `https://flie.example.invalid/api/v1/purchase-deliveries/${deliveryId}/damage/photos/${photoId}`,
        {
          method,
          headers: { cookie, 'content-type': 'image/jpeg', 'sec-fetch-site': 'same-origin' },
          ...(method === 'PUT' ? { body: JPEG } : {}),
        },
      ),
      workerEnv(options.env),
    );
  };
  const photosLeft = (): Promise<number | null> =>
    env.DB.prepare('SELECT count(*) AS n FROM site_log_photos').first<number>('n');
  const keyOf = async (photoId: string): Promise<string> =>
    (await env.DB.prepare('SELECT object_key FROM site_log_photos WHERE id = ?')
      .bind(photoId)
      .first<string>('object_key')) ?? '';

  it('takes up to five more photos, for whoever sees the delivery', async () => {
    const { id } = await delivered();
    // Only beside a report.
    expect((await more(robin, id)).status).toBe(404);
    expect((await report(robin, id, {}, null)).status).toBe(201);
    const mine = crypto.randomUUID();
    expect((await more(robin, id, mine)).status).toBe(201);
    expect((await more(robin, id, mine)).status).toBe(200);
    expect(await reasonOf(await more(sam, id, mine))).toEqual([409, 'mutation-reused']);
    for (const stranger of [lee, alex]) {
      expect((await more(stranger, id)).status).toBe(404);
      expect((await more(stranger, id, mine, { method: 'GET' })).status).toBe(404);
      expect((await more(stranger, id, mine, { method: 'DELETE' })).status).toBe(404);
    }
    expect((await more('', id)).status).toBe(401);
    expect(
      (
        await more(robin, id, undefined, {
          env: { DEMO_MODE: 'public-demo', DEV_SIGN_IN: undefined },
        })
      ).status,
    ).toBe(403);
    const shown = await more(robin, id, mine, { method: 'GET' });
    expect(new Uint8Array(await shown.arrayBuffer())).toEqual(JPEG);

    const theirs = crypto.randomUUID();
    expect((await more(sam, id, theirs)).status).toBe(201);
    expect((await listed())[0]).toMatchObject({ hasImage: false, photos: [mine, theirs] });
    const [order] = (await list(sam)).orders;
    expect(order?.deliveries[0]).toMatchObject({ damaged: true, damagePhotos: [mine, theirs] });
    // The worker removes their own; the supervisor any.
    expect((await more(robin, id, theirs, { method: 'DELETE' })).status).toBe(403);
    const key = await keyOf(theirs);
    expect((await more(sam, id, theirs, { method: 'DELETE' })).status).toBe(200);
    expect(await env.FILES.head(key)).toBeNull();
    for (let n = 0; n < 4; n += 1) expect((await more(robin, id)).status).toBe(201);
    expect(await reasonOf(await more(robin, id))).toEqual([409, 'too-many-photos']);

    const last = await keyOf(mine);
    expect(
      (await call(`/api/v1/purchase-deliveries/${id}/damage`, { method: 'DELETE', cookie: robin }))
        .status,
    ).toBe(200);
    expect(await photosLeft()).toBe(0);
    expect(await env.FILES.head(last)).toBeNull();
  });

  it('takes no more photos of a withdrawn delivery, and deletes them after the order', async () => {
    const { id, orderId } = await delivered();
    expect((await report(robin, id)).status).toBe(201);
    const photo = crypto.randomUUID();
    expect((await more(robin, id, photo)).status).toBe(201);
    const key = await keyOf(photo);
    expect(
      (await post(robin, `/purchase-deliveries/${id}/withdrawal`, { reason: 'Mistake' })).status,
    ).toBe(200);
    expect(await reasonOf(await more(robin, id))).toEqual([409, 'already-decided']);
    await env.DB.prepare(
      "UPDATE purchase_orders SET state = 'closed', closed_at = '2020-01-01T00:00:00Z', closed_by = ordered_by WHERE id = ?",
    )
      .bind(orderId)
      .run();
    await new D1PurchaseStore(env.DB).deleteOrders([orderId]);
    expect(await photosLeft()).toBe(1);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv({ DEV_SIGN_IN: undefined }),
    );
    expect(await photosLeft()).toBe(0);
    expect(await env.FILES.head(key)).toBeNull();
  });

  it('leaves no note or photo of a person who was erased', async () => {
    const former = 'c1d2e3f4-0000-4000-8000-0000000000a4';
    const at = '2026-01-05T08:00:00Z';
    const { id } = await delivered();
    expect((await report(robin, id)).status).toBe(201);
    const extra = crypto.randomUUID();
    expect((await more(robin, id, extra)).status).toBe(201);
    const added = await keyOf(extra);
    const key = await env.DB.prepare('SELECT object_key FROM delivery_damages').first<string>(
      'object_key',
    );
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO users (id, display_name, role, status, created_at, updated_at) VALUES (?, 'Former Two (demo)', 'supervisor', 'deactivated', ?, ?)",
      ).bind(former, at, at),
      env.DB.prepare('UPDATE delivery_damages SET reported_by = ?').bind(former),
      env.DB.prepare('UPDATE site_log_photos SET uploader_user_id = ?').bind(former),
    ]);
    const erased = await post(admin, '/privacy/erase', {
      userId: former,
      confirmName: 'Former Two (demo)',
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    expect(await env.FILES.head(key ?? '')).toBeNull();
    expect(await env.FILES.head(added)).toBeNull();
    expect((await listed())[0]).toMatchObject({ id, note: null, hasImage: false, photos: [] });
  });
});
