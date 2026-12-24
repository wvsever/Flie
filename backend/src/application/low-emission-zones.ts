/**
 * Low-emission zones (BC21, ADR 0035), administrators only. They record zones, versions of each
 * zone's criteria with the published source, which zone a site lies in, and plans kept against
 * a warning. The warning itself is worked out in the browser from what these routes return; the
 * server keeps the facts valid and checks that a kept plan answers the version in force.
 */
import { isLocalDate, localDateIn, type LocalDate } from '../domain/dates';
import {
  SOURCE_TITLE_RANGE,
  ZONE_NAME_MAX,
  isRegion,
  readCheckedOn,
  readCriteria,
  readDayPassReference,
  readDayPassesPerYear,
  readExceptionReason,
  readSourceUrl,
  readWithdrawalReason,
  ruleInForce,
  type LowEmissionZone,
  type Region,
  type ZoneRule,
} from '../domain/low-emission-zones';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import { readText } from '../domain/vehicles';
import type { Actor, Clock, Random } from './identity-ports';
import { fail, ok, type Result } from './result';

/** A plan kept against a "not allowed" warning, with the rule version it answered. */
export interface ZoneException {
  readonly id: string;
  readonly vehicleId: string;
  readonly worksiteId: string;
  readonly date: LocalDate;
  readonly ruleId: string;
  readonly reason: string;
  readonly recordedBy: string;
  readonly recordedAt: string;
}

/**
 * A day pass the company bought from the authority for one vehicle, zone and day (ADR 0035
 * amendment of 5 December 2026). Flie buys nothing and does not confirm that it is valid. An
 * administrator withdraws a pass recorded by mistake; a withdrawn pass no longer counts and no
 * longer clears a plan warning (ADR 0035 implementation note of 5 December 2026).
 */
export interface DayPass {
  readonly id: string;
  readonly vehicleId: string;
  readonly zoneId: string;
  readonly date: LocalDate;
  readonly reference: string | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
  readonly withdrawnAt: string | null;
  readonly withdrawalReason: string | null;
}

/**
 * A derogation or individual permit the authority granted for one vehicle in one zone, from the
 * first to the last day written on the decision (ADR 0035 amendment of 5 December 2026). It
 * answers a plan warning on those days; Flie does not confirm it. One recorded by mistake is
 * withdrawn, as a day pass is.
 */
export interface Derogation {
  readonly id: string;
  readonly vehicleId: string;
  readonly zoneId: string;
  readonly firstDay: LocalDate;
  readonly lastDay: LocalDate;
  readonly reference: string | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
  readonly withdrawnAt: string | null;
  readonly withdrawalReason: string | null;
}

export interface SiteZone {
  readonly worksiteId: string;
  readonly zoneId: string;
}

/** Persistence for zones; every change writes an audit event by identifiers only. */
export interface ZoneStore {
  listZones(): Promise<LowEmissionZone[]>;
  getZone(id: string): Promise<LowEmissionZone | null>;
  createZone(zone: LowEmissionZone, actorId: string, now: string): Promise<void>;
  /** False when the version no longer matches. */
  updateZone(
    id: string,
    patch: ZonePatch,
    version: number,
    actorId: string,
    now: string,
  ): Promise<boolean>;
  /** Every version of one zone, or of all zones, oldest first. */
  listRules(zoneId?: string): Promise<ZoneRule[]>;
  getRule(id: string): Promise<ZoneRule | null>;
  addRule(rule: ZoneRule): Promise<void>;
  /** Every site that lies in a zone, archived sites included. */
  siteZones(): Promise<SiteZone[]>;
  /** The site's zone, null when none is recorded; undefined when there is no such site. */
  siteZone(worksiteId: string): Promise<string | null | undefined>;
  activeSitesIn(zoneId: string): Promise<number>;
  setSiteZone(
    worksiteId: string,
    zoneId: string | null,
    actorId: string,
    now: string,
  ): Promise<void>;
  vehicleExists(vehicleId: string): Promise<boolean>;
  listExceptions(from: LocalDate, to: LocalDate, limit: number): Promise<ZoneException[]>;
  getException(id: string): Promise<ZoneException | null>;
  /** Inserts the exception and its audit event, unless its id exists. */
  addException(exception: ZoneException): Promise<'added' | 'duplicate-id'>;
  /** Passes dated in [from, to] that are not withdrawn. */
  listDayPasses(from: LocalDate, to: LocalDate, limit: number): Promise<DayPass[]>;
  getDayPass(id: string): Promise<DayPass | null>;
  /**
   * Inserts the pass and its audit event, unless its id exists or the vehicle already has a pass
   * not withdrawn for that zone and day.
   */
  addDayPass(pass: DayPass): Promise<'added' | 'duplicate-id' | 'duplicate-day'>;
  /** Marks the pass withdrawn with its audit event; false when it was already withdrawn. */
  withdrawDayPass(pass: DayPass, actorId: string): Promise<boolean>;
  /** Derogations not withdrawn that cover at least one day in [from, to]. */
  listDerogations(from: LocalDate, to: LocalDate, limit: number): Promise<Derogation[]>;
  getDerogation(id: string): Promise<Derogation | null>;
  /** Inserts the derogation and its audit event, unless its id exists. */
  addDerogation(derogation: Derogation): Promise<'added' | 'duplicate-id'>;
  /** Marks it withdrawn with its audit event; false when it was already withdrawn. */
  withdrawDerogation(derogation: Derogation, actorId: string): Promise<boolean>;
}

export interface ZonePatch {
  readonly name?: string;
  readonly state?: LowEmissionZone['state'];
  readonly region?: Region | null;
}

export interface ZoneDeps {
  readonly zones: ZoneStore;
  readonly clock: Clock;
  readonly random: Random;
  readonly companyTimeZone: () => Promise<string>;
}

export interface ZoneView extends LowEmissionZone {
  /** Oldest first, as recorded; the browser picks the one in force on a day. */
  readonly rules: readonly Omit<ZoneRule, 'recordedBy'>[];
  readonly worksiteIds: readonly string[];
}

/** The longest period one list of kept exceptions may cover. */
export const EXCEPTIONS_MAX_DAYS = 366;
export const EXCEPTIONS_MAX = 2_000;
/** Two calendar years at most, so a week across New Year needs one read. */
export const DAY_PASSES_MAX_DAYS = 731;
export const DAY_PASSES_MAX = 5_000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (raw: unknown): Body =>
  typeof raw === 'object' && raw !== null && !Array.isArray(raw) ? (raw as Body) : {};
const invalid = <T>(field: string, reason: string): Result<T> =>
  fail({ kind: 'invalid', field, reason });

function admin(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** What a reader sees of a rule version: who recorded it stays in the audit trail. */
const ruleView = (rule: ZoneRule): Omit<ZoneRule, 'recordedBy'> => ({
  id: rule.id,
  zoneId: rule.zoneId,
  effectiveFrom: rule.effectiveFrom,
  sourceTitle: rule.sourceTitle,
  sourceUrl: rule.sourceUrl,
  sourceCheckedOn: rule.sourceCheckedOn,
  criteria: rule.criteria,
  dayPassesPerYear: rule.dayPassesPerYear,
  recordedAt: rule.recordedAt,
});

/** What a reader sees of a day pass: who recorded it stays in the audit trail. */
const dayPassView = (pass: DayPass): Omit<DayPass, 'recordedBy'> => ({
  id: pass.id,
  vehicleId: pass.vehicleId,
  zoneId: pass.zoneId,
  date: pass.date,
  reference: pass.reference,
  recordedAt: pass.recordedAt,
  withdrawnAt: pass.withdrawnAt,
  withdrawalReason: pass.withdrawalReason,
});

/** The optional region of a zone: absent leaves it, null clears it. */
function readRegion(
  body: Body,
): { readonly value: Region | null | undefined } | { readonly problem: true } {
  const value = body['region'];
  if (value === undefined) return { value: undefined };
  if (value === null) return { value: null };
  return isRegion(value) ? { value } : { problem: true };
}

/** What a reader sees of a kept plan: who recorded it stays in the audit trail. */
const exceptionView = (exception: ZoneException): Omit<ZoneException, 'recordedBy'> => ({
  id: exception.id,
  vehicleId: exception.vehicleId,
  worksiteId: exception.worksiteId,
  date: exception.date,
  ruleId: exception.ruleId,
  reason: exception.reason,
  recordedAt: exception.recordedAt,
});

const nowIso = (deps: ZoneDeps): string => new Date(deps.clock.now()).toISOString();
async function todayIn(deps: ZoneDeps): Promise<LocalDate> {
  return localDateIn(new Date(deps.clock.now()), await deps.companyTimeZone());
}

/** Every zone with its rule versions and the sites in it. */
export async function listZones(deps: ZoneDeps, actor: Actor | null): Promise<Result<ZoneView[]>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const [zones, rules, sites] = await Promise.all([
    deps.zones.listZones(),
    deps.zones.listRules(),
    deps.zones.siteZones(),
  ]);
  return ok(
    zones.map((zone) => ({
      ...zone,
      rules: rules.filter((rule) => rule.zoneId === zone.id).map(ruleView),
      worksiteIds: sites.filter((site) => site.zoneId === zone.id).map((site) => site.worksiteId),
    })),
  );
}

export async function createZone(
  deps: ZoneDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<LowEmissionZone>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const name = readText(body['name'], ZONE_NAME_MAX);
  if (name === null) return invalid('name', 'length');
  const region = readRegion(body);
  if (!('value' in region)) return invalid('region', 'unknown-value');
  const zone: LowEmissionZone = {
    id: deps.random.uuid(),
    name,
    state: 'active',
    region: region.value ?? null,
    version: 1,
  };
  await deps.zones.createZone(zone, allowed.value.userId, nowIso(deps));
  return ok(zone);
}

/**
 * Renames a zone, records its region, archives or restores it; archived only once no active site
 * lies in it.
 */
export async function updateZone(
  deps: ZoneDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<LowEmissionZone>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version))
    return invalid('version', 'required');
  const patch: { -readonly [K in keyof ZonePatch]: ZonePatch[K] } = {};
  const region = readRegion(body);
  if (!('value' in region)) return invalid('region', 'unknown-value');
  if (region.value !== undefined) patch.region = region.value;
  if (body['name'] !== undefined) {
    const name = readText(body['name'], ZONE_NAME_MAX);
    if (name === null) return invalid('name', 'length');
    patch.name = name;
  }
  if (body['state'] !== undefined) {
    if (body['state'] !== 'active' && body['state'] !== 'archived')
      return invalid('state', 'unknown-state');
    patch.state = body['state'];
  }
  const existing = await deps.zones.getZone(id);
  if (existing === null) return fail({ kind: 'not-found' });
  if (existing.version !== version) return fail({ kind: 'conflict', reason: 'version-mismatch' });
  if (patch.state === 'archived' && (await deps.zones.activeSitesIn(id)) > 0)
    return fail({ kind: 'conflict', reason: 'zone-in-use' });
  if (!(await deps.zones.updateZone(id, patch, version, allowed.value.userId, nowIso(deps))))
    return fail({ kind: 'conflict', reason: 'version-mismatch' });
  const updated = await deps.zones.getZone(id);
  return updated === null ? fail({ kind: 'not-found' }) : ok(updated);
}

/** Records a new version of a zone's criteria; versions are never edited or deleted. */
export async function addRule(
  deps: ZoneDeps,
  actor: Actor | null,
  zoneId: string,
  raw: unknown,
): Promise<Result<Omit<ZoneRule, 'recordedBy'>>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!isLocalDate(body['effectiveFrom'])) return invalid('effectiveFrom', 'date');
  const title = readText(body['sourceTitle'], SOURCE_TITLE_RANGE[1]);
  if (title === null || title.length < SOURCE_TITLE_RANGE[0])
    return invalid('sourceTitle', 'length');
  const url = readSourceUrl(body['sourceUrl']);
  if (url === null) return invalid('sourceUrl', 'https');
  const checkedOn = readCheckedOn(body['sourceCheckedOn'], await todayIn(deps));
  if (typeof checkedOn !== 'string') return invalid(checkedOn.field, checkedOn.reason);
  const criteria = readCriteria(body['criteria']);
  if (!Array.isArray(criteria)) {
    const problem = criteria as { field: string; reason: string };
    return invalid(problem.field, problem.reason);
  }
  const passes = readDayPassesPerYear(body['dayPassesPerYear']);
  if (passes === null) return invalid('dayPassesPerYear', 'range');
  const zone = await deps.zones.getZone(zoneId);
  if (zone === null) return fail({ kind: 'not-found' });
  if (zone.state !== 'active') return fail({ kind: 'conflict', reason: 'zone-archived' });
  const rule: ZoneRule = {
    id: deps.random.uuid(),
    zoneId,
    effectiveFrom: body['effectiveFrom'],
    sourceTitle: title,
    sourceUrl: url,
    sourceCheckedOn: checkedOn,
    criteria,
    dayPassesPerYear: passes.value,
    recordedBy: allowed.value.userId,
    recordedAt: nowIso(deps),
  };
  await deps.zones.addRule(rule);
  return ok(ruleView(rule));
}

/** Puts a site in an active zone, or takes it out with null. */
export async function setSiteZone(
  deps: ZoneDeps,
  actor: Actor | null,
  worksiteId: string,
  raw: unknown,
): Promise<Result<{ readonly worksiteId: string; readonly zoneId: string | null }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  if (!('zoneId' in body)) return invalid('zoneId', 'required');
  const zoneId = body['zoneId'];
  if (zoneId !== null && (typeof zoneId !== 'string' || !UUID.test(zoneId)))
    return invalid('zoneId', 'uuid');
  if ((await deps.zones.siteZone(worksiteId)) === undefined) return fail({ kind: 'not-found' });
  if (zoneId !== null) {
    const zone = await deps.zones.getZone(zoneId);
    if (zone === null) return invalid('zoneId', 'unknown');
    if (zone.state !== 'active') return fail({ kind: 'conflict', reason: 'zone-archived' });
  }
  await deps.zones.setSiteZone(worksiteId, zoneId, allowed.value.userId, nowIso(deps));
  return ok({ worksiteId, zoneId });
}

/** Plans kept against a warning, dated in [from, to]. */
export async function listExceptions(
  deps: ZoneDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
): Promise<Result<Omit<ZoneException, 'recordedBy'>[]>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if (!isLocalDate(from)) return invalid('from', 'date');
  if (!isLocalDate(to)) return invalid('to', 'date');
  if (to < from) return invalid('to', 'before-from');
  if (to > addDays(from, EXCEPTIONS_MAX_DAYS - 1)) return invalid('to', 'too-long');
  const list = await deps.zones.listExceptions(from, to, EXCEPTIONS_MAX + 1);
  if (list.length > EXCEPTIONS_MAX) return fail({ kind: 'conflict', reason: 'too-many' });
  return ok(list.map(exceptionView));
}

const sameException = (a: ZoneException, b: ZoneException): boolean =>
  a.vehicleId === b.vehicleId &&
  a.worksiteId === b.worksiteId &&
  a.date === b.date &&
  a.ruleId === b.ruleId &&
  a.reason === b.reason;

/**
 * Keeps a plan against a "not allowed" warning, with a reason. Accepted only for a site in the
 * rule version's zone and while that version is still the one in force on the day, so a newer
 * version warns again. Whether the vehicle is allowed is the browser's reading; the server does
 * not decide it.
 */
export async function keepPlan(
  deps: ZoneDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<
  Result<{ readonly exception: Omit<ZoneException, 'recordedBy'>; readonly replayed: boolean }>
> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  for (const field of ['id', 'vehicleId', 'worksiteId', 'ruleId'] as const) {
    const value = body[field];
    if (typeof value !== 'string' || !UUID.test(value)) return invalid(field, 'uuid');
  }
  if (!isLocalDate(body['date'])) return invalid('date', 'date');
  const reason = readExceptionReason(body['reason']);
  if (reason === null) return invalid('reason', 'length');
  const exception: ZoneException = {
    id: body['id'] as string,
    vehicleId: body['vehicleId'] as string,
    worksiteId: body['worksiteId'] as string,
    date: body['date'],
    ruleId: body['ruleId'] as string,
    reason,
    recordedBy: allowed.value.userId,
    recordedAt: nowIso(deps),
  };
  const existing = await deps.zones.getException(exception.id);
  if (existing !== null)
    return sameException(existing, exception)
      ? ok({ exception: exceptionView(existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  const [vehicleExists, siteZone, rule] = await Promise.all([
    deps.zones.vehicleExists(exception.vehicleId),
    deps.zones.siteZone(exception.worksiteId),
    deps.zones.getRule(exception.ruleId),
  ]);
  if (!vehicleExists) return invalid('vehicleId', 'unknown');
  if (siteZone === undefined) return invalid('worksiteId', 'unknown');
  if (rule === null) return invalid('ruleId', 'unknown');
  if (siteZone !== rule.zoneId) return fail({ kind: 'conflict', reason: 'site-not-in-zone' });
  const inForce = ruleInForce(await deps.zones.listRules(rule.zoneId), exception.date);
  if (inForce?.id !== rule.id) return fail({ kind: 'conflict', reason: 'stale-rule' });

  if ((await deps.zones.addException(exception)) === 'duplicate-id') {
    // Two identical requests at once: the other one stored it.
    const stored = await deps.zones.getException(exception.id);
    return stored !== null && sameException(stored, exception)
      ? ok({ exception: exceptionView(stored), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  return ok({ exception: exceptionView(exception), replayed: false });
}

/** Day passes dated in [from, to], at most two calendar years, for the yearly count. */
export async function listDayPasses(
  deps: ZoneDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
): Promise<Result<Omit<DayPass, 'recordedBy'>[]>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if (!isLocalDate(from)) return invalid('from', 'date');
  if (!isLocalDate(to)) return invalid('to', 'date');
  if (to < from) return invalid('to', 'before-from');
  if (to > addDays(from, DAY_PASSES_MAX_DAYS - 1)) return invalid('to', 'too-long');
  const list = await deps.zones.listDayPasses(from, to, DAY_PASSES_MAX + 1);
  if (list.length > DAY_PASSES_MAX) return fail({ kind: 'conflict', reason: 'too-many' });
  return ok(list.map(dayPassView));
}

const samePass = (a: DayPass, b: DayPass): boolean =>
  a.vehicleId === b.vehicleId &&
  a.zoneId === b.zoneId &&
  a.date === b.date &&
  a.reference === b.reference;

/**
 * Records a day pass the company bought for a vehicle, zone and day, with an optional
 * reference. It is never refused for a limit: the number per year is the office's reading, and
 * the browser only shows the count against it. One pass per vehicle, zone and day.
 */
export async function recordDayPass(
  deps: ZoneDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly dayPass: Omit<DayPass, 'recordedBy'>; readonly replayed: boolean }>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  for (const field of ['id', 'vehicleId', 'zoneId'] as const) {
    const value = body[field];
    if (typeof value !== 'string' || !UUID.test(value)) return invalid(field, 'uuid');
  }
  if (!isLocalDate(body['date'])) return invalid('date', 'date');
  const reference = readDayPassReference(body['reference']);
  if (reference === null) return invalid('reference', 'length');
  const pass: DayPass = {
    id: body['id'] as string,
    vehicleId: body['vehicleId'] as string,
    zoneId: body['zoneId'] as string,
    date: body['date'],
    reference: reference.value,
    recordedBy: allowed.value.userId,
    recordedAt: nowIso(deps),
    withdrawnAt: null,
    withdrawalReason: null,
  };
  const existing = await deps.zones.getDayPass(pass.id);
  if (existing !== null) {
    if (!samePass(existing, pass)) return fail({ kind: 'conflict', reason: 'mutation-reused' });
    // A replay after the pass was withdrawn does not bring it back.
    return existing.withdrawnAt === null
      ? ok({ dayPass: dayPassView(existing), replayed: true })
      : fail({ kind: 'conflict', reason: 'withdrawn' });
  }

  const [vehicleExists, zone] = await Promise.all([
    deps.zones.vehicleExists(pass.vehicleId),
    deps.zones.getZone(pass.zoneId),
  ]);
  if (!vehicleExists) return invalid('vehicleId', 'unknown');
  if (zone === null) return invalid('zoneId', 'unknown');
  if (zone.state !== 'active') return fail({ kind: 'conflict', reason: 'zone-archived' });

  const added = await deps.zones.addDayPass(pass);
  if (added === 'duplicate-day') return fail({ kind: 'conflict', reason: 'day-pass-exists' });
  if (added === 'duplicate-id') {
    // Two identical requests at once: the other one stored it.
    const stored = await deps.zones.getDayPass(pass.id);
    return stored !== null && samePass(stored, pass)
      ? ok({ dayPass: dayPassView(stored), replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  return ok({ dayPass: dayPassView(pass), replayed: false });
}

/**
 * Withdraws a day pass recorded by mistake, with an optional reason (ADR 0035 implementation note
 * of 5 December 2026). The pass stays for the audit trail but no longer counts in the year's
 * count and no longer clears a plan warning, and the same vehicle, zone and day can have a new
 * pass. The same request again returns the stored pass; another reason after the withdrawal is
 * refused as `withdrawn`.
 */
export async function withdrawDayPass(
  deps: ZoneDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Omit<DayPass, 'recordedBy'>>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.zones.getDayPass(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  if (body['withdrawn'] !== true) return invalid('withdrawn', 'only-true');
  const reason = readWithdrawalReason(body['reason']);
  if (reason === null) return invalid('reason', 'length');

  const replay = (stored: DayPass): Result<Omit<DayPass, 'recordedBy'>> =>
    stored.withdrawalReason === reason.value
      ? ok(dayPassView(stored))
      : fail({ kind: 'conflict', reason: 'withdrawn' });
  if (current.withdrawnAt !== null) return replay(current);

  const withdrawn: DayPass = {
    ...current,
    withdrawnAt: nowIso(deps),
    withdrawalReason: reason.value,
  };
  if (!(await deps.zones.withdrawDayPass(withdrawn, allowed.value.userId))) {
    // Two requests at once: the other one withdrew it.
    const stored = await deps.zones.getDayPass(id);
    return stored === null ? fail({ kind: 'not-found' }) : replay(stored);
  }
  return ok(dayPassView(withdrawn));
}

/** What a reader sees of a derogation: who recorded it stays in the audit trail. */
const derogationView = (derogation: Derogation): Omit<Derogation, 'recordedBy'> => ({
  id: derogation.id,
  vehicleId: derogation.vehicleId,
  zoneId: derogation.zoneId,
  firstDay: derogation.firstDay,
  lastDay: derogation.lastDay,
  reference: derogation.reference,
  recordedAt: derogation.recordedAt,
  withdrawnAt: derogation.withdrawnAt,
  withdrawalReason: derogation.withdrawalReason,
});

/** Derogations that cover at least one day in [from, to], at most two calendar years. */
export async function listDerogations(
  deps: ZoneDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
): Promise<Result<Omit<Derogation, 'recordedBy'>[]>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  if (!isLocalDate(from)) return invalid('from', 'date');
  if (!isLocalDate(to)) return invalid('to', 'date');
  if (to < from) return invalid('to', 'before-from');
  if (to > addDays(from, DAY_PASSES_MAX_DAYS - 1)) return invalid('to', 'too-long');
  const list = await deps.zones.listDerogations(from, to, DAY_PASSES_MAX + 1);
  if (list.length > DAY_PASSES_MAX) return fail({ kind: 'conflict', reason: 'too-many' });
  return ok(list.map(derogationView));
}

const sameDerogation = (a: Derogation, b: Derogation): boolean =>
  a.vehicleId === b.vehicleId &&
  a.zoneId === b.zoneId &&
  a.firstDay === b.firstDay &&
  a.lastDay === b.lastDay &&
  a.reference === b.reference;

/**
 * Records a derogation or individual permit the authority granted. The days are the ones on the
 * decision; Flie sets no longest period, because each region and municipality has its own.
 */
export async function recordDerogation(
  deps: ZoneDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<
  Result<{ readonly derogation: Omit<Derogation, 'recordedBy'>; readonly replayed: boolean }>
> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(raw);
  for (const field of ['id', 'vehicleId', 'zoneId'] as const) {
    const value = body[field];
    if (typeof value !== 'string' || !UUID.test(value)) return invalid(field, 'uuid');
  }
  if (!isLocalDate(body['firstDay'])) return invalid('firstDay', 'date');
  if (!isLocalDate(body['lastDay'])) return invalid('lastDay', 'date');
  if (body['lastDay'] < body['firstDay']) return invalid('lastDay', 'before-first');
  const reference = readDayPassReference(body['reference']);
  if (reference === null) return invalid('reference', 'length');
  const derogation: Derogation = {
    id: body['id'] as string,
    vehicleId: body['vehicleId'] as string,
    zoneId: body['zoneId'] as string,
    firstDay: body['firstDay'],
    lastDay: body['lastDay'],
    reference: reference.value,
    recordedBy: allowed.value.userId,
    recordedAt: nowIso(deps),
    withdrawnAt: null,
    withdrawalReason: null,
  };
  const replay = (
    stored: Derogation | null,
  ): Result<{ derogation: Omit<Derogation, 'recordedBy'>; replayed: boolean }> => {
    if (stored === null || !sameDerogation(stored, derogation))
      return fail({ kind: 'conflict', reason: 'mutation-reused' });
    // A replay after the withdrawal does not bring it back.
    return stored.withdrawnAt === null
      ? ok({ derogation: derogationView(stored), replayed: true })
      : fail({ kind: 'conflict', reason: 'withdrawn' });
  };
  const existing = await deps.zones.getDerogation(derogation.id);
  if (existing !== null) return replay(existing);

  const [vehicleExists, zone] = await Promise.all([
    deps.zones.vehicleExists(derogation.vehicleId),
    deps.zones.getZone(derogation.zoneId),
  ]);
  if (!vehicleExists) return invalid('vehicleId', 'unknown');
  if (zone === null) return invalid('zoneId', 'unknown');
  if (zone.state !== 'active') return fail({ kind: 'conflict', reason: 'zone-archived' });

  // Two identical requests at once: the other one stored it.
  if ((await deps.zones.addDerogation(derogation)) === 'duplicate-id')
    return replay(await deps.zones.getDerogation(derogation.id));
  return ok({ derogation: derogationView(derogation), replayed: false });
}

/** Withdraws a derogation recorded by mistake, with an optional reason; as `withdrawDayPass`. */
export async function withdrawDerogation(
  deps: ZoneDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<Omit<Derogation, 'recordedBy'>>> {
  const allowed = admin(actor);
  if (!allowed.ok) return allowed;
  const current = UUID.test(id) ? await deps.zones.getDerogation(id) : null;
  if (current === null) return fail({ kind: 'not-found' });
  const body = asBody(raw);
  if (body['withdrawn'] !== true) return invalid('withdrawn', 'only-true');
  const reason = readWithdrawalReason(body['reason']);
  if (reason === null) return invalid('reason', 'length');

  const replay = (stored: Derogation): Result<Omit<Derogation, 'recordedBy'>> =>
    stored.withdrawalReason === reason.value
      ? ok(derogationView(stored))
      : fail({ kind: 'conflict', reason: 'withdrawn' });
  if (current.withdrawnAt !== null) return replay(current);

  const withdrawn: Derogation = {
    ...current,
    withdrawnAt: nowIso(deps),
    withdrawalReason: reason.value,
  };
  if (!(await deps.zones.withdrawDerogation(withdrawn, allowed.value.userId))) {
    // Two requests at once: the other one withdrew it.
    const stored = await deps.zones.getDerogation(id);
    return stored === null ? fail({ kind: 'not-found' }) : replay(stored);
  }
  return ok(derogationView(withdrawn));
}
