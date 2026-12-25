/**
 * Weather stops (BC6, ADR 0091): what the phone records on site and the hours lost, worked out
 * here from the planned and recorded times the server sends. Pure functions. Flie shows hours,
 * never an amount, and decides no wage.
 */
import type { OutboxAction } from '../offline/outbox';

export const STOP_WEATHER = ['rain', 'wind', 'frost', 'snow', 'heat'] as const;
export type StopWeather = (typeof STOP_WEATHER)[number];
/**
 * What the weather did: the work had started and was stopped, or a whole day was not worked. The
 * last two are recorded only while the company's choice is on (ADR 0091 amendment).
 */
export const STOP_KINDS = ['stopped', 'told-not-to-come', 'could-not-start'] as const;
export type StopKind = (typeof STOP_KINDS)[number];
export type AbsenceKind = Exclude<StopKind, 'stopped'>;
export type StopAction = 'resume' | 'keep-available' | 'withdraw';
/** The company's answer: is its normal activity on the 1981 decree's list? Null: not known. */
export type WeatherListActivity = 'yes' | 'no';

export interface TimeRange {
  readonly startsAt: string;
  readonly endsAt: string;
}

export interface RecordedTime {
  readonly startedAt: string;
  readonly endedAt: string | null;
  /** False for time at another site, which only the office gets. */
  readonly here: boolean;
}

export interface StopCrewMember {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
  readonly planned: readonly TimeRange[];
  readonly recorded: readonly RecordedTime[];
}

export interface StopWorker extends StopCrewMember {
  /** The company recorded the worker as other staff than manual (ADR 0050). */
  readonly otherStaff: boolean;
}

export interface WeatherStop {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: string;
  /** Absent from an older server, and from a copy kept by an older page: `stopped`. */
  readonly kind?: StopKind;
  readonly weather: StopWeather;
  readonly stoppedAt: string;
  readonly resumedAt: string | null;
  readonly keptAvailable: boolean;
  readonly withdrawn: boolean;
  readonly version: number;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly workers: readonly StopWorker[];
}

export interface SiteStops {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: string;
  readonly crew: readonly StopCrewMember[];
  readonly stops: readonly WeatherStop[];
  readonly canWrite: boolean;
  /** Whether the company also records whole days not worked; absent from an older server. */
  readonly absences?: boolean;
}

/** A stop as this phone shows it: `waiting` while a change of it has not reached the server. */
export interface ShownStop extends WeatherStop {
  readonly waiting: boolean;
}

// ---- Hours lost --------------------------------------------------------------

/** Half-open, in minutes of the local day. */
type Span = readonly [from: number, to: number];
const DAY_MINUTES = 1440;

const clockMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
};

/** The local date and the minute of that day of an instant. */
function localMinute(iso: string, timeZone: string): { date: string; minute: number } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
      .formatToParts(new Date(iso))
      .map((part) => [part.type, part.value]),
  );
  return {
    date: `${parts['year'] ?? ''}-${parts['month'] ?? ''}-${parts['day'] ?? ''}`,
    minute: Number(parts['hour']) * 60 + Number(parts['minute']),
  };
}

/** The minute of the stop's day, 0 or 1440 for an instant of an earlier or later day. */
function minuteOn(date: string, iso: string, timeZone: string): number {
  const local = localMinute(iso, timeZone);
  if (local.date === date) return local.minute;
  return local.date < date ? 0 : DAY_MINUTES;
}

/** The spans joined where they touch or overlap, so no minute counts twice. */
function union(spans: readonly Span[]): Span[] {
  const joined: [number, number][] = [];
  for (const [from, to] of [...spans].sort((a, b) => a[0] - b[0])) {
    if (to <= from) continue;
    const last = joined[joined.length - 1];
    if (last !== undefined && from <= last[1]) last[1] = Math.max(last[1], to);
    else joined.push([from, to]);
  }
  return joined;
}

const intersect = (a: readonly Span[], b: readonly Span[]): Span[] =>
  a.flatMap(([from, to]) =>
    b.flatMap(([start, end]): Span[] => {
      const span: Span = [Math.max(from, start), Math.min(to, end)];
      return span[0] < span[1] ? [span] : [];
    }),
  );

const length = (spans: readonly Span[]): number =>
  spans.reduce((sum, [from, to]) => sum + to - from, 0);

/**
 * One worker's day in the stops that covered them:
 * - `no-start`: no time recorded at the site before the stop. Flie says so and counts nothing;
 *   whether the worker arrived is not recorded as such (owner questions of BC6 still open).
 * - `no-plan`: nothing planned after the stop, so no hours to lose.
 * - `lost`: planned minutes during the stop without recorded time.
 */
export interface LostTime {
  readonly state: 'no-start' | 'no-plan' | 'lost';
  readonly lostMinutes: number;
  /** Planned or not, time recorded while the site was stopped; it counts as worked. */
  readonly workedDuringMinutes: number;
}

type StopTimes = Pick<WeatherStop, 'date' | 'stoppedAt' | 'resumedAt'>;
interface WorkerStop {
  readonly stop: StopTimes;
  readonly worker: Pick<StopWorker, 'planned' | 'recorded'>;
}

/**
 * The hours one worker lost on one day over the stops given, which are all of that day. Planned
 * breaks are not known to Flie and are not taken off. Time still running counts until `now`.
 */
export function lostTime(
  entries: readonly WorkerStop[],
  timeZone: string,
  now: string,
  absent: readonly TimeRange[] = [],
): LostTime {
  const started = entries.filter(({ stop, worker }) =>
    worker.recorded.some((time) => time.here && time.startedAt < stop.stoppedAt),
  );
  const first = started[0];
  if (first === undefined) return { state: 'no-start', lostMinutes: 0, workedDuringMinutes: 0 };
  const { date } = first.stop;
  const windows = union(
    started.map(({ stop }): Span => [
      minuteOn(date, stop.stoppedAt, timeZone),
      stop.resumedAt === null ? DAY_MINUTES : minuteOn(date, stop.resumedAt, timeZone),
    ]),
  );
  const ranges = (list: readonly TimeRange[]): Span[] =>
    list.map((range): Span => [clockMinutes(range.startsAt), clockMinutes(range.endsAt)]);
  const planned = union(started.flatMap(({ worker }) => ranges(worker.planned)));
  const time = union(
    started.flatMap(({ worker }) =>
      worker.recorded.map((entry): Span => [
        minuteOn(date, entry.startedAt, timeZone),
        minuteOn(date, entry.endedAt ?? now, timeZone),
      ]),
    ),
  );
  const during = intersect(planned, windows);
  const covered = union(intersect(during, union([...time, ...ranges(absent)])));
  return {
    state: during.length === 0 ? 'no-plan' : 'lost',
    lostMinutes: length(during) - length(covered),
    workedDuringMinutes: length(intersect(time, windows)),
  };
}

/**
 * Whether someone told to stay available left before the work resumed and did not come back:
 * art. 4 of the royal decree of 16 December 1981 may then matter. For the office only, as
 * something to check with payroll.
 */
export function leftBeforeResume(
  stop: Pick<WeatherStop, 'keptAvailable' | 'resumedAt' | 'stoppedAt'>,
  worker: Pick<StopWorker, 'recorded'>,
): boolean {
  const { resumedAt } = stop;
  if (!stop.keptAvailable || resumedAt === null) return false;
  const here = worker.recorded.filter((time) => time.here);
  return (
    here.some((time) => time.startedAt < stop.stoppedAt) &&
    here.every((time) => time.endedAt !== null && time.endedAt < resumedAt)
  );
}

/** The kind of a whole day not worked, or null for a stop after the work had started. */
export const absenceKind = (stop: Pick<WeatherStop, 'kind'>): AbsenceKind | null =>
  stop.kind === undefined || stop.kind === 'stopped' ? null : stop.kind;

/** One worker's whole day not worked because of the weather, as recorded; no hours are counted. */
export interface AbsenceDay {
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  /** The worker's employer on that day, or null when no engagement is recorded. */
  readonly employerName: string | null;
  /** Recorded as other staff than manual (ADR 0050). */
  readonly otherStaff: boolean;
  readonly kind: AbsenceKind;
  readonly weather: StopWeather;
  readonly planned: readonly TimeRange[];
  /** Time was recorded that day, at this site or another: something to check, never refused. */
  readonly worked: boolean;
}

/** Every worker's whole days not worked, by day. */
export function absenceDays(stops: readonly WeatherStop[]): AbsenceDay[] {
  return stops
    .flatMap((stop): AbsenceDay[] => {
      const kind = absenceKind(stop);
      if (kind === null || stop.withdrawn) return [];
      return stop.workers.map(
        ({ workerId, workerName, employerName, otherStaff, planned, recorded }) => ({
          workerId,
          workerName,
          date: stop.date,
          worksiteId: stop.worksiteId,
          siteLabel: stop.siteLabel,
          employerName,
          otherStaff,
          kind,
          weather: stop.weather,
          planned,
          worked: recorded.length > 0,
        }),
      );
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** One worker's lost minutes on one day, with the weather of the stops that covered them. */
export interface LostDay {
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
  readonly weather: readonly StopWeather[];
  readonly siteLabels: readonly string[];
  readonly lost: LostTime;
}

/** Every worker's day over the stops, manual or not recorded staff only (the decree's scope). */
export function lostDays(
  stops: readonly WeatherStop[],
  timeZone: string,
  now: string,
  absences: (workerId: string, date: string) => readonly TimeRange[] = () => [],
): LostDay[] {
  const byDay = new Map<string, { stop: WeatherStop; worker: StopWorker }[]>();
  for (const stop of stops) {
    if (stop.withdrawn || absenceKind(stop) !== null) continue;
    for (const worker of stop.workers) {
      if (worker.otherStaff) continue;
      const key = `${stop.date}|${worker.workerId}`;
      byDay.set(key, [...(byDay.get(key) ?? []), { stop, worker }]);
    }
  }
  return [...byDay.values()]
    .flatMap((entries): LostDay[] => {
      const first = entries[0];
      if (first === undefined) return [];
      const { workerId, workerName } = first.worker;
      const { date } = first.stop;
      return [
        {
          workerId,
          workerName,
          date,
          weather: [...new Set(entries.map(({ stop }) => stop.weather))],
          siteLabels: [...new Set(entries.map(({ stop }) => stop.siteLabel))],
          lost: lostTime(entries, timeZone, now, absences(workerId, date)),
        },
      ];
    })
    .sort(
      (a, b) =>
        a.workerName.localeCompare(b.workerName) ||
        a.workerId.localeCompare(b.workerId) ||
        a.date.localeCompare(b.date),
    );
}

// ---- The phone's waiting changes ---------------------------------------------

const CREATE = /^\/worksites\/([0-9a-f-]+)\/weather-stops$/;
const ACT = /^\/weather-stops\/([0-9a-f-]+)\/actions$/;
export const stopsPath = (siteId: string): string => `/worksites/${siteId}/weather-stops`;
export const stopActionPath = (stopId: string): string => `/weather-stops/${stopId}/actions`;

/** The stop an outbox action records or changes, or null for anything else. */
export function stopIdOf(action: OutboxAction): string | null {
  if (CREATE.test(action.path)) return String(action.body['id']);
  return ACT.exec(action.path)?.[1] ?? null;
}

/**
 * This phone's stops and changes on top of the last list the server sent, for one site and day.
 * A change applies only to the version it was made against, so it is never applied twice.
 */
export function withQueuedStops(
  day: Pick<SiteStops, 'worksiteId' | 'siteLabel' | 'date' | 'crew' | 'stops'>,
  actions: readonly OutboxAction[],
  recorder: string,
): ShownStop[] {
  const byId = new Map<string, ShownStop>(
    day.stops.map((stop) => [stop.id, { ...stop, waiting: false }]),
  );
  for (const action of actions) {
    if (action.state !== 'pending') continue;
    const id = stopIdOf(action);
    if (id === null) continue;
    const { body } = action;
    const site = CREATE.exec(action.path)?.[1];
    if (site !== undefined) {
      if (site !== day.worksiteId || body['date'] !== day.date || byId.has(id)) continue;
      const ids = body['workerIds'] as readonly string[] | undefined;
      byId.set(id, {
        id,
        worksiteId: site,
        siteLabel: day.siteLabel,
        date: day.date,
        kind: (body['kind'] as StopKind | undefined) ?? 'stopped',
        weather: body['weather'] as StopWeather,
        stoppedAt: String(body['stoppedAt']),
        resumedAt: null,
        keptAvailable: body['keptAvailable'] === true,
        withdrawn: false,
        version: 1,
        recordedByName: recorder,
        recordedAt: action.capturedAt,
        workers: day.crew
          .filter((member) => ids?.includes(member.workerId))
          .map((member) => ({ ...member, otherStaff: false })),
        waiting: true,
      });
      continue;
    }
    const stop = byId.get(id);
    if (stop === undefined || stop.version !== body['version']) continue;
    const kind = body['action'] as StopAction;
    byId.set(id, {
      ...stop,
      resumedAt: kind === 'resume' ? String(body['resumedAt']) : stop.resumedAt,
      keptAvailable:
        kind === 'keep-available' ? body['keptAvailable'] === true : stop.keptAvailable,
      withdrawn: kind === 'withdraw' || stop.withdrawn,
      version: stop.version + 1,
      waiting: true,
    });
  }
  return [...byId.values()].sort((a, b) => a.stoppedAt.localeCompare(b.stoppedAt));
}

/** The instant of a clock time (`HH:MM`) on a local day, or null when the time is not one. */
export function instantOn(date: string, time: string, timeZone: string): string | null {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const utc = Date.parse(`${date}T${time}:00.000Z`);
  // The zone's offset at that moment, read back from the clock it shows.
  const shown = localMinute(new Date(utc).toISOString(), timeZone);
  const offset = (Date.parse(`${shown.date}T00:00:00Z`) + shown.minute * 60_000 - utc) / 60_000;
  return new Date(utc - offset * 60_000).toISOString();
}

/** The clock time (`HH:MM`) an instant shows in a time zone. */
export function clockOf(iso: string, timeZone: string): string {
  const { minute } = localMinute(iso, timeZone);
  return `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;
}
