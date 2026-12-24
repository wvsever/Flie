import type { AsbestosAnswerFields, AsbestosOutcomeFields } from '../domain/asbestos-check';

/** What the office knows about one work order (BC48, ADR 0096). */
export interface AsbestosRecord extends AsbestosAnswerFields {
  readonly workOrderId: string;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

/** What followed one find of suspect material. */
export interface AsbestosOutcome extends AsbestosOutcomeFields {
  readonly findingId: string;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

/** Who saves, when, and the version it becomes. */
export interface Stamp {
  readonly version: number;
  readonly actorUserId: string;
  readonly at: string;
}

/** Persistence for the asbestos check. Every write has its audit event, without the typed values. */
export interface AsbestosCheckStore {
  get(workOrderId: string): Promise<AsbestosRecord | null>;
  /** Inserts version 1 or updates from the version before; 'stale' when someone saved first. */
  save(workOrderId: string, fields: AsbestosAnswerFields, stamp: Stamp): Promise<'saved' | 'stale'>;
  /** The outcomes recorded for a work order's finds. */
  listOutcomes(workOrderId: string): Promise<AsbestosOutcome[]>;
  saveOutcome(
    findingId: string,
    fields: AsbestosOutcomeFields,
    stamp: Stamp,
  ): Promise<'saved' | 'stale'>;
}
