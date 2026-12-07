/**
 * A vehicle's papers (BC45, ADR 0049): the inspection certificate's and an exceptional-transport
 * authorisation's "valid until" date, typed by an administrator from the paper. Administrators
 * read, record, change and remove them; supervisors and workers read nothing (403). The reminder
 * and the Plan's note are worked out in the browser; the server keeps the records, checks them
 * and audits every change without the reference, category or dates. Flie computes no interval,
 * asks no inspection station or road authority anything and blocks no trip.
 */
import { DEFAULT_REMINDER_DAYS } from '../domain/site-permits';
import { hasPermission } from '../domain/roles';
import {
  PAPERS_PER_VEHICLE,
  paperChangeAction,
  readVehiclePaper,
  type VehiclePaper,
} from '../domain/vehicle-papers';
import type { LocalDate } from '../domain/dates';
import type { Vehicle } from '../domain/vehicles';
import type { Actor, Clock } from './identity-ports';
import type { MailFailure } from './mail-ports';
import type { ReminderMailLog, ReminderMailState } from './reminder-mail';
import { fail, ok, type Result } from './result';

export interface VehiclePaperStore {
  /** Every paper of every vehicle, by vehicle, then last day. */
  list(): Promise<VehiclePaper[]>;
  get(id: string): Promise<VehiclePaper | null>;
  countForVehicle(vehicleId: string): Promise<number>;
  /** 'duplicate' when the id exists. */
  create(actorId: string, paper: VehiclePaper, now: string): Promise<'created' | 'duplicate'>;
  /** False when the stored version no longer matches. */
  update(
    actorId: string,
    paper: VehiclePaper,
    action: 'vehicle-paper.extended' | 'vehicle-paper.changed',
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
  /** False when the stored version no longer matches. */
  remove(
    actorId: string,
    paper: VehiclePaper,
    expectedVersion: number,
    now: string,
  ): Promise<boolean>;
}

/**
 * One paper's e-mailed reminder for one last day (ADR 0049 amendment of 7 December 2026): no
 * address, reference, category or text.
 */
export interface VehiclePaperReminderRecord {
  readonly id: string;
  readonly paperId: string;
  readonly vehicleId: string;
  readonly kind: VehiclePaper['kind'];
  readonly validUntil: LocalDate;
  /** The send's id, given to the provider as its idempotency key. */
  readonly sendKey: string;
  readonly state: ReminderMailState;
  readonly failure: MailFailure | null;
  readonly provider: string | null;
  readonly providerMessageId: string | null;
  readonly attempts: number;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** The log the nightly run writes, and administrators read, of papers' e-mailed reminders. */
export interface VehiclePaperReminderStore extends ReminderMailLog<
  VehiclePaper,
  VehiclePaperReminderRecord
> {
  /** The reminders of papers that still exist, newest first. */
  list(limit: number): Promise<VehiclePaperReminderRecord[]>;
}

export interface VehiclePaperDeps {
  readonly papers: VehiclePaperStore;
  /** The e-mailed reminders' log (ADR 0049 amendment of 7 December 2026). */
  readonly reminders?: VehiclePaperReminderStore;
  readonly vehicles: { getVehicle(id: string): Promise<Vehicle | null> };
  /** The company's reminder period for site permits (ADR 0036), which papers share. */
  readonly reminderDays: () => Promise<number | null>;
  readonly clock: Clock;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const versionOf = (body: Body): number | null => {
  const version = body['version'];
  return typeof version === 'number' && Number.isSafeInteger(version) ? version : null;
};

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'sites:manage')) return fail({ kind: 'forbidden' });
  return ok(actor);
}

/** Every vehicle's papers, with the company's reminder period; administrators only. */
export async function listVehiclePapers(
  deps: VehiclePaperDeps,
  actor: Actor | null,
): Promise<Result<{ readonly papers: VehiclePaper[]; readonly reminderDays: number }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const [papers, reminderDays] = await Promise.all([deps.papers.list(), deps.reminderDays()]);
  return ok({ papers, reminderDays: reminderDays ?? DEFAULT_REMINDER_DAYS });
}

/** Records a paper; the id is chosen by the browser, so the same request again returns it. */
export async function addVehiclePaper(
  deps: VehiclePaperDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly paper: VehiclePaper; readonly replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const vehicleId = body['vehicleId'];
  if (typeof vehicleId !== 'string')
    return fail({ kind: 'invalid', field: 'vehicleId', reason: 'required' });
  const read = readVehiclePaper(body);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });

  const existing = await deps.papers.get(id);
  if (existing !== null)
    return existing.vehicleId === vehicleId && existing.kind === read.fields.kind
      ? ok({ paper: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  // Unknown vehicles answer 404, so an id reveals nothing.
  const vehicle = UUID.test(vehicleId) ? await deps.vehicles.getVehicle(vehicleId) : null;
  if (vehicle === null) return fail({ kind: 'not-found' });
  if (vehicle.state !== 'active') return fail({ kind: 'conflict', reason: 'vehicle-archived' });
  if ((await deps.papers.countForVehicle(vehicleId)) >= PAPERS_PER_VEHICLE)
    return fail({ kind: 'conflict', reason: 'too-many-papers' });

  const paper: VehiclePaper = { id, vehicleId, ...read.fields, version: 1 };
  if ((await deps.papers.create(allowed.value.userId, paper, deps.clock.now())) === 'duplicate')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ paper, replayed: false });
}

/** Corrects or renews a paper against the version read; a later last day is a renewal. */
export async function updateVehiclePaper(
  deps: VehiclePaperDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<VehiclePaper>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.papers.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = versionOf(body);
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  // A paper stays on its vehicle and keeps its kind; another kind is another paper.
  if (body['vehicleId'] !== undefined && body['vehicleId'] !== current.vehicleId)
    return fail({ kind: 'invalid', field: 'vehicleId', reason: 'not-allowed' });
  if (body['kind'] !== undefined && body['kind'] !== current.kind)
    return fail({ kind: 'invalid', field: 'kind', reason: 'not-allowed' });
  const read = readVehiclePaper(body, current);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const paper: VehiclePaper = { ...current, ...read.fields, version: current.version + 1 };
  const action = paperChangeAction(current, read.fields);
  if (!(await deps.papers.update(allowed.value.userId, paper, action, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok(paper);
}

/** Removes a paper recorded by mistake; the audit trail keeps that it was. */
export async function removeVehiclePaper(
  deps: VehiclePaperDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.papers.get(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const version = versionOf(asBody(raw));
  if (version === null) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  if (!(await deps.papers.remove(allowed.value.userId, current, version, deps.clock.now())))
    return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ removed: true });
}

/** The newest e-mailed reminders, for administrators, as for permits (ADR 0052). */
export const PAPER_REMINDERS_LISTED = 100;

/** The papers' e-mailed reminders; administrators only. */
export async function listVehiclePaperReminders(
  deps: VehiclePaperDeps,
  actor: Actor | null,
): Promise<Result<{ readonly reminders: VehiclePaperReminderRecord[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return ok({ reminders: (await deps.reminders?.list(PAPER_REMINDERS_LISTED)) ?? [] });
}
