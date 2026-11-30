/**
 * Erasure of one person (REL1). Flie erases someone only when nothing still
 * depends on them being identifiable: they have left, nothing is planned for
 * them and every week of their time is approved. Their name then becomes a
 * neutral label, so the records others depend on still read correctly.
 */
import type { LocalDate } from './dates';

export type ErasureBlocker =
  | 'active-member'
  | 'live-session'
  | 'active-engagement'
  | 'active-assignment'
  | 'active-vehicle-assignment'
  | 'future-shift'
  | 'open-work-order'
  | 'unapproved-week';

export interface ErasureFacts {
  readonly memberActive: boolean;
  readonly liveSessions: number;
  readonly activeEngagements: number;
  readonly activeAssignments: number;
  /** Vehicle assignments that run today or later (E3). */
  readonly activeVehicleAssignments: number;
  readonly futureShifts: number;
  /** Work orders assigned to them, or with their photos, not yet accepted. */
  readonly openWorkOrders: number;
  /** Timesheet rows not approved. */
  readonly unapprovedTimesheets: number;
  /** When each recorded or added start happened. */
  readonly starts: readonly string[];
  readonly approvedWeeks: ReadonlySet<LocalDate>;
}

/** Every reason the person cannot be erased yet, in a fixed order; empty when they can. */
export function erasureBlockers(
  facts: ErasureFacts,
  weekOf: (instant: string) => LocalDate,
): ErasureBlocker[] {
  const blockers: ErasureBlocker[] = [];
  if (facts.memberActive) blockers.push('active-member');
  if (facts.liveSessions > 0) blockers.push('live-session');
  if (facts.activeEngagements > 0) blockers.push('active-engagement');
  if (facts.activeAssignments > 0) blockers.push('active-assignment');
  if (facts.activeVehicleAssignments > 0) blockers.push('active-vehicle-assignment');
  if (facts.futureShifts > 0) blockers.push('future-shift');
  if (facts.openWorkOrders > 0) blockers.push('open-work-order');
  if (
    facts.unapprovedTimesheets > 0 ||
    facts.starts.some((at) => !facts.approvedWeeks.has(weekOf(at)))
  )
    blockers.push('unapproved-week');
  return blockers;
}

/** The neutral label that replaces an erased name; the number keeps erased people apart. */
export function erasedLabel(kind: 'worker' | 'member', number: number): string {
  return `${kind === 'worker' ? 'Former worker' : 'Former member'} ${String(number)}`;
}

/** The typed confirmation matches the current name, ignoring surrounding spaces and case. */
export function confirmsName(typed: unknown, names: readonly (string | null)[]): boolean {
  if (typeof typed !== 'string') return false;
  const wanted = typed.trim().toLocaleLowerCase();
  return wanted !== '' && names.some((name) => name?.trim().toLocaleLowerCase() === wanted);
}
