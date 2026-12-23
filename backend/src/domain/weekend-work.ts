/**
 * Notices of weekend and public-holiday work (BC22, ADR 0044 amendment of 23 December 2026). The
 * Act of 6 April 1960, art. 4, keeps construction works off Saturdays, Sundays and public
 * holidays; when a derogation is used outside the work rules, the royal decree of 30 May 1960,
 * art. 2, asks for a letter to the social inspector of the district. Flie keeps what the office's
 * letter said; the browser words the deadline. No worker is named.
 */
import { isLocalDate, type LocalDate } from './dates';
import { isValidRange } from './planning';

export const WEEKEND_DAY_KINDS = ['saturday', 'sunday', 'public-holiday'] as const;
export type WeekendDayKind = (typeof WEEKEND_DAY_KINDS)[number];

export interface NoticeDay {
  readonly date: LocalDate;
  readonly kind: WeekendDayKind;
  /** The first start and the last end planned at the site that day. */
  readonly startsAt: string;
  readonly endsAt: string;
  /** How many workers were planned. */
  readonly crew: number;
}

export interface WeekendNotice {
  readonly id: string;
  readonly worksiteId: string;
  readonly notifiedOn: LocalDate;
  readonly notifiedTo: string;
  readonly ground: string;
  /** Ascending by date, each date once. */
  readonly days: readonly NoticeDay[];
}

export const MAX_NOTICE_DAYS = 14;
export const MAX_NOTICE_TEXT = 300;
export const MAX_CREW = 5000;

export interface NoticeProblem {
  readonly field: string;
  readonly reason: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
type Body = Readonly<Record<string, unknown>>;
const asBody = (value: unknown): Body =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Body) : {};

/** Whether the kind fits the date; a public holiday can fall on any day of the week. */
function kindFits(kind: WeekendDayKind, date: LocalDate): boolean {
  const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
  return kind === 'public-holiday' || weekday === (kind === 'saturday' ? 6 : 0);
}

function readDay(value: unknown): NoticeDay | null {
  const { date, kind, startsAt, endsAt, crew } = asBody(value);
  if (!isLocalDate(date)) return null;
  const known = WEEKEND_DAY_KINDS.find((k) => k === kind);
  if (known === undefined || !kindFits(known, date)) return null;
  if (typeof startsAt !== 'string' || typeof endsAt !== 'string') return null;
  if (!isValidRange({ startsAt, endsAt })) return null;
  if (typeof crew !== 'number' || !Number.isInteger(crew) || crew < 1 || crew > MAX_CREW)
    return null;
  return { date, kind: known, startsAt, endsAt, crew };
}

/** Reads one notice from an untrusted body. It cannot be dated after `today`. */
export function readWeekendNotice(
  input: unknown,
  today: LocalDate,
): { ok: true; notice: WeekendNotice } | { ok: false; problem: NoticeProblem } {
  const body = asBody(input);
  const refuse = (field: string, reason: string): { ok: false; problem: NoticeProblem } => ({
    ok: false,
    problem: { field, reason },
  });
  const { id, worksiteId, notifiedOn } = body;
  if (typeof id !== 'string' || !UUID.test(id)) return refuse('id', 'uuid');
  if (typeof worksiteId !== 'string' || !UUID.test(worksiteId)) return refuse('worksiteId', 'uuid');
  if (!isLocalDate(notifiedOn)) return refuse('notifiedOn', 'date');
  if (notifiedOn > today) return refuse('notifiedOn', 'not-after-today');
  const texts: string[] = [];
  for (const field of ['notifiedTo', 'ground'] as const) {
    const value = body[field];
    const text = typeof value === 'string' ? value.trim() : '';
    if (text === '') return refuse(field, 'required');
    if (text.length > MAX_NOTICE_TEXT) return refuse(field, 'too-long');
    texts.push(text);
  }
  const [notifiedTo = '', ground = ''] = texts;
  const raw = body['days'];
  if (!Array.isArray(raw) || raw.length === 0) return refuse('days', 'required');
  if (raw.length > MAX_NOTICE_DAYS) return refuse('days', 'too-many');
  const days: NoticeDay[] = [];
  for (const value of raw as unknown[]) {
    const day = readDay(value);
    if (day === null || days.some((other) => other.date === day.date))
      return refuse('days', 'format');
    days.push(day);
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  return { ok: true, notice: { id, worksiteId, notifiedOn, notifiedTo, ground, days } };
}

export const sameNotice = (a: WeekendNotice, b: WeekendNotice): boolean => {
  const plain = ({ id, worksiteId, notifiedOn, notifiedTo, ground, days }: WeekendNotice): string =>
    JSON.stringify([
      [id, worksiteId, notifiedOn, notifiedTo, ground],
      days.map((d) => [d.date, d.kind, d.startsAt, d.endsAt, d.crew]),
    ]);
  return plain(a) === plain(b);
};
