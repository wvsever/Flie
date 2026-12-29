/**
 * Hours with a supplement and own tools per worker (BC35, ADR 0118). Administrators record them,
 * each kind only while the company has switched it on, each change with an audit event. While a
 * kind is off, none is taken, changed or returned; what is stored stays, and the person's export,
 * erasure and retention still cover it. Supervisors are refused here; what they record from the site is
 * in site-supplement-hours.ts. A worker reads their own hours once the company shows them.
 */
import type { CompanyChoiceValues } from '../domain/company-choices';
import { localDateIn, monthBefore, type LocalDate } from '../domain/dates';
import {
  readOwnTools,
  readSupplementHours,
  sameOwnTools,
  sameSupplementHours,
  supplementGroup,
  type OwnTools,
  type SupplementHours,
} from '../domain/pay-records';
import { hasPermission } from '../domain/roles';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { SiteStore } from './site-ports';
import { approvedSessions } from './team-work';
import type { TimeDeps } from './time';
import type { TimesheetStore } from './time-ports';

type Added = 'added' | 'duplicate' | 'taken';

export interface HoursFromSite {
  readonly id: string;
  readonly by: string;
}

export interface PayRecordStore {
  /** The hours of one month (YYYY-MM), by date and worker. */
  hours(month: string): Promise<SupplementHours[]>;
  /** Everybody's hours from one day to another, both included. */
  hoursBetween(from: LocalDate, to: LocalDate): Promise<SupplementHours[]>;
  /** One worker's hours from a day on, newest first. */
  hoursOf(workerId: string, from: LocalDate): Promise<SupplementHours[]>;
  getHours(id: string): Promise<SupplementHours | null>;
  /**
   * 'duplicate' when the id exists, 'taken' when the worker already has a total for that day and
   * kind. Writes the value and its audit event together.
   */
  addHours(
    value: SupplementHours,
    actorId: string,
    at: string,
    how?: 'add' | 'reported',
  ): Promise<Added>;
  /** Which hours of a month a supervisor recorded from the site, and who, from the audit. */
  hoursFromSite(month: string): Promise<HoursFromSite[]>;
  tools(): Promise<OwnTools[]>;
  getTools(id: string): Promise<OwnTools | null>;
  /** 'taken' when the worker already has a value from that day. */
  addTools(value: OwnTools, actorId: string, at: string): Promise<Added>;
  /** False when there was nothing to remove. */
  removeHours(id: string, actorId: string, at: string): Promise<boolean>;
  removeTools(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface PayRecordDeps extends Pick<TimeDeps, 'time' | 'clock' | 'companyTimeZone'> {
  readonly records: PayRecordStore;
  readonly store: Pick<SiteStore, 'getWorker' | 'findWorkerByUser'>;
  readonly timesheets: Pick<TimesheetStore, 'approvedWeeks'>;
  readonly choices: CompanyChoicesStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const choiceOff = fail({ kind: 'conflict', reason: 'choice-off' });

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** Whether the company records this kind of work: shifts and special work are two choices. */
export const takes = (
  choices: Pick<CompanyChoiceValues, 'payShiftHours' | 'paySpecialWork'>,
  supplement: string,
): boolean =>
  supplementGroup(supplement) === 'hours' ? choices.payShiftHours : choices.paySpecialWork;

const nowIso = (deps: PayRecordDeps): string => new Date(deps.clock.now()).toISOString();

async function knownWorker(deps: PayRecordDeps, workerId: string): Promise<boolean> {
  const worker = await deps.store.getWorker(workerId);
  return worker !== null && !worker.erased;
}

export interface SupplementMonth {
  readonly month: string;
  readonly specialWork: boolean;
  readonly shiftHours: boolean;
  readonly hours: readonly SupplementHours[];
  /** The approved time that started on each listed worker's day; a day without any is left out. */
  readonly approved: readonly ApprovedDay[];
  /** Which of the hours a supervisor recorded, and who. */
  readonly fromSite: readonly HoursFromSite[];
}

export interface ApprovedDay {
  readonly workerId: string;
  readonly date: LocalDate;
  readonly minutes: number;
}

/** Only for the days with a supplement, so the page can compare the two. */
async function approvedDays(
  deps: PayRecordDeps,
  hours: readonly SupplementHours[],
): Promise<ApprovedDay[]> {
  const dates = hours.map(({ date }) => date).sort();
  const [first, last] = [dates[0], dates.at(-1)];
  if (first === undefined || last === undefined) return [];
  const { approved } = await approvedSessions(deps, first, last);
  const wanted = new Set(hours.map(({ workerId, date }) => `${workerId} ${date}`));
  const days = new Map<string, ApprovedDay>();
  for (const { workerId, date, minutes } of approved) {
    const key = `${workerId} ${date}`;
    if (!wanted.has(key)) continue;
    days.set(key, { workerId, date, minutes: (days.get(key)?.minutes ?? 0) + minutes });
  }
  return [...days.values()];
}

const listed = (
  lines: readonly HoursFromSite[],
  hours: readonly SupplementHours[],
): HoursFromSite[] => {
  const shown = new Set(hours.map(({ id }) => id));
  return lines.filter(({ id }) => shown.has(id));
};

export async function listSupplementHours(
  deps: PayRecordDeps,
  actor: Actor | null,
  month: string | null,
): Promise<Result<SupplementMonth>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (month === null || !MONTH.test(month))
    return fail({ kind: 'invalid', field: 'month', reason: 'month' });
  const choices = await currentChoices(deps.choices);
  const { paySpecialWork: specialWork, payShiftHours: shiftHours } = choices;
  const all = specialWork || shiftHours ? await deps.records.hours(month) : [];
  const hours = all.filter((one) => takes(choices, one.supplement));
  return ok({
    month,
    specialWork,
    shiftHours,
    hours,
    approved: await approvedDays(deps, hours),
    fromSite: hours.length === 0 ? [] : listed(await deps.records.hoursFromSite(month), hours),
  });
}

export interface MySupplementHours {
  readonly enabled: boolean;
  readonly hours: readonly Omit<SupplementHours, 'id' | 'workerId'>[];
}

/**
 * The signed-in worker's own hours of this month and the one before, last day first, once the
 * company shows them (ADR 0118 amendment of 26 December 2026). A kind the company no longer records
 * is left out, as on the office's page.
 */
export async function mySupplementHours(
  deps: PayRecordDeps,
  actor: Actor | null,
): Promise<Result<MySupplementHours>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const [choices, worker, timeZone] = await Promise.all([
    currentChoices(deps.choices),
    deps.store.findWorkerByUser(actor.userId),
    deps.companyTimeZone(),
  ]);
  if (!choices.workerOwnSupplements || worker === null) return ok({ enabled: false, hours: [] });
  const from = monthBefore(localDateIn(new Date(deps.clock.now()), timeZone));
  const hours = await deps.records.hoursOf(worker.id, from);
  return ok({
    enabled: true,
    hours: hours
      .filter((one) => takes(choices, one.supplement))
      .map(({ date, supplement, caseNo, minutes }) => ({ date, supplement, caseNo, minutes })),
  });
}

/** Adds one total. The browser chooses the id, so a repeated request returns the same one. */
export async function addSupplementHours(
  deps: PayRecordDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ hours: SupplementHours; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readSupplementHours(input);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const value = read.value;
  if (!takes(await currentChoices(deps.choices), value.supplement)) return choiceOff;
  const existing = await deps.records.getHours(value.id);
  if (existing !== null)
    return sameSupplementHours(existing, value)
      ? ok({ hours: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (!(await knownWorker(deps, value.workerId)))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  // Only time the work really took counts: a day that has not come yet has none.
  const at = nowIso(deps);
  if (value.date > localDateIn(new Date(at), await deps.companyTimeZone()))
    return fail({ kind: 'invalid', field: 'date', reason: 'future' });
  const added = await deps.records.addHours(value, allowed.value.userId, at);
  if (added === 'taken') return fail({ kind: 'conflict', reason: 'kind-taken' });
  if (added === 'duplicate') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ hours: value, replayed: false });
}

/** Removes a total; to correct one, remove it and add the right one. */
export async function removeSupplementHours(
  deps: PayRecordDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const stored = UUID.test(id) ? await deps.records.getHours(id) : null;
  if (stored === null) return fail({ kind: 'not-found' });
  if (!takes(await currentChoices(deps.choices), stored.supplement)) return choiceOff;
  return (await deps.records.removeHours(id, allowed.value.userId, nowIso(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}

export async function listOwnTools(
  deps: PayRecordDeps,
  actor: Actor | null,
): Promise<Result<{ enabled: boolean; tools: OwnTools[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const enabled = (await currentChoices(deps.choices)).payOwnTools;
  return ok({ enabled, tools: enabled ? await deps.records.tools() : [] });
}

export async function addOwnTools(
  deps: PayRecordDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ tools: OwnTools; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readOwnTools(input);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  if (!(await currentChoices(deps.choices)).payOwnTools) return choiceOff;
  const value = read.value;
  const existing = await deps.records.getTools(value.id);
  if (existing !== null)
    return sameOwnTools(existing, value)
      ? ok({ tools: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (!(await knownWorker(deps, value.workerId)))
    return fail({ kind: 'invalid', field: 'workerId', reason: 'unknown' });
  const added = await deps.records.addTools(value, allowed.value.userId, nowIso(deps));
  if (added === 'taken') return fail({ kind: 'conflict', reason: 'date-taken' });
  if (added === 'duplicate') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return ok({ tools: value, replayed: false });
}

export async function removeOwnTools(
  deps: PayRecordDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).payOwnTools) return choiceOff;
  return UUID.test(id) && (await deps.records.removeTools(id, allowed.value.userId, nowIso(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
