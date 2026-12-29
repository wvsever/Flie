/**
 * The month's team work on site (BC51, ADR 0125), as a company choice that is off by default.
 * Administrators read the sessions of approved weeks, per worker and site, and say per day who
 * worked together and on which task. The browser suggests the overlaps, adds up the confirmed
 * hours and builds the list. Supervisors and workers are refused. Flie decides no exemption and
 * stores no pay, tax or amount.
 */
import { localDateIn, type LocalDate } from '../domain/dates';
import { hasPermission } from '../domain/roles';
import { readTeamWorkDay, sameTeamWorkDay, type TeamWorkDay } from '../domain/team-work';
import { addDays, weekStart } from '../domain/timesheets';
import type { WorkerSession } from '../domain/site-diary';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import { sessionsAround } from './site-diary';
import type { SiteStore } from './site-ports';
import type { TimesheetStore } from './time-ports';
import type { TimeDeps } from './time';

export interface TeamWorkEntry extends TeamWorkDay {
  readonly confirmedAt: string;
  readonly confirmedByName: string;
}

/** Who employed a worker over some days: the company itself, an agency or another company. */
export interface TeamEmployment {
  readonly workerId: string;
  readonly workerName: string;
  readonly employer: 'own' | 'agency' | 'other' | null;
  /** The agency, for the statement it needs for its own claim; null for everyone else. */
  readonly agency: { readonly id: string; readonly name: string } | null;
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
}

/** What the company recorded about a site's declaration of works. */
export interface TeamSite {
  readonly worksiteId: string;
  readonly label: string;
  readonly declarations: readonly {
    readonly reference: string;
    readonly startsOn: LocalDate;
    readonly endsOn: LocalDate | null;
  }[];
  /** Why the company's own contract on the site's project needs no declaration, as recorded. */
  readonly notRequired: readonly string[];
}

export interface TeamWorkStore {
  between(from: LocalDate, to: LocalDate): Promise<TeamWorkEntry[]>;
  get(id: string): Promise<TeamWorkEntry | null>;
  /** Engagements touching the range; a worker without one appears once, with a null employer. */
  people(workerIds: readonly string[], from: LocalDate, to: LocalDate): Promise<TeamEmployment[]>;
  sites(ids: readonly string[], from: LocalDate, to: LocalDate): Promise<TeamSite[]>;
  /** Writes the day, its members and an audit event together. */
  add(value: TeamWorkDay, actorId: string, at: string): Promise<'added' | 'duplicate'>;
  /** False when there was nothing to remove. */
  remove(id: string, actorId: string, at: string): Promise<boolean>;
}

export interface TeamWorkDeps extends Pick<TimeDeps, 'time' | 'clock' | 'companyTimeZone'> {
  readonly teamWork: TeamWorkStore;
  readonly timesheets: Pick<TimesheetStore, 'approvedWeeks'>;
  readonly store: Pick<SiteStore, 'getWorksite'>;
  readonly choices: CompanyChoicesStore;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'workers:manage') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** A session of an approved week, on the local day it started. */
export interface TeamSession {
  readonly workerId: string;
  readonly date: LocalDate;
  /** Null while the session has no site. */
  readonly worksiteId: string | null;
  readonly startedAt: string;
  readonly endedAt: string;
  readonly minutes: number;
}

const minutesOf = (session: Pick<WorkerSession, 'workedMs'>): number =>
  Math.floor(session.workedMs / 60_000);

/** The sessions that started in the range, split by whether their week is approved now. */
export async function approvedSessions(
  deps: Pick<TeamWorkDeps, 'time' | 'clock' | 'companyTimeZone' | 'timesheets'>,
  from: LocalDate,
  to: LocalDate,
): Promise<{
  approved: TeamSession[];
  waiting: ReadonlyMap<string, number>;
  /** The days those waiting sessions started, one entry per session. */
  waitingDays: { readonly workerId: string; readonly date: LocalDate }[];
}> {
  const [timeZone, around] = await Promise.all([
    deps.companyTimeZone(),
    sessionsAround(deps, from, to),
  ]);
  const inside = around.sessions.filter(
    (session) => session.startedAt >= around.from && session.startedAt < around.to,
  );
  const workers = [...new Set(inside.map((session) => session.workerId))];
  const weeks = new Set(
    (workers.length === 0
      ? []
      : await deps.timesheets.approvedWeeks(workers, weekStart(from), weekStart(to))
    ).map((week) => `${week.workerId} ${week.weekStart}`),
  );
  const approved: TeamSession[] = [];
  const waiting = new Map<string, number>();
  const waitingDays: { workerId: string; date: LocalDate }[] = [];
  for (const session of inside) {
    const { workerId, worksiteId, startedAt, endedAt } = session;
    const date = localDateIn(new Date(startedAt), timeZone);
    const minutes = minutesOf(session);
    if (endedAt !== null && weeks.has(`${workerId} ${weekStart(date)}`))
      approved.push({ workerId, date, worksiteId, startedAt, endedAt, minutes });
    else {
      waiting.set(workerId, (waiting.get(workerId) ?? 0) + minutes);
      waitingDays.push({ workerId, date });
    }
  }
  approved.sort(
    (a, b) => a.startedAt.localeCompare(b.startedAt) || a.workerId.localeCompare(b.workerId),
  );
  return { approved, waiting, waitingDays };
}

export interface TeamWorkMonth {
  readonly month: string;
  /** False when the company has not switched the list on; nothing else is read then. */
  readonly enabled: boolean;
  readonly timeZone: string;
  readonly sessions: readonly TeamSession[];
  readonly people: readonly TeamEmployment[];
  readonly days: readonly TeamWorkEntry[];
  readonly sites: readonly TeamSite[];
  /** Minutes of weeks that are not approved, which the list leaves out. */
  readonly waiting: readonly { readonly workerId: string; readonly minutes: number }[];
}

export async function readTeamWork(
  deps: TeamWorkDeps,
  actor: Actor | null,
  month: string | null,
): Promise<Result<TeamWorkMonth>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (month === null || !MONTH.test(month))
    return fail({ kind: 'invalid', field: 'month', reason: 'month' });
  const timeZone = await deps.companyTimeZone();
  const none = { sessions: [], people: [], days: [], sites: [], waiting: [] };
  if (!(await currentChoices(deps.choices)).teamWork)
    return ok({ month, enabled: false, timeZone, ...none });
  const from = `${month}-01`;
  // The 28th plus four days is always in the next month.
  const to = addDays(`${addDays(`${month}-28`, 4).slice(0, 7)}-01`, -1);
  const [{ approved, waiting }, days] = await Promise.all([
    approvedSessions(deps, from, to),
    deps.teamWork.between(from, to),
  ]);
  const workerIds = [
    ...new Set([
      ...approved.map((session) => session.workerId),
      ...waiting.keys(),
      ...days.flatMap((day) => day.members.map((member) => member.workerId)),
    ]),
  ];
  const siteIds = [
    ...new Set([
      ...approved.flatMap((session) => (session.worksiteId === null ? [] : [session.worksiteId])),
      ...days.map((day) => day.worksiteId),
    ]),
  ];
  const [people, sites] = await Promise.all([
    deps.teamWork.people(workerIds, from, to),
    deps.teamWork.sites(siteIds, from, to),
  ]);
  return ok({
    month,
    enabled: true,
    timeZone,
    sessions: approved,
    people,
    days,
    sites,
    waiting: [...waiting].map(([workerId, minutes]) => ({ workerId, minutes })),
  });
}

/**
 * Records what the office says about one team on one day. The browser chooses the id, so a repeated
 * request returns the same one. Every member needs approved time at the site that day, and the
 * minutes confirmed over all teams never pass it.
 */
export async function addTeamWork(
  deps: TeamWorkDeps,
  actor: Actor | null,
  input: unknown,
): Promise<Result<{ day: TeamWorkEntry; replayed: boolean }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const read = readTeamWorkDay(input);
  if (!read.ok) return fail({ kind: 'invalid', ...read.problem });
  const value = read.value;
  const existing = await deps.teamWork.get(value.id);
  if (existing !== null)
    return sameTeamWorkDay(existing, value)
      ? ok({ day: existing, replayed: true })
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  if (!(await currentChoices(deps.choices)).teamWork)
    return fail({ kind: 'conflict', reason: 'choice-off' });
  if ((await deps.store.getWorksite(value.worksiteId)) === null)
    return fail({ kind: 'invalid', field: 'worksiteId', reason: 'unknown' });
  const [{ approved, waiting }, recorded] = await Promise.all([
    approvedSessions(deps, value.date, value.date),
    deps.teamWork.between(value.date, value.date),
  ]);
  for (const member of value.members) {
    const worked = approved
      .filter((s) => s.workerId === member.workerId && s.worksiteId === value.worksiteId)
      .reduce((sum, session) => sum + session.minutes, 0);
    if (worked === 0)
      return waiting.has(member.workerId)
        ? fail({ kind: 'conflict', reason: 'week-not-approved' })
        : fail({ kind: 'invalid', field: 'members', reason: 'no-time' });
    const elsewhere = recorded
      .filter((day) => day.worksiteId === value.worksiteId && day.outcome === 'team')
      .flatMap((day) => day.members)
      .filter((other) => other.workerId === member.workerId)
      .reduce((sum, other) => sum + other.minutes, 0);
    if (member.minutes + (value.outcome === 'team' ? elsewhere : 0) > worked)
      return fail({ kind: 'invalid', field: 'members', reason: 'more-than-worked' });
  }
  const at = new Date(deps.clock.now()).toISOString();
  if ((await deps.teamWork.add(value, allowed.value.userId, at)) === 'duplicate')
    return fail({ kind: 'conflict', reason: 'mutation-reused' });
  const stored = await deps.teamWork.get(value.id);
  return stored === null ? fail({ kind: 'not-found' }) : ok({ day: stored, replayed: false });
}

/** Removes a confirmation; to correct one, remove it and add the right one. */
export async function removeTeamWork(
  deps: TeamWorkDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const at = new Date(deps.clock.now()).toISOString();
  return UUID.test(id) && (await deps.teamWork.remove(id, allowed.value.userId, at))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
