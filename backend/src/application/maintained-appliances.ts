/**
 * Boilers, heat pumps and cooling in service (BC57, ADR 0116), for administrators, while the company
 * choice `maintenanceRegister` is on. While it is off nothing is listed, added or changed; what was
 * recorded stays, under the same retention, and a record can still be removed. No rule reads the
 * register, nothing is refused because a visit is late, and Flie reports nothing to an authority.
 */
import { isLocalDate } from '../domain/dates';
import {
  APPLIANCES_MAX,
  holds,
  readAppliance,
  readVisit,
  REPORTED_VISITS,
  VISITS_PER_APPLIANCE,
  type ApplianceVisit,
  type MaintainedAppliance,
  type VisitFields,
} from '../domain/maintained-appliances';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today, type SiteDeps } from './sites';

/** A visit as read: with the technician's name, null when none is linked. */
export interface ApplianceVisitView extends ApplianceVisit {
  readonly workerName: string | null;
}
export interface ApplianceView extends MaintainedAppliance {
  /** Latest first. */
  readonly visits: readonly ApplianceVisitView[];
}

export interface MaintainedApplianceStore {
  /** Every appliance with its visits, by name. */
  list(): Promise<ApplianceView[]>;
  count(): Promise<number>;
  get(id: string): Promise<MaintainedAppliance | null>;
  add(value: MaintainedAppliance, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  /** Writes the next version; false when `value.version` is no longer the stored one. */
  update(value: MaintainedAppliance, actorId: string, at: string): Promise<boolean>;
  /** Removes it with its visits; false when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  countVisits(applianceId: string): Promise<number>;
  getVisit(id: string): Promise<ApplianceVisit | null>;
  addVisit(value: ApplianceVisit, actorId: string): Promise<'added' | 'duplicate'>;
  setReported(id: string, reportedOn: string | null, actorId: string, at: string): Promise<void>;
  removeVisit(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface MaintainedApplianceDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly appliances: MaintainedApplianceStore;
}

export interface MaintenanceRegister {
  /** Whether the company keeps the register in Flie. */
  readonly enabled: boolean;
  readonly appliances: readonly ApplianceView[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const nowIn = (deps: MaintainedApplianceDeps): string => new Date(deps.clock.now()).toISOString();

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** An administrator, while the register is on. */
async function writer(deps: MaintainedApplianceDeps, actor: Actor | null): Promise<Result<Actor>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return (await currentChoices(deps.choices)).maintenanceRegister
    ? allowed
    : fail({ kind: 'conflict', reason: 'switched-off' });
}

export async function listAppliances(
  deps: MaintainedApplianceDeps,
  actor: Actor | null,
): Promise<Result<MaintenanceRegister>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const enabled = (await currentChoices(deps.choices)).maintenanceRegister;
  return ok({ enabled, appliances: enabled ? await deps.appliances.list() : [] });
}

/** Adds an appliance. The browser chooses the id, so a repeated request returns the same one. */
export async function addAppliance(
  deps: MaintainedApplianceDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly appliance: MaintainedAppliance; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readAppliance(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.appliances.get(id);
  if (existing !== null)
    return holds(existing, { ...existing, ...read.fields })
      ? ok({ appliance: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.store.getWorksite(read.fields.worksiteId)) === null)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  if ((await deps.appliances.count()) >= APPLIANCES_MAX)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const appliance: MaintainedAppliance = { id, ...read.fields, version: 1 };
  return (await deps.appliances.add(appliance, allowed.value.userId, nowIn(deps))) === 'added'
    ? ok({ appliance, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Replaces an appliance's facts against the version read; its kind stays while it has visits. */
export async function updateAppliance(
  deps: MaintainedApplianceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly appliance: MaintainedAppliance }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const existing = UUID.test(id) ? await deps.appliances.get(id) : null;
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readAppliance(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (holds(existing, { ...existing, ...read.fields })) return ok({ appliance: existing });
  if (
    (existing.kind === 'boiler') !== (read.fields.kind === 'boiler') &&
    (await deps.appliances.countVisits(id)) > 0
  )
    return fail({ kind: 'invalid', field: 'kind', reason: 'has-visits' });
  if ((await deps.store.getWorksite(read.fields.worksiteId)) === null)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  const next: MaintainedAppliance = { id, ...read.fields, version };
  return (await deps.appliances.update(next, allowed.value.userId, nowIn(deps)))
    ? ok({ appliance: { ...next, version: version + 1 } })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

/** Removes an appliance recorded by mistake, with its visits; the audit keeps that it was there. */
export async function removeAppliance(
  deps: MaintainedApplianceDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.appliances.remove(id, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

export async function addVisit(
  deps: MaintainedApplianceDeps,
  actor: Actor | null,
  applianceId: string,
  raw: unknown,
): Promise<Result<{ readonly visit: ApplianceVisit; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  return allowed.ok ? recordVisit(deps, allowed.value, applianceId, raw) : allowed;
}

/** Records a visit for someone whose right to do so was checked: the office, or the technician. */
export async function recordVisit(
  deps: MaintainedApplianceDeps,
  by: Actor,
  applianceId: string,
  raw: unknown,
): Promise<Result<{ readonly visit: ApplianceVisit; readonly replayed: boolean }>> {
  const appliance = UUID.test(applianceId) ? await deps.appliances.get(applianceId) : null;
  if (appliance === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readVisit(body, appliance.kind, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.appliances.getVisit(id);
  if (existing !== null)
    return existing.applianceId === applianceId && holds<VisitFields>(existing, read.fields)
      ? ok({ visit: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const { workerId } = read.fields;
  if (workerId !== null) {
    const { workers } = await deps.store.crewRecords([workerId]);
    if (!workers.some((worker) => worker.id === workerId))
      return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  }
  if ((await deps.appliances.countVisits(applianceId)) >= VISITS_PER_APPLIANCE)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const visit: ApplianceVisit = {
    id,
    applianceId,
    ...read.fields,
    reportedOn: null,
    recordedAt: nowIn(deps),
  };
  return (await deps.appliances.addVisit(visit, by.userId)) === 'added'
    ? ok({ visit, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Notes the day the company reported a boiler visit itself, or takes that note back. */
export async function reportVisit(
  deps: MaintainedApplianceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly visit: ApplianceVisit }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const visit = UUID.test(id) ? await deps.appliances.getVisit(id) : null;
  if (visit === null) return fail({ kind: 'not-found' });
  const reportedOn = asBody(raw)['reportedOn'] ?? null;
  const refused = (reason: string): Result<never> =>
    fail({ kind: 'invalid', field: 'reportedOn', reason });
  if (reportedOn !== null) {
    if (!REPORTED_VISITS.includes(visit.kind)) return refused('not-allowed');
    if (!isLocalDate(reportedOn)) return refused('date');
    if (reportedOn < visit.doneOn) return refused('order');
    if (reportedOn > (await today(deps))) return refused('not-after-today');
  }
  if (reportedOn !== visit.reportedOn)
    await deps.appliances.setReported(id, reportedOn, allowed.value.userId, nowIn(deps));
  return ok({ visit: { ...visit, reportedOn } });
}

/** Removes a visit recorded by mistake; correcting one is removing it and recording it again. */
export async function removeVisit(
  deps: MaintainedApplianceDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.appliances.removeVisit(id, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
