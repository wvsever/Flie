/**
 * The accident and first-aid log in the browser (BC37, ADR 0112): when the declaration to the
 * insurer is due and which facts of its form the log holds. Pure functions; Flie declares nothing.
 */
import { shiftDays } from '../shared/today';

/** Protective equipment as field 45 of the insurer's form lists it, in its order. */
export const PROTECTION = [
  'helmet',
  'gloves',
  'glasses',
  'face-shield',
  'vest',
  'high-visibility',
  'hearing',
  'shoes',
  'fresh-air-mask',
  'filter-mask',
  'face-mask',
  'fall-protection',
  'other',
] as const;
export type Protection = (typeof PROTECTION)[number];
export type Known = 'yes' | 'no' | 'unknown';
export const KNOWN: readonly Known[] = ['unknown', 'yes', 'no'];
export type Handling = 'undecided' | 'first-aid' | 'declare';
export const HANDLINGS: readonly Handling[] = ['undecided', 'first-aid', 'declare'];

export interface Accident {
  readonly id: string;
  readonly workerId: string;
  readonly worksiteId: string | null;
  readonly place: string;
  readonly happenedOn: string;
  readonly happenedAt: string;
  readonly toldOn: string;
  readonly commuting: boolean;
  readonly activity: string;
  readonly event: string;
  readonly protection: readonly Protection[];
  readonly police: Known;
  readonly thirdParty: Known;
  readonly witnesses: Known;
  readonly measures: string | null;
  readonly handling: Handling;
  readonly worsenedOn: string | null;
  readonly declaredOn: string | null;
  readonly insurerReference: string | null;
  readonly version: number;
}

/**
 * The last day to declare: eight days from the day after the accident, or from the day after the
 * employer learned that first aid was not enough after all (royal decree of 12 March 2003,
 * art. 2). Null when the office recorded first aid only, or a declaration.
 */
export function declareBy(
  accident: Pick<Accident, 'handling' | 'happenedOn' | 'worsenedOn' | 'declaredOn'>,
): string | null {
  return accident.handling === 'first-aid' || accident.declaredOn !== null
    ? null
    : shiftDays(accident.worsenedOn ?? accident.happenedOn, 8);
}

/** The fields of the insurer's form (Fedris, version from 1 July 2022) that the log answers. */
export type FormField =
  '8' | '16' | '21' | '22' | '23' | '25' | '28' | '30' | '33' | '34' | '35' | '45' | '46';
/** What the person fills in on the insurer's own form; most of it does not belong in Flie. */
export const FORM_ONLY = [
  'employer',
  'person',
  'hours',
  'injury',
  'witnesses',
  'pay',
  'fund',
] as const;
