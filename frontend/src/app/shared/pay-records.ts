/**
 * Hours with a supplement and own tools per worker (BC35, ADR 0118), for the payroll office. The
 * supplements are those of agreement 123049/CO/124; the tools those of 123026/CO/124, art. 3, A.
 * Flie computes no pay.
 */
import { SUPPLEMENTS, type Supplement } from '../pages/sector-allowances-data';
import { csvField } from './trip-csv';

export interface SupplementHours {
  readonly id: string;
  readonly workerId: string;
  readonly date: string;
  readonly supplement: string;
  /** Which of the cases the agreement's text names, from 0. */
  readonly caseNo: number;
  readonly minutes: number;
}

/** Each trade with its item of art. 3, A and the allowance per hour worked, in euro. */
export const TOOL_TRADES = {
  'marble-stone': { item: '1°', perHour: 0.04 },
  joinery: { item: '2°', perHour: 0.04 },
  plumbing: { item: '3°', perHour: 0.04 },
  plastering: { item: '4°', perHour: 0.035 },
  'structural-carpentry': { item: '5°', perHour: 0.04 },
  bricklaying: { item: '6°', perHour: 0.035 },
  'white-stone': { item: '7°', perHour: 0.04 },
  'floor-tiling': { item: '8°', perHour: 0.035 },
} as const;
export type ToolTrade = keyof typeof TOOL_TRADES;
export const TOOL_TRADE_IDS = Object.keys(TOOL_TRADES) as readonly ToolTrade[];

export interface OwnTools {
  readonly id: string;
  readonly workerId: string;
  /** Null: from this date the worker no longer owns every tool on a list. */
  readonly trade: ToolTrade | null;
  readonly startsOn: string;
}

/** The value that counts on a day: the latest that has started. */
export function toolsOn(values: readonly OwnTools[], date: string): OwnTools | null {
  return values
    .filter((value) => value.startsOn <= date)
    .reduce<OwnTools | null>(
      (last, value) => (last === null || value.startsOn > last.startsOn ? value : last),
      null,
    );
}

const BY_ID = new Map(SUPPLEMENTS.map((one) => [one.id, one]));
export const supplementOf = (id: string): Supplement | null => BY_ID.get(id) ?? null;

/** The article of agreement 123049/CO/124 behind a supplement. */
export function supplementArticle(one: Supplement): string {
  switch (one.group) {
    case 'danger':
      return 'art. 2';
    case 'unhealthy':
      return 'art. 3, A';
    case 'heavy':
      return 'art. 3, B';
    case 'hours':
      return one.id.startsWith('shift-') ? 'art. 5' : 'art. 7';
  }
}

export const supplementPercent = (hours: Pick<SupplementHours, 'supplement' | 'caseNo'>): number =>
  supplementOf(hours.supplement)?.percents[hours.caseNo] ?? 0;

/** Time as typed: 1:30, 1.5 or 1,5 hours; null when not readable, zero or more than a day. */
export function parseTime(text: string): number | null {
  const typed = text.trim();
  const clock = /^(\d{1,2}):([0-5]\d)$/.exec(typed);
  const minutes =
    clock !== null
      ? Number(clock[1]) * 60 + Number(clock[2])
      : /^\d{1,2}([.,]\d{1,2})?$/.test(typed)
        ? Math.round(Number(typed.replace(',', '.')) * 60)
        : 0;
  return minutes > 0 && minutes <= 24 * 60 ? minutes : null;
}

export type CombineNote = 'same-article' | 'over-half';

/**
 * What art. 4 says about one worker's day: supplements of the same article are not combined, and
 * those of arts. 2 and 3 together stay within 50% of the wage. Both hold for the same time only,
 * which Flie does not know, so these are notes and never a refusal.
 */
export function combineNotes(day: readonly SupplementHours[]): CombineNote[] {
  const highest = { danger: 0, other: 0 };
  let sameArticle = false;
  for (const hours of day) {
    const one = supplementOf(hours.supplement);
    if (one === null || one.group === 'hours') continue;
    const article = one.group === 'danger' ? 'danger' : 'other';
    if (highest[article] > 0) sameArticle = true;
    highest[article] = Math.max(highest[article], supplementPercent(hours));
  }
  return [
    ...(sameArticle ? (['same-article'] as const) : []),
    ...(highest.danger > 0 && highest.other > 0 && highest.danger + highest.other > 50
      ? (['over-half'] as const)
      : []),
  ];
}

/** The approved time that started on a worker's day, as the server adds it up. */
export interface ApprovedDay {
  readonly workerId: string;
  readonly date: string;
  readonly minutes: number;
}
export type ApprovedNote = 'longer-than-approved' | 'none-approved';

/**
 * One day's supplements beside its approved time. Two supplements can hold for the same time, so
 * each line is compared by itself and never the sum. Without an answer about approved time there
 * is no note.
 */
export function approvedNote(
  day: readonly SupplementHours[],
  approved: readonly ApprovedDay[] | undefined,
): ApprovedNote | null {
  const [first] = day;
  if (approved === undefined || first === undefined) return null;
  const minutes = approved.find(
    ({ workerId, date }) => workerId === first.workerId && date === first.date,
  )?.minutes;
  if (minutes === undefined) return 'none-approved';
  return day.some((one) => one.minutes > minutes) ? 'longer-than-approved' : null;
}

export const SUPPLEMENT_CSV_HEADER = [
  'date',
  'worker_id',
  'worker_name',
  'supplement',
  'work',
  'agreement',
  'article',
  'percent',
  'hours',
] as const;

/** One line per worker, day and kind of work, by name and date; no amount. */
export function supplementCsv(
  hours: readonly SupplementHours[],
  nameOf: (workerId: string) => string,
  language: keyof Supplement['text'],
): string {
  const sorted = [...hours].sort(
    (a, b) =>
      nameOf(a.workerId).localeCompare(nameOf(b.workerId)) ||
      a.workerId.localeCompare(b.workerId) ||
      a.date.localeCompare(b.date) ||
      a.supplement.localeCompare(b.supplement) ||
      a.caseNo - b.caseNo,
  );
  const rows = [SUPPLEMENT_CSV_HEADER.map(csvField).join(',')];
  for (const one of sorted) {
    const supplement = supplementOf(one.supplement);
    rows.push(
      [
        one.date,
        one.workerId,
        nameOf(one.workerId),
        one.supplement,
        supplement?.text[language] ?? '',
        '123049/CO/124',
        supplement === null ? '' : supplementArticle(supplement),
        supplementPercent(one),
        Math.round((one.minutes / 60) * 100) / 100,
      ]
        .map(csvField)
        .join(','),
    );
  }
  return `${rows.join('\r\n')}\r\n`;
}
