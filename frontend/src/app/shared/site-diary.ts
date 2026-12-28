/**
 * The site diary (BC7 first slice, ADR 0051): the contract types and the day's summary, worked
 * out in the browser from records the caller may already read. The server stores only the
 * weather and the note; everything else here is assembled for display and says plainly what was
 * not recorded. Advice only: nothing here is a legal record or blocks other work.
 */
import type { I18n } from '../i18n/i18n.service';
import type { PageKey } from '../i18n/messages';
import type { Assignment, MaterialUnit, WorkOrder, WorkOrderState } from '../api/models';
import type { Snag } from './snags';

export const DIARY_WEATHER = ['dry', 'rain', 'wind', 'frost', 'snow', 'heat'] as const;
export type DiaryWeather = (typeof DIARY_WEATHER)[number];
export const DIARY_NOTE_MAX = 1000;

export const isDiaryWeather = (value: unknown): value is DiaryWeather =>
  typeof value === 'string' && (DIARY_WEATHER as readonly string[]).includes(value);

/**
 * The cold and heat tick list (BC37, ADR 0051 amendment): the measures the Code of well-being at
 * work names for a cold or hot day, as the server knows them. Flie knows no temperature.
 */
export const DAY_MEASURES = {
  cold: ['heating', 'heating-on', 'clothing', 'warm-drinks', 'less-exposure'],
  hot: ['cool-drinks', 'rest', 'sun-shelter', 'sun-gear', 'clothing', 'lighter-work'],
} as const;
export type DayMark = keyof typeof DAY_MEASURES;
export type DayMeasure = (typeof DAY_MEASURES)[DayMark][number];
export const isDayMark = (value: unknown): value is DayMark => value === 'cold' || value === 'hot';

export interface DiaryEntry {
  readonly weather: DiaryWeather | null;
  readonly note: string;
  /** Absent from an older server. */
  readonly dayMark?: DayMark | null;
  readonly measures?: readonly DayMeasure[];
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

export interface DiarySession {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
  readonly startedAt: string;
  readonly endedAt: string | null;
  readonly workedMs: number;
  readonly breakMs: number;
}

/** Material booked that day on one of the site's work orders, added up per item and unit. */
export interface DiaryMaterial {
  readonly workOrderId: string;
  readonly workOrderTitle: string;
  readonly item: string;
  readonly quantityThousandths: number;
  readonly unit: MaterialUnit;
}

/** A shift at the site in the last plan published for the day. */
export interface DiaryPlanned {
  readonly workerId: string;
  readonly workerName: string;
  readonly startsAt: string;
  readonly endsAt: string;
}

/** A message for the crew of the day, with how many confirmed it. */
export interface DiaryMessage {
  readonly kind: 'instruction' | 'safety';
  readonly text: string;
  readonly sentAt: string;
  readonly requiresConfirmation: boolean;
  readonly recipients: number;
  readonly confirmed: number;
}

export interface SiteDiaryDay {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly date: string;
  readonly entry: DiaryEntry | null;
  readonly sessions: readonly DiarySession[];
  /** Absent without a signal and from an older server. */
  readonly materials?: readonly DiaryMaterial[];
  /** Absent as `materials` is; null when no published plan for the day is kept. */
  readonly planned?: readonly DiaryPlanned[] | null;
  /** Absent as `materials` is. */
  readonly messages?: readonly DiaryMessage[];
  readonly canWrite: boolean;
  /** Whether the company offers the cold and heat tick list; absent from an older server. */
  readonly temperatureList?: boolean;
}

/** One person's time at the site that day. */
export interface CrewLine {
  readonly workerId: string;
  readonly workerName: string;
  readonly employerName: string | null;
  readonly firstStart: string;
  readonly lastEnd: string | null;
  readonly workedMs: number;
  /** A session without a stop: the person has not checked out, or forgot to. */
  readonly open: boolean;
}

export interface EmployerCount {
  readonly employerName: string | null;
  readonly people: number;
  readonly workedMs: number;
}

export interface DiarySummary {
  readonly crew: readonly CrewLine[];
  readonly byEmployer: readonly EmployerCount[];
  readonly totalMs: number;
  /** Assigned to the site that day, without any time recorded there. */
  readonly assignedWithoutTime: readonly string[];
  /** People the published plan had here; null when no plan is known. */
  readonly planned: number | null;
  /** Planned here without any time recorded at the site. */
  readonly plannedWithoutTime: readonly string[];
  /** The work orders planned for the day; null when the list could not be read. */
  readonly workOrders: readonly { readonly title: string; readonly state: WorkOrderState }[] | null;
  /** Photos taken on the day on the day's work orders; null when they could not be read. */
  readonly photos: number | null;
  /** Snags recorded on the day; null when the list could not be read. */
  readonly snagsRecorded: number | null;
}

/** The local calendar date of an instant in a time zone. */
export function localDateOf(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(iso));
}

const activeOn = (assignment: Assignment, date: string): boolean =>
  assignment.startsOn <= date && (assignment.endsOn === null || assignment.endsOn >= date);

/** The crew's time per person, in the order they first started. */
export function crewLines(sessions: readonly DiarySession[]): CrewLine[] {
  const lines = new Map<string, CrewLine>();
  for (const session of sessions) {
    const line = lines.get(session.workerId);
    if (line === undefined) {
      lines.set(session.workerId, {
        workerId: session.workerId,
        workerName: session.workerName,
        employerName: session.employerName,
        firstStart: session.startedAt,
        lastEnd: session.endedAt,
        workedMs: session.workedMs,
        open: session.endedAt === null,
      });
      continue;
    }
    lines.set(session.workerId, {
      ...line,
      firstStart: session.startedAt < line.firstStart ? session.startedAt : line.firstStart,
      lastEnd:
        line.lastEnd === null || session.endedAt === null
          ? null
          : session.endedAt > line.lastEnd
            ? session.endedAt
            : line.lastEnd,
      workedMs: line.workedMs + session.workedMs,
      open: line.open || session.endedAt === null,
    });
  }
  return [...lines.values()].sort((a, b) => a.firstStart.localeCompare(b.firstStart));
}

/** The day's material, one group per work order in the server's order. */
export function materialsByOrder(
  materials: readonly DiaryMaterial[],
): { readonly title: string; readonly lines: readonly DiaryMaterial[] }[] {
  const groups = new Map<string, { title: string; lines: DiaryMaterial[] }>();
  for (const line of materials) {
    const group = groups.get(line.workOrderId);
    if (group === undefined)
      groups.set(line.workOrderId, { title: line.workOrderTitle, lines: [line] });
    else group.lines.push(line);
  }
  return [...groups.values()];
}

/** People and hours per employer, the company's own people under a null employer last. */
export function byEmployer(crew: readonly CrewLine[]): EmployerCount[] {
  const counts = new Map<string | null, EmployerCount>();
  for (const line of crew) {
    const current = counts.get(line.employerName) ?? {
      employerName: line.employerName,
      people: 0,
      workedMs: 0,
    };
    counts.set(line.employerName, {
      ...current,
      people: current.people + 1,
      workedMs: current.workedMs + line.workedMs,
    });
  }
  return [...counts.values()].sort((a, b) =>
    a.employerName === null
      ? 1
      : b.employerName === null
        ? -1
        : a.employerName.localeCompare(b.employerName),
  );
}

export interface DiarySources {
  readonly day: SiteDiaryDay;
  readonly assignments: readonly Assignment[];
  readonly workOrders: readonly WorkOrder[] | null;
  /** Photo moments per work order id; absent when they could not be read. */
  readonly photos: ReadonlyMap<string, readonly string[]> | null;
  readonly snags: readonly Snag[] | null;
  readonly timeZone: string;
}

/** The day's summary from the diary's sessions and the site's other lists. */
export function summarize(sources: DiarySources): DiarySummary {
  const { day, timeZone } = sources;
  const crew = crewLines(day.sessions);
  const worked = new Set(crew.map((line) => line.workerId));
  const planned = new Map(
    (day.planned ?? []).map((shift) => [shift.workerId, shift.workerName] as const),
  );
  const plannedWithoutTime = [...planned]
    .filter(([workerId]) => !worked.has(workerId))
    .map(([, name]) => name)
    .sort((a, b) => a.localeCompare(b));
  // Who was planned is named there, not a second time here.
  const assignedWithoutTime = [
    ...new Set(
      sources.assignments
        .filter(
          (assignment) =>
            activeOn(assignment, day.date) &&
            !worked.has(assignment.workerId) &&
            !planned.has(assignment.workerId),
        )
        .map((assignment) => assignment.workerName),
    ),
  ].sort((a, b) => a.localeCompare(b));
  const orders = (sources.workOrders ?? []).filter((order) => order.plannedOn === day.date);
  const photos =
    sources.photos === null || sources.workOrders === null
      ? null
      : orders.reduce(
          (sum, order) =>
            sum +
            (sources.photos?.get(order.id) ?? []).filter(
              (createdAt) => localDateOf(createdAt, timeZone) === day.date,
            ).length,
          0,
        );
  const snagsRecorded =
    sources.snags === null
      ? null
      : sources.snags.filter((snag) => localDateOf(snag.recordedAt, timeZone) === day.date).length;
  return {
    crew,
    byEmployer: byEmployer(crew),
    totalMs: crew.reduce((sum, line) => sum + line.workedMs, 0),
    assignedWithoutTime,
    planned: (day.planned ?? null) === null ? null : planned.size,
    plannedWithoutTime,
    workOrders:
      sources.workOrders === null
        ? null
        : orders.map((order) => ({ title: order.title, state: order.state })),
    photos,
    snagsRecorded,
  };
}

/** The weather in words, also when nobody picked one. */
export const weatherText = (i18n: I18n, weather: DiaryWeather | null): string =>
  i18n.t(weather === null ? 'diary.notRecorded' : `diary.weather.${weather}`);

/** The day's mark and ticks in words; null when nobody marked the day. */
export function measuresText(
  i18n: I18n,
  entry: Pick<DiaryEntry, 'dayMark' | 'measures'> | null,
): string | null {
  const mark = entry?.dayMark ?? null;
  if (mark === null) return null;
  const measures = (entry?.measures ?? []).map((one) =>
    i18n.t(`diary.measure.${mark}.${one}` as PageKey),
  );
  return `${i18n.t(`diary.mark.${mark}`)}: ${
    measures.length === 0 ? i18n.t('diary.noMeasures') : measures.join(' · ')
  }`;
}

/** Hours and minutes as the weekly review shows them, e.g. 7:30. */
export function formatWorked(ms: number): string {
  const minutes = Math.round(ms / 60_000);
  return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
}

/** A clock time in the company's time zone, e.g. 07:30. */
export function clockTime(iso: string, locale: string, timeZone: string): string {
  return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone }).format(
    new Date(iso),
  );
}
