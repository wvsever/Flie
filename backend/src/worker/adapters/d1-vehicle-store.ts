import type {
  CorrectionView,
  Trip,
  TripCorrection,
  TripView,
  VehiclePatch,
  VehicleStore,
} from '../../application/vehicles';
import type { LocalDate } from '../../domain/dates';
import type {
  EuroStandard,
  Fuel,
  N1Class,
  N2Mass,
  VehicleCategory,
} from '../../domain/low-emission-zones';
import type {
  OdometerUnit,
  Readings,
  TripPurpose,
  TripSpan,
  Vehicle,
  VehicleAssignment,
} from '../../domain/vehicles';

interface VehicleRow {
  id: string;
  label: string;
  plate: string | null;
  odometer_unit: OdometerUnit;
  state: 'active' | 'archived';
  version: number;
  fuel: Fuel | null;
  vehicle_category: VehicleCategory | null;
  euro_standard: EuroStandard | null;
  n1_class: N1Class | null;
  n2_mass: N2Mass | null;
  mobile_crane: number;
  hybrid_co2: number | null;
  euro_vi_stage: 'd' | 'e' | null;
  euro_6e_step: '6e' | '6e-bis' | null;
  first_registered_on: string | null;
  service_due_on: string | null;
  service_due_reading: number | null;
}

interface AssignmentRow {
  id: string;
  vehicle_id: string;
  worker_id: string;
  starts_on: string;
  ends_on: string | null;
  version: number;
}

interface TripRow {
  id: string;
  vehicle_id: string;
  worker_id: string;
  trip_date: string;
  recorded_start_reading: number;
  recorded_end_reading: number;
  start_reading: number;
  end_reading: number;
  purpose: TripPurpose | null;
  worksite_id: string | null;
  recorded_by: string;
  recorded_at: string;
  version: number;
  late_reason: string | null;
  vehicle_label: string;
  plate: string | null;
  odometer_unit: OdometerUnit;
  worker_name: string;
  worksite_label: string | null;
}

interface CorrectionRow {
  id: string;
  trip_id: string;
  previous_start_reading: number;
  previous_end_reading: number;
  start_reading: number;
  end_reading: number;
  reason: string;
  corrected_by: string;
  corrected_at: string;
  corrected_by_name?: string | null;
}

/** The three columns of a standard: a heavy Euro VI's letter and a light Euro 6e are kept apart. */
type EuroColumns = readonly [standard: string | null, letter: string | null, step: string | null];
const euroColumns = (standard: EuroStandard | null): EuroColumns => {
  switch (standard) {
    case 'euro-vi-d':
      return ['euro-6', 'd', null];
    case 'euro-vi-e':
      return ['euro-6', 'e', null];
    case 'euro-6e':
      return ['euro-6d', null, '6e'];
    case 'euro-6e-bis':
      return ['euro-6d', null, '6e-bis'];
    default:
      return [standard, null, null];
  }
};
const euroStandard = (r: VehicleRow): EuroStandard | null => {
  if (r.euro_vi_stage !== null) return `euro-vi-${r.euro_vi_stage}`;
  // An older Worker may have changed the standard and left the step behind.
  return r.euro_6e_step === null || r.euro_standard !== 'euro-6d'
    ? r.euro_standard
    : `euro-${r.euro_6e_step}`;
};

const toVehicle = (r: VehicleRow): Vehicle => ({
  id: r.id,
  label: r.label,
  plate: r.plate,
  unit: r.odometer_unit,
  state: r.state,
  version: r.version,
  fuel: r.fuel,
  category: r.vehicle_category,
  euroStandard: euroStandard(r),
  n1Class: r.n1_class,
  n2Mass: r.n2_mass,
  mobileCrane: r.mobile_crane === 1,
  hybridCo2: r.hybrid_co2,
  firstRegisteredOn: r.first_registered_on,
  serviceDueOn: r.service_due_on,
  serviceDueReading: r.service_due_reading,
});

const toAssignment = (r: AssignmentRow): VehicleAssignment => ({
  id: r.id,
  vehicleId: r.vehicle_id,
  workerId: r.worker_id,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  version: r.version,
});

const toCorrection = (r: CorrectionRow): CorrectionView => ({
  id: r.id,
  tripId: r.trip_id,
  previousStartReading: r.previous_start_reading,
  previousEndReading: r.previous_end_reading,
  startReading: r.start_reading,
  endReading: r.end_reading,
  reason: r.reason,
  correctedBy: r.corrected_by,
  correctedAt: r.corrected_at,
  correctedByName: r.corrected_by_name ?? null,
});

const toTrip = (r: TripRow, corrections: readonly CorrectionView[]): TripView => ({
  id: r.id,
  vehicleId: r.vehicle_id,
  workerId: r.worker_id,
  tripDate: r.trip_date,
  recordedStartReading: r.recorded_start_reading,
  recordedEndReading: r.recorded_end_reading,
  startReading: r.start_reading,
  endReading: r.end_reading,
  purpose: r.purpose,
  worksiteId: r.worksite_id,
  recordedBy: r.recorded_by,
  recordedAt: r.recorded_at,
  version: r.version,
  lateReason: r.late_reason,
  vehicleLabel: r.vehicle_label,
  plate: r.plate,
  unit: r.odometer_unit,
  workerName: r.worker_name,
  worksiteLabel: r.worksite_label,
  corrections,
});

const TRIP_SELECT = `SELECT t.*, v.label AS vehicle_label, v.plate, v.odometer_unit,
    w.display_name AS worker_name, s.label AS worksite_label
  FROM vehicle_trips t
  JOIN vehicles v ON v.id = t.vehicle_id
  JOIN workers w ON w.id = t.worker_id
  LEFT JOIN worksites s ON s.id = t.worksite_id`;

const CORRECTION_SELECT = `SELECT c.*, u.display_name AS corrected_by_name
  FROM vehicle_trip_corrections c LEFT JOIN users u ON u.id = c.corrected_by`;

/** Another trip of the vehicle whose readings overlap ?start..?end (see tripConflict). */
const OVERLAP = (vehicle: string, start: string, end: string, self: string): string =>
  `EXISTS (SELECT 1 FROM vehicle_trips o WHERE o.vehicle_id = ${vehicle} AND o.id <> ${self}
     AND ((o.start_reading < ${end} AND ${start} < o.end_reading)
       OR (o.start_reading = o.end_reading AND ${start} = ${end} AND o.start_reading = ${start})))`;

const changes = (result: D1Result | undefined): number => result?.meta.changes ?? 0;

/** Vehicles, their assignments and trips in D1, each change audited by identifiers only. */
export class D1VehicleStore implements VehicleStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: string,
    type: 'vehicle' | 'vehicle-assignment' | 'trip',
    id: string,
    at: string,
    metadata: Readonly<Record<string, string | number | null>> = {},
    onlyIfChanged = false,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, ? ${onlyIfChanged ? 'WHERE changes() = 1' : ''}`,
      )
      .bind(this.newId(), actorId, action, type, id, at, JSON.stringify(metadata));
  }

  async listVehicles(): Promise<Vehicle[]> {
    const rows = await this.db
      .prepare('SELECT * FROM vehicles ORDER BY state, label LIMIT 500')
      .all<VehicleRow>();
    return rows.results.map(toVehicle);
  }

  async getVehicle(id: string): Promise<Vehicle | null> {
    const row = await this.db
      .prepare('SELECT * FROM vehicles WHERE id = ?')
      .bind(id)
      .first<VehicleRow>();
    return row === null ? null : toVehicle(row);
  }

  async createVehicle(vehicle: Vehicle, actorId: string, now: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO vehicles (id, label, plate, odometer_unit, state, version, created_at, updated_at,
             fuel, vehicle_category, euro_standard, euro_vi_stage, euro_6e_step, n1_class, first_registered_on,
             n2_mass, mobile_crane, hybrid_co2)
           VALUES (?, ?, ?, ?, 'active', 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          vehicle.id,
          vehicle.label,
          vehicle.plate,
          vehicle.unit,
          now,
          now,
          vehicle.fuel,
          vehicle.category,
          ...euroColumns(vehicle.euroStandard),
          vehicle.n1Class,
          vehicle.firstRegisteredOn,
          vehicle.n2Mass,
          vehicle.mobileCrane ? 1 : 0,
          vehicle.hybridCo2,
        ),
      this.audit(actorId, 'vehicle.created', 'vehicle', vehicle.id, now, { unit: vehicle.unit }),
    ]);
  }

  async updateVehicle(
    id: string,
    patch: VehiclePatch,
    version: number,
    actorId: string,
    now: string,
  ): Promise<boolean> {
    const sets: string[] = [];
    const values: (string | number | null)[] = [];
    const [euro, stage, step] =
      patch.euroStandard === undefined ? [] : euroColumns(patch.euroStandard);
    if (patch.label !== undefined) {
      sets.push('label = ?');
      values.push(patch.label);
    }
    if (patch.plate !== undefined) {
      sets.push('plate = ?');
      values.push(patch.plate);
    }
    if (patch.state !== undefined) {
      sets.push('state = ?');
      values.push(patch.state);
    }
    for (const [column, value] of [
      ['fuel', patch.fuel],
      ['vehicle_category', patch.category],
      ['euro_standard', euro],
      ['euro_vi_stage', stage],
      ['euro_6e_step', step],
      ['n1_class', patch.n1Class],
      ['n2_mass', patch.n2Mass],
      ['mobile_crane', patch.mobileCrane === undefined ? undefined : patch.mobileCrane ? 1 : 0],
      ['hybrid_co2', patch.hybridCo2],
      ['first_registered_on', patch.firstRegisteredOn],
      ['service_due_on', patch.serviceDueOn],
      ['service_due_reading', patch.serviceDueReading],
    ] as const) {
      if (value === undefined) continue;
      sets.push(`${column} = ?`);
      values.push(value);
    }
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE vehicles SET ${[...sets, 'version = version + 1', 'updated_at = ?'].join(', ')}
           WHERE id = ? AND version = ?`,
        )
        .bind(...values, now, id, version),
      this.audit(
        actorId,
        patch.state === 'archived'
          ? 'vehicle.archived'
          : patch.state === 'active'
            ? 'vehicle.restored'
            : 'vehicle.updated',
        'vehicle',
        id,
        now,
        {},
        true,
      ),
    ]);
    return changes(result) === 1;
  }

  async listAssignments(vehicleId?: string): Promise<VehicleAssignment[]> {
    const rows =
      vehicleId === undefined
        ? await this.db
            .prepare('SELECT * FROM vehicle_assignments ORDER BY starts_on LIMIT 2000')
            .all<AssignmentRow>()
        : await this.db
            .prepare(
              'SELECT * FROM vehicle_assignments WHERE vehicle_id = ? ORDER BY starts_on LIMIT 500',
            )
            .bind(vehicleId)
            .all<AssignmentRow>();
    return rows.results.map(toAssignment);
  }

  async listAssignmentsForWorker(workerId: string): Promise<VehicleAssignment[]> {
    const rows = await this.db
      .prepare('SELECT * FROM vehicle_assignments WHERE worker_id = ? ORDER BY starts_on LIMIT 500')
      .bind(workerId)
      .all<AssignmentRow>();
    return rows.results.map(toAssignment);
  }

  async getAssignment(id: string): Promise<VehicleAssignment | null> {
    const row = await this.db
      .prepare('SELECT * FROM vehicle_assignments WHERE id = ?')
      .bind(id)
      .first<AssignmentRow>();
    return row === null ? null : toAssignment(row);
  }

  async createAssignment(a: VehicleAssignment, actorId: string, now: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO vehicle_assignments (id, vehicle_id, worker_id, starts_on, ends_on, version, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, 1, ?, ?)`,
        )
        .bind(a.id, a.vehicleId, a.workerId, a.startsOn, a.endsOn, now, now),
      this.audit(actorId, 'vehicle-assignment.created', 'vehicle-assignment', a.id, now, {
        vehicleId: a.vehicleId,
        workerId: a.workerId,
      }),
    ]);
  }

  async endAssignment(
    id: string,
    endsOn: LocalDate,
    version: number,
    actorId: string,
    now: string,
  ): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE vehicle_assignments SET ends_on = ?, version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(endsOn, now, id, version),
      this.audit(actorId, 'vehicle-assignment.ended', 'vehicle-assignment', id, now, {}, true),
    ]);
    return changes(result) === 1;
  }

  async lastReadings(vehicleIds?: readonly string[]): Promise<Map<string, number>> {
    const ids = vehicleIds ?? null;
    if (ids !== null && ids.length === 0) return new Map();
    const rows =
      ids === null
        ? await this.db
            .prepare(
              'SELECT vehicle_id, max(end_reading) AS reading FROM vehicle_trips GROUP BY vehicle_id',
            )
            .all<{ vehicle_id: string; reading: number }>()
        : await this.db
            .prepare(
              `SELECT vehicle_id, max(end_reading) AS reading FROM vehicle_trips
               WHERE vehicle_id IN (${ids.map(() => '?').join(', ')}) GROUP BY vehicle_id`,
            )
            .bind(...ids)
            .all<{ vehicle_id: string; reading: number }>();
    return new Map(rows.results.map((row) => [row.vehicle_id, row.reading]));
  }

  async costReadings(): Promise<Map<string, number>> {
    const { results } = await this.db
      .prepare(
        `SELECT vehicle_id, max(reading) AS reading FROM vehicle_costs
         WHERE reading IS NOT NULL GROUP BY vehicle_id`,
      )
      .all<{ vehicle_id: string; reading: number }>();
    return new Map(results.map((row) => [row.vehicle_id, row.reading]));
  }

  async tripsAround(
    vehicleId: string,
    date: LocalDate,
    readings: Readings,
    limit: number,
  ): Promise<TripSpan[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, trip_date, start_reading, end_reading FROM vehicle_trips
         WHERE vehicle_id = ?1 AND (
           (start_reading < ?4 AND ?3 < end_reading)
           OR (start_reading = end_reading AND start_reading = ?3 AND ?3 = ?4)
           OR (trip_date < ?2 AND end_reading > ?3)
           OR (trip_date > ?2 AND start_reading < ?4))
         LIMIT ?5`,
      )
      .bind(vehicleId, date, readings.startReading, readings.endReading, limit)
      .all<{ id: string; trip_date: string; start_reading: number; end_reading: number }>();
    return rows.results.map((row) => ({
      id: row.id,
      tripDate: row.trip_date,
      startReading: row.start_reading,
      endReading: row.end_reading,
    }));
  }

  async getTrip(id: string): Promise<TripView | null> {
    const [trips, corrections] = await this.db.batch([
      this.db.prepare(`${TRIP_SELECT} WHERE t.id = ?`).bind(id),
      this.db
        .prepare(`${CORRECTION_SELECT} WHERE c.trip_id = ? ORDER BY c.corrected_at, c.id`)
        .bind(id),
    ]);
    const row = (trips?.results as TripRow[] | undefined)?.[0];
    return row === undefined
      ? null
      : toTrip(row, ((corrections?.results ?? []) as CorrectionRow[]).map(toCorrection));
  }

  async addTrip(trip: Trip): Promise<'added' | 'duplicate-id' | 'overlapping-trip'> {
    if (
      (await this.db.prepare('SELECT 1 FROM vehicle_trips WHERE id = ?').bind(trip.id).first()) !==
      null
    )
      return 'duplicate-id';
    // Checked again inside the insert, so two trips sent at once cannot both take the same range.
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO vehicle_trips (id, vehicle_id, worker_id, trip_date, recorded_start_reading, recorded_end_reading,
             start_reading, end_reading, purpose, worksite_id, recorded_by, recorded_at, version, updated_at,
             late_reason)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?5, ?6, ?7, ?8, ?9, ?10, 1, ?10, ?11
           WHERE NOT ${OVERLAP('?2', '?5', '?6', '?1')}
           ON CONFLICT (id) DO NOTHING`,
        )
        .bind(
          trip.id,
          trip.vehicleId,
          trip.workerId,
          trip.tripDate,
          trip.startReading,
          trip.endReading,
          trip.purpose,
          trip.worksiteId,
          trip.recordedBy,
          trip.recordedAt,
          trip.lateReason,
        ),
      this.audit(
        trip.recordedBy,
        trip.lateReason === null ? 'trip.recorded' : 'trip.recorded-for-worker',
        'trip',
        trip.id,
        trip.recordedAt,
        {
          vehicleId: trip.vehicleId,
          workerId: trip.workerId,
          ...(trip.lateReason === null ? {} : { reason: trip.lateReason }),
        },
        true,
      ),
    ]);
    if (changes(result) === 1) return 'added';
    const exists = await this.db
      .prepare('SELECT 1 FROM vehicle_trips WHERE id = ?')
      .bind(trip.id)
      .first();
    return exists === null ? 'overlapping-trip' : 'duplicate-id';
  }

  async getCorrection(id: string): Promise<TripCorrection | null> {
    const row = await this.db
      .prepare('SELECT * FROM vehicle_trip_corrections WHERE id = ?')
      .bind(id)
      .first<CorrectionRow>();
    return row === null ? null : toCorrection(row);
  }

  async correctTrip(
    c: TripCorrection,
    expectedVersion: number,
  ): Promise<'corrected' | 'duplicate-id' | 'stale' | 'overlapping-trip'> {
    if ((await this.getCorrection(c.id)) !== null) return 'duplicate-id';
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE vehicle_trips SET start_reading = ?1, end_reading = ?2, version = version + 1, updated_at = ?3
           WHERE id = ?4 AND version = ?5
             AND NOT ${OVERLAP('vehicle_trips.vehicle_id', '?1', '?2', '?4')}`,
        )
        .bind(c.startReading, c.endReading, c.correctedAt, c.tripId, expectedVersion),
      this.db
        .prepare(
          `INSERT INTO vehicle_trip_corrections (id, trip_id, previous_start_reading, previous_end_reading,
             start_reading, end_reading, reason, corrected_by, corrected_at)
           SELECT ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE changes() = 1`,
        )
        .bind(
          c.id,
          c.tripId,
          c.previousStartReading,
          c.previousEndReading,
          c.startReading,
          c.endReading,
          c.reason,
          c.correctedBy,
          c.correctedAt,
        ),
      // Identifiers and readings only: the reason stays in the correction row.
      this.audit(
        c.correctedBy,
        'trip.corrected',
        'trip',
        c.tripId,
        c.correctedAt,
        { correctionId: c.id },
        true,
      ),
    ]);
    if (changes(updated) === 1) return 'corrected';
    const trip = await this.db
      .prepare('SELECT version FROM vehicle_trips WHERE id = ?')
      .bind(c.tripId)
      .first<{ version: number }>();
    return trip === null || trip.version !== expectedVersion ? 'stale' : 'overlapping-trip';
  }

  async listTrips(
    from: LocalDate,
    to: LocalDate,
    filter: { readonly workerId: string | null; readonly siteIds: readonly string[] } | null,
    limit: number,
  ): Promise<TripView[]> {
    const where = ['t.trip_date >= ?', 't.trip_date <= ?'];
    const values: (string | number)[] = [from, to];
    if (filter !== null) {
      const either: string[] = [];
      if (filter.workerId !== null) {
        either.push('t.worker_id = ?');
        values.push(filter.workerId);
      }
      if (filter.siteIds.length > 0) {
        either.push(`t.worksite_id IN (${filter.siteIds.map(() => '?').join(', ')})`);
        values.push(...filter.siteIds);
      }
      where.push(either.length === 0 ? '0' : `(${either.join(' OR ')})`);
    }
    const condition = where.join(' AND ');
    const [trips, corrections] = await this.db.batch([
      this.db
        .prepare(
          `${TRIP_SELECT} WHERE ${condition} ORDER BY t.trip_date, t.vehicle_id, t.start_reading LIMIT ?`,
        )
        .bind(...values, limit),
      this.db
        .prepare(
          `${CORRECTION_SELECT} WHERE c.trip_id IN (SELECT t.id FROM vehicle_trips t WHERE ${condition})
           ORDER BY c.corrected_at, c.id LIMIT ?`,
        )
        .bind(...values, limit * 4),
    ]);
    const byTrip = new Map<string, CorrectionView[]>();
    for (const row of (corrections?.results ?? []) as CorrectionRow[]) {
      const list = byTrip.get(row.trip_id) ?? [];
      list.push(toCorrection(row));
      byTrip.set(row.trip_id, list);
    }
    return ((trips?.results ?? []) as TripRow[]).map((row) =>
      toTrip(row, byTrip.get(row.id) ?? []),
    );
  }
}
