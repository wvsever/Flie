/**
 * Interest on a late payment, worked out in the browser (BC66, BC68, ADR 0177): the official rates,
 * the days each amount stayed unpaid and what that comes to. Pure functions.
 *
 * The rates come from the note of FPS Finance on the legal rates (source
 * `fps-finance-legal-interest-rates-note-2026-h2`), which gives information and is not the law. For
 * a period it does not cover the office types the rate; Flie never guesses one.
 */
import { shiftDays } from '../shared/today';
import { daysBetween } from './payment-advice-rules';

/**
 * `commercial`: Act of 2 August 2002, art. 5, set for each half year. `legal`: the rate in civil
 * matters, Act of 5 May 1865, art. 2, § 1, set for each year.
 */
export type RateKind = 'commercial' | 'legal';
export interface InterestRate {
  readonly kind: RateKind;
  /** The first day of the half year or year. */
  readonly startsOn: string;
  /** Hundredths of a percent a year: 1050 is 10.5%. */
  readonly rateBp: number;
}

/** Where the office finds the rate of a new period. */
export const RATE_PAGE =
  'https://financien.belgium.be/nl/over_de_fod/structuur_en_diensten/algemene_administraties/thesaurie/rentevoet_betalingsachterstand_handelstransacties';

/** First and second half of each year, for contracts made or renewed since 16 March 2013. */
const COMMERCIAL: Readonly<Record<string, readonly [number, number]>> = {
  '2016': [850, 800],
  '2017': [800, 800],
  '2018': [800, 800],
  '2019': [800, 800],
  '2020': [800, 800],
  '2021': [800, 800],
  '2022': [800, 800],
  '2023': [1050, 1200],
  '2024': [1250, 1250],
  '2025': [1150, 1050],
  '2026': [1050, 1050],
};
const LEGAL: Readonly<Record<string, number>> = {
  '2016': 225,
  '2017': 200,
  '2018': 200,
  '2019': 200,
  '2020': 175,
  '2021': 175,
  '2022': 150,
  '2023': 525,
  '2024': 575,
  '2025': 450,
  '2026': 450,
};

/** The first day of the period whose rate holds on `day`. */
export function periodOf(kind: RateKind, day: string): string {
  const year = day.slice(0, 4);
  return kind === 'commercial' && day.slice(5, 7) >= '07' ? `${year}-07-01` : `${year}-01-01`;
}
const nextPeriod = (kind: RateKind, startsOn: string): string =>
  periodOf(kind, shiftDays(startsOn, kind === 'legal' ? 370 : 190));

/** The rate of the period that starts on `startsOn`: published, or else typed by the office. */
export function rateOf(
  kind: RateKind,
  startsOn: string,
  typed: readonly InterestRate[],
): number | null {
  const year = startsOn.slice(0, 4);
  const published =
    kind === 'legal' ? LEGAL[year] : COMMERCIAL[year]?.[startsOn.slice(5, 7) === '07' ? 1 : 0];
  return (
    published ??
    typed.find((rate) => rate.kind === kind && rate.startsOn === startsOn)?.rateBp ??
    null
  );
}

/** What was unpaid from the start of `from` on, until the next change. */
export interface Balance {
  readonly from: string;
  readonly cents: number;
}
export interface InterestLine {
  readonly from: string;
  /** The last day counted. */
  readonly until: string;
  readonly days: number;
  readonly cents: number;
  readonly rateBp: number;
  readonly interestCents: number;
}
export interface Interest {
  readonly lines: readonly InterestLine[];
  readonly totalCents: number;
  /** First days of the periods whose rate nobody knows; their days are not counted. */
  readonly missing: readonly string[];
}

/** Simple interest over 365 days a year, rounded to the cent, halves up. */
export function interestCents(cents: number, rateBp: number, days: number): number {
  const parts = 10_000n * 365n;
  return Number((2n * BigInt(cents) * BigInt(rateBp) * BigInt(days) + parts) / (2n * parts));
}

/**
 * Interest on `balances` from `first` up to and including `last`. A line ends where the amount or
 * the rate changes. `limit` turns the official rate of a period into the one that counts.
 */
export function interestOn(
  balances: readonly Balance[],
  first: string,
  last: string,
  kind: RateKind,
  typed: readonly InterestRate[],
  limit: (officialBp: number | null) => number | null = (officialBp) => officialBp,
): Interest {
  const lines: InterestLine[] = [];
  const missing: string[] = [];
  const changes = [...balances].sort((a, b) => a.from.localeCompare(b.from));
  for (let from = first; from <= last;) {
    const period = periodOf(kind, from);
    const next = [
      nextPeriod(kind, period),
      ...changes.map((change) => change.from).filter((day) => day > from),
    ].sort((a, b) => a.localeCompare(b))[0] as string;
    const until = next > last ? last : shiftDays(next, -1);
    const cents = changes.filter((change) => change.from <= from).at(-1)?.cents ?? 0;
    if (cents > 0) {
      const rateBp = limit(rateOf(kind, period, typed));
      if (rateBp === null) {
        if (!missing.includes(period)) missing.push(period);
      } else {
        const before = lines.at(-1);
        const joined =
          before?.cents === cents &&
          before.rateBp === rateBp &&
          before.until === shiftDays(from, -1);
        if (joined) lines.pop();
        const start = joined ? before.from : from;
        const days = daysBetween(start, until) + 1;
        lines.push({
          from: start,
          until,
          days,
          cents,
          rateBp,
          interestCents: interestCents(cents, rateBp, days),
        });
      }
    }
    from = next;
  }
  return {
    lines,
    totalCents: lines.reduce((sum, line) => sum + line.interestCents, 0),
    missing,
  };
}

/** A percentage as typed, in hundredths of a percent; null when it is none from 0.01 to 50. */
export function readPercent(text: string): number | null {
  const match = /^(\d{1,2})(?:[.,](\d{1,2}))?%?$/.exec(text.replace(/[\s\u00a0\u202f]/g, ''));
  if (match === null) return null;
  const bp = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return bp > 0 && bp <= 5000 ? bp : null;
}
/** 1050 as "10,5" or "10.5", as the reader writes numbers. */
export const percentText = (rateBp: number, locale: string): string =>
  (rateBp / 100).toLocaleString(locale, { maximumFractionDigits: 2 });
