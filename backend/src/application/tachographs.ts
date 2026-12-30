/**
 * Whether a vehicle has a tachograph that must be used, and when it was last downloaded and inspected
 * (BC119, ADR 0248). Company data: administrators record it, supervisors read it, workers do not.
 * The encrypted days of drivers' cards are a register of their own (`office-records.ts`), for
 * administrators only. Flie holds no driving data and blocks no trip.
 */
import { UUID } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import { readTachograph, type VehicleTachograph } from '../domain/tachographs';
import type { Vehicle } from '../domain/vehicles';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

export type StoredTachograph = VehicleTachograph & {
  readonly vehicleId: string;
  readonly version: number;
};
export interface TachographStore {
  list(): Promise<StoredTachograph[]>;
  /** Writes the version after `version`, 0 for the first; false when that is not the stored one. */
  save(value: StoredTachograph, actorId: string, at: string): Promise<boolean>;
}
export interface TachographDeps extends SiteDeps {
  readonly tachographs: TachographStore;
  readonly vehicles: {
    listVehicles(): Promise<Vehicle[]>;
    getVehicle(id: string): Promise<Vehicle | null>;
  };
}

/** A vehicle in use, with the answer; null where nobody answered yet. */
export interface TachographLine {
  readonly vehicleId: string;
  readonly label: string;
  readonly plate: string | null;
  readonly tachograph: StoredTachograph | null;
}

export async function listTachographs(
  deps: TachographDeps,
  actor: Actor | null,
): Promise<Result<{ readonly today: string; readonly vehicles: readonly TachographLine[] }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const [day, vehicles, stored] = await Promise.all([
    today(deps),
    deps.vehicles.listVehicles(),
    deps.tachographs.list(),
  ]);
  const answers = new Map(stored.map((one) => [one.vehicleId, one]));
  return ok({
    today: day,
    vehicles: vehicles
      .filter(({ state }) => state === 'active')
      .map(({ id, label, plate }) => ({
        vehicleId: id,
        label,
        plate,
        tachograph: answers.get(id) ?? null,
      }))
      // A supervisor sees the vehicles with a tachograph, not the office's open questions.
      .filter(({ tachograph }) => admin || tachograph?.needed === true),
  });
}

export async function saveTachograph(
  deps: TachographDeps,
  actor: Actor | null,
  vehicleId: string,
  raw: unknown,
): Promise<Result<{ readonly tachograph: StoredTachograph }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const vehicle = UUID.test(vehicleId) ? await deps.vehicles.getVehicle(vehicleId) : null;
  if (vehicle === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readTachograph(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.tachographs.save(
    { ...read.fields, vehicleId, version },
    allowed.value.userId,
    at,
  ))
    ? ok({ tachograph: { ...read.fields, vehicleId, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
