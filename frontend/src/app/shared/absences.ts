import type { I18n } from '../i18n/i18n.service';
import { shiftDays } from './today';

/** The fixed reasons a worker can give; no free text (ADR 0024). Sickness is not one of them. */
export const ABSENCE_CATEGORIES = [
  'holiday',
  'compensatory-rest',
  'unpaid-leave',
  'family-event',
  'training',
  'other-leave',
] as const;
export type AbsenceCategory = (typeof ABSENCE_CATEGORIES)[number];

export const DECISION_REASONS = [
  'staffing',
  'schedule-conflict',
  'short-notice',
  'worker-asked',
  'entered-in-error',
  'other',
] as const;
export type DecisionReason = (typeof DECISION_REASONS)[number];

export type RequestState = 'pending' | 'approved' | 'refused' | 'cancelled';

export interface RequestDay {
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly minutes: number;
}

export interface ShiftConflict {
  readonly shiftId: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly worksiteLabel: string;
  readonly kind: 'planned' | 'published';
}

export interface AbsenceRequest {
  readonly id: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly category: AbsenceCategory;
  readonly firstDate: string;
  readonly lastDate: string;
  readonly minutes: number;
  readonly days: readonly RequestDay[];
  readonly state: RequestState;
  readonly decisionReason: DecisionReason | null;
  /** Approved as construction catch-up rest (ADR 0024); absent from older answers means no. */
  readonly constructionCatchUp?: boolean;
  readonly version: number;
  readonly conflicts?: readonly ShiftConflict[];
}

/** The longest request the server accepts; a longer absence is several requests. */
export const MAX_REQUEST_DAYS = 31;

/**
 * The days to send for a range: whole days, or the same part of every day. Empty when the
 * range is backwards or too long, so the form can say so before anything is sent.
 */
export function requestedDays(
  from: string,
  to: string,
  part: { readonly startsAt: string; readonly endsAt: string } | null,
): { date: string; startsAt?: string; endsAt?: string }[] {
  if (from === '' || to === '' || to < from) return [];
  const days: { date: string; startsAt?: string; endsAt?: string }[] = [];
  for (let date = from; date <= to; date = shiftDays(date, 1)) {
    if (days.length === MAX_REQUEST_DAYS) return [];
    days.push(part === null ? { date } : { date, ...part });
  }
  return days;
}

export const isWholeDay = (day: Pick<RequestDay, 'startsAt' | 'endsAt'>): boolean =>
  day.startsAt === '00:00' && day.endsAt === '24:00';

/** Elapsed time as h:mm, for display; the server counts it in the company's time zone. */
export function hoursLabel(minutes: number): string {
  return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
}

/** Whether the worker may still cancel; the server decides again. */
export function workerMayCancel(request: AbsenceRequest, today: string): boolean {
  return request.state === 'pending' || (request.state === 'approved' && request.firstDate > today);
}

/** "5 Jan 2027", or "5 Jan 2027 to 9 Jan 2027". */
export function requestDates(i18n: I18n, request: AbsenceRequest): string {
  const first = i18n.formatLocalDate(request.firstDate);
  return request.firstDate === request.lastDate
    ? first
    : i18n.t('common.fromTo', { from: first, to: i18n.formatLocalDate(request.lastDate) });
}

/** "3 whole days", or the hours of the part of a day asked for. */
export function requestDetail(i18n: I18n, request: AbsenceRequest): string {
  const [first] = request.days;
  if (request.days.every(isWholeDay))
    return i18n.t('absence.wholeDayCount', { n: request.days.length });
  return first === undefined
    ? ''
    : `${first.startsAt}–${first.endsAt} · ${i18n.t('absence.hours', { hours: hoursLabel(request.minutes) })}`;
}
