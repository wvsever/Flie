/**
 * What the pages about flexi-jobs (BC89, ADR 0154), student contracts (BC90, ADR 0155) and written
 * requests (BC91, ADR 0156) read beside their encrypted register: the company's own engagements to
 * choose from, the plan and the recorded time. Administrators only, and nothing is read while the
 * choice is off. The browser works out every note; nothing here refuses a plan or a time record.
 */
import { isLocalDate, localDateIn, startOfLocalDay, type LocalDate } from '../domain/dates';
import type { FlexiJob } from '../domain/flexi-jobs';
import type { PlannedShift } from '../domain/planning';
import { quarterRange } from '../domain/quarters';
import { hasPermission } from '../domain/roles';
import { studentHours, type QuarterHours, type StudentContract } from '../domain/student-contracts';
import { effectiveEvents, sessions, type Adjustment, type TimeEvent } from '../domain/time';
import { addDays, weekStart } from '../domain/timesheets';
import { requestOpen, type WorkerRequest } from '../domain/worker-requests';
import { currentChoices } from './company-choices';
import type { EconomicNoticeStore } from './economic-unemployment';
import type { Actor } from './identity-ports';
import type { OfficeRecord, OfficeRecordDeps } from './office-records';
import type { PlanningStore } from './planning-ports';
import { fail, ok, type Result } from './result';
import type { SafetyStore } from './safety';
import { today } from './sites';
import type { TimesheetStore, TimeStore } from './time-ports';

/** One of the company's own engagements, with the first day planned or worked in it. */
export interface ContractEngagement {
  readonly id: string;
  readonly workerId: string;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly firstDay: LocalDate | null;
}

export interface ContractEngagementStore {
  /** The company's own engagements, without erased workers. */
  ownEngagements(timeZone: string): Promise<ContractEngagement[]>;
}

export interface ContractDeps<F> extends OfficeRecordDeps<F> {
  readonly contracts: ContractEngagementStore;
}

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** Engagements that ended longer ago can't be chosen for a new record any more. */
export const ENDED_WITHIN_DAYS = 366;

type ContractChoice = 'flexiJobs' | 'studentContracts' | 'temporaryContracts';

export interface ContractList<F> {
  readonly enabled: boolean;
  readonly records: readonly OfficeRecord<F>[];
  readonly engagements: readonly ContractEngagement[];
}

/** The register with the company's own engagements; a record's own engagement is always there. */
export async function listContracts<F extends { readonly engagementId: string }>(
  choice: ContractChoice,
  deps: ContractDeps<F>,
  actor: Actor | null,
): Promise<Result<ContractList<F>>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices))[choice])
    return ok({ enabled: false, records: [], engagements: [] });
  const [records, all] = await Promise.all([deps.records.list(), engagementsOf(deps)]);
  const since = addDays(await today(deps), -ENDED_WITHIN_DAYS);
  const used = new Set(records.map((record) => record.engagementId));
  return ok({
    enabled: true,
    records,
    engagements: all.filter(({ id, endsOn }) => used.has(id) || (endsOn ?? since) >= since),
  });
}

async function engagementsOf<F>(deps: ContractDeps<F>): Promise<ContractEngagement[]> {
  return deps.contracts.ownEngagements(await deps.companyTimeZone());
}

const inForce = (engagement: ContractEngagement, from: LocalDate, to: LocalDate): boolean =>
  engagement.startsOn <= to && (engagement.endsOn ?? to) >= from;

export interface FlexiDayDeps extends ContractDeps<FlexiJob> {
  readonly planning: Pick<PlanningStore, 'shiftsBetween'>;
  readonly time: Pick<TimeStore, 'startsBetweenFor' | 'adjustmentsBetweenForAll'>;
  readonly safety: Pick<SafetyStore, 'listForWorkers' | 'listTemporaryMobile'>;
}

/** A flexi-job worker planned that day: what is recorded, where they are planned, when they started. */
export interface FlexiDayWorker {
  readonly workerId: string;
  readonly workerName: string;
  readonly firstDay: LocalDate | null;
  readonly agreementSignedOn: LocalDate | null;
  readonly checkedQuarters: readonly string[];
  readonly pensioner: FlexiJob['pensioner'];
  /** Whether a basic safety training is recorded that is valid that day. */
  readonly basicSafety: boolean;
  readonly shifts: readonly {
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly startsAt: string;
    readonly endsAt: string;
    /** The site's recorded answer: a temporary or mobile construction site, not one, or unknown. */
    readonly construction: 'yes' | 'no' | 'unknown';
  }[];
  /** Moments a start was recorded that day, after corrections. */
  readonly starts: readonly string[];
}

export interface FlexiDay {
  readonly enabled: boolean;
  readonly date: LocalDate;
  readonly timeZone: string;
  readonly workers: readonly FlexiDayWorker[];
}

/** Today or tomorrow, as the ready-to-start check: who is planned as a flexi-job worker. */
export async function readFlexiDay(
  deps: FlexiDayDeps,
  actor: Actor | null,
  raw: string | null,
): Promise<Result<FlexiDay>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const first = await today(deps);
  const date = raw ?? first;
  if (!isLocalDate(date) || (date !== first && date !== addDays(first, 1)))
    return fail({ kind: 'invalid', field: 'date', reason: 'date' });
  const timeZone = await deps.companyTimeZone();
  const none = { date, timeZone, workers: [] };
  if (!(await currentChoices(deps.choices)).flexiJobs) return ok({ enabled: false, ...none });
  const [jobs, shifts] = await Promise.all([
    deps.records.list(),
    deps.planning.shiftsBetween(date, date),
  ]);
  const plannedIds = new Set(shifts.map((shift) => shift.workerId));
  const candidates = jobs.filter((job) => plannedIds.has(job.workerId));
  if (candidates.length === 0) return ok({ enabled: true, ...none });
  const current = new Map(
    (await engagementsOf(deps))
      .filter((engagement) => inForce(engagement, date, date))
      .map((engagement) => [engagement.id, engagement]),
  );
  const planned = candidates.filter((job) => current.has(job.engagementId));
  if (planned.length === 0) return ok({ enabled: true, ...none });
  const ids = [...new Set(planned.map((job) => job.workerId))];
  const from = startOfLocalDay(date, timeZone);
  const to = startOfLocalDay(addDays(date, 1), timeZone);
  const own = shifts.filter((shift) => ids.includes(shift.workerId));
  const [starts, adjustments, qualifications, answers, sites, { workers }] = await Promise.all([
    deps.time.startsBetweenFor(ids, from, to),
    deps.time.adjustmentsBetweenForAll(from, to),
    deps.safety.listForWorkers(ids),
    deps.safety.listTemporaryMobile(),
    deps.store.listWorksites([...new Set(own.map((shift) => shift.worksiteId))]),
    deps.store.crewRecords(ids),
  ]);
  const started = effectiveEvents(
    starts,
    adjustments.filter((adjustment) => ids.includes(adjustment.workerId)),
  ).filter((event) => event.type === 'start');
  const labels = new Map(sites.map((site) => [site.id, site.label]));
  const construction = new Map(answers.map((entry) => [entry.worksiteId, entry.answer]));
  const names = new Map(workers.map((worker) => [worker.id, worker.displayName]));
  return ok({
    enabled: true,
    date,
    timeZone,
    workers: planned.map((job): FlexiDayWorker => ({
      workerId: job.workerId,
      workerName: names.get(job.workerId) ?? '',
      firstDay: current.get(job.engagementId)?.firstDay ?? null,
      agreementSignedOn: job.agreementSignedOn,
      checkedQuarters: job.checkedQuarters,
      pensioner: job.pensioner,
      basicSafety: qualifications.some(
        (record) =>
          record.workerId === job.workerId &&
          record.kind === 'basic-safety' &&
          record.obtainedOn <= date &&
          (record.validUntil ?? date) >= date,
      ),
      shifts: own
        .filter((shift) => shift.workerId === job.workerId)
        .map((shift: PlannedShift) => ({
          worksiteId: shift.worksiteId,
          worksiteLabel: labels.get(shift.worksiteId) ?? '',
          startsAt: shift.startsAt,
          endsAt: shift.endsAt,
          construction: construction.get(shift.worksiteId) ?? 'unknown',
        })),
      starts: started
        .filter((event) => event.workerId === job.workerId)
        .map((event) => event.occurredAt),
    })),
  });
}

export interface WorkerTimeDeps {
  readonly time: Pick<TimeStore, 'eventsBetween' | 'adjustmentsBetween'>;
  readonly timesheets: Pick<TimesheetStore, 'approvedWeeks'>;
}

const DAY_MS = 86_400_000;

/** One worker's timeline over whole local days, with a day's margin for work across midnight. */
async function timelineOf(
  deps: WorkerTimeDeps,
  workerId: string,
  from: LocalDate,
  to: LocalDate,
  timeZone: string,
): Promise<{
  readonly timeline: readonly TimeEvent[];
  readonly adjustments: readonly Adjustment[];
}> {
  const start = Date.parse(startOfLocalDay(from, timeZone));
  const end = Date.parse(startOfLocalDay(addDays(to, 1), timeZone));
  // One read returns at most 500 events, so a long period is read a month at a time.
  const windows: (readonly [string, string])[] = [];
  for (let at = start - DAY_MS; at < end + DAY_MS; at += 31 * DAY_MS)
    windows.push([
      new Date(at).toISOString(),
      new Date(Math.min(at + 31 * DAY_MS, end + DAY_MS)).toISOString(),
    ]);
  const read = await Promise.all(
    windows.map(([readFrom, readTo]) =>
      Promise.all([
        deps.time.eventsBetween(workerId, readFrom, readTo),
        deps.time.adjustmentsBetween(workerId, readFrom, readTo),
      ]),
    ),
  );
  const events = read.flatMap(([some]) => some);
  const adjustments = read.flatMap(([, some]) => some);
  return { timeline: effectiveEvents(events, adjustments), adjustments };
}

/** A quarter at most, the period Dimona and the presumption of art. 25 use. */
export const FLEXI_RECORD_DAYS = 92;

export interface FlexiSession {
  readonly date: LocalDate;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly breakMs: number;
  /** Whether the start or the end was added by a reviewer afterwards. */
  readonly corrected: boolean;
}

export interface FlexiRecords {
  readonly workerId: string;
  /** Only of weeks that are approved now. */
  readonly sessions: readonly FlexiSession[];
  /** Sessions in the period whose week is not approved yet, which are left out. */
  readonly notApproved: number;
}

export interface FlexiRecordDeps extends ContractDeps<FlexiJob>, WorkerTimeDeps {}

/** Start and stop of each approved session of one flexi-job, for the payroll office. */
export async function readFlexiRecords(
  deps: FlexiRecordDeps,
  actor: Actor | null,
  id: string,
  query: { readonly from: string | null; readonly to: string | null },
): Promise<Result<FlexiRecords>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).flexiJobs)
    return fail({ kind: 'conflict', reason: 'choice-off' });
  const { from, to } = query;
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
  if (to >= addDays(from, FLEXI_RECORD_DAYS))
    return fail({ kind: 'invalid', field: 'to', reason: 'too-long' });
  const job = await deps.records.get(id);
  const engagement = job === null ? null : await deps.store.getEngagement(job.engagementId);
  if (job === null || engagement === null) return fail({ kind: 'not-found' });
  const { workerId } = job;
  const timeZone = await deps.companyTimeZone();
  const [{ timeline, adjustments }, weeks] = await Promise.all([
    timelineOf(deps, workerId, from, to, timeZone),
    deps.timesheets.approvedWeeks([workerId], weekStart(from), weekStart(to)),
  ]);
  const added = new Set(
    adjustments
      .filter((adjustment) => adjustment.kind === 'add')
      .map((adjustment) => adjustment.occurredAt),
  );
  const approved = new Set(weeks.map((week) => week.weekStart));
  const all = sessions(timeline, new Date(deps.clock.now()).toISOString())
    .map((session) => ({
      ...session,
      date: localDateIn(new Date(session.startedAt), timeZone),
    }))
    // Only this job's own days: the same person may have worked here as something else before.
    .filter(
      ({ date }) =>
        date >= from &&
        date <= to &&
        date >= engagement.startsOn &&
        date <= (engagement.endsOn ?? date),
    );
  const kept = all.filter((session) => approved.has(weekStart(session.date)));
  return ok({
    workerId,
    sessions: kept.map((session) => ({
      date: session.date,
      startedAt: session.startedAt,
      endedAt: session.endedAt,
      breakMs: session.breakMs,
      corrected:
        added.has(session.startedAt) || (session.endedAt !== null && added.has(session.endedAt)),
    })),
    notApproved: all.length - kept.length,
  });
}

export interface StudentHoursDeps extends ContractDeps<StudentContract>, WorkerTimeDeps {
  readonly planning: Pick<PlanningStore, 'shiftsBetween'>;
}

/** One student's declared, approved and planned hours in the quarters of a year. */
export async function readStudentHours(
  deps: StudentHoursDeps,
  actor: Actor | null,
  id: string,
  rawYear: string | null,
): Promise<Result<{ readonly year: number; readonly quarters: readonly QuarterHours[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).studentContracts)
    return fail({ kind: 'conflict', reason: 'choice-off' });
  const day = await today(deps);
  const year = rawYear === null ? Number(day.slice(0, 4)) : Number(rawYear);
  if (!Number.isInteger(year) || year < 2000 || year > 2099)
    return fail({ kind: 'invalid', field: 'year', reason: 'range' });
  const contract = await deps.records.get(id);
  if (contract === null) return fail({ kind: 'not-found' });
  // At most four quarters, so the calls to the database stay few.
  const declared = contract.declared.filter((line) => line.quarter.startsWith(`${year}-`));
  const [firstLine, lastLine] = [declared[0], declared.at(-1)];
  if (firstLine === undefined || lastLine === undefined) return ok({ year, quarters: [] });
  const timeZone = await deps.companyTimeZone();
  const from = addDays(quarterRange(firstLine.quarter).from, -1);
  const to = quarterRange(lastLine.quarter).to;
  const [shifts, weeks] = await Promise.all([
    deps.planning.shiftsBetween(from, to),
    deps.timesheets.approvedWeeks([contract.workerId], weekStart(from), weekStart(to)),
  ]);
  const own = shifts.filter((shift) => shift.workerId === contract.workerId);
  const approved = new Set(weeks.map((week) => week.weekStart));
  const quarters = await Promise.all(
    declared.map(async (line) => {
      const range = quarterRange(line.quarter);
      const { timeline } = await timelineOf(
        deps,
        contract.workerId,
        range.from,
        range.to,
        timeZone,
      );
      return studentHours([line], timeline, own, approved, timeZone, day);
    }),
  );
  return ok({ year, quarters: quarters.flat() });
}

/** The longest stretch of the plan one request reads. */
export const PLAN_DAYS_MAX = 62;

export interface StudentPlanDeps extends ContractDeps<StudentContract> {
  readonly planning: Pick<PlanningStore, 'absencesBetween'>;
  readonly notices: Pick<EconomicNoticeStore, 'between'>;
  readonly safety: Pick<SafetyStore, 'listForWorkers'>;
}

export interface StudentPlan {
  readonly enabled: boolean;
  readonly students: readonly (Omit<StudentContract, 'declared'> &
    Pick<ContractEngagement, 'startsOn' | 'endsOn' | 'firstDay'>)[];
  /** The students' basic safety trainings: days only. */
  readonly basicSafety: readonly {
    readonly workerId: string;
    readonly obtainedOn: LocalDate;
    readonly validUntil: LocalDate | null;
  }[];
  /** Days of economic unemployment recorded or announced, up to the week after the range. */
  readonly unemploymentDays: readonly LocalDate[];
}

/** What the notes beside the plan need about students. */
export async function readStudentPlan(
  deps: StudentPlanDeps,
  actor: Actor | null,
  query: { readonly from: string | null; readonly to: string | null },
): Promise<Result<StudentPlan>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { from, to } = query;
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from) return fail({ kind: 'invalid', field: 'to', reason: 'date' });
  if (to >= addDays(from, PLAN_DAYS_MAX))
    return fail({ kind: 'invalid', field: 'to', reason: 'too-long' });
  const none = { students: [], basicSafety: [], unemploymentDays: [] };
  if (!(await currentChoices(deps.choices)).studentContracts)
    return ok({ enabled: false, ...none });
  const records = await deps.records.list();
  if (records.length === 0) return ok({ enabled: true, ...none });
  const engagements = new Map((await engagementsOf(deps)).map((one) => [one.id, one]));
  const students = records.flatMap(
    ({ workerId, engagementId, contractSignedOn, chairLetterOn, riskTalkOn }) => {
      const engagement = engagements.get(engagementId);
      if (engagement === undefined || !inForce(engagement, from, to)) return [];
      const { startsOn, endsOn, firstDay } = engagement;
      const facts = { workerId, engagementId, contractSignedOn, chairLetterOn, riskTalkOn };
      return [{ ...facts, startsOn, endsOn, firstDay }];
    },
  );
  if (students.length === 0) return ok({ enabled: true, ...none });
  // The Monday of the first week to the Sunday of the week after the last one.
  const [first, last] = [weekStart(from), addDays(weekStart(to), 13)];
  const [absences, notices, qualifications] = await Promise.all([
    deps.planning.absencesBetween(first, last),
    deps.notices.between(first, last),
    deps.safety.listForWorkers([...new Set(students.map((student) => student.workerId))]),
  ]);
  const days = new Set(
    absences
      .filter((absence) => absence.kind === 'economic-unemployment')
      .map((absence) => absence.date),
  );
  for (const notice of notices)
    for (
      let day = notice.firstDay > first ? notice.firstDay : first;
      day <= notice.lastDay && day <= last;
      day = addDays(day, 1)
    )
      days.add(day);
  return ok({
    enabled: true,
    students,
    basicSafety: qualifications
      .filter((record) => record.kind === 'basic-safety')
      .map(({ workerId, obtainedOn, validUntil }) => ({ workerId, obtainedOn, validUntil })),
    unemploymentDays: [...days].sort(),
  });
}

/** What the Overview needs about requests still to answer: no person. */
export type DueRequest = Pick<WorkerRequest, 'kind' | 'madeOn' | 'size' | 'adviserConfirmed'>;

export async function dueRequests(
  deps: OfficeRecordDeps<WorkerRequest>,
  actor: Actor | null,
): Promise<Result<readonly DueRequest[]>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).workerRequests) return ok([]);
  return ok(
    (await deps.records.list())
      .filter(requestOpen)
      .map(({ kind, madeOn, size, adviserConfirmed }) => ({
        kind,
        madeOn,
        size,
        adviserConfirmed,
      })),
  );
}
