/**
 * The asbestos check on a work order (BC48, ADR 0096): the shapes the server sends and the pure
 * helpers the page uses. Records only: nothing here says a job is safe or may start.
 */
import type { OutboxAction } from '../offline/outbox';
import type { AsbestosRemoval } from './asbestos-removal-rules';

export const ASBESTOS_ANSWERS = [
  'inventory',
  'identified',
  'none-suspect',
  'no-existing',
  'doubt',
] as const;
export type AsbestosAnswer = (typeof ASBESTOS_ANSWERS)[number];
export type AsbestosResult = 'asbestos' | 'not-in-sample';

export interface AsbestosRecord {
  readonly answer: AsbestosAnswer | null;
  readonly answeredOn: string | null;
  readonly reference: string | null;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

export interface AsbestosOutcome {
  readonly result: AsbestosResult | null;
  readonly resultOn: string | null;
  readonly resultReference: string | null;
  readonly restartOn: string | null;
  readonly restartBy: string | null;
  readonly version: number;
}

export interface AsbestosFind {
  readonly id: string;
  readonly damaged: boolean;
  readonly note: string | null;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly toldWhom: string | null;
  readonly toldAt: string | null;
  readonly toldByName: string | null;
  readonly version: number;
  readonly photos: readonly { readonly id: string; readonly createdAt: string }[];
  readonly outcome: AsbestosOutcome | null;
}

export interface AsbestosPage {
  readonly enabled: boolean;
  readonly workOrder: {
    readonly id: string;
    readonly title: string;
    readonly description: string;
    readonly worksiteId: string;
    readonly worksiteLabel: string;
    readonly plannedOn: string;
    readonly address?: string;
    readonly region?: 'flanders' | 'brussels' | 'wallonia' | null;
  };
  readonly record: AsbestosRecord | null;
  /** Own removal work, to administrators and the site's supervisor while recorded (ADR 0198). */
  readonly removal?: AsbestosRemoval | null;
  readonly finds: readonly AsbestosFind[];
  readonly canEdit: boolean;
  readonly canReport: boolean;
}

/** A find as the page shows it: the server's, or one still waiting in this phone's outbox. */
export interface ShownFind extends AsbestosFind {
  readonly waiting: boolean;
}

export const asbestosFindsPath = (workOrderId: string): string =>
  `/work-orders/${workOrderId}/asbestos-finds`;

/** The server's finds, then the ones on this phone the server does not have yet. */
export function withQueuedFinds(
  finds: readonly AsbestosFind[],
  queued: readonly OutboxAction[],
  myName: string,
): ShownFind[] {
  const known = new Set(finds.map((find) => find.id));
  const waiting = queued.flatMap((action): ShownFind[] => {
    const { id, damaged, note } = action.body;
    if (action.state !== 'pending' || typeof id !== 'string' || known.has(id)) return [];
    return [
      {
        id,
        damaged: damaged === true,
        note: typeof note === 'string' ? note : null,
        recordedByName: myName,
        recordedAt: action.capturedAt,
        toldWhom: null,
        toldAt: null,
        toldByName: null,
        version: 0,
        photos: [],
        outcome: null,
        waiting: true,
      },
    ];
  });
  return [...finds.map((find) => ({ ...find, waiting: false })), ...waiting];
}

/** The lines that hold something, one per line: a text to copy never shows an empty label. */
export const textOf = (lines: readonly (string | null)[]): string =>
  lines.filter((line) => line !== null && line.trim() !== '').join('\n');
