/**
 * The days each worker worked in a month, for counting meal vouchers (BC35, ADR 0118 amendment).
 * Royal decree of 28 November 1969, art. 19bis, § 2, 2°: as many vouchers as days on which the
 * worker really worked. A session counts on the local day it started, so two sessions on one day
 * are one day. Administrators only; nothing is stored, and Flie gives no amount.
 */
import type { LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { addDays } from '../domain/timesheets';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { approvedSessions, type TeamEmployment, type TeamWorkDeps } from './team-work';

export interface WorkedDaysDeps extends Pick<
  TeamWorkDeps,
  'time' | 'clock' | 'companyTimeZone' | 'timesheets'
> {
  readonly teamWork: Pick<TeamWorkDeps['teamWork'], 'people'>;
}

export interface WorkedDay {
  readonly workerId: string;
  readonly date: LocalDate;
  /** Minutes in approved weeks; 0 while the day still waits. */
  readonly minutes: number;
  /** True while a session of the day runs or its week is not approved. */
  readonly waiting: boolean;
}

export interface WorkedDays {
  readonly month: string;
  readonly days: readonly WorkedDay[];
  readonly people: readonly TeamEmployment[];
}

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

export async function readWorkedDays(
  deps: WorkedDaysDeps,
  actor: Actor | null,
  month: string | null,
): Promise<Result<WorkedDays>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (!hasPermission(actor.role, 'workers:manage')) return fail({ kind: 'forbidden' });
  if (month === null || !MONTH.test(month))
    return fail({ kind: 'invalid', field: 'month', reason: 'month' });
  const from = `${month}-01`;
  // The 28th plus four days is always in the next month.
  const to = addDays(`${addDays(`${month}-28`, 4).slice(0, 7)}-01`, -1);
  const { approved, waitingDays } = await approvedSessions(deps, from, to);
  const days = new Map<string, WorkedDay>();
  for (const { workerId, date, minutes } of approved) {
    const key = `${workerId} ${date}`;
    const before = days.get(key)?.minutes ?? 0;
    days.set(key, { workerId, date, minutes: before + minutes, waiting: false });
  }
  for (const { workerId, date } of waitingDays) {
    const key = `${workerId} ${date}`;
    days.set(key, { workerId, date, minutes: days.get(key)?.minutes ?? 0, waiting: true });
  }
  // A start and stop within the same minute is no day of work.
  const worked = [...days.values()].filter((day) => day.waiting || day.minutes > 0);
  worked.sort((a, b) => a.date.localeCompare(b.date) || a.workerId.localeCompare(b.workerId));
  const workerIds = [...new Set(worked.map((day) => day.workerId))];
  return ok({ month, days: worked, people: await deps.teamWork.people(workerIds, from, to) });
}
