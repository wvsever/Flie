/**
 * Weather stops (BC6, ADR 0091).
 *
 * Who: an administrator for every site, a supervisor for a site they supervise on the stop's day.
 * Workers are forbidden; anyone else, and any other site, gets not-found. Derived from the
 * session's role and assignments, never from the request body. The list over a period follows the
 * same rule per day; the payroll week is for administrators.
 *
 * What: the server keeps the stop, its crew and the planned times of that day, and returns each
 * worker's recorded time of the day. The browser works out the hours lost and words the advice.
 * A whole day not worked (told not to come, could not start) is kept the same way, only while the
 * company's choice `weatherAbsences` is on; while it is off, none is taken or returned.
 * Flie decides no wage, files nothing and refuses no other work because of a stop.
 */
import { localDateIn, isLocalDate, startOfLocalDay, type LocalDate } from '../domain/dates';
import type { TimeRange } from '../domain/planning';
import { hasPermission } from '../domain/roles';
import { isDiaryDay } from '../domain/site-diary';
import { addDays } from '../domain/timesheets';
import {
  applyStopAction,
  isStopDay,
  plannedAt,
  readNewStop,
  STOPS_PER_SITE_DAY,
  type StopKind,
  type StopWeather,
} from '../domain/weather-stops';
import type { CompanyChoicesStore } from './company-choices';
import type { Actor } from './identity-ports';
import type { PlanningStore } from './planning-ports';
import { fail, ok, type Result } from './result';
import { sessionsAround } from './site-diary';
import type { DiaryPerson, SiteDiaryStore } from './site-diary-ports';
import { today } from './sites';
import type { TimeDeps } from './time';
import type { NewWeatherStop, WeatherStop, WeatherStopStore } from './weather-stops-ports';

export interface WeatherStopDeps extends TimeDeps {
  readonly weatherStops: WeatherStopStore;
  readonly planning: Pick<PlanningStore, 'latestRevisions'>;
  readonly siteDiary: Pick<SiteDiaryStore, 'people'>;
  readonly choices: Pick<CompanyChoicesStore, 'get'>;
}

/** A stretch of recorded time on the stop's day; `here` is false for time at another site. */
export interface RecordedTime {
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly here: boolean;
}

export interface StopWorkerJson {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
  readonly otherStaff: boolean;
  readonly planned: readonly TimeRange[];
  readonly recorded: readonly RecordedTime[];
}

export interface WeatherStopJson {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly kind: StopKind;
  readonly weather: StopWeather;
  readonly stoppedAt: string;
  readonly resumedAt: string | null;
  readonly keptAvailable: boolean;
  readonly withdrawn: boolean;
  readonly version: number;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly workers: readonly StopWorkerJson[];
}

/** Someone the stop could cover: planned at the site, assigned to it or with time there that day. */
export interface StopCrewMember {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
  readonly planned: readonly TimeRange[];
  readonly recorded: readonly RecordedTime[];
}

export interface SiteStops {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: LocalDate;
  readonly crew: readonly StopCrewMember[];
  readonly stops: readonly WeatherStopJson[];
  /** Whether the caller may still record or change a stop of this day. */
  readonly canWrite: boolean;
  /** Whether the company also records whole days not worked because of the weather. */
  readonly absences: boolean;
}

export interface StopOutcome {
  readonly stop: WeatherStopJson;
  /** True when this request repeated one already applied; nothing changed. */
  readonly replayed: boolean;
}

/** The most days one list of stops covers: a month. */
export const STOP_LIST_DAYS = 31;

const absencesOn = async (deps: Pick<WeatherStopDeps, 'choices'>): Promise<boolean> =>
  (await deps.choices.get())?.weatherAbsences ?? false;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (body: unknown): Body =>
  typeof body === 'object' && body !== null && !Array.isArray(body) ? (body as Body) : {};

interface Scope {
  readonly actor: Actor;
  readonly admin: boolean;
  readonly today: LocalDate;
  readonly date: LocalDate;
  readonly siteLabel: string;
  readonly siteActive: boolean;
}

/** The diary's rule: administrators every site, a supervisor a site supervised on that day. */
async function stopScope(
  deps: WeatherStopDeps,
  actor: Actor | null,
  worksiteId: string,
  date: unknown,
): Promise<Result<Scope>> {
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
    admin,
    today: now,
    date,
    siteLabel: site.label,
    siteActive: site.state === 'active',
  });
}

/** Recorded time per worker and local day; `key` is the worker and the day. */
type TimeByDay = ReadonlyMap<
  string,
  readonly { site: string | null; start: string; end: string | null }[]
>;
const dayKey = (workerId: string, date: LocalDate): string => `${workerId}|${date}`;

async function timeByDay(
  deps: WeatherStopDeps,
  first: LocalDate,
  last: LocalDate,
): Promise<TimeByDay> {
  const [{ sessions, from, to }, timeZone] = await Promise.all([
    sessionsAround(deps, first, last),
    deps.companyTimeZone(),
  ]);
  const byDay = new Map<string, { site: string | null; start: string; end: string | null }[]>();
  for (const session of [...sessions].sort((a, b) => a.startedAt.localeCompare(b.startedAt))) {
    if (session.startedAt < from || session.startedAt >= to) continue;
    const key = dayKey(session.workerId, localDateIn(new Date(session.startedAt), timeZone));
    const list = byDay.get(key) ?? [];
    list.push({ site: session.worksiteId, start: session.startedAt, end: session.endedAt });
    byDay.set(key, list);
  }
  return byDay;
}

/**
 * A worker's time on the day. A supervisor gets the time at the site only, as in the diary; the
 * office also gets time at another site, without its name, since it is not lost time.
 */
const recorded = (
  time: TimeByDay,
  workerId: string,
  date: LocalDate,
  worksiteId: string,
  everywhere: boolean,
): RecordedTime[] =>
  (time.get(dayKey(workerId, date)) ?? [])
    .filter((entry) => everywhere || entry.site === worksiteId)
    .map((entry) => ({
      startedAt: entry.start,
      endedAt: entry.end,
      here: entry.site === worksiteId,
    }));

const stopJson = (stop: WeatherStop, time: TimeByDay, everywhere: boolean): WeatherStopJson => ({
  id: stop.id,
  worksiteId: stop.worksiteId,
  siteLabel: stop.siteLabel,
  date: stop.date,
  kind: stop.kind,
  weather: stop.weather,
  stoppedAt: stop.stoppedAt,
  resumedAt: stop.resumedAt,
  keptAvailable: stop.keptAvailable,
  withdrawn: stop.withdrawn,
  version: stop.version,
  recordedByName: stop.recordedByName,
  recordedAt: stop.recordedAt,
  workers: stop.workers.map((worker) => ({
    ...worker,
    recorded: recorded(time, worker.workerId, stop.date, stop.worksiteId, everywhere),
  })),
});

/** The workers with time at the site in what was read. */
const workersAt = (time: TimeByDay, worksiteId: string): string[] =>
  [...time.entries()]
    .filter(([, entries]) => entries.some((entry) => entry.site === worksiteId))
    .map(([key]) => key.slice(0, key.indexOf('|')));

/** The published plan's times at the site on the day, by worker. */
async function planOf(
  deps: WeatherStopDeps,
  worksiteId: string,
  date: LocalDate,
): Promise<Map<string, TimeRange[]>> {
  const [latest] = await deps.planning.latestRevisions(1);
  return plannedAt(latest?.shifts ?? [], worksiteId, date);
}

/** A site's stops of one day, with the crew a new stop would cover. */
export async function readSiteStops(
  deps: WeatherStopDeps,
  actor: Actor | null,
  worksiteId: string,
  date: unknown,
): Promise<Result<SiteStops>> {
  const scope = await stopScope(deps, actor, worksiteId, date);
  if (!scope.ok) return scope;
  const day = scope.value.date;
  const [stops, plan, assigned, time, absences] = await Promise.all([
    deps.weatherStops.between(day, day, worksiteId),
    planOf(deps, worksiteId, day),
    deps.store.listAssignmentsOn(day),
    timeByDay(deps, day, day),
    absencesOn(deps),
  ]);
  const ids = new Set([
    ...plan.keys(),
    ...assigned.filter((a) => a.worksiteId === worksiteId).map((a) => a.workerId),
    ...workersAt(time, worksiteId),
  ]);
  const people: DiaryPerson[] = await deps.siteDiary.people([...ids], day);
  return ok({
    worksiteId,
    siteLabel: scope.value.siteLabel,
    date: day,
    crew: people
      .map((person) => ({
        ...person,
        planned: plan.get(person.workerId) ?? [],
        recorded: recorded(time, person.workerId, day, worksiteId, scope.value.admin),
      }))
      .sort(
        (a, b) => a.workerName.localeCompare(b.workerName) || a.workerId.localeCompare(b.workerId),
      ),
    stops: stops
      .filter((stop) => absences || stop.kind === 'stopped')
      .map((stop) => stopJson(stop, time, scope.value.admin)),
    canWrite: scope.value.siteActive && isStopDay(day, scope.value.today),
    absences,
  });
}

async function outcome(
  deps: WeatherStopDeps,
  id: string,
  admin: boolean,
  replayed: boolean,
): Promise<Result<StopOutcome>> {
  const stop = await deps.weatherStops.get(id);
  if (stop === null) return fail({ kind: 'not-found' });
  const time = await timeByDay(deps, stop.date, stop.date);
  return ok({ stop: stopJson(stop, time, admin), replayed });
}

/**
 * Records a stop, also one sent later from a phone that was offline. The id is the phone's: the
 * same request again returns the stored stop, another one under the same id is `mutation-reused`.
 * Each worker must be planned at the site, assigned to it or have time there on that day. A phone
 * without a crew list names nobody: the crew is then who is planned there or has time there.
 */
export async function recordStop(
  deps: WeatherStopDeps,
  actor: Actor | null,
  worksiteId: string,
  input: unknown,
): Promise<Result<StopOutcome>> {
  const body = asBody(input);
  const scope = await stopScope(deps, actor, worksiteId, body['date']);
  if (!scope.ok) return scope;
  const { date, admin, actor: recorder } = scope.value;
  const id = body['id'];
  if (typeof id !== 'string' || !UUID.test(id))
    return fail({ kind: 'invalid', field: 'id', reason: 'uuid' });
  const now = Date.parse(deps.clock.now());
  const timeZone = await deps.companyTimeZone();
  const read = readNewStop(
    body,
    date,
    now,
    (iso) => localDateIn(new Date(iso), timeZone),
    startOfLocalDay(date, timeZone),
  );
  if (!read.ok) return fail({ kind: 'invalid', ...read.refusal });
  const fields = read.value;
  const wholeDay = fields.kind !== 'stopped';
  if (wholeDay && !(await absencesOn(deps)))
    return fail({ kind: 'conflict', reason: 'choice-off' });

  const same = (stop: WeatherStop): boolean =>
    stop.recordedBy === recorder.userId &&
    stop.worksiteId === worksiteId &&
    stop.date === date &&
    stop.kind === fields.kind &&
    stop.stoppedAt === fields.stoppedAt &&
    stop.weather === fields.weather;
  const existing = await deps.weatherStops.get(id);
  if (existing !== null)
    return same(existing)
      ? outcome(deps, id, admin, true)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });

  if (!isStopDay(date, scope.value.today))
    return fail({ kind: 'invalid', field: 'date', reason: 'diary-window' });
  if (!scope.value.siteActive) return fail({ kind: 'conflict', reason: 'site-archived' });
  const [stops, plan, assigned] = await Promise.all([
    deps.weatherStops.between(date, date, worksiteId),
    planOf(deps, worksiteId, date),
    deps.store.listAssignmentsOn(date),
  ]);
  if (stops.length >= STOPS_PER_SITE_DAY)
    return fail({ kind: 'conflict', reason: 'too-many-stops' });
  const known = new Set([
    ...plan.keys(),
    ...assigned.filter((a) => a.worksiteId === worksiteId).map((a) => a.workerId),
  ]);
  let crew = fields.workerIds;
  if (crew === null) {
    // Someone with time at the site did start, so a whole day not worked takes the plan only.
    const there = wholeDay ? [] : workersAt(await timeByDay(deps, date, date), worksiteId);
    crew = [...new Set([...plan.keys(), ...there])].sort();
    if (crew.length === 0) return fail({ kind: 'invalid', field: 'workerIds', reason: 'required' });
  } else if (crew.some((workerId) => !known.has(workerId))) {
    const time = await timeByDay(deps, date, date);
    if (
      crew.some(
        (workerId) =>
          !known.has(workerId) && recorded(time, workerId, date, worksiteId, false).length === 0,
      )
    )
      return fail({ kind: 'invalid', field: 'workerIds', reason: 'not-at-site' });
  }

  // Above, time is read only when someone named is neither planned nor assigned, which is rare.
  const stop: NewWeatherStop = {
    id,
    worksiteId,
    date,
    kind: fields.kind,
    weather: fields.weather,
    stoppedAt: fields.stoppedAt,
    keptAvailable: fields.keptAvailable,
    recordedBy: recorder.userId,
    recordedAt: new Date(now).toISOString(),
    workers: crew.map((workerId) => ({
      workerId,
      planned: plan.get(workerId) ?? [],
    })),
  };
  if ((await deps.weatherStops.create(stop)) === 'duplicate-id') {
    const raced = await deps.weatherStops.get(id);
    return raced !== null && same(raced)
      ? outcome(deps, id, admin, true)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  }
  return outcome(deps, id, admin, false);
}

/** Resumes, corrects or withdraws a stop, from the version the person saw. */
export async function actOnStop(
  deps: WeatherStopDeps,
  actor: Actor | null,
  stopId: string,
  input: unknown,
): Promise<Result<StopOutcome>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  if (
    !hasPermission(actor.role, 'sites:manage') &&
    !hasPermission(actor.role, 'sites:read-supervised')
  )
    return fail({ kind: 'forbidden' });
  const stop = UUID.test(stopId) ? await deps.weatherStops.get(stopId) : null;
  if (stop === null) return fail({ kind: 'not-found' });
  const wholeDay = stop.kind !== 'stopped';
  const scope = await stopScope(deps, actor, stop.worksiteId, stop.date);
  if (!scope.ok) return scope;
  const { admin } = scope.value;
  const body = asBody(input);
  const mutationId = body['mutationId'];
  if (typeof mutationId !== 'string' || !UUID.test(mutationId))
    return fail({ kind: 'invalid', field: 'mutationId', reason: 'uuid' });
  const previous = await deps.weatherStops.getChange(mutationId);
  if (previous !== null)
    return previous.stopId === stop.id &&
      previous.action === body['action'] &&
      previous.actorUserId === actor.userId
      ? outcome(deps, stop.id, admin, true)
      : fail({ kind: 'conflict', reason: 'mutation-reused' });
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1)
    return fail({ kind: 'invalid', field: 'version', reason: 'integer' });
  if (!isStopDay(stop.date, scope.value.today))
    return fail({ kind: 'invalid', field: 'date', reason: 'diary-window' });
  if (version !== stop.version) return fail({ kind: 'conflict', reason: 'stale-version' });
  if (wholeDay && !(await absencesOn(deps)))
    return fail({ kind: 'conflict', reason: 'choice-off' });
  // A whole day not worked has no resumption; recorded wrongly, it is withdrawn.
  if (stop.withdrawn || (wholeDay && body['action'] !== 'withdraw'))
    return fail({ kind: 'conflict', reason: 'invalid-transition' });
  const now = Date.parse(deps.clock.now());
  const timeZone = await deps.companyTimeZone();
  const applied = applyStopAction(stop, body, now, (iso) => localDateIn(new Date(iso), timeZone));
  if (!applied.ok) return fail({ kind: 'invalid', ...applied.refusal });
  const result = await deps.weatherStops.change(
    {
      id: mutationId,
      stopId: stop.id,
      action: applied.value.action,
      actorUserId: actor.userId,
      versionAfter: stop.version + 1,
      occurredAt: new Date(now).toISOString(),
    },
    applied.value.next,
  );
  if (result === 'stale') return fail({ kind: 'conflict', reason: 'stale-version' });
  if (result === 'duplicate-id') return fail({ kind: 'conflict', reason: 'mutation-reused' });
  return outcome(deps, stop.id, admin, false);
}

/**
 * The records of the days `from` to `to` at every site, or at a supervisor's own when `mine` says
 * which (with the time at that site only), withdrawn ones left out, with each
 * worker's recorded time. Time is read only when there is one. The payroll week takes `stopped`
 * only: the file's weather kind is for a day that started (ADR 0091).
 */
export async function stopsWithTime(
  deps: WeatherStopDeps,
  from: LocalDate,
  to: LocalDate,
  wholeDays = false,
  mine: ((stop: WeatherStop) => Promise<boolean>) | null = null,
): Promise<WeatherStopJson[]> {
  const stops: WeatherStop[] = [];
  for (const stop of await deps.weatherStops.between(from, to)) {
    if (stop.withdrawn || (!wholeDays && stop.kind !== 'stopped')) continue;
    if (mine === null || (await mine(stop))) stops.push(stop);
  }
  const first = stops[0];
  const last = stops[stops.length - 1];
  if (first === undefined || last === undefined) return [];
  const time = await timeByDay(deps, first.date, last.date);
  return stops.map((stop) => stopJson(stop, time, mine === null));
}

/**
 * The stops of a period: the office's month sheet, and the note beside time to approve. A
 * supervisor gets the sites they supervised on each stop's day, with the time at that site only.
 */
export async function listStops(
  deps: WeatherStopDeps,
  actor: Actor | null,
  from: string | null,
  to: string | null,
): Promise<Result<WeatherStopJson[]>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const admin = hasPermission(actor.role, 'sites:manage');
  if (!admin && !hasPermission(actor.role, 'sites:read-supervised'))
    return fail({ kind: 'forbidden' });
  if (!isLocalDate(from)) return fail({ kind: 'invalid', field: 'from', reason: 'date' });
  if (!isLocalDate(to) || to < from || to >= addDays(from, STOP_LIST_DAYS))
    return fail({ kind: 'invalid', field: 'to', reason: 'range' });
  const wholeDays = await absencesOn(deps);
  if (admin) return ok(await stopsWithTime(deps, from, to, wholeDays));
  const supervised = new Map<LocalDate, readonly string[]>();
  const mine = async (stop: WeatherStop): Promise<boolean> => {
    let sites = supervised.get(stop.date);
    if (sites === undefined) {
      sites = await deps.store.worksiteIdsForUser(actor.userId, stop.date, 'supervisor');
      supervised.set(stop.date, sites);
    }
    return sites.includes(stop.worksiteId);
  };
  return ok(await stopsWithTime(deps, from, to, wholeDays, mine));
}

/** How long after a day not worked a worker still reads the note on Today. */
const RETURN_DAYS = 31;

/**
 * The signed-in worker's own last whole day not worked because of the weather, for the note on
 * Today before they go back to work (ADR 0091, amendment of 24 December 2026). Null while the
 * company does not record such days or does not show the note, while today is such a day too, and
 * once they recorded time on a day since. Nobody reads another worker's.
 */
export async function myWeatherReturn(
  deps: WeatherStopDeps,
  actor: Actor | null,
): Promise<Result<{ readonly lastDay: LocalDate | null }>> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  const choices = await deps.choices.get();
  if (choices?.weatherReturn !== true || !choices.weatherAbsences) return ok({ lastDay: null });
  const [worker, now, timeZone] = await Promise.all([
    deps.store.findWorkerByUser(actor.userId),
    today(deps),
    deps.companyTimeZone(),
  ]);
  if (worker === null) return ok({ lastDay: null });
  const lastDay = await deps.weatherStops.lastWholeDay(
    worker.id,
    addDays(now, -RETURN_DAYS),
    addDays(now, 1),
  );
  if (lastDay === null || lastDay === now) return ok({ lastDay: null });
  const since = await deps.time.eventsBetween(
    worker.id,
    new Date(startOfLocalDay(addDays(lastDay, 1), timeZone)).toISOString(),
    new Date(startOfLocalDay(now, timeZone)).toISOString(),
  );
  return ok({ lastDay: since.length === 0 ? lastDay : null });
}
