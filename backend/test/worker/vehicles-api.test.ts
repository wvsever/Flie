import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1OfficeMailLog } from '../../src/worker/adapters/d1-office-mail-log';
import { D1VehicleStore } from '../../src/worker/adapters/d1-vehicle-store';
import worker from '../../src/worker/index';
import { DEMO, call, json, resetDatabase, signIn, workerEnv } from '../support/api';

// E3: vehicles, dated vehicle assignments, trips from odometer readings, corrections and the
// role-scoped list the export is built from. Synthetic data only; no location anywhere.

const SAM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
const UNKNOWN = '00000000-0000-4000-8000-0000000000ff';

interface Vehicle {
  id: string;
  unit: string;
  state: string;
  version: number;
}
interface Assignment {
  id: string;
  version: number;
}
interface Trip {
  id: string;
  workerId: string;
  startReading: number;
  endReading: number;
  recordedStartReading: number;
  recordedEndReading: number;
  version: number;
  corrections: { reason: string; previousEndReading: number }[];
}
interface Outcome {
  trip: Trip;
  replayed: boolean;
}

let admin = '';
let supervisor = '';
let robin = '';
const today = (): string => localDateIn(new Date(), 'Europe/Brussels');

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, robin] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

async function createVehicle(body: unknown = { label: 'Van 1 (demo)', unit: 'km' }) {
  return call('/api/v1/vehicles', { method: 'POST', cookie: admin, body });
}

async function van(unit = 'km'): Promise<string> {
  const response = await createVehicle({ label: `Van ${unit} (demo)`, plate: '1-abc-123', unit });
  expect(response.status).toBe(201);
  return (await json<Vehicle>(response)).id;
}

async function assign(
  vehicleId: string,
  workerId: string,
  startsOn: string,
  endsOn: string | null = null,
) {
  return call(`/api/v1/vehicles/${vehicleId}/assignments`, {
    method: 'POST',
    cookie: admin,
    body: { workerId, startsOn, endsOn },
  });
}

const tripBody = (vehicleId: string, overrides: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  vehicleId,
  tripDate: today(),
  startReading: 1000,
  endReading: 1050,
  purpose: 'site',
  worksiteId: null,
  ...overrides,
});

async function record(body: unknown, cookie = robin) {
  return call('/api/v1/me/trips', { method: 'POST', cookie, body });
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

describe('vehicles', () => {
  it('are registered by administrators with a fixed unit, audited, and refused to others', async () => {
    const created = await createVehicle({
      label: '  Van  1 (demo) ',
      plate: ' 1-abc-123 ',
      unit: 'mi',
    });
    expect(created.status).toBe(201);
    const vehicle = await json<Vehicle & { label: string; plate: string }>(created);
    expect(vehicle).toMatchObject({
      label: 'Van 1 (demo)',
      plate: '1-ABC-123',
      unit: 'mi',
      state: 'active',
    });
    for (const cookie of [supervisor, robin]) {
      expect((await call('/api/v1/vehicles', { cookie })).status).toBe(403);
      expect(
        (
          await call('/api/v1/vehicles', {
            method: 'POST',
            cookie,
            body: { label: 'X', unit: 'km' },
          })
        ).status,
      ).toBe(403);
    }
    const badUnit = await createVehicle({ label: 'Van', unit: 'furlong' });
    expect(badUnit.status).toBe(422);
    expect(await json(badUnit)).toMatchObject({ field: 'unit', reason: 'unknown-unit' });
    const changeUnit = await call(`/api/v1/vehicles/${vehicle.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { unit: 'km', version: 1 },
    });
    expect(await json(changeUnit)).toMatchObject({ field: 'unit', reason: 'fixed' });
    expect(
      await env.DB.prepare(
        "SELECT count(*) AS n FROM audit_events WHERE action = 'vehicle.created' AND resource_id = ?",
      )
        .bind(vehicle.id)
        .first('n'),
    ).toBe(1);
  });

  it('keep when the next service is due, by day and reading, for administrators only', async () => {
    const created = await json<Vehicle>(await createVehicle());
    const patch = (body: object, cookie = admin): Promise<Response> =>
      call(`/api/v1/vehicles/${created.id}`, { method: 'PATCH', cookie, body });
    expect(created).toMatchObject({ serviceDueOn: null, serviceDueReading: null });
    const service = { serviceDueOn: '2027-02-01', serviceDueReading: 50_000 };
    expect((await patch({ ...service, version: 1 }, supervisor)).status).toBe(403);
    const saved = await patch({ ...service, version: 1 });
    expect(await json(saved)).toMatchObject({ ...service, version: 2 });
    expect((await patch({ serviceDueOn: null, version: 1 })).status).toBe(409);
    for (const [body, field] of [
      [{ serviceDueOn: '2027-02-30' }, 'serviceDueOn'],
      [{ serviceDueOn: '1999-12-31' }, 'serviceDueOn'],
      [{ serviceDueReading: 0 }, 'serviceDueReading'],
      [{ serviceDueReading: 10_000_000 }, 'serviceDueReading'],
      [{ serviceDueReading: '50000' }, 'serviceDueReading'],
    ] as const) {
      const refused = await patch({ ...body, version: 2 });
      expect(refused.status).toBe(422);
      expect(await json(refused)).toMatchObject({ field });
    }
    // Another change leaves the service as it is; null clears one half only.
    expect(await json(await patch({ label: 'Van 2 (demo)', version: 2 }))).toMatchObject(service);
    expect(await json(await patch({ serviceDueOn: null, version: 3 }))).toMatchObject({
      serviceDueOn: null,
      serviceDueReading: 50_000,
    });
  });

  it('count in the weekly office e-mail when a service is near, by the rules of the Overview', async () => {
    const day = today();
    const count = async (): Promise<number> =>
      (await new D1OfficeMailLog(env.DB).open('2026-01-05', day, day)).counts.services;
    const { id } = await json<Vehicle>(await createVehicle());
    let version = 1;
    const set = async (body: object): Promise<number> => {
      const response = await call(`/api/v1/vehicles/${id}`, {
        method: 'PATCH',
        cookie: admin,
        body: { ...body, version: version++ },
      });
      expect(response.status).toBe(200);
      return count();
    };
    expect(await count()).toBe(0);
    expect(await set({ serviceDueOn: addDays(day, 15) })).toBe(0);
    expect(await set({ serviceDueOn: addDays(day, 14) })).toBe(1);
    expect(await set({ serviceDueOn: null, serviceDueReading: 1_000 })).toBe(0); // No trip yet.
    await env.DB.prepare(
      `INSERT INTO vehicle_trips (id, vehicle_id, worker_id, trip_date, recorded_start_reading,
         recorded_end_reading, start_reading, end_reading, recorded_by, recorded_at, updated_at)
       SELECT ?1, ?2, ?3, ?4, 48900, 49000, 48900, 49000, (SELECT id FROM users LIMIT 1), ?5, ?5`,
    )
      .bind(crypto.randomUUID(), id, ROBIN, day, new Date().toISOString())
      .run();
    expect(await set({ serviceDueReading: 50_001 })).toBe(0);
    expect(await set({ serviceDueReading: 50_000 })).toBe(1);
    // A reading typed with a cost counts when it is higher than the last trip's (ADR 0215).
    expect(await set({ serviceDueReading: 60_000 })).toBe(0);
    const cost = (reading: number | null) =>
      env.DB.prepare(
        `INSERT INTO vehicle_costs (id, vehicle_id, kind, cost_on, amount_cents, reading,
           created_at, updated_at) VALUES (?1, ?2, 'fuel', ?3, 5000, ?4, ?5, ?5)`,
      )
        .bind(crypto.randomUUID(), id, day, reading, new Date().toISOString())
        .run();
    await cost(null);
    await cost(58_999);
    expect(await count()).toBe(0);
    await cost(59_000);
    expect(await count()).toBe(1);
    const { vehicles } = await json<{ vehicles: { id: string }[] }>(
      await call('/api/v1/vehicles', { cookie: admin }),
    );
    expect(vehicles.find((one) => one.id === id)).toMatchObject({
      lastReading: 49_000,
      costReading: 59_000,
    });
    expect(await set({ state: 'archived' })).toBe(0);
  });

  it('cannot be archived while an assignment runs today or later', async () => {
    const id = await van();
    expect((await assign(id, ROBIN, addDays(today(), -3))).status).toBe(201);
    const archive = (version: number) =>
      call(`/api/v1/vehicles/${id}`, {
        method: 'PATCH',
        cookie: admin,
        body: { state: 'archived', version },
      });
    const refused = await archive(1);
    expect(refused.status).toBe(409);
    expect(await reason(refused)).toBe('vehicle-assigned');
  });
});

describe('a shared vehicle', () => {
  it('changes hands during a day: both record their own trips, kept apart by the readings', async () => {
    const id = await van();
    const assignment = await json<Assignment>(await assign(id, ROBIN, addDays(today(), -10)));
    const ended = await call(`/api/v1/vehicle-assignments/${assignment.id}/end`, {
      method: 'POST',
      cookie: admin,
      body: { endsOn: today(), version: assignment.version },
    });
    expect(ended.status).toBe(200);
    expect((await assign(id, SAM, today())).status).toBe(201);
    expect((await record(tripBody(id, { startReading: 1000, endReading: 1030 }))).status).toBe(201);
    const over = await record(tripBody(id, { startReading: 1020, endReading: 1060 }), supervisor);
    expect(await reason(over)).toBe('overlapping-trip');
    expect(
      (await record(tripBody(id, { startReading: 1030, endReading: 1060 }), supervisor)).status,
    ).toBe(201);
  });

  it('is with one worker at a time, and is reassigned by ending one assignment and starting the next', async () => {
    const id = await van();
    const yesterday = addDays(today(), -1);
    const robinAssigned = await assign(id, ROBIN, addDays(today(), -10));
    expect(robinAssigned.status).toBe(201);
    const robinAssignment = await json<Assignment>(robinAssigned);

    // Robin drives it yesterday.
    const first = await record(
      tripBody(id, { tripDate: yesterday, startReading: 1000, endReading: 1050 }),
    );
    expect(first.status).toBe(201);

    // Sam cannot get it while Robin's assignment is open.
    const overlapping = await assign(id, SAM, today());
    expect(overlapping.status).toBe(409);
    expect(await reason(overlapping)).toBe('overlapping-vehicle-assignment');

    // End Robin's assignment yesterday and give the van to Sam from today.
    const ended = await call(`/api/v1/vehicle-assignments/${robinAssignment.id}/end`, {
      method: 'POST',
      cookie: admin,
      body: { endsOn: yesterday, version: robinAssignment.version },
    });
    expect(ended.status).toBe(200);
    expect(await json(ended)).toMatchObject({ endsOn: yesterday, version: 2 });
    expect((await assign(id, SAM, today())).status).toBe(201);

    // Today the van is Sam's: Robin is refused, Sam carries on from Robin's last reading.
    const mine = await json<{ vehicles: { id: string; lastReading: number }[] }>(
      await call('/api/v1/me/vehicles', { cookie: supervisor }),
    );
    expect(mine.vehicles).toEqual([expect.objectContaining({ id, lastReading: 1050 })]);
    expect(
      (await json<{ vehicles: unknown[] }>(await call('/api/v1/me/vehicles', { cookie: robin })))
        .vehicles,
    ).toEqual([]);
    const robinToday = await record(tripBody(id, { startReading: 1050, endReading: 1060 }));
    expect(robinToday.status).toBe(409);
    expect(await reason(robinToday)).toBe('vehicle-not-assigned');
    const samToday = await record(
      tripBody(id, { startReading: 1050, endReading: 1080 }),
      supervisor,
    );
    expect(samToday.status).toBe(201);

    // Robin may still record a forgotten trip of yesterday, but not one that runs past Sam's start.
    const late = await record(
      tripBody(id, { tripDate: yesterday, startReading: 1040, endReading: 1060 }),
    );
    expect(await reason(late)).toBe('overlapping-trip');
    const outOfOrder = await record(
      tripBody(id, { tripDate: yesterday, startReading: 1100, endReading: 1110 }),
    );
    expect(outOfOrder.status).toBe(409);
    expect(await reason(outOfOrder)).toBe('reading-out-of-order');
  });
});

describe('recording a trip', () => {
  let id = '';
  beforeEach(async () => {
    id = await van();
    expect((await assign(id, ROBIN, addDays(today(), -10))).status).toBe(201);
  });

  it('is replay-safe: the same id returns the stored trip, other content is refused', async () => {
    const body = tripBody(id);
    const created = await record(body);
    expect(created.status).toBe(201);
    const stored = await json<Outcome>(created);
    expect(stored).toMatchObject({
      replayed: false,
      trip: { workerId: ROBIN, startReading: 1000, endReading: 1050 },
    });
    const replay = await record(body);
    expect(replay.status).toBe(200);
    expect(await json<Outcome>(replay)).toMatchObject({ replayed: true, trip: { id: body.id } });
    const changed = await record({ ...body, endReading: 1060 });
    expect(changed.status).toBe(409);
    expect(await reason(changed)).toBe('mutation-reused');
    expect(await env.DB.prepare('SELECT count(*) AS n FROM vehicle_trips').first('n')).toBe(1);
  });

  it('is refused on a vehicle that is not the worker’s that day, and for a site they are not on', async () => {
    const other = await van('mi');
    const notMine = await record(tripBody(other));
    expect(notMine.status).toBe(409);
    expect(await reason(notMine)).toBe('vehicle-not-assigned');
    const unknown = await record(tripBody(UNKNOWN));
    expect(await reason(unknown)).toBe('vehicle-not-assigned');
    const beforeAssignment = await record(tripBody(id, { tripDate: addDays(today(), -11) }));
    expect(await reason(beforeAssignment)).toBe('too-old');
    const ahead = await record(tripBody(id, { tripDate: addDays(today(), 1) }));
    expect(await reason(ahead)).toBe('in-the-future');
    const yard = await record(tripBody(id, { worksiteId: YARD }));
    expect(yard.status).toBe(422);
    expect(await json(yard)).toMatchObject({ field: 'worksiteId', reason: 'not-assigned-to-site' });
    expect((await record(tripBody(id, { worksiteId: HARBOUR }))).status).toBe(201);
  });

  it('checks readings field by field', async () => {
    const cases: [Record<string, unknown>, string, string][] = [
      [{ startReading: 10.5 }, 'startReading', 'integer'],
      [{ endReading: 999 }, 'endReading', 'before-start'],
      [{ endReading: 5000 }, 'endReading', 'too-long'],
      [{ purpose: 'holiday' }, 'purpose', 'unknown-purpose'],
      [{ id: 'not-a-uuid' }, 'id', 'uuid'],
    ];
    for (const [change, field, why] of cases) {
      const response = await record(tripBody(id, change));
      expect(response.status, why).toBe(422);
      expect(await json(response)).toMatchObject({ field, reason: why });
    }
  });

  it('refuses a member without a worker record', async () => {
    const response = await record(tripBody(id), admin);
    expect(response.status).toBe(409);
    expect(await reason(response)).toBe('no-worker');
  });
});

describe('reading trips', () => {
  let id = '';
  let robinTrip = '';
  let robinSiteTrip = '';
  let samTrip = '';
  beforeEach(async () => {
    id = await van();
    const truck = await van('mi');
    await assign(id, ROBIN, addDays(today(), -10));
    await assign(truck, SAM, addDays(today(), -10));
    robinTrip = (
      await json<Outcome>(await record(tripBody(id, { startReading: 100, endReading: 110 })))
    ).trip.id;
    robinSiteTrip = (
      await json<Outcome>(
        await record(tripBody(id, { startReading: 110, endReading: 130, worksiteId: HARBOUR })),
      )
    ).trip.id;
    samTrip = (
      await json<Outcome>(
        await record(tripBody(truck, { startReading: 5, endReading: 9 }), supervisor),
      )
    ).trip.id;
  });

  const list = async (cookie: string) =>
    json<{ complete: boolean; trips: Trip[] }>(
      await call(`/api/v1/trips?from=${addDays(today(), -30)}&to=${today()}`, { cookie }),
    );

  it('is scoped by role: everything for administrators, own trips for workers', async () => {
    const all = await list(admin);
    expect(all.complete).toBe(true);
    expect(all.trips.map((trip) => trip.id).sort()).toEqual(
      [robinTrip, robinSiteTrip, samTrip].sort(),
    );
    const own = await list(robin);
    expect(own.complete).toBe(false);
    expect(own.trips.map((trip) => trip.id).sort()).toEqual([robinTrip, robinSiteTrip].sort());
  });

  it('gives a supervisor their own trips and those linked to a site they supervise that day', async () => {
    const scoped = await list(supervisor);
    expect(scoped.trips.map((trip) => trip.id).sort()).toEqual([robinSiteTrip, samTrip].sort());
    expect((await call(`/api/v1/trips/${robinSiteTrip}`, { cookie: supervisor })).status).toBe(200);
    expect((await call(`/api/v1/trips/${robinTrip}`, { cookie: supervisor })).status).toBe(404);
  });

  it('answers 404 for another worker’s trip by id', async () => {
    expect((await call(`/api/v1/trips/${samTrip}`, { cookie: robin })).status).toBe(404);
    expect((await call(`/api/v1/trips/${UNKNOWN}`, { cookie: robin })).status).toBe(404);
    expect((await call(`/api/v1/trips/${robinTrip}`, { cookie: robin })).status).toBe(200);
    expect((await call(`/api/v1/trips/${samTrip}`, { cookie: admin })).status).toBe(200);
  });

  it('refuses a missing or too long period', async () => {
    expect((await call('/api/v1/trips', { cookie: admin })).status).toBe(422);
    const long = await call(`/api/v1/trips?from=2025-01-01&to=2026-01-02`, { cookie: admin });
    expect(await json(long)).toMatchObject({ field: 'to', reason: 'range' });
    expect(
      (await call('/api/v1/trips?from=2026-01-01&to=2026-12-31', { cookie: admin })).status,
    ).toBe(200);
  });
});

describe('a missed trip recorded by an administrator', () => {
  const missed = (vehicleId: string, overrides: Record<string, unknown> = {}) =>
    tripBody(vehicleId, {
      workerId: ROBIN,
      tripDate: addDays(today(), -30),
      reason: 'Forgot to record it before leave',
      ...overrides,
    });
  const post = (body: unknown, cookie = admin) =>
    call('/api/v1/trips', { method: 'POST', cookie, body });

  it('records it for the worker past the seven days, keeps who and why, audits it and replays', async () => {
    const id = await van();
    expect((await assign(id, ROBIN, addDays(today(), -60))).status).toBe(201);
    // The worker's own window is closed for that day.
    expect(await reason(await record(tripBody(id, { tripDate: addDays(today(), -30) })))).toBe(
      'too-old',
    );
    const body = missed(id);
    const created = await post(body);
    expect(created.status).toBe(201);
    const trip = (await json<{ trip: Trip & { lateReason: string; recordedBy: string } }>(created))
      .trip;
    expect(trip).toMatchObject({
      workerId: ROBIN,
      startReading: 1000,
      endReading: 1050,
      lateReason: 'Forgot to record it before leave',
    });
    // The administrator is kept as who recorded it, not the worker.
    const robinUser = await env.DB.prepare('SELECT user_id AS id FROM workers WHERE id = ?')
      .bind(ROBIN)
      .first<{ id: string }>();
    expect(trip.recordedBy).not.toBe(robinUser?.id);
    const audit = await env.DB.prepare(
      `SELECT action, json_extract(metadata, '$.reason') AS reason, json_extract(metadata, '$.workerId') AS worker
       FROM audit_events WHERE resource_type = 'trip' AND resource_id = ?`,
    )
      .bind(body.id)
      .all<{ action: string; reason: string; worker: string }>();
    expect(audit.results).toEqual([
      {
        action: 'trip.recorded-for-worker',
        reason: 'Forgot to record it before leave',
        worker: ROBIN,
      },
    ]);
    // Replayed once; a reused id with other content is refused.
    const again = await post(body);
    expect(again.status).toBe(200);
    expect(await json<Outcome>(again)).toMatchObject({ replayed: true });
    expect(await reason(await post({ ...body, endReading: 1060 }))).toBe('mutation-reused');
    // The worker sees it among their own trips, with the reason.
    const list = await call(`/api/v1/trips?from=${addDays(today(), -31)}&to=${today()}`, {
      cookie: robin,
    });
    expect(
      (await json<{ trips: { id: string; lateReason: string | null }[] }>(list)).trips,
    ).toEqual([
      expect.objectContaining({ id: body.id, lateReason: 'Forgot to record it before leave' }),
    ]);
  });

  it('keeps the integrity checks and is refused to everyone but administrators', async () => {
    const id = await van();
    expect((await assign(id, ROBIN, addDays(today(), -60))).status).toBe(201);
    expect((await post(missed(id))).status).toBe(201);
    // Overlapping readings, a later day, a vehicle the worker did not hold, no reason.
    expect(await reason(await post(missed(id, { startReading: 1040, endReading: 1100 })))).toBe(
      'overlapping-trip',
    );
    expect(await reason(await post(missed(id, { tripDate: addDays(today(), 1) })))).toBe(
      'in-the-future',
    );
    expect(await reason(await post(missed(id, { workerId: SAM })))).toBe('vehicle-not-assigned');
    expect(await reason(await post(missed(id, { tripDate: addDays(today(), -90) })))).toBe(
      'vehicle-not-assigned',
    );
    expect(await json(await post(missed(id, { reason: ' ' })))).toMatchObject({
      field: 'reason',
    });
    expect(await json(await post(missed(id, { workerId: UNKNOWN })))).toMatchObject({
      field: 'workerId',
      reason: 'unknown',
    });
    expect(
      await json(
        await post(missed(id, { worksiteId: YARD, startReading: 2000, endReading: 2010 })),
      ),
    ).toMatchObject({
      field: 'worksiteId',
      reason: 'not-assigned-to-site',
    });
    // Workers and supervisors cannot record trips for anyone, themselves included.
    for (const cookie of [robin, supervisor])
      expect(
        (await post(missed(id, { startReading: 3000, endReading: 3010 }), cookie)).status,
      ).toBe(403);
    expect((await post(missed(id), '')).status).toBe(401);
  });
});

describe('correcting a trip', () => {
  let id = '';
  let trip: Trip;
  beforeEach(async () => {
    id = await van();
    await assign(id, ROBIN, addDays(today(), -10));
    trip = (
      await json<Outcome>(await record(tripBody(id, { startReading: 1000, endReading: 1500 })))
    ).trip;
    await record(tripBody(id, { startReading: 1500, endReading: 1520 }));
  });

  const correct = (body: Record<string, unknown>, cookie = admin, tripId = trip.id) =>
    call(`/api/v1/trips/${tripId}/corrections`, { method: 'POST', cookie, body });
  const fix = (overrides: Record<string, unknown> = {}) => ({
    id: crypto.randomUUID(),
    version: trip.version,
    startReading: 1000,
    endReading: 1050,
    reason: 'End reading typed with an extra digit',
    ...overrides,
  });

  it('keeps what was recorded, lists the correction and is replay-safe', async () => {
    const body = fix();
    const corrected = await correct(body);
    expect(corrected.status).toBe(201);
    const outcome = await json<Outcome>(corrected);
    expect(outcome.trip).toMatchObject({
      startReading: 1000,
      endReading: 1050,
      recordedStartReading: 1000,
      recordedEndReading: 1500,
      version: 2,
      corrections: [{ reason: 'End reading typed with an extra digit', previousEndReading: 1500 }],
    });
    const replay = await correct(body);
    expect(replay.status).toBe(200);
    expect(await json<Outcome>(replay)).toMatchObject({ replayed: true, trip: { version: 2 } });
    const reused = await correct({ ...body, endReading: 1060 });
    expect(await reason(reused)).toBe('mutation-reused');
    const stale = await correct(fix({ endReading: 1040 }));
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('version-mismatch');
    // The audit event carries identifiers only, never the reason.
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'trip.corrected'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(1);
    expect(audit.results[0]?.metadata).not.toContain('digit');
  });

  it('is for administrators only, needs a reason and is checked against the other trips', async () => {
    expect((await correct(fix(), robin)).status).toBe(403);
    expect((await correct(fix(), supervisor)).status).toBe(403);
    const noReason = await correct(fix({ reason: ' ' }));
    expect(await json(noReason)).toMatchObject({ field: 'reason', reason: 'length' });
    const overlap = await correct(fix({ endReading: 1510 }));
    expect(await reason(overlap)).toBe('overlapping-trip');
    const same = await correct(fix({ endReading: 1500 }));
    expect(await reason(same)).toBe('nothing-to-correct');
    expect((await correct(fix(), admin, UNKNOWN)).status).toBe(404);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM vehicle_trip_corrections').first('n'),
    ).toBe(0);
  });

  it('lets a driver correct their own recent trip once the company chose it', async () => {
    const correctable = async (cookie: string) =>
      (
        await json<{ correctable: string[] }>(
          await call(`/api/v1/trips?from=${addDays(today(), -30)}&to=${today()}`, { cookie }),
        )
      ).correctable;
    expect(await correctable(robin)).toEqual([]);
    const current = await json<object>(await call('/api/v1/company-choices', { cookie: admin }));
    const saved = await call('/api/v1/company-choices', {
      method: 'PUT',
      cookie: admin,
      body: { ...current, workerTripCorrections: true },
    });
    expect(saved.status).toBe(200);
    expect(await correctable(robin)).toHaveLength(2);
    expect(await correctable(supervisor)).toEqual([]);
    expect(await correctable(admin)).toEqual([]);

    // Somebody else's trip looks like an unknown one, also to a supervisor.
    expect((await correct(fix(), supervisor)).status).toBe(404);
    expect(await reason(await correct(fix({ endReading: 1510 }), robin))).toBe('overlapping-trip');
    const body = fix();
    const done = await correct(body, robin);
    expect(done.status).toBe(201);
    expect((await json<Outcome>(done)).trip).toMatchObject({
      endReading: 1050,
      recordedEndReading: 1500,
      version: 2,
    });

    // Once the office corrected it, it is the office's; a resend of the driver's own is a replay.
    expect((await correct(fix({ version: 2, endReading: 1060 }))).status).toBe(201);
    expect(await reason(await correct(fix({ version: 3 }), robin))).toBe('office-trip');
    expect((await correct(body, robin)).status).toBe(200);
    expect(await correctable(robin)).toHaveLength(1);

    await env.DB.prepare('UPDATE vehicle_trips SET trip_date = ? WHERE start_reading = 1500')
      .bind(addDays(today(), -8))
      .run();
    expect(await correctable(robin)).toEqual([]);
    const old = await env.DB.prepare(
      'SELECT id FROM vehicle_trips WHERE start_reading = 1500',
    ).first<{ id: string }>();
    const late = fix({ version: 1, startReading: 1500, endReading: 1519 });
    expect(await reason(await correct(late, robin, old?.id))).toBe('too-old');
  });
});

describe('the trip store', () => {
  it('re-checks overlap inside the insert, so two trips sent at once cannot share a range', async () => {
    const id = await van();
    const store = new D1VehicleStore(env.DB);
    const trip = (startReading: number, endReading: number) => ({
      id: crypto.randomUUID(),
      vehicleId: id,
      workerId: ROBIN,
      tripDate: today(),
      startReading,
      endReading,
      recordedStartReading: startReading,
      recordedEndReading: endReading,
      purpose: null,
      worksiteId: null,
      recordedBy: DEMO.employee,
      recordedAt: new Date().toISOString(),
      version: 1,
      lateReason: null,
    });
    const first = trip(100, 200);
    expect(await store.addTrip(first)).toBe('added');
    expect(await store.addTrip(first)).toBe('duplicate-id');
    // As if the application's check had read before the first insert.
    expect(await store.addTrip(trip(150, 250))).toBe('overlapping-trip');
    expect(await store.addTrip(trip(200, 250))).toBe('added');
    expect(await env.DB.prepare('SELECT count(*) AS n FROM vehicle_trips').first('n')).toBe(2);
  });
});

describe('privacy and retention', () => {
  it('refuses to erase a worker who still holds a vehicle', async () => {
    const id = await van();
    await assign(id, KIM, addDays(today(), -3));
    const response = await call('/api/v1/privacy/erase', {
      method: 'POST',
      cookie: admin,
      body: { workerId: KIM, confirmName: 'Kim Roofer (demo, no login)' },
    });
    expect(response.status).toBe(409);
    expect((await json<{ blockers: string[] }>(response)).blockers).toContain(
      'active-vehicle-assignment',
    );
  });

  it('deletes trips past the mileage period with their corrections, and keeps newer ones', async () => {
    const id = await van();
    const at = new Date().toISOString();
    const old = crypto.randomUUID();
    const recent = crypto.randomUUID();
    const insert = (tripId: string, date: string, start: number) =>
      env.DB.prepare(
        `INSERT INTO vehicle_trips (id, vehicle_id, worker_id, trip_date, recorded_start_reading, recorded_end_reading,
           start_reading, end_reading, recorded_by, recorded_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).bind(tripId, id, ROBIN, date, start, start + 10, start, start + 10, DEMO.employee, at, at);
    await env.DB.batch([
      insert(old, addDays(today(), -800), 100),
      insert(recent, addDays(today(), -300), 200),
      env.DB.prepare(
        `INSERT INTO vehicle_trip_corrections (id, trip_id, previous_start_reading, previous_end_reading, start_reading,
           end_reading, reason, corrected_by, corrected_at) VALUES (?, ?, 100, 110, 100, 110, 'Synthetic (demo)', ?, ?)`,
      ).bind(crypto.randomUUID(), old, DEMO.admin, at),
    ]);
    const saved = await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { mileageYears: 2, version: 0 },
    });
    expect(saved.status).toBe(200);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
      workerEnv(),
    );
    const ids = await env.DB.prepare('SELECT id FROM vehicle_trips').all<{ id: string }>();
    expect(ids.results.map((row) => row.id)).toEqual([recent]);
    expect(
      await env.DB.prepare('SELECT count(*) AS n FROM vehicle_trip_corrections').first('n'),
    ).toBe(0);
  });
});
