/**
 * The technician's side of an appliance in service (BC57) and of a complaint after handover (BC64),
 * ADR 0176: reached through the work order the office made for it, only by the worker it is assigned
 * to; anyone else gets "not found". Reading needs the company choice `workerServiceJobs`. A choice for
 * a worker's screens refuses nothing (ADR 0045), so what a phone recorded while it was on is still
 * accepted; the register itself, when switched off, does refuse. The technician adds; the office
 * corrects and removes. Who reported the complaint, who pays and other technicians stay with the office.
 */
import type { AfterSalesFile } from '../domain/after-sales';
import type { ApplianceFields, ApplianceVisit } from '../domain/maintained-appliances';
import { holds, UUID } from '../domain/record-fields';
import { readRepair, REPAIRS_PER_FILE, type RepairFields } from '../domain/service-jobs';
import type { SiteRegion } from '../domain/sites';
import {
  photoOfFile,
  storeFilePhoto,
  type AfterSalesDeps,
  type AfterSalesPhotoView,
  type PhotoUpload,
} from './after-sales';
import { currentChoices } from './company-choices';
import type { Actor } from './identity-ports';
import { recordVisit, type MaintainedApplianceDeps } from './maintained-appliances';
import type { StoredObject } from './ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { today } from './sites';
import type { WorkOrder } from './work-order-ports';
import { visibleOrder, type WorkOrderDeps } from './work-orders';

export interface AfterSalesRepair extends RepairFields {
  readonly id: string;
  readonly fileId: string;
}
/** What the technician reads of an earlier visit: never who did it, nor their number. */
export type JobVisit = Pick<
  ApplianceVisit,
  'id' | 'doneOn' | 'kind' | 'refrigerant' | 'quantityGrams' | 'reason' | 'findings' | 'parts'
>;

export interface ServiceJobStore {
  /** What the office made the order for; both null when it is an ordinary order. */
  subjects(
    orderId: string,
  ): Promise<{ readonly applianceId: string | null; readonly fileId: string | null }>;
  /** The latest visits of an appliance, latest first. */
  visits(applianceId: string, limit: number): Promise<JobVisit[]>;
  /** The certificate numbers the technician typed last, to offer them again. */
  numbers(
    workerId: string,
  ): Promise<{ readonly workerNumber: string | null; readonly companyNumber: string | null }>;
  /** Stored photos of a file, oldest first. */
  photoIds(fileId: string): Promise<string[]>;
  /** Latest first. */
  repairs(fileId: string): Promise<AfterSalesRepair[]>;
  repair(id: string): Promise<AfterSalesRepair | null>;
  addRepair(repair: AfterSalesRepair, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  removeRepair(id: string, actorId: string, at: string): Promise<boolean>;
  /** Notes that the order was made for the appliance; false when they are not at one site. */
  link(applianceId: string, orderId: string, actorId: string, at: string): Promise<boolean>;
}

export interface ServiceJobDeps extends WorkOrderDeps, MaintainedApplianceDeps, AfterSalesDeps {
  readonly jobs: ServiceJobStore;
}

export interface ServiceJob {
  /** False while the company does not show this to workers, or once the order is accepted. */
  readonly enabled: boolean;
  readonly siteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
  readonly country: string;
  readonly today: string;
  readonly title: string;
  readonly appliance:
    | (Omit<ApplianceFields, 'worksiteId' | 'endedOn' | 'marketProof'> & {
        readonly id: string;
        readonly visits: readonly JobVisit[];
        readonly workerNumber: string | null;
        readonly companyNumber: string | null;
      })
    | null;
  readonly complaint:
    | (Pick<AfterSalesFile, 'reportedOn' | 'description' | 'nextStep'> & {
        readonly photos: readonly string[];
        readonly repairs: readonly Omit<AfterSalesRepair, 'fileId'>[];
      })
    | null;
}

const VISITS_SHOWN = 10;
const notFound = fail({ kind: 'not-found' });
const reused = fail({ kind: 'conflict', reason: 'mutation-reused' });

interface Mine {
  readonly actor: Actor;
  readonly order: WorkOrder;
  readonly workerId: string;
  readonly applianceId: string | null;
  readonly fileId: string | null;
}

/** The order with what it was made for, for the active worker it is assigned to. */
async function myJob(
  deps: ServiceJobDeps,
  actor: Actor | null,
  orderId: string,
): Promise<Result<Mine>> {
  const found = await visibleOrder(deps, actor, orderId);
  if (!found.ok) return found;
  const { order, relation } = found.value;
  if (!relation.assignee || !relation.workerActive || order.assigneeWorkerId === null)
    return notFound;
  const { applianceId, fileId } = await deps.jobs.subjects(orderId);
  if (applianceId === null && fileId === null) return notFound;
  return ok({
    actor: found.value.actor,
    order,
    workerId: order.assigneeWorkerId,
    applianceId,
    fileId,
  });
}

export async function readServiceJob(
  deps: ServiceJobDeps,
  actor: Actor | null,
  orderId: string,
): Promise<Result<ServiceJob>> {
  const mine = await myJob(deps, actor, orderId);
  if (!mine.ok) return mine;
  const { order, workerId, applianceId, fileId } = mine.value;
  const [choices, site, day] = await Promise.all([
    currentChoices(deps.choices),
    deps.store.getWorksite(order.worksiteId),
    today(deps),
  ]);
  if (site === null) return notFound;
  const enabled = choices.workerServiceJobs && order.state !== 'accepted';
  const [appliance, complaint] = await Promise.all([
    enabled && choices.maintenanceRegister && applianceId !== null
      ? readAppliance(deps, applianceId, workerId)
      : null,
    enabled && choices.afterSales && fileId !== null ? readComplaint(deps, fileId) : null,
  ]);
  return ok({
    enabled: enabled && (appliance !== null || complaint !== null),
    siteLabel: site.label,
    address: site.address,
    region: site.region,
    country: site.country,
    today: day,
    title: order.title,
    appliance,
    complaint,
  });
}

async function readAppliance(
  deps: ServiceJobDeps,
  applianceId: string,
  workerId: string,
): Promise<ServiceJob['appliance']> {
  const [found, visits, numbers] = await Promise.all([
    deps.appliances.get(applianceId),
    deps.jobs.visits(applianceId, VISITS_SHOWN),
    deps.jobs.numbers(workerId),
  ]);
  if (found === null) return null;
  const { id, kind, label, identifier, buildYear, fuel, powerWatts, refrigerant, gasGroup } = found;
  const { chargeGrams, co2eKg, sealed, residential, leakDetection } = found;
  return {
    ...{ id, kind, label, identifier, buildYear, fuel, powerWatts, refrigerant, gasGroup },
    ...{ chargeGrams, co2eKg, sealed, residential, leakDetection },
    visits,
    ...numbers,
  };
}

async function readComplaint(
  deps: ServiceJobDeps,
  fileId: string,
): Promise<ServiceJob['complaint']> {
  const [file, photos, repairs] = await Promise.all([
    deps.afterSales.get(fileId),
    deps.jobs.photoIds(fileId),
    deps.jobs.repairs(fileId),
  ]);
  if (file === null) return null;
  const { reportedOn, description, nextStep } = file;
  return {
    reportedOn,
    description,
    nextStep,
    photos,
    repairs: repairs.map(({ id, doneOn, outcome, note }) => ({ id, doneOn, outcome, note })),
  };
}

/** A visit to the appliance, always in the name of the technician who sends it. */
export async function addJobVisit(
  deps: ServiceJobDeps,
  actor: Actor | null,
  orderId: string,
  raw: unknown,
): Promise<Result<{ readonly visit: JobVisit; readonly replayed: boolean }>> {
  const mine = await myJob(deps, actor, orderId);
  if (!mine.ok) return mine;
  const { applianceId, workerId, actor: by } = mine.value;
  if (applianceId === null) return notFound;
  if (!(await currentChoices(deps.choices)).maintenanceRegister)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  const added = await recordVisit(deps, by, applianceId, { ...asBody(raw), workerId });
  if (!added.ok) return added;
  const { id, doneOn, kind, refrigerant, quantityGrams, reason, findings, parts } =
    added.value.visit;
  return ok({
    visit: { id, doneOn, kind, refrigerant, quantityGrams, reason, findings, parts },
    replayed: added.value.replayed,
  });
}

/** What was found and done about the complaint. */
export async function addRepair(
  deps: ServiceJobDeps,
  actor: Actor | null,
  orderId: string,
  raw: unknown,
): Promise<
  Result<{ readonly repair: Omit<AfterSalesRepair, 'fileId'>; readonly replayed: boolean }>
> {
  const mine = await myJob(deps, actor, orderId);
  if (!mine.ok) return mine;
  const { fileId, actor: by } = mine.value;
  if (fileId === null) return notFound;
  if (!(await currentChoices(deps.choices)).afterSales)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readRepair(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const replay = (existing: AfterSalesRepair | null): ReturnType<typeof addRepair> =>
    Promise.resolve(
      existing?.fileId === fileId && holds<RepairFields>(existing, read.fields)
        ? ok({ repair: { id, ...read.fields }, replayed: true })
        : reused,
    );
  const existing = await deps.jobs.repair(id);
  if (existing !== null) return replay(existing);
  if ((await deps.jobs.repairs(fileId)).length >= REPAIRS_PER_FILE)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.jobs.addRepair({ id, fileId, ...read.fields }, by.userId, at)) === 'added'
    ? ok({ repair: { id, ...read.fields }, replayed: false })
    : replay(await deps.jobs.repair(id));
}

/** A photo for the complaint's file, under the same rules as the office's. */
export async function addJobPhoto(
  deps: ServiceJobDeps,
  actor: Actor | null,
  orderId: string,
  upload: Omit<PhotoUpload, 'fileId'>,
): Promise<Result<{ readonly photo: AfterSalesPhotoView; readonly replayed: boolean }>> {
  const mine = await myJob(deps, actor, orderId);
  if (!mine.ok) return mine;
  if (mine.value.fileId === null) return notFound;
  if (!(await currentChoices(deps.choices)).afterSales)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  return storeFilePhoto(deps, mine.value.actor.userId, { ...upload, fileId: mine.value.fileId });
}

export async function readJobPhoto(
  deps: ServiceJobDeps,
  actor: Actor | null,
  orderId: string,
  photoId: string,
): Promise<Result<{ readonly photo: AfterSalesPhotoView; readonly object: StoredObject }>> {
  const mine = await myJob(deps, actor, orderId);
  if (!mine.ok) return mine;
  const { fileId, order } = mine.value;
  const { workerServiceJobs, afterSales } = await currentChoices(deps.choices);
  return fileId === null || !workerServiceJobs || !afterSales || order.state === 'accepted'
    ? notFound
    : photoOfFile(deps, fileId, photoId);
}

/** The office notes for which appliance it made a work order; the same again is fine. */
export async function linkApplianceOrder(
  deps: ServiceJobDeps,
  actor: Actor | null,
  applianceId: string,
  orderId: string,
): Promise<Result<{ readonly linked: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).maintenanceRegister)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(applianceId) &&
    UUID.test(orderId) &&
    (await deps.jobs.link(applianceId, orderId, allowed.value.userId, at))
    ? ok({ linked: true })
    : notFound;
}

/** Removes what a technician recorded by mistake; the audit keeps that it was there. */
export async function removeRepair(
  deps: ServiceJobDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.jobs.removeRepair(id, allowed.value.userId, at))
    ? ok({ removed: true })
    : notFound;
}
