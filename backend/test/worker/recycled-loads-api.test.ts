import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC104, ADR 0229: recycled material on site. Synthetic supplier and numbers.
const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const DELIVERY = '6a1d2c3b-4e5f-4a6b-8c7d-9e0f1a2b3c04';
const today = localDateIn(new Date(), 'Europe/Brussels');
const at = new Date().toISOString();
type Fields = Record<string, unknown>;

let admin = '';
const send = (method: string, path: string, body?: Fields, cookie: string | null = admin) =>
  call(`/api/v1${path}`, { method, cookie, ...(body === undefined ? {} : { body }) });
const mark = (over: Fields = {}): Fields => ({
  version: 0,
  paper: 'delivery-note',
  paperReference: 'SYNTH-104',
  usedFor: 'access',
  temporary: true,
  place: 'Along the north fence',
  laidOn: addDays(today, -200),
  acceptanceOn: addDays(today, 20),
  outcome: null,
  outcomeOn: null,
  ...over,
});
const save = (body: Fields) => send('PUT', `/recycled-loads/${DELIVERY}`, body);
const saved = async (body: Fields): Promise<void> => {
  const response = await save(body);
  expect(response.status, await response.clone().text()).toBe(200);
};
const list = async (query = ''): Promise<{ loads: Fields[]; chosen: Fields | null }> =>
  json(await send('GET', `/recycled-loads${query}`));
const counted = async (): Promise<number> =>
  (await json<{ layersToRemove: number }>(await send('GET', '/office-reminders'))).layersToRemove;
const region = (name: string | null) =>
  env.DB.prepare('UPDATE worksites SET region = ? WHERE id = ?').bind(name, SITE).run();

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  const order = crypto.randomUUID();
  await env.DB.batch([
    env.DB.prepare("UPDATE worksites SET region = 'flanders' WHERE id = ?").bind(SITE),
    env.DB.prepare(
      `INSERT INTO purchase_orders (id, worksite_id, supplier_name, ordered_on, request_sha256, state, ordered_by, created_at)
       VALUES (?, ?, 'Synthetic Crushing', ?, ?, 'ordered', ?, ?)`,
    ).bind(order, SITE, addDays(today, -210), 'a'.repeat(64), DEMO.admin, at),
    env.DB.prepare(
      "INSERT INTO purchase_order_lines (order_id, position, item, quantity_thousandths, unit) VALUES (?, 1, 'Mixed granulate 0/40', 60000, 'tonne')",
    ).bind(order),
    env.DB.prepare(
      `INSERT INTO purchase_deliveries (id, order_id, delivered_on, note_number, state, recorded_by, recorded_at)
       VALUES (?, ?, ?, 'BON-7', 'recorded', ?, ?)`,
    ).bind(DELIVERY, order, addDays(today, -200), DEMO.admin, at),
    env.DB.prepare(
      'INSERT INTO purchase_delivery_lines (delivery_id, order_line, quantity_thousandths) VALUES (?, 1, 60000)',
    ).bind(DELIVERY),
  ]);
});

describe('recycled material on site (BC104)', () => {
  it('names nothing until a person marks a delivery, then lists it with what it lacks', async () => {
    expect(await list()).toEqual({ loads: [], chosen: null });
    expect((await list(`?delivery=${DELIVERY}`)).chosen).toMatchObject({
      version: 0,
      facts: null,
      region: 'flanders',
      items: [{ item: 'Mixed granulate 0/40', quantityThousandths: 60_000, unit: 'tonne' }],
    });
    await saved(mark({ paper: null, paperReference: null }));
    // The same again changes nothing.
    await saved(mark({ paper: null, paperReference: null }));
    expect((await list()).loads).toMatchObject([
      {
        id: DELIVERY,
        worksiteId: SITE,
        version: 1,
        facts: { paper: null, usedFor: 'access', temporary: true },
      },
    ]);
    expect((await save(mark())).status).toBe(409);
    // A use the text does not allow by itself is saved like any other.
    await saved(mark({ version: 1, usedFor: 'fill', temporary: false }));
    expect((await send('DELETE', `/recycled-loads/${DELIVERY}`)).status).toBe(200);
    expect((await send('DELETE', `/recycled-loads/${DELIVERY}`)).status).toBe(404);
    const audited = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE action LIKE 'purchase-delivery.recycled-%' ORDER BY rowid",
    ).all<{ action: string }>();
    expect(audited.results.map(({ action }) => action.split('-').at(-1))).toEqual([
      'marked',
      'changed',
      'unmarked',
    ]);
  });

  it('counts a temporary layer near the acceptance until it is removed or used again', async () => {
    await saved(mark({ acceptanceOn: addDays(today, 31) }));
    expect(await counted()).toBe(0);
    await saved(mark({ version: 1 }));
    expect(await counted()).toBe(1);
    await region('wallonia');
    expect(await counted()).toBe(0);
    await region('flanders');
    await saved(mark({ version: 2, outcome: 'reused', outcomeOn: today }));
    expect(await counted()).toBe(0);
    await saved(mark({ version: 3, temporary: false }));
    expect(await counted()).toBe(0);
  });

  it('counts three years since it was laid in Brussels only', async () => {
    const laid = `${Number(today.slice(0, 4)) - 3}${today.slice(4) === '-02-29' ? '-02-28' : today.slice(4)}`;
    await env.DB.prepare('UPDATE purchase_deliveries SET delivered_on = ? WHERE id = ?')
      .bind(laid, DELIVERY)
      .run();
    await saved(mark({ laidOn: laid, acceptanceOn: null }));
    expect(await counted()).toBe(0);
    await region('brussels');
    expect(await counted()).toBe(1);
    // Used again on the site: no exception in the Brussels text.
    await saved(
      mark({ version: 1, laidOn: laid, acceptanceOn: null, outcome: 'reused', outcomeOn: today }),
    );
    expect(await counted()).toBe(1);
  });

  it('refuses days in the wrong order, and an outcome that does not fit', async () => {
    for (const [over, field] of [
      [{ laidOn: addDays(today, -201) }, 'laidOn'],
      [{ outcome: 'removed' }, 'outcomeOn'],
      [{ outcomeOn: today }, 'outcome'],
      [{ outcome: 'removed', outcomeOn: addDays(today, -201) }, 'outcomeOn'],
      [{ temporary: false, outcome: 'removed', outcomeOn: today }, 'outcome'],
      [{ usedFor: 'garden' }, 'usedFor'],
      [{ temporary: null }, 'temporary'],
      [{ version: null }, 'version'],
    ] as const) {
      const refused = await save(mark(over));
      expect([refused.status, (await json<{ field: string }>(refused)).field]).toEqual([
        422,
        field,
      ]);
    }
  });

  it('is for administrators only', async () => {
    const [supervisor, employee] = await Promise.all([
      signIn(DEMO.supervisor),
      signIn(DEMO.employee),
    ]);
    for (const [cookie, status] of [
      [null, 401],
      [supervisor, 403],
      [employee, 403],
    ] as const) {
      expect((await send('GET', '/recycled-loads', undefined, cookie)).status).toBe(status);
      expect((await send('PUT', `/recycled-loads/${DELIVERY}`, mark(), cookie)).status).toBe(
        status,
      );
      expect((await send('DELETE', `/recycled-loads/${DELIVERY}`, undefined, cookie)).status).toBe(
        status,
      );
    }
  });
});
