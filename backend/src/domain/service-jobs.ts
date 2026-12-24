/**
 * What a technician writes about a complaint after handover (BC64, ADR 0176): the day, how it was
 * left and what was found and done. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { longText, oneOf, pastDay, reading, required, type Body, type Read } from './record-fields';

/** As the technician sees it; the office decides about the file. */
export const REPAIR_OUTCOMES = ['repaired', 'come-back', 'not-done'] as const;
export type RepairOutcome = (typeof REPAIR_OUTCOMES)[number];
/** It only bounds the listing. */
export const REPAIRS_PER_FILE = 50;

export interface RepairFields {
  readonly doneOn: LocalDate;
  readonly outcome: RepairOutcome;
  readonly note: string;
}

export function readRepair(body: Body, today: LocalDate): Read<RepairFields> {
  return reading(() => ({
    doneOn: required('doneOn', pastDay(body, 'doneOn', today)),
    outcome: required('outcome', oneOf(body, 'outcome', REPAIR_OUTCOMES)),
    note: required('note', longText(body, 'note', 1000)),
  }));
}
