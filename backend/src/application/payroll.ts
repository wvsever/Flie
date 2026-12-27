/**
 * Versioned payroll mappings and the approved figures of a payroll week (ticket E2, second slice;
 * ADR 0023). The server keeps what must be trusted: the stored versions, who may change them, and
 * which approved figures and absences exist. The phone builds the payroll file and reconciles it.
 */
import type { AbsenceCategory } from '../domain/absence-requests';
import { overlaps } from '../domain/dates';
import {
  DEFAULT_PAYROLL_POLICY,
  isAgencyPayrollChoice,
  mappingInForce,
  readMapping,
  sameMapping,
  type AgencyPayrollChoice,
  type PayrollPolicy,
} from '../domain/payroll';
import type { SupplementHours } from '../domain/pay-records';
import { hasPermission } from '../domain/roles';
import { addDays, isWeekStart, type NightWork } from '../domain/timesheets';
import type { TravelDay } from '../domain/travel-days';
import type { WageCategory } from '../domain/wage-categories';
import type { WeatherListActivity } from '../domain/company-choices';
import type { CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { takes, type PayRecordStore } from './pay-records';
import type { PayrollMapping, PayrollStore } from './payroll-ports';
import type { DayOff } from './planning';
import type { PlanningStore } from './planning-ports';
import { stopsWithTime, type WeatherStopDeps, type WeatherStopJson } from './weather-stops';
import { fail, ok, type Result } from './result';
import { listTimesheets, type TimesheetDeps } from './timesheets';
import type { TravelDayStore } from './travel-days';
import type { WageCategoryStore } from './wage-categories';

export interface PayrollDeps
  extends TimesheetDeps, Pick<WeatherStopDeps, 'weatherStops' | 'siteDiary'> {
  readonly payroll: PayrollStore;
  readonly planning: Pick<PlanningStore, 'calendarBetween' | 'latestRevisions'>;
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
  readonly wageCategories: Pick<WageCategoryStore, 'between'>;
  readonly payRecords: Pick<PayRecordStore, 'hoursBetween'>;
  readonly travel: Pick<TravelDayStore, 'between'>;
}

export interface MappingOutcome {
  readonly mapping: PayrollMapping;
  /** True when this save repeated one already stored; nothing changed. */
  readonly replayed: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

function adminOnly(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'sites:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** Every mapping version, newest first. Administrators only. */
export async function listPayrollMappings(
  deps: PayrollDeps,
  actor: Actor | null,
): Promise<Result<PayrollMapping[]>> {
  const allowed = adminOnly(actor);
  if (!allowed.ok) return allowed;
  return ok(await deps.payroll.list());
}

/**
 * Saves a new version on top of the one the administrator saw. Versions are never edited: a
 * change is a new version from a later Monday, so every earlier export can be built again.
 */
export async function createPayrollMapping(
  deps: PayrollDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<MappingOutcome>> {
  const allowed = adminOnly(actor);
  if (!allowed.ok) return allowed;
  const body = asBody(input);
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const basedOn = body['basedOnVersion'];
  if (typeof basedOn !== 'number' || !Number.isInteger(basedOn) || basedOn < 0)
    return fail({ kind: 'invalid', field: 'basedOnVersion', reason: 'required' });
  const read = readMapping(body);
  if (!read.ok) return fail({ kind: 'invalid', ...read.violation });

  const replay = async (): Promise<Result<MappingOutcome>> => {
    const stored = await deps.payroll.byMutation(mutationId);
    if (stored === null) return fail({ kind: 'conflict', reason: 'stale-version' });
    return sameMapping(stored, read.mapping) && stored.version === basedOn + 1
      ? ok({ mapping: stored, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  };
  if ((await deps.payroll.byMutation(mutationId)) !== null) return replay();

  const [latest] = await deps.payroll.list();
  if ((latest?.version ?? 0) !== basedOn)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  if (latest !== undefined && read.mapping.effectiveFrom <= latest.effectiveFrom)
    return fail({ kind: 'invalid', field: 'effectiveFrom', reason: 'not-after-latest' });

  const now = new Date(deps.clock.now()).toISOString();
  const outcome = await deps.payroll.create(
    read.mapping,
    basedOn,
    mutationId,
    allowed.value.userId,
    now,
  );
  if (outcome === 'duplicate') return replay();
  if (outcome === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  const stored = await deps.payroll.get(basedOn + 1);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ mapping: stored, replayed: false });
}

export interface PayrollAbsenceDay {
  readonly requestId: string;
  readonly date: string;
  readonly category: AbsenceCategory;
  readonly constructionCatchUp: boolean;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly minutes: number;
}

/**
 * An engagement of the worker that covers a day of the week, with the employer's facts the
 * browser needs to leave agency days out of the payroll file (ADR 0038, amendment of
 * 3 December 2026). Engagements of one worker never overlap, so each day has at most one.
 */
export interface PayrollEngagement {
  readonly employerId: string;
  readonly employerName: string;
  readonly temporaryAgency: boolean;
  readonly startsOn: string;
  readonly endsOn: string | null;
}

/**
 * One worker's approved figures for the week. `approved` weeks carry the approval snapshot's
 * milliseconds; `not-approved` weeks have time that still waits for approval and are held back
 * whole; `no-time` workers had no recorded time and may still have approved absences.
 */
export interface PayrollWorker {
  readonly workerId: string;
  readonly workerName: string;
  readonly timesheet: 'approved' | 'not-approved' | 'no-time';
  readonly revision: string | null;
  readonly approvedAt: string | null;
  readonly dailyMs: readonly number[] | null;
  readonly totalMs: number | null;
  /**
   * The approved week's night work (BC5); null while not approved, and for a week approved before
   * Flie kept it, where it is not known.
   */
  readonly night: NightWork | null;
  readonly absences: readonly PayrollAbsenceDay[];
  /** Engagements overlapping the week, ended ones included, oldest first. */
  readonly engagements: readonly PayrollEngagement[];
  /**
   * Whether the company marked the worker as a blue-collar worker of a PC 124 employer (ADR
   * 0039), as recorded now: a collective rest day inside their approved holiday becomes a
   * rest-day line (ADR 0024 amendment). The company's mark; Flie decides no coverage.
   */
  readonly pc124BlueCollar: boolean;
  /**
   * The wage categories the company recorded that count on a day of the week, oldest first (BC35,
   * ADR 0077), as recorded now. Each counts until the next; null states none.
   */
  readonly wageCategories: readonly PayrollWageCategory[];
  /** Hours with a sector supplement on a day of the week, of the kinds the company records (ADR 0118). */
  readonly supplements: readonly Omit<SupplementHours, 'id' | 'workerId'>[];
  /** Daily travel on a day of the week, as recorded now (ADR 0077). */
  readonly travel: readonly Omit<TravelDay, 'id' | 'workerId'>[];
}

export interface PayrollWageCategory {
  readonly category: WageCategory | null;
  readonly crewLeader: boolean;
  readonly startsOn: string;
}

export interface PayrollWeek {
  readonly week: string;
  readonly timeZone: string;
  /** The version in force for the week, or the one asked for; null when none is in force. */
  readonly mapping: PayrollMapping | null;
  /** The company's choice for agency workers, read now: the file is built under it. */
  readonly agencyWorkers: AgencyPayrollChoice;
  readonly workers: readonly PayrollWorker[];
  /** The company's days off that touch the week, without their origin (ADR 0033). */
  readonly daysOff: readonly DayOff[];
  /**
   * The week's weather stops with each worker's planned and recorded times (BC6, ADR 0091); the
   * browser works out the hours lost and, unless the company answered that the 1981 list does
   * not cover its work, adds them as `weather-stop` lines.
   */
  readonly weatherStops: readonly WeatherStopJson[];
  /** The company's answer about the 1981 list, read now; null while not known. */
  readonly weatherListActivity: WeatherListActivity | null;
}

interface Snapshot {
  readonly dailyMs?: number[];
  readonly totalMs?: number;
  readonly night?: NightWork;
  readonly workerName?: string;
}

/**
 * The approved figures of one week and the mapping to export them with: the version in force
 * on its Monday, or a named version to build an earlier file again. Administrators only.
 */
export async function payrollWeek(
  deps: PayrollDeps,
  actor: Actor | null,
  week: unknown,
  version: string | null,
): Promise<Result<PayrollWeek>> {
  if (!isWeekStart(week)) return fail({ kind: 'invalid', field: 'week', reason: 'monday' });
  const allowed = adminOnly(actor);
  if (!allowed.ok) return allowed;
  let mapping: PayrollMapping | null;
  if (version === null) {
    mapping = mappingInForce(await deps.payroll.list(), week);
  } else {
    if (!/^[1-9]\d{0,8}$/.test(version))
      return fail({ kind: 'invalid', field: 'version', reason: 'number' });
    mapping = await deps.payroll.get(Number(version));
    if (mapping === null) return fail({ kind: 'not-found' });
  }

  const range = { startsOn: week, endsOn: addDays(week, 6) };
  const [
    rows,
    records,
    absenceDays,
    timeZone,
    engagements,
    employers,
    policy,
    calendar,
    marked,
    categories,
    stops,
    choices,
    supplementHours,
    travelDays,
  ] = await Promise.all([
    listTimesheets(deps, actor, week),
    deps.timesheets.listWeek(week),
    deps.payroll.approvedAbsenceDays(week, range.endsOn),
    deps.companyTimeZone(),
    deps.store.listEngagements(),
    deps.store.listEmployers(),
    deps.payroll.getPolicy(),
    deps.planning.calendarBetween(week, range.endsOn),
    deps.payroll.pc124Workers(),
    deps.wageCategories.between(week, range.endsOn),
    stopsWithTime(deps, week, range.endsOn),
    deps.choices.get(),
    deps.payRecords.hoursBetween(week, range.endsOn),
    deps.travel.between(week, range.endsOn),
  ]);
  const pc124 = new Set(marked);
  if (!rows.ok) return rows;
  const employerOf = new Map(employers.map((employer) => [employer.id, employer]));
  const engaged = (workerId: string): PayrollEngagement[] =>
    engagements
      .filter((engagement) => engagement.workerId === workerId && overlaps(engagement, range))
      .sort((a, b) => a.startsOn.localeCompare(b.startsOn))
      .map((engagement) => {
        const employer = employerOf.get(engagement.employerId);
        return {
          employerId: engagement.employerId,
          employerName: employer?.displayName ?? '',
          temporaryAgency: employer?.temporaryAgency === true,
          startsOn: engagement.startsOn,
          endsOn: engagement.endsOn,
        };
      });

  const categoriesOf = (workerId: string): PayrollWageCategory[] =>
    categories
      .filter((value) => value.workerId === workerId)
      .map(({ category, crewLeader, startsOn }) => ({ category, crewLeader, startsOn }));

  /** What the office recorded per day beside the approved time. */
  const recorded = (workerId: string): Pick<PayrollWorker, 'supplements' | 'travel'> => ({
    supplements: supplementHours
      .filter(
        (one) => one.workerId === workerId && choices !== null && takes(choices, one.supplement),
      )
      .map(({ date, supplement, caseNo, minutes }) => ({ date, supplement, caseNo, minutes })),
    travel: travelDays
      .filter((day) => day.workerId === workerId)
      .map(({ date, role, kilometres }) => ({ date, role, kilometres })),
  });

  const workers = new Map<string, PayrollWorker>();
  const absent = (workerId: string): PayrollAbsenceDay[] =>
    absenceDays
      .filter((day) => day.workerId === workerId)
      .map(({ requestId, date, category, constructionCatchUp, startsAt, endsAt, minutes }) => ({
        requestId,
        date,
        category,
        constructionCatchUp,
        startsAt,
        endsAt,
        minutes,
      }));
  // Approved weeks come from their snapshot, as the T3 export does, even if the worker's
  // engagement has since ended.
  for (const record of records) {
    if (record.state !== 'approved') continue;
    const snapshot = JSON.parse(record.snapshot ?? '{}') as Snapshot;
    workers.set(record.workerId, {
      workerId: record.workerId,
      workerName: snapshot.workerName ?? '',
      timesheet: 'approved',
      revision: record.revision,
      approvedAt: record.approvedAt,
      dailyMs: [0, 1, 2, 3, 4, 5, 6].map((day) => snapshot.dailyMs?.[day] ?? 0),
      totalMs: snapshot.totalMs ?? 0,
      night: snapshot.night ?? null,
      absences: absent(record.workerId),
      engagements: engaged(record.workerId),
      pc124BlueCollar: pc124.has(record.workerId),
      wageCategories: categoriesOf(record.workerId),
      ...recorded(record.workerId),
    });
  }
  for (const row of rows.value) {
    if (workers.has(row.workerId)) continue;
    const absences = absent(row.workerId);
    // Someone with only recorded facts is sent too, so the page can say they are in no line.
    const facts = recorded(row.workerId);
    const nothing = facts.supplements.length === 0 && facts.travel.length === 0;
    if (row.sessionCount === 0 && absences.length === 0 && nothing) continue;
    workers.set(row.workerId, {
      workerId: row.workerId,
      workerName: row.workerName,
      timesheet: row.sessionCount === 0 ? 'no-time' : 'not-approved',
      revision: null,
      approvedAt: null,
      dailyMs: null,
      totalMs: null,
      night: null,
      absences,
      engagements: engaged(row.workerId),
      pc124BlueCollar: pc124.has(row.workerId),
      wageCategories: categoriesOf(row.workerId),
      ...facts,
    });
  }
  // A worker with approved absence days or recorded facts but no engagement listed this week is
  // still sent. Only those with facts alone need their name read.
  const unlisted = new Map(
    absenceDays.map(({ workerId, workerName }) => [workerId, { workerId, workerName }]),
  );
  for (const { workerId } of [...supplementHours, ...travelDays]) {
    if (workers.has(workerId) || unlisted.has(workerId)) continue;
    const facts = recorded(workerId);
    if (facts.supplements.length === 0 && facts.travel.length === 0) continue;
    const worker = await deps.store.getWorker(workerId);
    unlisted.set(workerId, { workerId, workerName: worker?.displayName ?? '' });
  }
  for (const day of unlisted.values()) {
    if (workers.has(day.workerId)) continue;
    workers.set(day.workerId, {
      workerId: day.workerId,
      workerName: day.workerName,
      timesheet: 'no-time',
      revision: null,
      approvedAt: null,
      dailyMs: null,
      totalMs: null,
      night: null,
      absences: absent(day.workerId),
      engagements: engaged(day.workerId),
      pc124BlueCollar: pc124.has(day.workerId),
      wageCategories: categoriesOf(day.workerId),
      ...recorded(day.workerId),
    });
  }
  return ok({
    week,
    timeZone,
    mapping,
    agencyWorkers: (policy ?? DEFAULT_PAYROLL_POLICY).agencyWorkers,
    workers: [...workers.values()].sort((a, b) => a.workerId.localeCompare(b.workerId)),
    daysOff: calendar.map(({ id, kind, name, startsOn, endsOn }) => ({
      id,
      kind,
      name,
      startsOn,
      endsOn,
    })),
    weatherStops: stops,
    weatherListActivity: choices?.weatherListActivity ?? null,
  });
}

/** The company's payroll choices, for administrators; the default until one is saved. */
export async function getPayrollPolicy(
  deps: Pick<PayrollDeps, 'payroll'>,
  actor: Actor | null,
): Promise<Result<PayrollPolicy>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  return ok((await deps.payroll.getPolicy()) ?? DEFAULT_PAYROLL_POLICY);
}

/** Saves the agency-worker choice against the version read; an older version is refused. */
export async function updatePayrollPolicy(
  deps: Pick<PayrollDeps, 'payroll' | 'clock'>,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<PayrollPolicy>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'company:update')) return fail({ kind: 'forbidden' });
  const { agencyWorkers, version } = asBody(raw);
  if (!isAgencyPayrollChoice(agencyWorkers))
    return fail({ kind: 'invalid', field: 'agencyWorkers', reason: 'choice' });
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const saved = await deps.payroll.savePolicy(
    agencyWorkers,
    version,
    actor.userId,
    new Date(deps.clock.now()).toISOString(),
  );
  if (!saved) return fail({ kind: 'conflict', reason: 'stale-version' });
  return ok({ agencyWorkers, version: version + 1 });
}
