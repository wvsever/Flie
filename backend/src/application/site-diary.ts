/**
 * The site diary (BC7 first slice, ADR 0051).
 *
 * Who: an administrator reads and writes every site's diary; a supervisor the diary of a site
 * they supervise on the diary's day. Workers are forbidden; anyone else, and any other site,
 * gets not-found, so other ids reveal nothing. Derived from the session's role and assignments,
 * never from the request body.
 *
 * What: the server returns the stored entry (weather, note, cold and heat measures) and the day's time sessions at
 * the site with each worker's name and employer. The browser adds work orders, photos and snags
 * from their own routes and words what was not recorded. Nothing here blocks other work.
 */
import {
  isActiveOn,
  isLocalDate,
  localDateIn,
  startOfLocalDay,
  type LocalDate,
} from '../domain/dates';
import { hasPermission } from '../domain/roles';
import {
  isDiaryDay,
  isEmptyDiary,
  isWritableDay,
  readDiaryContent,
  sameDiaryContent,
  sessionsAtSite,
  NO_MEASURES,
  type DayMeasures,
  type DiaryWeather,
  type WorkerSession,
} from '../domain/site-diary';
import {
  effectiveEvents,
  sessions as toSessions,
  type Adjustment,
  type TimeEvent,
} from '../domain/time';
import { addDays } from '../domain/timesheets';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { fail, ok, type Result } from './result';
import type {
  DiaryEntry,
  DiaryMaterial,
  DiaryMessage,
  DiaryPlanned,
  SiteDiaryStore,
} from './site-diary-ports';
import { today } from './sites';
import type { TimeDeps } from './time';

export interface SiteDiaryDeps extends TimeDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly siteDiary: SiteDiaryStore;
}

/** The entry as the API returns it. */
export interface DiaryEntryJson extends DayMeasures {
  readonly weather: DiaryWeather | null;
  readonly note: string;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

/** One time session at the site on the day, for the browser to add up. */
export interface DiarySession {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly workedMs: number;
  readonly breakMs: number;
}

export interface DiaryDay {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly entry: DiaryEntryJson | null;
  readonly sessions: readonly DiarySession[];
  /** Material booked that day on the site's work orders, whatever day they were planned for. */
  readonly materials: readonly DiaryMaterial[];
  /** Who was planned here in the last plan published for the day; null when none is kept. */
  readonly planned: readonly DiaryPlanned[] | null;
  /** Messages for the crew of the day; how many confirmed, never who. */
  readonly messages: readonly DiaryMessage[];
  /** Whether the caller may still write this day's entry: the site is active and the day recent. */
  readonly canWrite: boolean;
  /** Whether the company offers the cold and heat tick list (BC37); shapes the page only. */
  readonly temperatureList: boolean;
}

export interface DiaryWriteOutcome {
  readonly entry: DiaryEntryJson;
  /** True when the stored entry already said this; nothing changed. */
  readonly replayed: boolean;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

const entryJson = (entry: DiaryEntry): DiaryEntryJson => ({
  weather: entry.weather,
  note: entry.note,
  dayMark: entry.dayMark,
  measures: entry.measures,
  version: entry.version,
  updatedByName: entry.updatedByName,
  updatedAt: entry.updatedAt,
});

interface Scope {
  readonly actor: Actor;
  readonly today: LocalDate;
  readonly siteLabel: string;
  readonly siteActive: boolean;
}

/**
 * Whether the actor may read and write a site's diary for a day: an administrator for every
 * site, a supervisor for a site they supervise on that day. The day is checked first, so a
 * refused day says nothing about the site.
 */
async function diaryScope(
  deps: SiteDiaryDeps,
  actor: Actor | null,
  worksiteId: string,
  date: unknown,
): Promise<Result<Scope & { readonly date: LocalDate }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  const now = await today(deps);
  if (!isDiaryDay(date, now))
    return fail({ kind: 'invalid', field: 'date', reason: 'not-after-today' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });
  if (!admin) {
    const supervised = await deps.store.worksiteIdsForUser(actor.userId, date, 'supervisor');
    if (!supervised.includes(worksiteId)) return fail({ kind: 'not-found' });
  }
  return ok({
    actor,
    today: now,
    date,
    siteLabel: site.label,
    siteActive: site.state === 'active',
  });
}

function group<T extends { readonly workerId: string }>(items: readonly T[]): Map<string, T[]> {
  const byWorker = new Map<string, T[]>();
  for (const item of items) {
    const list = byWorker.get(item.workerId);
    if (list === undefined) byWorker.set(item.workerId, [item]);
    else list.push(item);
  }
  return byWorker;
}

/**
 * Every worker's sessions around the days `first` to `last`, from their effective timelines, with
 * the site of each session's start or the site linked to it later; and the instants those days
 * begin and end. Three D1 calls, however large the crew.
 */
export async function sessionsAround(
  deps: Pick<TimeDeps, 'time' | 'clock' | 'companyTimeZone'>,
  first: LocalDate,
  last: LocalDate,
): Promise<{
  readonly sessions: readonly WorkerSession[];
  readonly from: string;
  readonly to: string;
}> {
  const timeZone = await deps.companyTimeZone();
  const from = startOfLocalDay(first, timeZone);
  const to = startOfLocalDay(addDays(last, 1), timeZone);
  // A day of margin either side, so a session crossing midnight is complete.
  const readFrom = new Date(Date.parse(from) - 86_400_000).toISOString();
  const readTo = new Date(Date.parse(to) + 86_400_000).toISOString();
  const [allEvents, allAdjustments] = await Promise.all([
    deps.time.eventsBetweenForAll(readFrom, readTo),
    deps.time.adjustmentsBetweenForAll(readFrom, readTo),
  ]);
  const events = group<TimeEvent>(allEvents);
  const adjustments = group<Adjustment>(allAdjustments);
  const effective = new Map(
    [...new Set([...events.keys(), ...adjustments.keys()])].map((workerId) => [
      workerId,
      effectiveEvents(events.get(workerId) ?? [], adjustments.get(workerId) ?? []),
    ]),
  );
  const startIds = [...effective.values()]
    .flat()
    .filter((event) => event.type === 'start' && event.worksiteId === null)
    .map((event) => event.id);
  const links = new Map(
    (startIds.length === 0 ? [] : await deps.time.siteLinksFor(startIds)).map((link) => [
      link.eventId,
      link.worksiteId,
    ]),
  );
  const now = new Date(deps.clock.now()).toISOString();
  const sessions: WorkerSession[] = [...effective.entries()].flatMap(([workerId, list]) =>
    toSessions(list, now).map((session) => ({
      ...session,
      workerId,
      worksiteId: session.worksiteId ?? links.get(session.startEventId) ?? null,
    })),
  );
  return { sessions, from, to };
}

/**
 * The sessions at the site from `first` to `last`, both included, as the weekly review counts
 * them: a session belongs to the local day it started.
 */
export async function siteSessionsBetween(
  deps: Pick<TimeDeps, 'time' | 'clock' | 'companyTimeZone'>,
  worksiteId: string,
  first: LocalDate,
  last: LocalDate,
): Promise<WorkerSession[]> {
  const { sessions, from, to } = await sessionsAround(deps, first, last);
  return sessionsAtSite(sessions, worksiteId, from, to);
}

/** A site's diary for a day: the stored entry and the day's time sessions at the site. */
export async function readDiaryDay(
  deps: SiteDiaryDeps,
  actor: Actor | null,
  worksiteId: string,
  date: unknown,
): Promise<Result<DiaryDay>> {
  const scope = await diaryScope(deps, actor, worksiteId, date);
  if (!scope.ok) return scope;
  const day = scope.value.date;
  const timeZone = await deps.companyTimeZone();
  const [entry, sessions, choices, materials, planned, messages] = await Promise.all([
    deps.siteDiary.get(worksiteId, day),
    siteSessionsBetween(deps, worksiteId, day, day),
    currentChoices(deps.choices),
    deps.siteDiary.materials(
      worksiteId,
      startOfLocalDay(day, timeZone),
      startOfLocalDay(addDays(day, 1), timeZone),
    ),
    deps.siteDiary.planned(worksiteId, day),
    deps.siteDiary.messages(worksiteId, day),
  ]);
  const people = new Map(
    (await deps.siteDiary.people([...new Set(sessions.map((s) => s.workerId))], day)).map((p) => [
      p.workerId,
      p,
    ]),
  );
  return ok({
    worksiteId,
    siteLabel: scope.value.siteLabel,
    date: day,
    entry: entry === null ? null : entryJson(entry),
    sessions: sessions.map((session) => ({
      workerId: session.workerId,
      workerName: people.get(session.workerId)?.workerName ?? '',
      employerName: people.get(session.workerId)?.employerName ?? null,
      startedAt: session.startedAt,
      endedAt: session.endedAt,
      workedMs: session.workedMs,
      breakMs: session.breakMs,
    })),
    materials,
    planned,
    messages,
    canWrite: scope.value.siteActive && isWritableDay(day, scope.value.today),
    temperatureList: choices.diaryTemperature,
  });
}

/** The most days one reading of the diary covers. */
export const DIARY_PERIOD_DAYS = 31;

/** People and hours of one company on one day; how many, never who. */
export interface DiaryCompany {
  readonly employerName: string | null;
  readonly people: number;
  readonly workedMs: number;
  /** Of those people, who had not stopped their work. */
  readonly notStopped: number;
}

export interface DiaryPeriodDay extends DayMeasures {
  readonly date: LocalDate;
  readonly weather: DiaryWeather | null;
  readonly note: string;
  readonly companies: readonly DiaryCompany[];
}

export interface DiaryPeriod {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly from: LocalDate;
  readonly to: LocalDate;
  /** Each day the caller may read, oldest first, also one without anything recorded. */
  readonly days: readonly DiaryPeriodDay[];
}

/**
 * A site's diary over several days, for a weekly report to a customer: what was written and the
 * people and hours per company. An administrator reads every day, a supervisor the days on which
 * they supervised the site, and not-found when there is none. No worker's name is returned.
 */
export async function readDiaryPeriod(
  deps: SiteDiaryDeps,
  actor: Actor | null,
  worksiteId: string,
  from: unknown,
  to: unknown,
): Promise<Result<DiaryPeriod>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  if (!isDiaryDay(to, await today(deps)))
    return fail({ kind: 'invalid', field: 'to', reason: 'not-after-today' });
  if (!isLocalDate(from) || from > to)
    return fail({ kind: 'invalid', field: 'from', reason: 'order' });
  if (addDays(from, DIARY_PERIOD_DAYS - 1) < to)
    return fail({ kind: 'invalid', field: 'from', reason: 'too-long' });
  const site = UUID.test(worksiteId) ? await deps.store.getWorksite(worksiteId) : null;
  if (site === null) return fail({ kind: 'not-found' });

  const dates: LocalDate[] = [];
  for (let date = from; date <= to; date = addDays(date, 1)) dates.push(date);
  const supervised = admin
    ? null
    : await deps.siteDiary.supervisedBetween(actor.userId, worksiteId, from, to);
  const readable = dates.filter(
    (date) => supervised === null || supervised.some((range) => isActiveOn(range, date)),
  );
  if (readable.length === 0) return fail({ kind: 'not-found' });

  const [entries, sessions, timeZone] = await Promise.all([
    deps.siteDiary.entriesBetween(worksiteId, from, to),
    siteSessionsBetween(deps, worksiteId, from, to),
    deps.companyTimeZone(),
  ]);
  const engagements = await deps.siteDiary.employersBetween(
    [...new Set(sessions.map((session) => session.workerId))],
    from,
    to,
  );
  const written = new Map(entries.map((entry) => [entry.date, entry]));
  const byDay = new Map<LocalDate, WorkerSession[]>();
  for (const session of sessions) {
    const date = localDateIn(new Date(session.startedAt), timeZone);
    byDay.set(date, [...(byDay.get(date) ?? []), session]);
  }
  const companiesOn = (date: LocalDate): DiaryCompany[] => {
    const companies = new Map<string | null, DiaryCompany>();
    for (const [workerId, own] of group(byDay.get(date) ?? [])) {
      const employerName =
        engagements.find((one) => one.workerId === workerId && isActiveOn(one, date))
          ?.employerName ?? null;
      const known = companies.get(employerName);
      companies.set(employerName, {
        employerName,
        people: (known?.people ?? 0) + 1,
        workedMs: own.reduce((sum, one) => sum + one.workedMs, known?.workedMs ?? 0),
        notStopped: (known?.notStopped ?? 0) + (own.some((one) => one.endedAt === null) ? 1 : 0),
      });
    }
    // Who has no employer recorded comes last.
    return [...companies.values()].sort((a, b) =>
      a.employerName === null
        ? 1
        : b.employerName === null
          ? -1
          : a.employerName.localeCompare(b.employerName),
    );
  };
  return ok({
    worksiteId,
    siteLabel: site.label,
    from,
    to,
    days: readable.map((date) => {
      const entry = written.get(date);
      return {
        date,
        weather: entry?.weather ?? null,
        note: entry?.note ?? '',
        dayMark: entry?.dayMark ?? null,
        measures: entry?.measures ?? [],
        companies: companiesOn(date),
      };
    }),
  });
}

/**
 * Writes a site's diary entry for a day: the weather, the note and the measures ticked. `version` is the version the
 * writer saw, 0 when there was no entry. Sending what is stored again changes nothing and
 * answers as a replay, so a retried request is safe; any other change against an older version
 * is `stale-version`.
 */
export async function writeDiaryEntry(
  deps: SiteDiaryDeps,
  actor: Actor | null,
  worksiteId: string,
  input: unknown,
): Promise<Result<DiaryWriteOutcome>> {
  const body = asBody(input);
  const scope = await diaryScope(deps, actor, worksiteId, body['date']);
  if (!scope.ok) return scope;
  const { date } = scope.value;
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  const existing = await deps.siteDiary.get(worksiteId, date);
  const content = readDiaryContent(body, existing ?? NO_MEASURES);
  if (!content.ok) return fail({ kind: 'invalid', ...content.refusal });

  if (existing !== null && sameDiaryContent(existing, content.content))
    return ok({ entry: entryJson(existing), replayed: true });
  if (!isWritableDay(date, scope.value.today))
    return fail({ kind: 'invalid', field: 'date', reason: 'diary-window' });
  if (!scope.value.siteActive) return fail({ kind: 'conflict', reason: 'site-archived' });
  if ((existing?.version ?? 0) !== version)
    return fail({ kind: 'conflict', reason: 'stale-version' });
  if (existing === null && isEmptyDiary(content.content))
    return fail({ kind: 'invalid', field: 'note', reason: 'empty' });

  const write = {
    worksiteId,
    date,
    ...content.content,
    actorUserId: scope.value.actor.userId,
    at: new Date(deps.clock.now()).toISOString(),
  };
  const result =
    existing === null
      ? (await deps.siteDiary.create(write, deps.random.uuid())) === 'created'
      : (await deps.siteDiary.update(write, version)) === 'updated';
  const stored = await deps.siteDiary.get(worksiteId, date);
  if (stored === null) return fail({ kind: 'not-found' });
  if (!result) {
    // Written at the same moment by another request: a replay if it says the same.
    return sameDiaryContent(stored, content.content)
      ? ok({ entry: entryJson(stored), replayed: true })
      : fail({ kind: 'conflict', reason: 'stale-version' });
  }
  return ok({ entry: entryJson(stored), replayed: false });
}
