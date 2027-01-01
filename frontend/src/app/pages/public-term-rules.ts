/**
 * The term of a public works contract, counted in the browser (BC97, ADR 0222) from the royal
 * decree of 14 January 2013: art. 76, § 4 (which days count), arts. 46 and 86 (the fine) and
 * art. 50, § 3 (a fine back). Advice only: the documents may set other rules, the authority
 * accepts the bad-weather days, and the fine shown is an estimate.
 */
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { shiftDays } from '../shared/today';

export interface Stoppage {
  /** The first day without work. */
  readonly from: string;
  /** The first day with work again; null while the site still stands still. */
  readonly restartedOn: string | null;
}
/** What the count needs; a site's supervisor gets no more than this. */
export interface TermDays {
  readonly termCount: number | null;
  readonly termUnit: 'working' | 'calendar' | null;
  /** The company works on Saturdays on this contract, so they count. */
  readonly saturdays: boolean;
  readonly startOn: string | null;
  /** Days the authority added in writing, in the term's own unit. */
  readonly extraDays: number;
  readonly acceptedDays: readonly string[];
  readonly stoppages: readonly Stoppage[];
}
export interface PublicTerm extends TermDays {
  readonly startLetterOn: string | null;
  readonly largeWorks: boolean | null;
  /** The term was an award criterion: the documents set the fines (art. 86, § 2). */
  readonly termCriterion: boolean;
  readonly balancePaidOn: string | null;
  readonly projectId: string;
  readonly version: number;
}
export interface TermWeather {
  readonly day: string;
  /** Only the office gets the site's name. */
  readonly siteLabel?: string;
  readonly kind: 'stopped' | 'told-not-to-come' | 'could-not-start';
  readonly stoppedAt: string;
  readonly resumedAt: string | null;
  readonly planned: readonly { readonly startsAt: string; readonly endsAt: string }[];
}
export interface DaysOff {
  readonly from: string;
  readonly to: string;
}
export interface TermFacts<T extends TermDays = PublicTerm> {
  readonly term: T;
  readonly weather: readonly TermWeather[];
  readonly daysOff: readonly DaysOff[];
}
export interface PublicTermFacts {
  readonly projectLabel: string;
  readonly valueCents: number | null;
  readonly term: PublicTerm | null;
  readonly weather: readonly TermWeather[];
  readonly daysOff: readonly DaysOff[];
}

/** Art. 76, § 4, 4°: work was impossible for at least this long. */
export const WEATHER_MINUTES = 240;
/** Art. 76, § 2: days between the letter that orders the start and the start. */
export const START_NOTICE_DAYS = 15;
/** Art. 76, § 4: up to this length the holiday period is presumed not to be in a calendar term. */
export const SHORT_TERM_DAYS = 80;
/** Art. 50, § 3: days after the last payment in which a fine is asked back. */
const FINE_BACK_DAYS = 90;
/** Art. 86, § 1: small contracts have a gentler formula. */
const SMALL_CENTS = 7_500_000;
const SMALL_DAYS = 150;
/** Arts. 86 and 46: no more than 5% of the contract. */
const FINE_CAP = 0.05;
/** The decree charges no fine below this total. */
const FINE_FROM_CENTS = 7_500;

export const daysBetween = (from: string, to: string): number =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

const minutes = (time: string): number => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

/**
 * How long a stop kept a site still, within the crew's planned hours and breaks included; `whole`
 * when nobody worked that day at all. Null hours when no planned hours are known.
 */
function lost(stop: TermWeather): { readonly spans: [number, number][]; readonly whole: boolean } {
  const planned = stop.planned.map(({ startsAt, endsAt }): [number, number] => {
    const [from, to] = [minutes(startsAt), minutes(endsAt)];
    return [from, to > from ? to : to + 1440];
  });
  const never = stop.kind !== 'stopped' && stop.resumedAt === null;
  const from = never ? 0 : minutes(stop.stoppedAt);
  const to = stop.resumedAt === null ? 2880 : minutes(stop.resumedAt);
  const spans = planned
    .map(([a, b]): [number, number] => [Math.max(a, from), Math.min(b, to)])
    .filter(([a, b]) => b > a);
  const first = Math.min(...planned.map(([a]) => a));
  return { spans, whole: never || (stop.resumedAt === null && from <= first) };
}

/** Minutes covered by at least one span. */
function covered(spans: readonly [number, number][]): number {
  let [total, until] = [0, 0];
  for (const [from, to] of [...spans].sort((a, b) => a[0] - b[0])) {
    total += Math.max(0, to - Math.max(from, until));
    until = Math.max(until, to);
  }
  return total;
}

export interface WeatherDay {
  readonly day: string;
  readonly sites: readonly string[];
  /** The longest stop on one site; null when the crew's hours are not known. */
  readonly minutes: number | null;
  readonly whole: boolean;
  /** Long enough, or perhaps long enough, to ask the authority to accept it. */
  readonly proposed: boolean;
  readonly accepted: boolean;
}

/** Whether a day counts in a term of working days, before any bad weather. */
function isWorkday(day: string, saturdays: boolean, daysOff: readonly DaysOff[]): boolean {
  const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
  return (
    weekday !== 0 &&
    (weekday !== 6 || saturdays) &&
    !belgianPublicHolidays(Number(day.slice(0, 4))).some(({ date }) => date === day) &&
    !daysOff.some(({ from, to }) => from <= day && day <= to)
  );
}

/**
 * The days with a recorded weather stop or ticked as accepted, in order. A day that would not
 * count anyway is left out, and so is everything in a term of calendar days, where all days count.
 */
export function weatherDays({ term, weather, daysOff }: TermFacts<TermDays>): WeatherDay[] {
  if (term.termUnit !== 'working') return [];
  const days = new Set([...weather.map(({ day }) => day), ...term.acceptedDays]);
  return [...days]
    .filter((day) => day >= (term.startOn ?? '') && isWorkday(day, term.saturdays, daysOff))
    .sort()
    .map((day): WeatherDay => {
      const stops = weather.filter((stop) => stop.day === day);
      // The server sends no site to a supervisor; its stops then count together.
      const sites = [...new Set(stops.map(({ siteLabel }) => siteLabel ?? ''))];
      const perSite = sites.map((site) => {
        const own = stops.filter(({ siteLabel }) => (siteLabel ?? '') === site);
        const known = own.every(({ planned }) => planned.length > 0);
        return known ? covered(own.flatMap((stop) => lost(stop).spans)) : null;
      });
      const longest = perSite.some((one) => one === null)
        ? null
        : Math.max(0, ...perSite.map(Number));
      const whole = stops.some((stop) => stop.planned.length > 0 && lost(stop).whole);
      const accepted = term.acceptedDays.includes(day);
      return {
        day,
        sites: sites.filter((site) => site !== ''),
        minutes: stops.length === 0 ? null : longest,
        whole,
        proposed: stops.length > 0 && (whole || longest === null || longest >= WEATHER_MINUTES),
        accepted,
      };
    });
}

/** Whether `day` counts in the term. */
export function counts(
  day: string,
  { term, daysOff }: Pick<TermFacts<TermDays>, 'term' | 'daysOff'>,
  accepted: ReadonlySet<string>,
): boolean {
  return (
    term.termUnit === 'calendar' || (isWorkday(day, term.saturdays, daysOff) && !accepted.has(day))
  );
}

export interface TermCount {
  /** Days counted up to and including today; the start day is day 1. */
  readonly used: number;
  readonly total: number;
  /** The last day of the term with only the accepted weather days taken off. */
  readonly endsOn: string;
  /** Proposed weather days the authority has not accepted. */
  readonly open: readonly string[];
  /** The last day if it accepts them all; null when there are none. */
  readonly endsIfAccepted: string | null;
}

function lastDay(
  start: string,
  total: number,
  facts: Pick<TermFacts<TermDays>, 'term' | 'daysOff'>,
  accepted: ReadonlySet<string>,
): string {
  let day = start;
  for (let left = counts(day, facts, accepted) ? total - 1 : total; left > 0;) {
    day = shiftDays(day, 1);
    if (counts(day, facts, accepted)) left -= 1;
  }
  return day;
}

/** The counted days from `from` up to and including `to`. */
export function countedDays(
  from: string,
  to: string,
  facts: Pick<TermFacts<TermDays>, 'term' | 'daysOff'>,
): number {
  const accepted = new Set(facts.term.acceptedDays);
  let count = 0;
  for (let day = from; day <= to; day = shiftDays(day, 1))
    if (counts(day, facts, accepted)) count += 1;
  return count;
}

/** Days ahead the Overview names the end of a term. */
export const TERM_AHEAD_DAYS = 30;

export interface RunningTerm {
  readonly projectId: string;
  readonly projectLabel: string;
  /** Absent in an answer from before private contracts had a term. */
  readonly contract?: 'public' | 'private';
  readonly term: TermDays;
  readonly daysOff: readonly DaysOff[];
}
/** The running terms that end within 30 days or have ended, earliest first (BC97). */
export function endingTerms(
  running: readonly RunningTerm[],
  today: string,
): (Pick<RunningTerm, 'projectId' | 'projectLabel'> & {
  readonly page: 'public-term' | 'term';
  readonly endsOn: string;
})[] {
  return running
    .flatMap(({ projectId, projectLabel, contract, term, daysOff }) => {
      const count = countTerm({ term, daysOff, weather: [] }, today);
      return count === null || count.endsOn > shiftDays(today, TERM_AHEAD_DAYS)
        ? []
        : [
            {
              projectId,
              projectLabel,
              page: contract === 'private' ? ('term' as const) : ('public-term' as const),
              endsOn: count.endsOn,
            },
          ];
    })
    .sort((a, b) => a.endsOn.localeCompare(b.endsOn));
}

/** Null while the start day or the length is not known. */
export function countTerm(facts: TermFacts<TermDays>, today: string): TermCount | null {
  const { startOn, termCount, extraDays, acceptedDays } = facts.term;
  if (startOn === null || termCount === null) return null;
  const total = termCount + extraDays;
  const accepted = new Set(acceptedDays);
  const endsOn = lastDay(startOn, total, facts, accepted);
  const all = weatherDays(facts).filter((one) => one.proposed && !one.accepted);
  const longer = lastDay(startOn, total, facts, new Set([...accepted, ...all.map((d) => d.day)]));
  // A stop after the last day of the term does not move it.
  const open = all.map(({ day }) => day).filter((day) => day <= longer);
  return {
    used: countedDays(startOn, today, facts),
    total,
    endsOn,
    open,
    endsIfAccepted: longer === endsOn ? null : longer,
  };
}

/**
 * The fine for `days` of delay on the original amount without VAT, with its cap; null when the
 * formula cannot be used. Zero below what the decree charges.
 */
export function fineCents(
  { termCount, termUnit }: Pick<TermDays, 'termCount' | 'termUnit'>,
  valueCents: number,
  days: number,
): number | null {
  if (termCount === null) return null;
  const length = termUnit === 'calendar' ? Math.floor((termCount * 7) / 10) : termCount;
  if (length === 0) return null;
  const small = valueCents <= SMALL_CENTS && length <= SMALL_DAYS;
  const formula = (0.45 * valueCents * days ** 2) / ((small ? SMALL_DAYS : length) * length);
  const cents = Math.round(Math.min(formula, valueCents * FINE_CAP));
  return cents < FINE_FROM_CENTS ? 0 : cents;
}

export interface Delay {
  /** The days after the term up to the day the works were completed, or today. */
  readonly workingDays: number;
  readonly calendarDays: number;
  /** For each way to count the days; the decree does not say which. Null when not to estimate. */
  readonly fines: readonly [working: number, calendar: number] | null;
}

/** Null while the term has not ended, or the works were completed in time. */
export function delayOf(
  facts: TermFacts,
  endsOn: string,
  completedOn: string | null,
  valueCents: number | null,
  today: string,
): Delay | null {
  const until = completedOn ?? today;
  if (until <= endsOn) return null;
  const working = { ...facts, term: { ...facts.term, termUnit: 'working' as const } };
  const workingDays = countedDays(shiftDays(endsOn, 1), until, working);
  const calendarDays = daysBetween(endsOn, until);
  const fine = (days: number): number | null =>
    valueCents === null ? null : fineCents(facts.term, valueCents, days);
  const [first, second] = [fine(workingDays), fine(calendarDays)];
  return {
    workingDays,
    calendarDays,
    fines: facts.term.termCriterion || first === null || second === null ? null : [first, second],
  };
}

/** The last day to ask for a fine back, in writing; unmoved, the safe one. */
export const fineBackBy = (balancePaidOn: string): string =>
  shiftDays(balancePaidOn, FINE_BACK_DAYS);

/** Days between the letter and the start day when there are fewer than the decree asks. */
export function shortNotice({
  startLetterOn,
  startOn,
}: Pick<PublicTerm, 'startLetterOn' | 'startOn'>): number | null {
  if (startLetterOn === null || startOn === null) return null;
  const days = daysBetween(startLetterOn, startOn);
  return days < START_NOTICE_DAYS ? days : null;
}
