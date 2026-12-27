/**
 * A job that stops before it is done (BC93, ADR 0147). Administrators record it and read everything
 * the sheet needs. A supervisor reads, for the project's sites they supervise today, the approved
 * hours as a total, the material and the later shifts, and never an amount or the reason. Flie
 * cancels no shift and no order, and sends nothing.
 */
import { readProjectStop, type ProjectStopFields } from '../domain/project-stops';
import { UUID } from '../domain/record-fields';
import { hasPermission } from '../domain/roles';
import { addDays, weekStart } from '../domain/timesheets';
import { isLocalDate, localDateIn, type LocalDate } from '../domain/dates';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';
import { sessionsAround } from './site-diary';
import { today, type SiteDeps } from './sites';
import type { TimeDeps } from './time';

/** The longest stretch of hours added up in one reading. */
export const STOP_HOURS_DAYS = 371;

export interface ProjectStop extends ProjectStopFields {
  readonly projectId: string;
  readonly version: number;
}

/** A line of a quotation's current accepted version. */
export interface StopLine {
  readonly id: string;
  readonly quotationTitle: string;
  readonly description: string;
  readonly netCents: number;
  /** The planned cost of the whole line; null when the quotation holds none. */
  readonly costCents: number | null;
  readonly taxCodeId: string;
}
/** Material booked at the sites, or goods delivered there, added up per item and unit. */
export interface StopGoods {
  readonly source: 'booked' | 'delivered';
  readonly item: string;
  readonly unit: string;
  readonly quantityThousandths: number;
  /** Delivered goods at the order's price, without VAT; administrators only. */
  readonly amountCents?: number | null;
}
export interface StopShift {
  readonly date: LocalDate;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly people: number;
}
export interface StopOrder {
  readonly id: string;
  readonly supplierName: string;
  readonly reference: string | null;
  readonly expectedOn: LocalDate | null;
}

export interface StopWork {
  readonly goods: readonly StopGoods[];
  /** Shifts planned after today at the project's sites. */
  readonly shifts: readonly StopShift[];
}
export interface StopOffice {
  readonly lines: readonly StopLine[];
  /** Issued invoices less issued credit notes, without VAT. */
  readonly invoicedCents: number;
  /** The same per tax code, so an invoice from the sheet takes off what was invoiced (ADR 0173). */
  readonly invoicedByTax: readonly {
    readonly taxCodeId: string | null;
    readonly netCents: number;
  }[];
  /** The draft or invoice made from this sheet, unless it was credited in full. */
  readonly invoice: { readonly id: string; readonly number: string | null } | null;
  /** Orders to suppliers not closed yet. */
  readonly orders: readonly StopOrder[];
  /** The contract's day where another page holds it. */
  readonly knownContractOn: LocalDate | null;
  readonly publicContract: boolean;
}

export interface ProjectStopStore {
  get(projectId: string): Promise<ProjectStop | null>;
  /** The project's sites. */
  siteIds(projectId: string): Promise<string[]>;
  work(siteIds: readonly string[], after: LocalDate): Promise<StopWork>;
  office(projectId: string): Promise<StopOffice>;
  /** The first and last approved week with time at the sites; null without one. */
  approvedSpan(siteIds: readonly string[]): Promise<{ first: LocalDate; last: LocalDate } | null>;
  approvedWeeks(
    first: LocalDate,
    last: LocalDate,
  ): Promise<{ readonly workerId: string; readonly weekStart: LocalDate }[]>;
  /** Writes version `value.version`; false when the stored one is not the version before it. */
  save(value: ProjectStop, actorId: string, at: string): Promise<boolean>;
  remove(projectId: string, actorId: string, at: string): Promise<boolean>;
}

export interface ProjectStopDeps
  extends SiteDeps, Pick<TimeDeps, 'time' | 'clock' | 'companyTimeZone'> {
  readonly stops: ProjectStopStore;
}

interface Scope {
  readonly projectLabel: string;
  readonly siteIds: readonly string[];
  readonly admin: boolean;
}

async function scopeOf(
  deps: ProjectStopDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<Scope>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const project = UUID.test(projectId) ? await deps.store.getProject(projectId) : null;
  if (project === null) return fail({ kind: 'not-found' });
  const all = await deps.stops.siteIds(projectId);
  if (admin) return ok({ projectLabel: project.label, siteIds: all, admin });
  const own = await deps.store.worksiteIdsForUser(actor.userId, await today(deps), 'supervisor');
  const siteIds = all.filter((id) => own.includes(id));
  // Another supervisor's project does not exist for this one.
  return siteIds.length === 0
    ? fail({ kind: 'not-found' })
    : ok({ projectLabel: project.label, siteIds, admin });
}

export interface ProjectStopPage extends StopWork, Partial<StopOffice> {
  readonly projectLabel: string;
  readonly canManage: boolean;
  readonly stoppedOn: LocalDate | null;
  /** Administrators only. */
  readonly stop?: ProjectStop | null;
}

export async function getProjectStop(
  deps: ProjectStopDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<ProjectStopPage>> {
  const scope = await scopeOf(deps, actor, projectId);
  if (!scope.ok) return scope;
  const { projectLabel, siteIds, admin } = scope.value;
  const [stop, work, office] = await Promise.all([
    deps.stops.get(projectId),
    deps.stops.work(siteIds, await today(deps)),
    admin ? deps.stops.office(projectId) : Promise.resolve({}),
  ]);
  return ok({
    projectLabel,
    canManage: admin,
    stoppedOn: stop?.stoppedOn ?? null,
    shifts: work.shifts,
    goods: admin
      ? work.goods
      : work.goods.map(({ source, item, unit, quantityThousandths }) => ({
          source,
          item,
          unit,
          quantityThousandths,
        })),
    ...office,
    ...(admin ? { stop } : {}),
  });
}

/**
 * The approved hours at the project's sites, as one total without names. A session counts when its
 * worker's week was approved. `from` is the first day read: a longer job is counted in part. With
 * `until`, only work started on or before that day counts.
 */
export async function projectStopHours(
  deps: ProjectStopDeps,
  actor: Actor | null,
  projectId: string,
  until: string | null = null,
): Promise<
  Result<{
    readonly minutes: number;
    readonly from: LocalDate | null;
    readonly complete: boolean;
  }>
> {
  const scope = await scopeOf(deps, actor, projectId);
  if (!scope.ok) return scope;
  if (until !== null && !isLocalDate(until))
    return fail({ kind: 'invalid', field: 'until', reason: 'date' });
  const span = await deps.stops.approvedSpan(scope.value.siteIds);
  if (span === null || (until !== null && until < span.first))
    return ok({ minutes: 0, from: null, complete: true });
  const lastWeek = until !== null && until < span.last ? weekStart(until) : span.last;
  const last = addDays(lastWeek, 6);
  const earliest = weekStart(addDays(last, -STOP_HOURS_DAYS));
  const first = span.first < earliest ? earliest : span.first;
  const [{ sessions, from, to }, weeks, timeZone] = await Promise.all([
    sessionsAround(deps, first, last),
    deps.stops.approvedWeeks(first, last),
    deps.companyTimeZone(),
  ]);
  const approved = new Set(weeks.map((week) => `${week.workerId}/${week.weekStart}`));
  const sites = new Set(scope.value.siteIds);
  const day = (instant: string): LocalDate => localDateIn(new Date(instant), timeZone);
  const worked = sessions
    .filter(
      (session) =>
        session.worksiteId !== null &&
        sites.has(session.worksiteId) &&
        session.startedAt >= from &&
        session.startedAt < to &&
        (until === null || day(session.startedAt) <= until) &&
        approved.has(`${session.workerId}/${weekStart(day(session.startedAt))}`),
    )
    .reduce((sum, session) => sum + session.workedMs, 0);
  return ok({ minutes: Math.round(worked / 60_000), from: first, complete: first === span.first });
}

/** Saves the stop against the version read; version 0 records it for the first time. */
export async function saveProjectStop(
  deps: ProjectStopDeps,
  actor: Actor | null,
  projectId: string,
  raw: unknown,
): Promise<Result<{ readonly stop: ProjectStop }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!UUID.test(projectId) || (await deps.store.getProject(projectId)) === null)
    return fail({ kind: 'not-found' });
  const body = asBody(raw);
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readProjectStop(body, await today(deps));
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: read.reason });
  const stored = await deps.stops.get(projectId);
  const next: ProjectStop = { projectId, ...read.fields, version: version + 1 };
  // The same request again changes nothing.
  if (
    stored !== null &&
    JSON.stringify({ ...next, version: 0 }) === JSON.stringify({ ...stored, version: 0 })
  )
    return ok({ stop: stored });
  const { lines } = await deps.stops.office(projectId);
  const known = new Set([...lines.map((line) => line.id), ...Object.keys(stored?.done ?? {})]);
  if (Object.keys(read.fields.done).some((line) => !known.has(line)))
    return fail({ kind: 'invalid', field: 'done', reason: 'unknown' });
  return (await deps.stops.save(
    next,
    allowed.value.userId,
    new Date(deps.clock.now()).toISOString(),
  ))
    ? ok({ stop: next })
    : fail({ kind: 'conflict', reason: 'stale-version' });
}

export async function removeProjectStop(
  deps: ProjectStopDeps,
  actor: Actor | null,
  projectId: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(projectId) && (await deps.stops.remove(projectId, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
