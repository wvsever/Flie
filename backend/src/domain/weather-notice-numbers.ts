/**
 * The number on the RVA's receipt for one worker's bad-weather notice of one calendar month (royal
 * decree of 14 November 2011, art. 2), typed by the office as evidence (BC6, ADR 0091). Flie sends
 * no notice and cannot check the number. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, type Body, type ReadFields } from './office-records';

export interface WeatherNoticeNumber {
  readonly workerId: string;
  /** The calendar month of the notice, `2026-12`. */
  readonly month: string;
  readonly number: string;
}

/** The form of the number is in no saved text, so only its length is limited. */
export const NOTICE_NUMBER_MAX = 40;
const MONTH = /^20\d\d-(0[1-9]|1[0-2])$/;

export function readWeatherNoticeNumber(
  body: Body,
  today: LocalDate,
): ReadFields<WeatherNoticeNumber> {
  const { workerId, month } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (typeof month !== 'string' || !MONTH.test(month)) return bad('month', 'month');
  if (month > today.slice(0, 7)) return bad('month', 'not-after-today');
  const raw = body['number'];
  const number = typeof raw === 'string' ? raw.trim() : '';
  if (number === '') return bad('number', 'required');
  if (number.length > NOTICE_NUMBER_MAX) return bad('number', 'too-long');
  return { ok: true, fields: { workerId, month, number } };
}

/** The period for ended records counts from the end of the year of the notice. */
export const noticeNumberKeptFrom = ({ month }: Pick<WeatherNoticeNumber, 'month'>): LocalDate =>
  `${month.slice(0, 4)}-12-31`;

/** One notice per worker and calendar month. */
export const sameNotice = (a: WeatherNoticeNumber, b: WeatherNoticeNumber): boolean =>
  a.workerId === b.workerId && a.month === b.month;
