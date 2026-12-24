import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// ADR 0045 amendment of 6 December 2026: which extra cards a worker's phone shows. The company
// choices, off by default, changed by an administrator only, versioned and audited. The phone
// learns them from GET /me/day. A choice is UI only: work a phone queued while it was on is
// accepted when it arrives with the choice off, and a resend stays a replay.

const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, ...new Array<number>(60).fill(7)]);
const CORE = {
  subcontractorCounting: 'every-level',
  agencyAttendance: 'rsz-service',
  withholdingYears: 7,
  withholdingEvidence: 'optional',
  invoiceArchive: false,
  workerInvoiceFields: false,
};
const ALL_OFF = {
  workerExpenseReceipts: false,
  workerTimeOff: false,
  workerSnags: false,
  workerTrips: false,
  workerMaterials: false,
  workerSignature: false,
  workerFirstAid: false,
  workerDeliveries: false,
  workerVehiclePapers: false,
  workerEnergyPhoto: false,
};
const ALL_ON = Object.fromEntries(Object.keys(ALL_OFF).map((key) => [key, true]));

const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

let admin = '';
let sam = '';
let robin = '';
beforeEach(async () => {
  await resetDatabase();
  [admin, sam, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

const put = (cookie: string, body: Record<string, unknown>) =>
  call('/api/v1/company-choices', { method: 'PUT', cookie, body });

interface Day {
  workerScreens: Record<string, boolean>;
  receiptsToFollow: number;
  openSnags: { worksiteId: string; count: number }[];
}
const day = async (cookie = robin): Promise<Day> =>
  json<Day>(await call('/api/v1/me/day', { cookie }));

/** Switches every worker choice on, then off again, so each test runs with them explicitly off. */
async function onThenOff(): Promise<void> {
  expect((await put(admin, { ...CORE, ...ALL_ON, version: 0 })).status).toBe(200);
  expect((await put(admin, { ...CORE, ...ALL_OFF, version: 1 })).status).toBe(200);
}

describe('the worker-screen choices', () => {
  it('start off, and the phone reads them from its own day', async () => {
    expect((await day()).workerScreens).toEqual({
      expenseReceipts: false,
      timeOff: false,
      snags: false,
      trips: false,
      materials: false,
      signature: false,
      deliveries: false,
    });
    const choices = await json(await call('/api/v1/company-choices', { cookie: admin }));
    expect(choices).toMatchObject({ ...ALL_OFF, version: 0, changes: { workerScreens: null } });
  });

  it('only an administrator changes them; a worker cannot read the company choices', async () => {
    for (const cookie of [robin, sam])
      expect((await put(cookie, { ...CORE, ...ALL_ON, version: 0 })).status).toBe(403);
    expect((await call('/api/v1/company-choices', { cookie: robin })).status).toBe(403);
    expect((await day()).workerScreens['trips']).toBe(false);
    // The value comes from the session's company, never from the request.
    expect(
      (await json<Day>(await call('/api/v1/me/day?workerScreens=all', { cookie: robin })))
        .workerScreens['trips'],
    ).toBe(false);
  });

  it('validates each value, saves against the version read and audits each save', async () => {
    for (const field of Object.keys(ALL_OFF))
      expect(
        await json(await put(admin, { ...CORE, ...ALL_OFF, [field]: 'yes', version: 0 })),
      ).toMatchObject({ field });
    const saved = await put(admin, {
      ...CORE,
      ...ALL_OFF,
      workerTrips: true,
      workerTimeOff: true,
      version: 0,
    });
    expect(await json(saved)).toMatchObject({
      workerTrips: true,
      workerTimeOff: true,
      workerSnags: false,
      version: 1,
      changes: { workerScreens: { byName: expect.any(String) as unknown } },
    });
    expect((await day()).workerScreens).toMatchObject({ trips: true, timeOff: true, snags: false });
    // A stale version is refused; a page saved before the choices existed keeps them.
    expect((await put(admin, { ...CORE, ...ALL_ON, version: 0 })).status).toBe(409);
    expect(
      await json(await put(admin, { ...CORE, withholdingYears: 9, version: 1 })),
    ).toMatchObject({ workerTrips: true, workerTimeOff: true, version: 2 });
    const audits = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'company-choices.update' ORDER BY occurred_at, metadata",
    ).all<{ metadata: string }>();
    expect(JSON.parse(audits.results[0]?.metadata ?? '{}')).toMatchObject({
      changed: ['workerScreens'],
      workerTrips: 1,
      workerTimeOff: 1,
      workerSnags: 0,
    });
  });

  it('counts the worker’s receipts still to follow, and open snags only with snags on', async () => {
    const receipt = new FormData();
    receipt.set(
      'receipt',
      JSON.stringify({
        id: crypto.randomUUID(),
        worksiteId: HARBOUR,
        spentOn: today(),
        amountCents: 900,
        category: 'parking',
      }),
    );
    receipt.set('image', new Blob([JPEG], { type: 'image/jpeg' }), 'r.jpg');
    expect(
      (await call('/api/v1/expense-receipts', { method: 'POST', cookie: robin, body: receipt }))
        .status,
    ).toBe(201);
    const snag = await call(`/api/v1/worksites/${HARBOUR}/snags`, {
      method: 'POST',
      cookie: sam,
      body: { id: crypto.randomUUID(), location: 'Hall', description: 'Door scratched.' },
    });
    expect(snag.status).toBe(201);
    expect(await day()).toMatchObject({ receiptsToFollow: 1, openSnags: [] });
    expect((await put(admin, { ...CORE, ...ALL_OFF, workerSnags: true, version: 0 })).status).toBe(
      200,
    );
    expect((await day()).openSnags).toEqual([{ worksiteId: HARBOUR, count: 1 }]);
  });
});

describe('work queued while a choice was on is accepted with it off', () => {
  it('a receipt, sent and resent', async () => {
    await onThenOff();
    const data = (): FormData => {
      const form = new FormData();
      form.set(
        'receipt',
        JSON.stringify({
          id: 'a6d4c2b0-1111-4222-8333-444455556666',
          worksiteId: HARBOUR,
          spentOn: today(),
          amountCents: 1250,
          category: 'parking',
        }),
      );
      form.set('image', new Blob([JPEG], { type: 'image/jpeg' }), 'r.jpg');
      return form;
    };
    const first = await call('/api/v1/expense-receipts', {
      method: 'POST',
      cookie: robin,
      body: data(),
    });
    expect(first.status).toBe(201);
    const again = await call('/api/v1/expense-receipts', {
      method: 'POST',
      cookie: robin,
      body: data(),
    });
    expect(again.status).toBe(200);
    expect(await json(again)).toMatchObject({ replayed: true });
  });

  it('a time-off request, sent and resent', async () => {
    await onThenOff();
    const body = {
      id: crypto.randomUUID(),
      category: 'holiday',
      days: [{ date: addDays(today(), 10) }],
    };
    const send = () => call('/api/v1/me/absence-requests', { method: 'POST', cookie: robin, body });
    expect((await send()).status).toBe(201);
    expect([200, 201]).toContain((await send()).status);
    const mine = await json<{ requests: { id: string }[] }>(
      await call('/api/v1/me/absence-requests', { cookie: robin }),
    );
    expect(mine.requests.filter((request) => request.id === body.id)).toHaveLength(1);
  });

  it('a trip, sent and resent', async () => {
    const vehicle = await call('/api/v1/vehicles', {
      method: 'POST',
      cookie: admin,
      body: { label: 'Van (demo)', unit: 'km' },
    });
    const vehicleId = (await json<{ id: string }>(vehicle)).id;
    expect(
      (
        await call(`/api/v1/vehicles/${vehicleId}/assignments`, {
          method: 'POST',
          cookie: admin,
          body: { workerId: ROBIN, startsOn: addDays(today(), -3), endsOn: null },
        })
      ).status,
    ).toBe(201);
    await onThenOff();
    const body = {
      id: crypto.randomUUID(),
      vehicleId,
      tripDate: today(),
      startReading: 1000,
      endReading: 1050,
      purpose: 'site',
      worksiteId: null,
    };
    const send = () => call('/api/v1/me/trips', { method: 'POST', cookie: robin, body });
    expect((await send()).status).toBe(201);
    const again = await send();
    expect(again.status).toBe(200);
    expect(await json(again)).toMatchObject({ replayed: true });
  });

  it('a snag, sent and resent', async () => {
    await onThenOff();
    const body = { id: crypto.randomUUID(), location: 'Kitchen', description: 'Tile cracked.' };
    const send = () =>
      call(`/api/v1/worksites/${HARBOUR}/snags`, { method: 'POST', cookie: robin, body });
    expect((await send()).status).toBe(201);
    expect((await send()).status).toBe(200);
  });
});

describe('the week to hand in, on the worker’s time', () => {
  it('says the Monday, the last planned day and whether the week was handed in', async () => {
    const time = await json<{ date: string; handIn: Record<string, unknown> }>(
      await call('/api/v1/me/time', { cookie: robin }),
    );
    expect(time.handIn).toMatchObject({ state: 'draft' });
    expect(time.handIn['weekStart']).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(new Date(`${String(time.handIn['weekStart'])}T12:00:00Z`).getUTCDay()).toBe(1);
    const last = time.handIn['lastPlannedDay'];
    if (typeof last === 'string') expect(last >= String(time.handIn['weekStart'])).toBe(true);
    else expect(last).toBeNull();
  });
});
