/**
 * What follows from the logs of a site (BC84, BC87, BC88; ADRs 0150 to 0152), worked out in the
 * browser as advice: whom to tell about pollution, on which days a round of the signs is asked and
 * when a pumping meter is read. Nobody validated the reading of the laws; nothing here decides
 * whether something must be reported or says that the company complies.
 */
import type { SiteRegion } from '../api/models';
import type { OutboxAction } from '../offline/outbox';
import { workingDay } from '../shared/last-day';
import { mondayOf, shiftDays } from '../shared/today';

export interface LogPage {
  readonly enabled: boolean;
  readonly siteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
  readonly country: string;
  readonly today: string;
}
export interface LogRecord {
  readonly id: string;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly version: number;
}
export type Shown<T> = T & {
  /** Recorded on this phone and not yet at the server. */
  readonly waiting: boolean;
};

/**
 * The stored records with those still on this phone, in the order they were made. `parent` names
 * the field that holds the id in the path, for a record that belongs to another one.
 */
export function withWaiting<T extends { readonly id: string }>(
  stored: readonly T[],
  actions: readonly OutboxAction[],
  path: RegExp,
  me: { readonly id: string; readonly name: string },
  extra: (parentId: string) => Partial<T>,
): Shown<T>[] {
  const known = new Set(stored.map(({ id }) => id));
  return [
    ...stored.map((record) => ({ ...record, waiting: false })),
    ...actions.flatMap((action) => {
      const parent = path.exec(action.path)?.[1];
      return parent === undefined || known.has(action.id)
        ? []
        : [
            {
              ...action.body,
              ...extra(parent),
              id: action.id,
              recordedBy: me.id,
              recordedByName: me.name,
              version: 1,
              waiting: action.state === 'pending',
            } as unknown as Shown<T>,
          ];
    }),
  ];
}

// ---- Pollution -----------------------------------------------------------------

export const NOTICE_PARTIES = [
  'authority',
  'client',
  'operator',
  'insurer',
  'soil-expert',
  'other',
] as const;
export const NOTICE_WAYS = ['phone', 'email', 'in-person', 'form', 'other'] as const;

export interface PollutionEvent extends LogRecord {
  readonly cause: 'caused' | 'found';
  readonly happenedOn: string;
  readonly happenedTime: string | null;
  readonly place: string;
  readonly product: string | null;
  readonly litres: number | null;
  readonly measures: string | null;
  readonly decisionOn: string | null;
  readonly photos?: readonly string[];
}
export interface PollutionNotice extends LogRecord {
  readonly eventId: string;
  readonly party: (typeof NOTICE_PARTIES)[number];
  readonly whom: string | null;
  readonly toldOn: string;
  readonly toldTime: string | null;
  readonly how: (typeof NOTICE_WAYS)[number];
}
export interface PollutionPage extends LogPage {
  readonly events: readonly PollutionEvent[];
  readonly notices: readonly PollutionNotice[];
}

export const REGIONS = ['flanders', 'brussels', 'wallonia'] as const satisfies SiteRegion[];
/** The site's region, or all three while nobody recorded it. */
export const regionsOf = (region: SiteRegion | null): readonly SiteRegion[] =>
  region === null ? REGIONS : [region];

/**
 * The days of the Flemish short procedure for pollution that was caused (Soil Decree of 27 October
 * 2006, damage cases): reported within 30 days after it happened, cleaned up within 180 days of
 * the authority's decision. Null for a find, and outside Flanders.
 */
export function shortProcedure(
  event: Pick<PollutionEvent, 'cause' | 'happenedOn' | 'decisionOn'>,
  region: SiteRegion | null,
): { readonly reportBy: string; readonly cleanBy: string | null } | null {
  if (event.cause !== 'caused' || (region !== null && region !== 'flanders')) return null;
  return {
    reportBy: shiftDays(event.happenedOn, 30),
    cleanBy: event.decisionOn === null ? null : shiftDays(event.decisionOn, 180),
  };
}

// ---- Signs ---------------------------------------------------------------------

export const ROUND_REASONS = ['daily', 'weather', 'weekend'] as const;
export const CALLERS = ['police', 'city', 'client', 'other'] as const;

export interface SignPermit {
  readonly kind: string;
  readonly label: string | null;
  readonly reference: string | null;
  readonly validFrom: string;
  readonly validUntil: string;
}
export interface SignContact extends LogRecord {
  readonly name: string;
  readonly phone: string;
  readonly firm: string | null;
  readonly workerId: string | null;
}
export interface SignRound extends LogRecord {
  readonly madeOn: string;
  readonly madeTime: string | null;
  readonly reason: (typeof ROUND_REASONS)[number];
  readonly inOrder: boolean;
  readonly remark: string | null;
  readonly photos?: readonly string[];
}
export interface SignCall extends LogRecord {
  readonly receivedOn: string;
  readonly receivedTime: string | null;
  readonly caller: (typeof CALLERS)[number] | null;
  readonly remark: string | null;
  readonly onSiteOn: string | null;
  readonly onSiteTime: string | null;
  readonly repairedOn: string | null;
  readonly repairedTime: string | null;
}
export interface SignPage extends LogPage {
  readonly years: number;
  readonly permits: readonly SignPermit[];
  readonly contacts: readonly SignContact[];
  readonly rounds: readonly SignRound[];
  readonly calls: readonly SignCall[];
}

export const permitOn = (permits: readonly SignPermit[], day: string): SignPermit | undefined =>
  permits.find(({ validFrom, validUntil }) => validFrom <= day && day <= validUntil);

/** The days of the sheet: covered by a permit, in the period, not after today. */
export function sheetDays(
  permits: readonly SignPermit[],
  from: string,
  until: string,
  today: string,
): string[] {
  const days: string[] = [];
  const last = until < today ? until : today;
  for (let day = from; day <= last && days.length < 366; day = shiftDays(day, 1))
    if (permitOn(permits, day) !== undefined) days.push(day);
  return days;
}

/** The ministerial decree of 7 May 1999 leans on a road code that is repealed on this day. */
const ROAD_CODE_ENDS = '2027-06-01';
export type SignLaw = 'daily' | 'decree' | 'after-code' | 'ghent';
/** What the page says about the law: only Walloon rules were found to ask a check every day. */
export function signLaws(region: SiteRegion | null, today: string): SignLaw[] {
  const outside: SignLaw = today < ROAD_CODE_ENDS ? 'decree' : 'after-code';
  return [
    ...(region === null || region === 'wallonia' ? (['daily'] as const) : []),
    ...(region === 'wallonia' ? [] : [outside]),
    ...(region === null || region === 'flanders' ? (['ghent'] as const) : []),
  ];
}

// ---- Pumping --------------------------------------------------------------------

export const PUMPING_ROUTES = [
  'sewer-plant',
  'sewer',
  'surface',
  'soil',
  'reuse',
  'other',
] as const;
export type PumpingRoute = (typeof PUMPING_ROUTES)[number];

export interface PumpingJob extends LogRecord {
  readonly label: string;
  readonly reference: string | null;
  readonly acknowledgedOn: string | null;
  readonly holder: string | null;
  readonly driller: string | null;
  readonly startedOn: string | null;
  readonly stoppedOn: string | null;
  readonly litresPerHour: number | null;
  readonly route: PumpingRoute | null;
  readonly consentOn: string | null;
  readonly consentReference: string | null;
  readonly returnCheckedYear: number | null;
  /** Only in the yearly list. */
  readonly siteLabel?: string;
  readonly region?: SiteRegion | null;
}
export interface PumpingReading extends LogRecord {
  readonly jobId: string;
  readonly meter: string;
  readonly readOn: string;
  readonly litres: number;
}
export interface PumpingPage extends LogPage {
  readonly jobs: readonly PumpingJob[];
  readonly readings: readonly PumpingReading[];
}
export interface PumpingYearPage {
  readonly enabled: boolean;
  readonly year: number;
  readonly today: string;
  readonly jobs: readonly PumpingJob[];
  readonly readings: readonly PumpingReading[];
}

/** Above 10 m³ per hour, all pumps together; exactly 10 is not above. */
const LARGE = 10_000;
const isLarge = ({ litresPerHour }: Pick<PumpingJob, 'litresPerHour'>): boolean =>
  litresPerHour !== null && litresPerHour > LARGE;

/** VLAREM II, art. 5.53.6.1.3, § 5: consent of whoever runs the treatment plant. */
export const needsConsent = (job: Pick<PumpingJob, 'litresPerHour' | 'route'>): boolean =>
  job.route === 'sewer-plant' && isLarge(job);
/** Water policy decree, arts. 4.2.1.1.6 and 4.2.4.1: a return may be due before 15 March. */
/** Pumping into a public sewer, or nobody knows where, without a recorded flow: say it, not nothing. */
export const capacityUnknown = (
  job: Pick<PumpingJob, 'litresPerHour' | 'route' | 'region'>,
): boolean =>
  job.litresPerHour === null &&
  (job.region === undefined || job.region === null || job.region === 'flanders') &&
  (job.route === null || job.route === 'sewer' || job.route === 'sewer-plant');

export const mayNeedReturn = (
  job: Pick<PumpingJob, 'litresPerHour' | 'route' | 'region'>,
): boolean =>
  (job.region ?? 'flanders') === 'flanders' &&
  (job.route === 'sewer-plant' || job.route === 'sewer') &&
  isLarge(job);

/** The first five working days after the start. */
export function firstReadingDays(startedOn: string): string[] {
  const days: string[] = [];
  let day = startedOn;
  while (days.length < 5) {
    day = workingDay(shiftDays(day, 1), 1);
    days.push(day);
  }
  return days;
}

/** The rhythm does not hold for a job acknowledged before 1 July 2025 and started by end 2026. */
export const outsideRhythm = (job: Pick<PumpingJob, 'acknowledgedOn' | 'startedOn'>): boolean =>
  job.acknowledgedOn !== null &&
  job.acknowledgedOn < '2025-07-01' &&
  job.startedOn !== null &&
  job.startedOn <= '2026-12-31';

/**
 * What is asked today (VLAREM II, art. 5.53.6.1.2, § 3): a reading on each of the first five
 * working days after the start, then one a week. Null when nothing is open.
 */
export function readingAsked(
  job: Pick<PumpingJob, 'startedOn' | 'stoppedOn' | 'acknowledgedOn'>,
  readings: readonly Pick<PumpingReading, 'readOn'>[],
  today: string,
): 'today' | 'week' | null {
  const { startedOn, stoppedOn } = job;
  if (startedOn === null || startedOn >= today || outsideRhythm(job)) return null;
  if (stoppedOn !== null && stoppedOn < today) return null;
  const first = firstReadingDays(startedOn);
  if (first.includes(today))
    return readings.some(({ readOn }) => readOn === today) ? null : 'today';
  if (today < (first.at(-1) ?? '')) return null;
  const monday = mondayOf(today);
  return readings.some(({ readOn }) => readOn >= monday && readOn <= today) ? null : 'week';
}

const inOrder = <T extends Pick<PumpingReading, 'readOn'>>(readings: readonly T[]): T[] =>
  [...readings].sort((a, b) => a.readOn.localeCompare(b.readOn));

/** Readings of a meter below the one before it: asked about, never refused. */
export function lowerReadings(readings: readonly PumpingReading[]): ReadonlySet<string> {
  const last = new Map<string, number>();
  const lower = new Set<string>();
  for (const { id, meter, litres } of inOrder(readings)) {
    if (litres < (last.get(meter) ?? 0)) lower.add(id);
    last.set(meter, litres);
  }
  return lower;
}

export interface YearVolume {
  readonly litres: number;
  /** No reading at the turn of a year, so the volume across it is in neither year. */
  readonly yearEndMissing: boolean;
  /** A reading below the one before it; that stretch is not counted. */
  readonly lower: boolean;
  /** A meter with a single reading, which measures nothing. */
  readonly single: boolean;
}
/**
 * The volume of one job in a calendar year: per meter, the differences between readings. A
 * stretch belongs to the year when it starts on 31 December before it or later, and ends by
 * 1 January after it. A changed meter is a second series.
 */
export function yearVolume(readings: readonly PumpingReading[], year: number): YearVolume {
  const from = `${year - 1}-12-31`;
  const until = `${year + 1}-01-01`;
  const meters = new Map<string, PumpingReading[]>();
  for (const reading of inOrder(readings))
    meters.set(reading.meter, [...(meters.get(reading.meter) ?? []), reading]);
  let litres = 0;
  let yearEndMissing = false;
  let lower = false;
  let single = false;
  for (const series of meters.values()) {
    const [only] = series;
    if (series.length === 1 && only !== undefined && only.readOn > from && only.readOn < until)
      single = true;
    series.slice(1).forEach((next, index) => {
      const before = series[index];
      if (before === undefined || next.readOn <= from || before.readOn >= until) return;
      // A stretch that only touches the year, up to 1 January or from 31 December on, is not in it.
      if (next.readOn === `${year}-01-01` && before.readOn < from) return;
      if (before.readOn === `${year}-12-31`) return;
      if (before.readOn < from || next.readOn > until) yearEndMissing = true;
      else if (next.litres < before.litres) lower = true;
      else litres += next.litres - before.litres;
    });
  }
  return { litres, yearEndMissing, lower, single };
}
