/**
 * The welcome of a new worker and an agency worker's workstation sheet (BC44, ADR 0065). A
 * welcome record names the engagement, the experienced colleague who accompanies the newcomer,
 * the day the information and instructions were given and the organiser (the member who
 * recorded it). A workstation sheet names an agency engagement's sheet number and date, never
 * its content, and whether health surveillance applies as yes, no or unknown, never a health
 * fact. Whether a welcome is missing is worked out in the browser, as advice. Pure functions.
 */
import { isLocalDate, type LocalDate } from './dates';
import { addDays } from './timesheets';

export const HEALTH_SURVEILLANCE = ['yes', 'no', 'unknown'] as const;
export type HealthSurveillance = (typeof HEALTH_SURVEILLANCE)[number];

export const SHEET_NUMBER_MAX = 40;
/**
 * How far back a welcome day may be recorded (the agent's choice, ADR 0065): far enough to record
 * a welcome given in the first weeks, near enough that a statement is not silently backdated.
 * The statement also prints the day it was recorded.
 */
export const WELCOME_BACKDATE_DAYS = 31;

export interface WelcomeRecord {
  readonly id: string;
  readonly engagementId: string;
  /** Null once the retention run deleted that former worker's row. */
  readonly accompaniedByWorkerId: string | null;
  readonly welcomedOn: LocalDate;
  readonly organiserUserId: string;
  readonly version: number;
  /** When it was recorded (an instant), printed on the statement. */
  readonly recordedAt: string;
}

export interface WorkstationSheet {
  readonly engagementId: string;
  readonly sheetNumber: string | null;
  readonly sheetDate: LocalDate | null;
  readonly healthSurveillance: HealthSurveillance;
  readonly version: number;
}

export type WelcomeProblem = { readonly field: string; readonly reason: string };
type Read<T> = ({ readonly ok: true } & T) | ({ readonly ok: false } & WelcomeProblem);

const bad = (field: string, reason: string): { ok: false } & WelcomeProblem => ({
  ok: false,
  field,
  reason,
});

export const isHealthSurveillance = (raw: unknown): raw is HealthSurveillance =>
  typeof raw === 'string' && (HEALTH_SURVEILLANCE as readonly string[]).includes(raw);

/**
 * Reads a welcome: the colleague, the day and the tick that the information and instructions
 * were given. The day is never after today and at most {@link WELCOME_BACKDATE_DAYS} before it.
 */
export function readWelcome(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
): Read<{ readonly accompaniedByWorkerId: string; readonly welcomedOn: LocalDate }> {
  const colleague = body['accompaniedByWorkerId'];
  if (typeof colleague !== 'string' || colleague === '')
    return bad('accompaniedByWorkerId', 'required');
  const welcomedOn = body['welcomedOn'];
  if (!isLocalDate(welcomedOn)) return bad('welcomedOn', 'date');
  if (welcomedOn > today) return bad('welcomedOn', 'in-future');
  if (welcomedOn < addDays(today, -WELCOME_BACKDATE_DAYS)) return bad('welcomedOn', 'too-early');
  if (body['informationGiven'] !== true) return bad('informationGiven', 'required');
  return { ok: true, accompaniedByWorkerId: colleague, welcomedOn };
}

/** Reads a workstation sheet: a number, an optional date and the health surveillance answer. */
export function readSheet(
  body: Readonly<Record<string, unknown>>,
): Read<Pick<WorkstationSheet, 'sheetNumber' | 'sheetDate' | 'healthSurveillance'>> {
  // Optional since migration 0097: no sheet is drawn up for a post without compulsory health
  // surveillance (Codex art. X.2-3, § 2), so "no" can be recorded without a number.
  const rawNumber = body['sheetNumber'] ?? null;
  if (rawNumber !== null && typeof rawNumber !== 'string') return bad('sheetNumber', 'type');
  const trimmed = rawNumber === null ? '' : rawNumber.trim().replace(/\s+/g, ' ');
  const sheetNumber = trimmed === '' ? null : trimmed;
  if (sheetNumber !== null && sheetNumber.length > SHEET_NUMBER_MAX)
    return bad('sheetNumber', 'length');
  const rawDate = body['sheetDate'] ?? null;
  if (rawDate !== null && rawDate !== '' && !isLocalDate(rawDate)) return bad('sheetDate', 'date');
  const sheetDate = rawDate === '' ? null : rawDate;
  const health = body['healthSurveillance'] ?? 'unknown';
  if (!isHealthSurveillance(health)) return bad('healthSurveillance', 'unknown-value');
  return { ok: true, sheetNumber, sheetDate, healthSurveillance: health };
}
