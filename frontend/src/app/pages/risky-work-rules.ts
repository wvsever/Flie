/**
 * Work that asks for a competent person (BC102, ADR 0237; royal decree of 25 January 2001, annex
 * III, B, II, 6, 11 and 12) and work with harmful dust (BC94, ADR 0238), as the browser reads it.
 * The office ticks it on an order; Flie asks and never blocks.
 */
import type { LogPage, LogRecord } from './site-log-rules';

export const COMPETENT_KINDS = ['demolition', 'formwork', 'structure', 'scaffold'] as const;
export type CompetentKind = (typeof COMPETENT_KINDS)[number];
export type RiskKind = CompetentKind | 'dust';

export interface CompetentPerson {
  readonly workerId: string;
  readonly engagementId: string;
  readonly kinds: readonly CompetentKind[];
  readonly reason: string | null;
}

export interface OrderRisk {
  readonly kind: RiskKind;
  readonly bySubcontractor: boolean;
  /** The last day of this work; null when it is the order's planned day only. */
  readonly lastOn: string | null;
  /** Scaffolds only: after how many days the office wants a new inspection. */
  readonly repeatDays: number | null;
}
export interface OrderRisksPage {
  readonly workOrder: {
    readonly id: string;
    readonly title: string;
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly plannedOn: string;
  };
  readonly kinds: readonly RiskKind[];
  readonly risks: readonly OrderRisk[];
  readonly canEdit: boolean;
}

export type ScaffoldResult = 'in-order' | 'remark' | 'do-not-use';
export interface ScaffoldInspection extends LogRecord {
  readonly inspectedOn: string;
  readonly result: ScaffoldResult;
  readonly remark: string | null;
}
export interface ScaffoldPage extends LogPage {
  readonly inspections: readonly ScaffoldInspection[];
  /** The last weather stop on this site; an inspection follows it. */
  readonly stoppedOn: string | null;
}

/** Newest first; of one day, the one added last on top. */
export const newestFirst = <T extends Pick<ScaffoldInspection, 'inspectedOn'>>(
  inspections: readonly T[],
): T[] => [...inspections].reverse().sort((a, b) => b.inspectedOn.localeCompare(a.inspectedOn));

export type ScaffoldState = 'never' | 'do-not-use' | 'weather';
/**
 * What the site's page says above the list: nothing recorded, the last one said not to use it, or
 * a weather stop came later. On the day of the stop itself nobody knows which came first, so it
 * asks. Null says only that Flie has no reason to ask, never that a scaffold is safe.
 */
export function scaffoldState(
  newest: Pick<ScaffoldInspection, 'inspectedOn' | 'result'> | undefined,
  stoppedOn: string | null,
): ScaffoldState | null {
  if (newest === undefined) return 'never';
  if (newest.result === 'do-not-use') return 'do-not-use';
  return stoppedOn !== null && stoppedOn >= newest.inspectedOn ? 'weather' : null;
}

/** One question of the ready-to-start check about risky work; it names no person. */
export interface ReadyRisk {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly kind: RiskKind;
  readonly nobodyPlanned?: boolean;
  readonly inspection?: {
    readonly reason: ScaffoldState | 'interval';
    readonly day: string | null;
  };
}
