/**
 * Installed devices and the installer's notices about them (BC56, ADR 0122), for administrators
 * only, while the company choice `installerNotices` is on. Flie sends nothing: the office types the
 * day it sent a list through the official channel. While the choice is off nothing is listed, added
 * or changed; what was recorded stays under its own number of years and can still be removed.
 */
import {
  changedAfterSent,
  DEVICES_PER_NOTICE,
  DEVICES_PER_ORDER,
  optionalLine,
  readDevice,
  sameDevice,
  type Device,
  type DeviceFields,
} from '../domain/installed-devices';
import { isLocalDate, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import type { SiteRegion } from '../domain/sites';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { today } from './sites';
import type { WorkOrder } from './work-order-ports';
import { visibleOrder, type WorkOrderDeps } from './work-orders';

export interface InstalledDevice extends DeviceFields {
  readonly id: string;
  readonly workOrderId: string;
  readonly changedAfterSent: boolean;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

/** A device with the place a notice names. */
export interface NoticeDevice extends InstalledDevice {
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
  readonly country: string;
}

export interface DeviceWrite extends DeviceFields {
  readonly id: string;
  readonly workOrderId: string;
  readonly changedAfterSent: boolean;
}

/** Devices on an order planned that day of which no day the operator was told is recorded. */
export interface UntoldDevices {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** Brussels, or null when nobody recorded the site's region, so the rule stays unknown. */
  readonly region: 'brussels' | null;
  readonly devices: readonly Exclude<Device, 'oil-boiler'>[];
}

export interface InstalledDeviceStore {
  /** Of the orders planned that day and not accepted, on sites in Belgium; oil boilers aside. */
  untoldOn(day: LocalDate): Promise<UntoldDevices[]>;
  listForOrder(workOrderId: string): Promise<InstalledDevice[]>;
  /** Every device kept, latest installation first, those without a day at the top. */
  listAll(): Promise<NoticeDevice[]>;
  get(id: string): Promise<InstalledDevice | null>;
  add(value: DeviceWrite, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  /** False when the stored version is no longer the expected one. */
  update(
    value: DeviceWrite,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
  remove(id: string, actorId: string, at: string): Promise<boolean>;
  /** Marks all of them, or none when one is no longer at the version read. */
  markSent(
    devices: readonly { readonly id: string; readonly version: number }[],
    sentOn: LocalDate,
    reference: string | null,
    actorId: string,
    at: string,
  ): Promise<boolean>;
}

export interface InstalledDeviceDeps extends WorkOrderDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly devices: InstalledDeviceStore;
}

export interface OrderDevices {
  readonly enabled: boolean;
  readonly workOrder: Pick<
    WorkOrder,
    'id' | 'title' | 'worksiteId' | 'worksiteLabel' | 'plannedOn' | 'state'
  > & {
    readonly address: string;
    readonly region: SiteRegion | null;
    readonly country: string;
  };
  readonly devices: readonly InstalledDevice[];
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const isVersion = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 1;
const nowIso = (deps: InstalledDeviceDeps): string => new Date(deps.clock.now()).toISOString();

/** The administrator, or why not: the notices hold customers' contact facts. */
function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

const switchedOn = async (deps: InstalledDeviceDeps): Promise<boolean> =>
  (await currentChoices(deps.choices)).installerNotices;

export async function readOrderDevices(
  deps: InstalledDeviceDeps,
  actor: Actor | null,
  workOrderId: string,
): Promise<Result<OrderDevices>> {
  const admin = administrator(actor);
  if (!admin.ok) return admin;
  const found = await visibleOrder(deps, admin.value, workOrderId);
  if (!found.ok) return found;
  const { order } = found.value;
  const [enabled, site] = await Promise.all([
    switchedOn(deps),
    deps.store.getWorksite(order.worksiteId),
  ]);
  if (site === null) return fail({ kind: 'not-found' });
  return ok({
    enabled,
    workOrder: {
      id: order.id,
      title: order.title,
      worksiteId: order.worksiteId,
      worksiteLabel: order.worksiteLabel,
      plannedOn: order.plannedOn,
      state: order.state,
      address: site.address,
      region: site.region,
      country: site.country,
    },
    devices: enabled ? await deps.devices.listForOrder(order.id) : [],
  });
}

/** Every device kept, for the month's and quarter's lists. */
export async function listNoticeDevices(
  deps: InstalledDeviceDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly enabled: boolean;
    readonly years: number;
    readonly devices: readonly NoticeDevice[];
  }>
> {
  const admin = administrator(actor);
  if (!admin.ok) return admin;
  const { installerNotices: enabled, installerNoticeYears: years } = await currentChoices(
    deps.choices,
  );
  return ok({ enabled, years, devices: enabled ? await deps.devices.listAll() : [] });
}

type DeviceOutcome = Result<{ readonly device: InstalledDevice; readonly replayed: boolean }>;

/** Adds a device to an order. The browser chooses the id, so a repeated request is recognised. */
export async function addDevice(
  deps: InstalledDeviceDeps,
  actor: Actor | null,
  workOrderId: string,
  raw: unknown,
): Promise<DeviceOutcome> {
  const admin = administrator(actor);
  if (!admin.ok) return admin;
  const found = await visibleOrder(deps, admin.value, workOrderId);
  if (!found.ok) return found;
  if (!(await switchedOn(deps))) return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const read = readDevice(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const existing = await deps.devices.get(id);
  if (existing !== null)
    return existing.workOrderId === workOrderId && sameDevice(existing, read.value)
      ? ok({ device: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if ((await deps.devices.listForOrder(workOrderId)).length >= DEVICES_PER_ORDER)
    return fail({ kind: 'conflict', reason: 'too-many-records' });
  const added = await deps.devices.add(
    { id, workOrderId, ...read.value, changedAfterSent: false },
    admin.value.userId,
    nowIso(deps),
  );
  const stored = await deps.devices.get(id);
  return added === 'added' && stored !== null
    ? ok({ device: stored, replayed: false })
    : fail({ kind: 'conflict', reason: 'mutation-reused' });
}

/** Replaces a device's facts against the version read; the same facts again change nothing. */
export async function updateDevice(
  deps: InstalledDeviceDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly device: InstalledDevice }>> {
  const admin = administrator(actor);
  if (!admin.ok) return admin;
  if (!(await switchedOn(deps))) return fail({ kind: 'conflict', reason: 'switched-off' });
  const existing = UUID.test(id) ? await deps.devices.get(id) : null;
  if (existing === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (!isVersion(version)) return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readDevice(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  if (sameDevice(existing, read.value)) return ok({ device: existing });
  const updated = await deps.devices.update(
    {
      id,
      workOrderId: existing.workOrderId,
      ...read.value,
      changedAfterSent: changedAfterSent(existing, read.value),
    },
    version,
    admin.value.userId,
    nowIso(deps),
  );
  if (!updated) return fail({ kind: 'conflict', reason: 'stale-version' });
  const stored = await deps.devices.get(id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ device: stored });
}

/** Removes a device, also while the choice is off; the audit keeps that it was there. */
export async function removeDevice(
  deps: InstalledDeviceDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const admin = administrator(actor);
  if (!admin.ok) return admin;
  return UUID.test(id) && (await deps.devices.remove(id, admin.value.userId, nowIso(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

/**
 * Records the day the office sent a list through the official channel, for all devices on it at
 * the versions the office saw. One that changed since refuses the whole mark, so a list is never
 * marked as sent with facts nobody looked at.
 */
export async function markDevicesSent(
  deps: InstalledDeviceDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly marked: number }>> {
  const admin = administrator(actor);
  if (!admin.ok) return admin;
  if (!(await switchedOn(deps))) return fail({ kind: 'conflict', reason: 'switched-off' });
  const body = asBody(raw);
  const sentOn = body['sentOn'];
  if (!isLocalDate(sentOn)) return fail({ kind: 'invalid', field: 'sentOn', reason: 'date' });
  if (sentOn > (await today(deps)))
    return fail({ kind: 'invalid', field: 'sentOn', reason: 'future' });
  const reference = optionalLine(body['reference'], 80);
  if (reference === undefined)
    return fail({ kind: 'invalid', field: 'reference', reason: 'length' });
  const list = body['devices'];
  if (!Array.isArray(list) || list.length === 0 || list.length > DEVICES_PER_NOTICE)
    return fail({ kind: 'invalid', field: 'devices', reason: 'length' });
  const devices: { id: string; version: number }[] = [];
  for (const each of list) {
    const { id, version } = asBody(each);
    if (typeof id !== 'string' || !UUID.test(id) || !isVersion(version))
      return fail({ kind: 'invalid', field: 'devices', reason: 'uuid' });
    devices.push({ id, version });
  }
  if (new Set(devices.map(({ id }) => id)).size !== devices.length)
    return fail({ kind: 'invalid', field: 'devices', reason: 'duplicate' });
  return (await deps.devices.markSent(devices, sentOn, reference, admin.value.userId, nowIso(deps)))
    ? ok({ marked: devices.length })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
