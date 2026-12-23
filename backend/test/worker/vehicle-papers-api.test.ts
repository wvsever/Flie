import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { yearsBefore } from '../../src/domain/retention';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC45, ADR 0049: a vehicle's papers. Administrators type the inspection certificate's and an
// exceptional-transport authorisation's end date; supervisors and workers read nothing. A
// reference and dates, never a copy; Flie computes no interval and blocks no trip.
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';
const ZONE = 'Europe/Brussels';

interface Paper {
  id: string;
  vehicleId: string;
  kind: string;
  reference: string | null;
  category: number | null;
  validUntil: string;
  version: number;
}
interface Listing {
  papers: Paper[];
  reminderDays: number;
}

let admin = '';
let supervisor = '';
let employee = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, employee] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

async function van(label = 'Van 1 (demo)'): Promise<{ id: string; version: number }> {
  const response = await call('/api/v1/vehicles', {
    method: 'POST',
    cookie: admin,
    body: { label, unit: 'km' },
  });
  expect(response.status).toBe(201);
  return json<{ id: string; version: number }>(response);
}

async function add(body: Record<string, unknown>, cookie = admin, id = crypto.randomUUID()) {
  return call('/api/v1/vehicle-papers', { method: 'POST', cookie, body: { id, ...body } });
}

async function paper(response: Response, status = 201): Promise<Paper> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ paper: Paper }>(response)).paper;
}

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;
const field = async (response: Response): Promise<string | undefined> =>
  (await json<{ field?: string }>(response)).field;

describe('vehicle papers', () => {
  it('records a certificate, lists it with the reminder period, and audits without the values', async () => {
    const vehicle = await van();
    const body = {
      vehicleId: vehicle.id,
      kind: 'inspection-certificate',
      reference: 'SYNTH-CERT-0001',
      validUntil: '2026-12-15',
    };
    const created = await paper(await add(body));
    expect(created).toMatchObject({ ...body, category: null, version: 1 });
    const listing = await json<Listing>(await call('/api/v1/vehicle-papers', { cookie: admin }));
    expect(listing.reminderDays).toBe(14);
    expect(listing.papers.map((p) => p.id)).toEqual([created.id]);

    const audit = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE resource_type = 'vehicle-paper'",
    ).all<{ action: string; metadata: string }>();
    expect(audit.results.map((row) => row.action)).toEqual(['vehicle-paper.added']);
    const metadata = audit.results[0]?.metadata ?? '';
    for (const value of [body.reference, body.validUntil]) expect(metadata).not.toContain(value);
  });

  it('shares the reminder period the administrator chose for site permits', async () => {
    const settings = await call('/api/v1/site-permit-settings', {
      method: 'PUT',
      cookie: admin,
      body: { reminderDays: 30, version: 0 },
    });
    expect(settings.status).toBe(200);
    const listing = await json<Listing>(await call('/api/v1/vehicle-papers', { cookie: admin }));
    expect(listing.reminderDays).toBe(30);
  });

  it('keeps a category for an authorisation only', async () => {
    const vehicle = await van();
    const authorisation = await paper(
      await add({
        vehicleId: vehicle.id,
        kind: 'exceptional-transport',
        reference: 'SYNTH-AUTH-0003',
        category: 3,
        validUntil: '2027-04-05',
      }),
    );
    expect(authorisation).toMatchObject({ kind: 'exceptional-transport', category: 3 });
    const wrong = await add({
      vehicleId: vehicle.id,
      kind: 'inspection-certificate',
      category: 2,
      validUntil: '2027-01-01',
    });
    expect(wrong.status).toBe(422);
    expect(await field(wrong)).toBe('category');
    const outOfRange = await add({
      vehicleId: vehicle.id,
      kind: 'exceptional-transport',
      category: 5,
      validUntil: '2027-01-01',
    });
    expect(outOfRange.status).toBe(422);
    const noDate = await add({ vehicleId: vehicle.id, kind: 'inspection-certificate' });
    expect(await field(noDate)).toBe('validUntil');
  });

  it('renews against the version read, audits it as an extension, and refuses a stale version', async () => {
    const vehicle = await van();
    const created = await paper(
      await add({
        vehicleId: vehicle.id,
        kind: 'inspection-certificate',
        validUntil: '2026-12-15',
      }),
    );
    const renewed = await call(`/api/v1/vehicle-papers/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { validUntil: '2027-12-15', version: 1 },
    });
    expect(renewed.status).toBe(200);
    expect(await json<Paper>(renewed)).toMatchObject({ validUntil: '2027-12-15', version: 2 });
    const stale = await call(`/api/v1/vehicle-papers/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { reference: 'SYNTH-CERT-0002', version: 1 },
    });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');
    const kind = await call(`/api/v1/vehicle-papers/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { kind: 'exceptional-transport', version: 2 },
    });
    expect(kind.status).toBe(422);
    const corrected = await call(`/api/v1/vehicle-papers/${created.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { reference: 'SYNTH-CERT-0002', version: 2 },
    });
    expect(corrected.status).toBe(200);
    const removed = await call(`/api/v1/vehicle-papers/${created.id}`, {
      method: 'DELETE',
      cookie: admin,
      body: { version: 3 },
    });
    expect(removed.status).toBe(200);
    const actions = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type = 'vehicle-paper' ORDER BY rowid",
    ).all<{ action: string }>();
    expect(actions.results.map((row) => row.action)).toEqual([
      'vehicle-paper.added',
      'vehicle-paper.extended',
      'vehicle-paper.changed',
      'vehicle-paper.removed',
    ]);
  });

  it('returns the same paper for a replayed request and refuses a reused id', async () => {
    const vehicle = await van();
    const id = crypto.randomUUID();
    const body = {
      vehicleId: vehicle.id,
      kind: 'inspection-certificate',
      validUntil: '2026-12-15',
    };
    const first = await paper(await add(body, admin, id));
    const again = await paper(await add(body, admin, id), 200);
    expect(again).toEqual(first);
    const reused = await add({ ...body, kind: 'exceptional-transport' }, admin, id);
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
  });

  it('answers 404 for an unknown vehicle and refuses an archived one', async () => {
    const unknown = await add({
      vehicleId: UNKNOWN,
      kind: 'inspection-certificate',
      validUntil: '2026-12-15',
    });
    expect(unknown.status).toBe(404);
    const vehicle = await van('Old van (demo)');
    const archived = await call(`/api/v1/vehicles/${vehicle.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { state: 'archived', version: vehicle.version },
    });
    expect(archived.status).toBe(200);
    const refused = await add({
      vehicleId: vehicle.id,
      kind: 'inspection-certificate',
      validUntil: '2026-12-15',
    });
    expect(refused.status).toBe(409);
    expect(await reason(refused)).toBe('vehicle-archived');
    const missing = await call(`/api/v1/vehicle-papers/${UNKNOWN}`, {
      method: 'PATCH',
      cookie: admin,
      body: { validUntil: '2027-01-01', version: 1 },
    });
    expect(missing.status).toBe(404);
  });

  it('refuses supervisors and workers, for reading and for every change', async () => {
    const vehicle = await van();
    const created = await paper(
      await add({
        vehicleId: vehicle.id,
        kind: 'inspection-certificate',
        validUntil: '2026-12-15',
      }),
    );
    for (const cookie of [supervisor, employee]) {
      expect((await call('/api/v1/vehicle-papers', { cookie })).status).toBe(403);
      expect(
        (
          await add(
            { vehicleId: vehicle.id, kind: 'inspection-certificate', validUntil: '2027-01-01' },
            cookie,
          )
        ).status,
      ).toBe(403);
      expect(
        (
          await call(`/api/v1/vehicle-papers/${created.id}`, {
            method: 'PATCH',
            cookie,
            body: { validUntil: '2030-01-01', version: 1 },
          })
        ).status,
      ).toBe(403);
      expect(
        (
          await call(`/api/v1/vehicle-papers/${created.id}`, {
            method: 'DELETE',
            cookie,
            body: { version: 1 },
          })
        ).status,
      ).toBe(403);
    }
    expect((await call('/api/v1/vehicle-papers')).status).toBe(401);
  });
});

describe('retention of vehicle papers', () => {
  const today = (): string => localDateIn(new Date(), ZONE);

  it('deletes papers that ended before the ended-record cutoff and keeps later ones', async () => {
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    expect(
      (
        await call('/api/v1/retention-policy', {
          method: 'PUT',
          cookie: admin,
          body: { endedRecordYears: 1, version },
        })
      ).status,
    ).toBe(200);
    const cutoff = yearsBefore(today(), 1);
    const vehicle = await van();
    const old = await paper(
      await add({
        vehicleId: vehicle.id,
        kind: 'inspection-certificate',
        validUntil: addDays(cutoff, -1),
      }),
    );
    const kept = await paper(
      await add({ vehicleId: vehicle.id, kind: 'inspection-certificate', validUntil: cutoff }),
    );
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    const exists = async (id: string): Promise<boolean> =>
      (await env.DB.prepare('SELECT 1 FROM vehicle_papers WHERE id = ?').bind(id).first()) !== null;
    expect(await exists(old.id)).toBe(false);
    expect(await exists(kept.id)).toBe(true);
  });

  it('lets an archived vehicle go with its papers, even one still valid', async () => {
    const { version } = await json<{ version: number }>(
      await call('/api/v1/retention-policy', { cookie: admin }),
    );
    await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { endedRecordYears: 1, version },
    });
    const cutoff = yearsBefore(today(), 1);
    const archivedAt = `${addDays(cutoff, -5)}T10:00:00.000Z`;
    const vehicle = crypto.randomUUID();
    const valid = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO vehicles (id, label, odometer_unit, state, created_at, updated_at) VALUES (?, 'Old van (demo)', 'km', 'archived', ?, ?)",
      ).bind(vehicle, archivedAt, archivedAt),
      env.DB.prepare(
        "INSERT INTO vehicle_papers (id, vehicle_id, kind, valid_until, created_at, updated_at) VALUES (?, ?, 'inspection-certificate', ?, ?, ?)",
      ).bind(valid, vehicle, addDays(today(), 100), archivedAt, archivedAt),
    ]);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    const exists = async (table: string, id: string): Promise<boolean> =>
      (await env.DB.prepare(`SELECT 1 FROM ${table} WHERE id = ?`).bind(id).first()) !== null;
    expect(await exists('vehicle_papers', valid)).toBe(false);
    expect(await exists('vehicles', vehicle)).toBe(false);
  });

  // ADR 0049 amendment of 23 December 2026: the driver's note, behind a company choice.
  it('tells a driver the latest inspection day of a held vehicle only while the choice is on', async () => {
    const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
    const today = localDateIn(new Date(), ZONE);
    const held = await van();
    const other = await van('Van 2 (demo)');
    const assigned = await call(`/api/v1/vehicles/${held.id}/assignments`, {
      method: 'POST',
      cookie: admin,
      body: { workerId: ROBIN, startsOn: today },
    });
    expect(assigned.status).toBe(201);
    const inspection = { kind: 'inspection-certificate', reference: 'SYNTH-SECRET' };
    await paper(await add({ ...inspection, vehicleId: held.id, validUntil: addDays(today, -1) }));
    await paper(await add({ ...inspection, vehicleId: held.id, validUntil: addDays(today, 40) }));
    await paper(await add({ ...inspection, vehicleId: other.id, validUntil: addDays(today, 9) }));
    await paper(
      await add({
        kind: 'exceptional-transport',
        vehicleId: held.id,
        validUntil: addDays(today, 90),
        category: 3,
      }),
    );
    const mine = async () => {
      const response = await call('/api/v1/me/vehicles', { cookie: employee });
      expect(response.status).toBe(200);
      return json<{ vehicles: Record<string, unknown>[] }>(response);
    };
    // Off by default: nothing of the papers reaches the phone.
    expect((await mine()).vehicles).toHaveLength(1);
    expect((await mine()).vehicles[0]).not.toHaveProperty('inspectionValidUntil');

    const choices = await json(
      await call('/api/v1/company-choices', { cookie: admin }),
    );
    const save = (cookie: string) =>
      call('/api/v1/company-choices', {
        method: 'PUT',
        cookie,
        body: { ...choices, workerVehiclePapers: true },
      });
    expect((await save(employee)).status).toBe(403);
    expect((await save(admin)).status).toBe(200);
    const on = await mine();
    expect(on.vehicles).toEqual([
      expect.objectContaining({ id: held.id, inspectionValidUntil: addDays(today, 40) }),
    ]);
    expect(JSON.stringify(on)).not.toContain('SYNTH-SECRET');
    // The papers themselves stay closed to the driver.
    expect((await call('/api/v1/vehicle-papers', { cookie: employee })).status).toBe(403);
  });
});
