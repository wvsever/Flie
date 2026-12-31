/**
 * Vehicles, vehicle assignments and trips (E3, ADR 0021). Administrators register vehicles and
 * assign them; a worker records trips on a vehicle they hold that day; an administrator
 * corrects readings with a reason. Reading a trip is scoped by role: administrators see every
 * trip, supervisors their own and those linked to a site they supervise that day, workers their
 * own. Names, sorting, totals and the CSV file are the page's work.
 */
import { isActiveOn, isLocalDate, localDateIn, type LocalDate } from '../domain/dates';
import {
  isEuroStandard,
  isFuel,
  isCo2,
  isFlag,
  isN1Class,
  isN2Mass,
  isVehicleCategory,
  readFact,
  readFirstRegistration,
  type EmissionFacts,
} from '../domain/low-emission-zones';
import { hasPermission } from '../domain/roles';
import { isEffectiveOn, type Worker } from '../domain/sites';
import { addDays } from '../domain/timesheets';
import {
  MAX_READING,
  TRIP_BACKDATE_DAYS,
  VEHICLE_LABEL_MAX,
  canArchive,
  checkNewVehicleAssignment,
  checkTripDate,
  holdsVehicleOn,
  isOdometerUnit,
  isTripPurpose,
  readPlate,
  readReadings,
  readReason,
  readText,
  tripConflict,
  type OdometerUnit,
  type Readings,
  type TripPurpose,
  type TripSpan,
  type Vehicle,
  type VehicleAssignment,
} from '../domain/vehicles';
import type { Actor, Clock, Random } from './identity-ports';
import type { CompanyChoicesStore } from './company-choices';
import type { VehiclePaperStore } from './vehicle-papers';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';

/** A trip as stored: the readings in force, and those first recorded. */
export interface Trip extends TripSpan {
  readonly vehicleId: string;
  readonly workerId: string;
  readonly recordedStartReading: number;
  readonly recordedEndReading: number;
  readonly purpose: TripPurpose | null;
  readonly worksiteId: string | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
  readonly version: number;
  /**
   * Why an administrator recorded the trip for the worker after the worker's own window had
   * passed (ADR 0021, amendment of 4 December 2026); null for a trip the worker recorded.
   */
  readonly lateReason: string | null;
}

export interface TripCorrection extends Readings {
  /** The client's mutation id, so a replayed correction is applied once. */
  readonly id: string;
  readonly tripId: string;
  readonly previousStartReading: number;
  readonly previousEndReading: number;
  readonly reason: string;
  readonly correctedBy: string;
  readonly correctedAt: string;
}

export interface CorrectionView extends TripCorrection {
  readonly correctedByName: string | null;
}

/** A trip with the names a reader needs and its corrections, oldest first. */
export interface TripView extends Trip {
  readonly vehicleLabel: string;
  readonly plate: string | null;
  readonly unit: OdometerUnit;
  readonly workerName: string;
  readonly worksiteLabel: string | null;
  readonly corrections: readonly CorrectionView[];
}

export type VehiclePatch = {
  readonly label?: string;
  readonly plate?: string | null;
  readonly state?: Vehicle['state'];
  readonly fuel?: EmissionFacts['fuel'];
  readonly category?: EmissionFacts['category'];
  readonly euroStandard?: EmissionFacts['euroStandard'];
  readonly n1Class?: EmissionFacts['n1Class'];
  readonly n2Mass?: EmissionFacts['n2Mass'];
  readonly mobileCrane?: EmissionFacts['mobileCrane'];
  readonly hybridCo2?: EmissionFacts['hybridCo2'];
  readonly firstRegisteredOn?: EmissionFacts['firstRegisteredOn'];
  readonly serviceDueOn?: Vehicle['serviceDueOn'];
  readonly serviceDueReading?: Vehicle['serviceDueReading'];
};

/** The earliest day accepted for a next service: a typing error is refused, not stored. */
const SERVICE_DUE_MIN = '2000-01-01';

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

/**
 * The emission facts in a body (BC21, ADR 0035 and its amendment of 5 December 2026): each
 * absent is left as it is, null clears it. A first registration date may not be after today.
 * Returns the facts given, or the first field that is not acceptable.
 */
function readEmissionFacts(
  body: Body,
  today: LocalDate,
):
  { readonly facts: Partial<EmissionFacts> } | { readonly field: string; readonly reason: string } {
  const facts: Partial<Mutable<EmissionFacts>> = {};
  const fuel = readFact(body['fuel'], isFuel, 'fuel');
  if (!('value' in fuel)) return fuel;
  if (fuel.value !== undefined) facts.fuel = fuel.value;
  const category = readFact(body['category'], isVehicleCategory, 'category');
  if (!('value' in category)) return category;
  if (category.value !== undefined) facts.category = category.value;
  const euro = readFact(body['euroStandard'], isEuroStandard, 'euroStandard');
  if (!('value' in euro)) return euro;
  if (euro.value !== undefined) facts.euroStandard = euro.value;
  const n1Class = readFact(body['n1Class'], isN1Class, 'n1Class');
  if (!('value' in n1Class)) return n1Class;
  if (n1Class.value !== undefined) facts.n1Class = n1Class.value;
  const n2Mass = readFact(body['n2Mass'], isN2Mass, 'n2Mass');
  if (!('value' in n2Mass)) return n2Mass;
  if (n2Mass.value !== undefined) facts.n2Mass = n2Mass.value;
  const crane = readFact(body['mobileCrane'], isFlag, 'mobileCrane');
  if (!('value' in crane)) return crane;
  if (crane.value !== undefined) facts.mobileCrane = crane.value ?? false;
  const co2 = readFact(body['hybridCo2'], isCo2, 'hybridCo2');
  if (!('value' in co2)) return co2;
  if (co2.value !== undefined) facts.hybridCo2 = co2.value;
  const registered = readFirstRegistration(body['firstRegisteredOn'], today);
  if (!('value' in registered)) return registered;
  if (registered.value !== undefined) facts.firstRegisteredOn = registered.value;
  return { facts };
}

/** Persistence for vehicles and trips. Every change writes an audit event by identifiers only. */
export interface VehicleStore {
  listVehicles(): Promise<Vehicle[]>;
  getVehicle(id: string): Promise<Vehicle | null>;
  createVehicle(vehicle: Vehicle, actorId: string, now: string): Promise<void>;
  /** False when the version no longer matches. */
  updateVehicle(
    id: string,
    patch: VehiclePatch,
    version: number,
    actorId: string,
    now: string,
  ): Promise<boolean>;
  /** Assignments of every vehicle, or of one. */
  listAssignments(vehicleId?: string): Promise<VehicleAssignment[]>;
  listAssignmentsForWorker(workerId: string): Promise<VehicleAssignment[]>;
  getAssignment(id: string): Promise<VehicleAssignment | null>;
  createAssignment(assignment: VehicleAssignment, actorId: string, now: string): Promise<void>;
  endAssignment(
    id: string,
    endsOn: LocalDate,
    version: number,
    actorId: string,
    now: string,
  ): Promise<boolean>;
  /** The highest reading recorded for each vehicle (or the given ones). */
  lastReadings(vehicleIds?: readonly string[]): Promise<Map<string, number>>;
  /** The highest reading typed with each vehicle's costs (ADR 0215). */
  costReadings(): Promise<Map<string, number>>;
  /**
   * The vehicle's trips that could conflict with these readings on that date: overlapping
   * ranges, earlier days ending above the start and later days starting below the end.
   */
  tripsAround(
    vehicleId: string,
    date: LocalDate,
    readings: Readings,
    limit: number,
  ): Promise<TripSpan[]>;
  getTrip(id: string): Promise<TripView | null>;
  /**
   * Inserts the trip and its audit event, unless its id exists or, at that moment, another
   * trip of the vehicle overlaps its readings.
   */
  addTrip(trip: Trip): Promise<'added' | 'duplicate-id' | 'overlapping-trip'>;
  getCorrection(id: string): Promise<TripCorrection | null>;
  /**
   * Stores a correction and the trip's new readings in one batch, only while the trip still has
   * the version read and no other trip overlaps the new readings.
   */
  correctTrip(
    correction: TripCorrection,
    expectedVersion: number,
  ): Promise<'corrected' | 'duplicate-id' | 'stale' | 'overlapping-trip'>;
  /**
   * Trips dated in [from, to] with names, oldest first, at most `limit`. With a filter, only
   * the worker's own trips and those linked to one of the sites, on any day; the application
   * then keeps the sites' trips of the days they were supervised.
   */
  listTrips(
    from: LocalDate,
    to: LocalDate,
    filter: { readonly workerId: string | null; readonly siteIds: readonly string[] } | null,
    limit: number,
  ): Promise<TripView[]>;
}

/** Which trips a reader may see. Supervisors' sites are per day. */
export type TripScope =
  | { readonly kind: 'all' }
  | {
      readonly kind: 'some';
      readonly workerId: string | null;
      readonly sitesByDay: ReadonlyMap<LocalDate, ReadonlySet<string>>;
    };

export interface VehicleDeps {
  readonly vehicles: VehicleStore;
  readonly store: Pick<
    SiteStore,
    | 'getWorker'
    | 'findWorkerByUser'
    | 'listWorkers'
    | 'worksiteIdsForUser'
    | 'listAssignmentsForWorker'
    | 'listEngagements'
  >;
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
  readonly clock: Clock;
  readonly random: Random;
  readonly companyTimeZone: () => Promise<string>;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** Longest period one export may cover. */
export const EXPORT_MAX_DAYS = 366;
/** Most trips one export returns; a larger period is refused rather than cut short. */
export const EXPORT_MAX_TRIPS = 5_000;

type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const invalid = <T>(field: string, reason: string): Result<T> =>
  fail({ kind: 'invalid', field, reason });

function admin(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

async function todayIn(deps: VehicleDeps): Promise<LocalDate> {
  return localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
}

const nowIso = (deps: VehicleDeps): string => new Date(deps.clock.now()).toISOString();

export interface VehicleView extends Vehicle {
  readonly assignments: readonly (VehicleAssignment & { readonly workerName: string })[];
  readonly lastReading: number | null;
  /** The highest reading typed with its costs (ADR 0215): for the next service only. */
  readonly costReading: number | null;
}

/** Every vehicle with its assignments and last reading; administrators only. */
export async function listVehicles(
  deps: VehicleDeps,
  actor: Actor | null,
): Promise<Result<VehicleView[]>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const [vehicles, assignments, workers, readings, costReadings] = await Promise.all([
    deps.vehicles.listVehicles(),
    deps.vehicles.listAssignments(),
    deps.store.listWorkers(),
    deps.vehicles.lastReadings(),
    deps.vehicles.costReadings(),
  ]);
  const names = new Map(workers.map((worker) => [worker.id, worker.displayName]));
  return ok(
    vehicles.map((vehicle) => ({
      ...vehicle,
      assignments: assignments
        .filter((assignment) => assignment.vehicleId === vehicle.id)
        .map((assignment) => ({ ...assignment, workerName: names.get(assignment.workerId) ?? '' })),
      lastReading: readings.get(vehicle.id) ?? null,
      costReading: costReadings.get(vehicle.id) ?? null,
    })),
  );
}

export async function createVehicle(
  deps: VehicleDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<Vehicle>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const label = readText(body['label'], VEHICLE_LABEL_MAX);
  if (label === null) return invalid('label', 'length');
  const plate = readPlate(body['plate']);
  if (plate === undefined) return invalid('plate', 'length');
  if (!isOdometerUnit(body['unit'])) return invalid('unit', 'unknown-unit');
  const emission = readEmissionFacts(body, await todayIn(deps));
  if (!('facts' in emission)) return invalid(emission.field, emission.reason);
  const vehicle: Vehicle = {
    id: deps.random.uuid(),
    label,
    plate,
    unit: body['unit'],
    state: 'active',
    version: 1,
    fuel: emission.facts.fuel ?? null,
    category: emission.facts.category ?? null,
    euroStandard: emission.facts.euroStandard ?? null,
    n1Class: emission.facts.n1Class ?? null,
    n2Mass: emission.facts.n2Mass ?? null,
    mobileCrane: emission.facts.mobileCrane ?? false,
    hybridCo2: emission.facts.hybridCo2 ?? null,
    firstRegisteredOn: emission.facts.firstRegisteredOn ?? null,
    serviceDueOn: null,
    serviceDueReading: null,
  };
  await deps.vehicles.createVehicle(vehicle, allowed.value.userId, nowIso(deps));
  return ok(vehicle);
}

/**
 * Renames, changes the plate or the emission facts, archives or restores; the unit never
 * changes.
 */
export async function updateVehicle(
  deps: VehicleDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Vehicle>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return invalid('version', 'required');
  if ('unit' in body) return invalid('unit', 'fixed');
  const emission = readEmissionFacts(body, await todayIn(deps));
  if (!('facts' in emission)) return invalid(emission.field, emission.reason);
  const patch: Mutable<VehiclePatch> = { ...emission.facts };
  if (body['label'] !== undefined) {
    const label = readText(body['label'], VEHICLE_LABEL_MAX);
    if (label === null) return invalid('label', 'length');
    patch.label = label;
  }
  if ('plate' in body) {
    const plate = readPlate(body['plate']);
    if (plate === undefined) return invalid('plate', 'length');
    patch.plate = plate;
  }
  if (body['state'] !== undefined) {
    if (body['state'] !== 'active' && body['state'] !== 'archived')
      return invalid('state', 'unknown-state');
    patch.state = body['state'];
  }
  const dueOn = body['serviceDueOn'];
  if (dueOn !== undefined) {
    if (dueOn !== null && (!isLocalDate(dueOn) || dueOn < SERVICE_DUE_MIN))
      return invalid('serviceDueOn', 'date');
    patch.serviceDueOn = dueOn;
  }
  const dueReading = body['serviceDueReading'];
  if (dueReading !== undefined) {
    if (
      dueReading !== null &&
      (typeof dueReading !== 'number' ||
        !Number.isSafeInteger(dueReading) ||
        dueReading < 1 ||
        dueReading > MAX_READING)
    )
      return invalid('serviceDueReading', 'range');
    patch.serviceDueReading = dueReading;
  }
  const existing = await deps.vehicles.getVehicle(id);
  if (existing === null) return fail({ kind: 'not-found' });
  if (existing.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (
    patch.state === 'archived' &&
    !canArchive(await deps.vehicles.listAssignments(id), await todayIn(deps))
  )
    return fail({ kind: 'conflict', reason: 'vehicle-assigned' });
  if (!(await deps.vehicles.updateVehicle(id, patch, version, allowed.value.userId, nowIso(deps))))
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const updated = await deps.vehicles.getVehicle(id);
  return updated === null ? fail({ kind: 'not-found' }) : ok(updated);
}

/** Gives a vehicle to a worker from a date; refused while another assignment overlaps. */
export async function assignVehicle(
  deps: VehicleDeps,
  actor: Actor | null,
  vehicleId: string,
  raw: unknown,
): Promise<Result<VehicleAssignment>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!isLocalDate(body['startsOn'])) return invalid('startsOn', 'date');
  const endsOn = body['endsOn'] ?? null;
  if (endsOn !== null && !isLocalDate(endsOn)) return invalid('endsOn', 'date');
  const workerId = body['workerId'];
  if (typeof workerId !== 'string' || !UUID.test(workerId)) return invalid('workerId', 'uuid');
  const [vehicle, worker] = await Promise.all([
    deps.vehicles.getVehicle(vehicleId),
    deps.store.getWorker(workerId),
  ]);
  if (vehicle === null) return fail({ kind: 'not-found' });
  if (worker === null) return invalid('workerId', 'unknown');
  const range = { startsOn: body['startsOn'], endsOn };
  const violation = checkNewVehicleAssignment({
    workerId,
    range,
    vehicle,
    workerActive: worker.active,
    existing: await deps.vehicles.listAssignments(vehicleId),
  });
  if (violation === 'invalid-range') return invalid('endsOn', 'before-start');
  if (violation !== null) return fail({ kind: 'conflict', reason: violation });
  const assignment: VehicleAssignment = {
    id: deps.random.uuid(),
    vehicleId,
    workerId,
    ...range,
    version: 1,
  };
  await deps.vehicles.createAssignment(assignment, allowed.value.userId, nowIso(deps));
  return ok(assignment);
}

/** Sets an assignment's last day, e.g. to hand a shared vehicle to someone else. */
export async function endVehicleAssignment(
  deps: VehicleDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<VehicleAssignment>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return invalid('version', 'required');
  const endsOn = body['endsOn'];
  if (!isLocalDate(endsOn)) return invalid('endsOn', 'date');
  const existing = await deps.vehicles.getAssignment(id);
  if (existing === null) return fail({ kind: 'not-found' });
  if (existing.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (existing.endsOn !== null && existing.endsOn <= endsOn)
    return fail({ kind: 'conflict', reason: 'already-ended' });
  if (endsOn < existing.startsOn) return fail({ kind: 'conflict', reason: 'end-before-start' });
  if (!(await deps.vehicles.endAssignment(id, endsOn, version, allowed.value.userId, nowIso(deps))))
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const updated = await deps.vehicles.getAssignment(id);
  return updated === null ? fail({ kind: 'not-found' }) : ok(updated);
}

export interface MyVehicle {
  readonly id: string;
  readonly label: string;
  readonly plate: string | null;
  readonly unit: OdometerUnit;
  /** The highest reading recorded on the vehicle, by anyone: where the next trip starts. */
  readonly lastReading: number | null;
  /**
   * The last day of the latest inspection certificate the office recorded, or null when it
   * recorded none; present only while the company choice for the driver's note is on (BC45).
   */
  readonly inspectionValidUntil?: LocalDate | null;
}

export interface MyVehicles {
  readonly date: LocalDate;
  /** The earliest day a forgotten trip may still be recorded. */
  readonly earliestDate: LocalDate;
  readonly workerId: string | null;
  /** Vehicles the member holds today. */
  readonly vehicles: readonly MyVehicle[];
}

/** What the driver's note needs: the company's choice and the papers the office typed. */
export interface DriverNoteDeps {
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
  readonly papers: Pick<VehiclePaperStore, 'list'>;
}

/**
 * The latest inspection certificate per vehicle, or null while the choice is off (ADR 0049
 * amendment of 23 December 2026). Only the last day leaves here: no reference and no other paper.
 */
async function inspectionDays(note: DriverNoteDeps): Promise<Map<string, LocalDate> | null> {
  const choices = await note.choices.get();
  if (choices?.workerVehiclePapers !== true) return null;
  const latest = new Map<string, LocalDate>();
  for (const paper of await note.papers.list()) {
    if (paper.kind !== 'inspection-certificate') continue;
    const known = latest.get(paper.vehicleId);
    if (known === undefined || paper.validUntil > known)
      latest.set(paper.vehicleId, paper.validUntil);
  }
  return latest;
}

/** The vehicles the signed-in member holds today, for the trip form on Today. */
export async function myVehicles(
  deps: VehicleDeps & { readonly driverNote: DriverNoteDeps },
  actor: Actor | null,
): Promise<Result<MyVehicles>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  const date = await todayIn(deps);
  const earliestDate = addDays(date, -TRIP_BACKDATE_DAYS);
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null || !worker.active)
    return ok({ date, earliestDate, workerId: worker?.id ?? null, vehicles: [] });
  const assignments = await deps.vehicles.listAssignmentsForWorker(worker.id);
  const ids = [
    ...new Set(
      assignments
        .filter((assignment) => holdsVehicleOn(assignments, assignment.vehicleId, worker.id, date))
        .map((assignment) => assignment.vehicleId),
    ),
  ];
  if (ids.length === 0) return ok({ date, earliestDate, workerId: worker.id, vehicles: [] });
  const [vehicles, readings, inspections] = await Promise.all([
    deps.vehicles.listVehicles(),
    deps.vehicles.lastReadings(ids),
    inspectionDays(deps.driverNote),
  ]);
  return ok({
    date,
    earliestDate,
    workerId: worker.id,
    vehicles: vehicles
      .filter((vehicle) => ids.includes(vehicle.id) && vehicle.state === 'active')
      .map((vehicle) => ({
        id: vehicle.id,
        label: vehicle.label,
        plate: vehicle.plate,
        unit: vehicle.unit,
        lastReading: readings.get(vehicle.id) ?? null,
        ...(inspections === null
          ? {}
          : { inspectionValidUntil: inspections.get(vehicle.id) ?? null }),
      })),
  });
}

async function activeWorker(deps: VehicleDeps, actor: Actor): Promise<Result<Worker>> {
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker === null) return fail({ kind: 'conflict', reason: 'no-worker' });
  if (!worker.active) return fail({ kind: 'conflict', reason: 'worker-inactive' });
  return ok(worker);
}

const sameTrip = (a: Trip, b: Trip): boolean =>
  a.vehicleId === b.vehicleId &&
  a.workerId === b.workerId &&
  a.tripDate === b.tripDate &&
  a.recordedStartReading === b.recordedStartReading &&
  a.recordedEndReading === b.recordedEndReading &&
  a.purpose === b.purpose &&
  a.worksiteId === b.worksiteId &&
  a.lateReason === b.lateReason;

/**
 * Records one of the member's own trips on a vehicle they hold that day. The client chooses the
 * id, so a repeated request returns the stored trip and a reused id with other content is
 * refused.
 */
export async function recordTrip(
  deps: VehicleDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ trip: TripView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id)) return invalid('id', 'uuid');
  const vehicleId = body['vehicleId'];
  if (typeof vehicleId !== 'string' || !UUID.test(vehicleId)) return invalid('vehicleId', 'uuid');
  const tripDate = body['tripDate'];
  if (!isLocalDate(tripDate)) return invalid('tripDate', 'date');
  const readings = readReadings(body['startReading'], body['endReading']);
  if ('reason' in readings) return invalid(readings.field, readings.reason);
  const purpose = body['purpose'] ?? null;
  if (purpose !== null && !isTripPurpose(purpose)) return invalid('purpose', 'unknown-purpose');
  const worksiteId = body['worksiteId'] ?? null;
  if (worksiteId !== null && (typeof worksiteId !== 'string' || !UUID.test(worksiteId)))
    return invalid('worksiteId', 'uuid');

  const worker = await activeWorker(deps, actor);
  if (!worker.ok) return worker;
  const trip: Trip = {
    id,
    vehicleId,
    workerId: worker.value.id,
    tripDate,
    ...readings,
    recordedStartReading: readings.startReading,
    recordedEndReading: readings.endReading,
    purpose,
    worksiteId,
    recordedBy: actor.userId,
    recordedAt: nowIso(deps),
    version: 1,
    lateReason: null,
  };

  const existing = await deps.vehicles.getTrip(id);
  if (existing !== null)
    return sameTrip(existing, trip)
      ? ok({ trip: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const today = await todayIn(deps);
  const dateProblem = checkTripDate(tripDate, today, addDays(today, -TRIP_BACKDATE_DAYS));
  if (dateProblem !== null) return fail({ kind: 'conflict', reason: dateProblem });
  // Someone else's vehicle, an unknown one and one not held that day look the same.
  const assignments = await deps.vehicles.listAssignmentsForWorker(worker.value.id);
  if (!holdsVehicleOn(assignments, vehicleId, worker.value.id, tripDate))
    return fail({ kind: 'conflict', reason: 'vehicle-not-assigned' });
  if (worksiteId !== null) {
    const sites = await deps.store.worksiteIdsForUser(actor.userId, tripDate);
    if (!sites.includes(worksiteId)) return invalid('worksiteId', 'not-assigned-to-site');
  }
  const conflict = tripConflict(
    trip,
    await deps.vehicles.tripsAround(vehicleId, tripDate, readings, 20),
  );
  if (conflict !== null) return fail({ kind: 'conflict', reason: conflict });
  const added = await deps.vehicles.addTrip(trip);
  if (added === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (added === 'overlapping-trip') return fail({ kind: 'conflict', reason: 'overlapping-trip' });
  const stored = await deps.vehicles.getTrip(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ trip: stored, replayed: false });
}

/**
 * Records a trip a worker missed, for that worker, with a reason; administrators only (ADR 0021,
 * amendment of 4 December 2026). The worker's own window of TRIP_BACKDATE_DAYS does not apply,
 * so a forgotten trip is never lost; the integrity checks do: no later day, a vehicle the worker
 * held that day, a site the worker was assigned to that day, and readings that overlap no other
 * trip of the vehicle. The administrator is recorded as who recorded it, and the reason is kept
 * on the trip and in its audit event. The client chooses the id, so a replay is safe.
 */
export async function recordMissedTrip(
  deps: VehicleDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ trip: TripView; replayed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id)) return invalid('id', 'uuid');
  const vehicleId = body['vehicleId'];
  if (typeof vehicleId !== 'string' || !UUID.test(vehicleId)) return invalid('vehicleId', 'uuid');
  const workerId = body['workerId'];
  if (typeof workerId !== 'string' || !UUID.test(workerId)) return invalid('workerId', 'uuid');
  const tripDate = body['tripDate'];
  if (!isLocalDate(tripDate)) return invalid('tripDate', 'date');
  const readings = readReadings(body['startReading'], body['endReading']);
  if ('reason' in readings) return invalid(readings.field, readings.reason);
  const purpose = body['purpose'] ?? null;
  if (purpose !== null && !isTripPurpose(purpose)) return invalid('purpose', 'unknown-purpose');
  const worksiteId = body['worksiteId'] ?? null;
  if (worksiteId !== null && (typeof worksiteId !== 'string' || !UUID.test(worksiteId)))
    return invalid('worksiteId', 'uuid');
  const reason = readReason(body['reason']);
  if (reason === null) return invalid('reason', 'length');

  const trip: Trip = {
    id,
    vehicleId,
    workerId,
    tripDate,
    ...readings,
    recordedStartReading: readings.startReading,
    recordedEndReading: readings.endReading,
    purpose,
    worksiteId,
    recordedBy: allowed.value.userId,
    recordedAt: nowIso(deps),
    version: 1,
    lateReason: reason,
  };
  const existing = await deps.vehicles.getTrip(id);
  if (existing !== null)
    return sameTrip(existing, trip)
      ? ok({ trip: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  if ((await deps.store.getWorker(workerId)) === null) return invalid('workerId', 'unknown');
  const dateProblem = checkTripDate(tripDate, await todayIn(deps), tripDate);
  if (dateProblem !== null) return fail({ kind: 'conflict', reason: dateProblem });
  const assignments = await deps.vehicles.listAssignmentsForWorker(workerId);
  if (!holdsVehicleOn(assignments, vehicleId, workerId, tripDate))
    return fail({ kind: 'conflict', reason: 'vehicle-not-assigned' });
  if (worksiteId !== null) {
    const sites = await deps.store.listAssignmentsForWorker(workerId);
    if (!sites.some((site) => site.worksiteId === worksiteId && isActiveOn(site, tripDate)))
      return invalid('worksiteId', 'not-assigned-to-site');
  }
  const conflict = tripConflict(
    trip,
    await deps.vehicles.tripsAround(vehicleId, tripDate, readings, 20),
  );
  if (conflict !== null) return fail({ kind: 'conflict', reason: conflict });
  const added = await deps.vehicles.addTrip(trip);
  if (added === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (added === 'overlapping-trip') return fail({ kind: 'conflict', reason: 'overlapping-trip' });
  const stored = await deps.vehicles.getTrip(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ trip: stored, replayed: false });
}

/** Whether the company lets drivers correct their own trips (ADR 0021, 26 December 2026). */
const driversCorrect = async (deps: VehicleDeps): Promise<boolean> =>
  (await deps.choices.get())?.workerTripCorrections === true;

/**
 * Why a driver may not correct their own trip: older than the days they may record, or already
 * the office's, because an administrator recorded or corrected it. Null when they may.
 */
function ownCorrectionProblem(
  trip: TripView,
  userId: string,
  today: LocalDate,
): 'too-old' | 'office-trip' | null {
  if (trip.recordedBy !== userId || trip.corrections.some((one) => one.correctedBy !== userId))
    return 'office-trip';
  return trip.tripDate < addDays(today, -TRIP_BACKDATE_DAYS) ? 'too-old' : null;
}

/**
 * Corrects a trip's readings with a reason: an administrator any trip, and once the company chose
 * it a driver their own recent ones. What was recorded is kept, and every correction is its own
 * row. The client chooses the correction's id, so a replay is safe.
 */
export async function correctTrip(
  deps: VehicleDeps,
  actor: Actor | null,
  tripId: string,
  raw: unknown,
): Promise<Result<{ trip: TripView; replayed: boolean }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const office = hasPermission(actor.role, 'sites:manage');
  if (!office) {
    if (!hasPermission(actor.role, 'assignments:read-own') || !(await driversCorrect(deps)))
      return fail({ kind: 'forbidden' });
    const worker = await activeWorker(deps, actor);
    if (!worker.ok) return worker;
    // Somebody else's trip and an unknown one look the same.
    if ((await deps.vehicles.getTrip(tripId))?.workerId !== worker.value.id)
      return fail({ kind: 'not-found' });
  }
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id)) return invalid('id', 'uuid');
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return invalid('version', 'required');
  const readings = readReadings(body['startReading'], body['endReading']);
  if ('reason' in readings) return invalid(readings.field, readings.reason);
  const reason = readReason(body['reason']);
  if (reason === null) return invalid('reason', 'length');

  const previous = await deps.vehicles.getCorrection(id);
  if (previous !== null) {
    const same =
      previous.tripId === tripId &&
      previous.startReading === readings.startReading &&
      previous.endReading === readings.endReading &&
      previous.reason === reason;
    if (!same) return fail({ kind: 'conflict', reason: 'mutation-reused' });
    const trip = await deps.vehicles.getTrip(tripId);
    return trip === null ? fail({ kind: 'not-found' }) : ok({ trip, replayed: true });
  }
  const trip = await deps.vehicles.getTrip(tripId);
  if (trip === null) return fail({ kind: 'not-found' });
  if (!office) {
    const problem = ownCorrectionProblem(trip, actor.userId, await todayIn(deps));
    if (problem !== null) return fail({ kind: 'conflict', reason: problem });
  }
  if (trip.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (trip.startReading === readings.startReading && trip.endReading === readings.endReading)
    return fail({ kind: 'conflict', reason: 'nothing-to-correct' });
  const conflict = tripConflict(
    { id: trip.id, tripDate: trip.tripDate, ...readings },
    await deps.vehicles.tripsAround(trip.vehicleId, trip.tripDate, readings, 20),
  );
  if (conflict !== null) return fail({ kind: 'conflict', reason: conflict });
  const outcome = await deps.vehicles.correctTrip(
    {
      id,
      tripId,
      previousStartReading: trip.startReading,
      previousEndReading: trip.endReading,
      ...readings,
      reason,
      correctedBy: actor.userId,
      correctedAt: nowIso(deps),
    },
    version,
  );
  if (outcome === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (outcome === 'stale') return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (outcome === 'overlapping-trip') return fail({ kind: 'conflict', reason: 'overlapping-trip' });
  const stored = await deps.vehicles.getTrip(tripId);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ trip: stored, replayed: false });
}

/**
 * Who may read which trips: administrators all; others their own, and supervisors also trips
 * linked to a site they supervise on the trip's day. Read in three calls, whatever the period.
 */
async function scopeFor(
  deps: VehicleDeps,
  actor: Actor,
  from: LocalDate,
  to: LocalDate,
): Promise<TripScope> {
  if (hasPermission(actor.role, 'sites:manage')) return { kind: 'all' };
  const worker = await deps.store.findWorkerByUser(actor.userId);
  const sitesByDay = new Map<LocalDate, Set<string>>();
  if (worker !== null && hasPermission(actor.role, 'sites:read-supervised')) {
    const [assignments, engagements] = await Promise.all([
      deps.store.listAssignmentsForWorker(worker.id),
      deps.store.listEngagements(worker.id),
    ]);
    const supervising = assignments.filter((assignment) => assignment.siteRole === 'supervisor');
    for (let day = from; day <= to; day = addDays(day, 1)) {
      const sites = supervising
        .filter((assignment) => isEffectiveOn(assignment, day, worker, engagements))
        .map((assignment) => assignment.worksiteId);
      if (sites.length > 0) sitesByDay.set(day, new Set(sites));
    }
  }
  return { kind: 'some', workerId: worker?.id ?? null, sitesByDay };
}

export interface TripList {
  readonly from: LocalDate;
  readonly to: LocalDate;
  /** True when the reader sees every trip; false for a supervisor's or worker's own scope. */
  readonly complete: boolean;
  readonly trips: readonly TripView[];
  /** The reader's own trips they may correct themselves; an administrator may correct every trip. */
  readonly correctable: readonly string[];
}

/**
 * Trips dated in a period of at most a year that the reader may see, for the list and the CSV
 * export.
 */
export async function listTrips(
  deps: VehicleDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
): Promise<Result<TripList>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  if (!isLocalDate(from)) return invalid('from', 'date');
  if (!isLocalDate(to) || to < from) return invalid('to', 'date');
  if (addDays(from, EXPORT_MAX_DAYS - 1) < to) return invalid('to', 'range');
  const scope = await scopeFor(deps, actor, from, to);
  if (scope.kind === 'some' && scope.workerId === null && scope.sitesByDay.size === 0)
    return ok({ from, to, complete: false, trips: [], correctable: [] });
  const filter =
    scope.kind === 'all'
      ? null
      : {
          workerId: scope.workerId,
          siteIds: [...new Set([...scope.sitesByDay.values()].flatMap((sites) => [...sites]))],
        };
  const trips = await deps.vehicles.listTrips(from, to, filter, EXPORT_MAX_TRIPS + 1);
  if (trips.length > EXPORT_MAX_TRIPS) return fail({ kind: 'conflict', reason: 'too-many-trips' });
  const visible = trips.filter((trip) => inScope(scope, trip));
  const own = scope.kind === 'all' ? [] : visible.filter((t) => t.workerId === scope.workerId);
  const today = own.length > 0 && (await driversCorrect(deps)) ? await todayIn(deps) : null;
  return ok({
    from,
    to,
    complete: scope.kind === 'all',
    trips: visible,
    correctable:
      today === null
        ? []
        : own
            .filter((trip) => ownCorrectionProblem(trip, actor.userId, today) === null)
            .map(({ id }) => id),
  });
}

/** One trip, when the reader may see it; otherwise not found, so ids reveal nothing. */
export async function getTrip(
  deps: VehicleDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<TripView>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'assignments:read-own')) return fail({ kind: 'forbidden' });
  const trip = await deps.vehicles.getTrip(id);
  if (trip === null) return fail({ kind: 'not-found' });
  if (hasPermission(actor.role, 'sites:manage')) return ok(trip);
  const worker = await deps.store.findWorkerByUser(actor.userId);
  if (worker !== null && worker.id === trip.workerId) return ok(trip);
  if (
    trip.worksiteId !== null &&
    hasPermission(actor.role, 'sites:read-supervised') &&
    (await deps.store.worksiteIdsForUser(actor.userId, trip.tripDate, 'supervisor')).includes(
      trip.worksiteId,
    )
  )
    return ok(trip);
  return fail({ kind: 'not-found' });
}

/** Whether a reader with this scope may see the trip. */
export function inScope(
  scope: TripScope,
  trip: Pick<Trip, 'workerId' | 'worksiteId' | 'tripDate'>,
): boolean {
  if (scope.kind === 'all') return true;
  if (scope.workerId !== null && trip.workerId === scope.workerId) return true;
  return (
    trip.worksiteId !== null && (scope.sitesByDay.get(trip.tripDate)?.has(trip.worksiteId) ?? false)
  );
}
