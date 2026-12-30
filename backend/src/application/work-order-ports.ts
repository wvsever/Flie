import type { AsbestosAnswer } from '../domain/asbestos-check';
import type { WorkOrderAction, WorkOrderState } from '../domain/work-orders';

export interface WorkOrder {
  readonly id: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly title: string;
  readonly description: string;
  readonly plannedOn: string;
  readonly assigneeWorkerId: string | null;
  readonly assigneeName: string | null;
  readonly state: WorkOrderState;
  readonly completionNote: string | null;
  readonly version: number;
  readonly createdAt: string;
  readonly updatedAt: string;
  /** Marked as mechanical ground works by the office (BC27, ADR 0066); read-only here. */
  readonly groundWorks: boolean;
  /** Findings of unexpected cables or pipes the office has not yet recorded telling anyone. */
  readonly groundFindingsOpen: number;
  /**
   * Marked and a day recorded for the plans received (BC27, ADR 0069): the ready-to-start note
   * "ground works planned, no plans recorded as received" reads it; never the day itself.
   */
  readonly groundPlansReceived: boolean;
  /**
   * What the office knows about asbestos, and the finds with nobody recorded as told (BC48, ADR
   * 0096). Absent while the company's choice is off.
   */
  readonly asbestos?: { readonly answer: AsbestosAnswer | null; readonly findsOpen: number };
  /**
   * True when the order is for an appliance in service or a complaint after handover, and the
   * company shows those to the technician (ADR 0176); absent otherwise.
   */
  readonly serviceJob?: true;
  /** While the company ticks risky work on orders (BC102, ADR 0237); absent otherwise. */
  readonly riskyWork?: true;
}

export interface WorkOrderChange {
  /** The client's mutation id. */
  readonly id: string;
  readonly workOrderId: string;
  readonly action: WorkOrderAction | 'create' | 'edit';
  readonly actorUserId: string;
  readonly versionAfter: number;
  readonly note: string | null;
  readonly occurredAt: string;
}

/** The stored fields a change writes; names are filled in on read. */
export type WorkOrderFields = Omit<
  WorkOrder,
  | 'worksiteLabel'
  | 'assigneeName'
  | 'groundWorks'
  | 'groundFindingsOpen'
  | 'groundPlansReceived'
  | 'asbestos'
  | 'serviceJob'
  | 'riskyWork'
>;

/** Persistence for work orders and their append-only history. */
export interface WorkOrderStore {
  get(id: string): Promise<WorkOrder | null>;
  /** Newest planned first, at most 500. */
  listForWorksite(worksiteId: string): Promise<WorkOrder[]>;
  /** Orders assigned to the worker planned on or before the date, newest first, at most 200. */
  listForAssignee(workerId: string, plannedOnOrBefore: string): Promise<WorkOrder[]>;
  /** Orders in one state across all sites, oldest change first, at most 200. */
  listByState(state: WorkOrder['state']): Promise<WorkOrder[]>;
  /** Orders planned on the day across all sites, at most 500 (ADR 0069, ready-to-start). */
  listPlannedOn(date: string): Promise<WorkOrder[]>;
  getChange(id: string): Promise<WorkOrderChange | null>;
  /** Inserts the order with its 'create' change; 'duplicate-id' when either id exists. */
  create(order: WorkOrderFields, change: WorkOrderChange): Promise<'created' | 'duplicate-id'>;
  /**
   * Writes the new fields when the stored version still equals `expectedVersion`,
   * and records the change in the same batch. 'stale' when the order moved on.
   */
  update(
    order: WorkOrderFields,
    expectedVersion: number,
    change: WorkOrderChange,
  ): Promise<'updated' | 'stale' | 'duplicate-id'>;
}
