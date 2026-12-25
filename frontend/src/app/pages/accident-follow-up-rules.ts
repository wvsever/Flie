/**
 * What the texts ask after an accident at work (BC8, ADR 0112 amendment of 24 December 2026),
 * from answers the office gives on the screen and Flie never keeps. Pure functions; Flie decides
 * nothing and reports nothing.
 */
import { shiftDays } from '../shared/today';

/** What the accident led to, as art. I.6-2 of the Codex on well-being at work sorts it. */
export const OUTCOMES = ['unknown', 'death', 'permanent', 'listed', 'other'] as const;
export type Outcome = (typeof OUTCOMES)[number];
/** Whether the event or the object is on the lists of annexes I.6-1 and I.6-2. */
export type OnList = 'unknown' | 'yes' | 'no';

export interface Answers {
  readonly outcome: Outcome;
  readonly onList: OnList;
  /** Four or more days of incapacity for work. */
  readonly fourDays: boolean;
}

export type Step =
  'inspection-now' | 'report-ten-days' | 'inspection-maybe' | 'sheet' | 'not-serious' | 'commuting';

/** The kinds of incident and of object the annexes name, and the injuries of annex I.6-3. */
export const EVENTS = ['electric', 'spill', 'collapse', 'control', 'height', 'caught'] as const;
export const OBJECTS = [
  'scaffold',
  'trench',
  'installation',
  'machine',
  'conveyor',
  'vehicle',
  'substance',
  'safety',
  'weapon',
  'animal',
] as const;
export const INJURIES = [
  'wound',
  'fracture',
  'amputation',
  'internal',
  'electricity',
  'burn',
  'poisoning',
  'suffocation',
  'radiation',
] as const;

/**
 * The steps for the answers given. A death is serious whatever the cause; a permanent injury or
 * one on the list only with an event or object on the lists. Reporting at once is for a death
 * and a permanent injury (art. I.6-3); the report within ten days for every serious accident.
 * An accident on the way to or from work is not one on the workplace (Welfare Act, art. 94bis).
 */
export function steps(answers: Answers, commuting: boolean): readonly Step[] {
  const sheet: Step[] = answers.fourDays ? ['sheet'] : [];
  if (commuting) return ['commuting', ...sheet];
  const { outcome, onList } = answers;
  if (outcome === 'death') return ['inspection-now', 'report-ten-days', ...sheet];
  if (outcome === 'other' || (onList === 'no' && outcome !== 'unknown'))
    return ['not-serious', ...sheet];
  if (outcome === 'unknown' || onList === 'unknown') return ['inspection-maybe', ...sheet];
  return outcome === 'permanent'
    ? ['inspection-now', 'report-ten-days', ...sheet]
    : ['report-ten-days', ...sheet];
}

/** The last day for the detailed report: ten days after the accident (Welfare Act, art. 94ter). */
export const reportBy = (happenedOn: string): string => shiftDays(happenedOn, 10);
