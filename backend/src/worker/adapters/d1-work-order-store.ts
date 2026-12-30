import type {
  WorkOrder,
  WorkOrderChange,
  WorkOrderFields,
  WorkOrderStore,
} from '../../application/work-order-ports';
import type { AsbestosAnswer } from '../../domain/asbestos-check';
import type { WorkOrderState } from '../../domain/work-orders';

interface Row {
  id: string;
  worksite_id: string;
  worksite_label: string;
  title: string;
  description: string;
  planned_on: string;
  assignee_worker_id: string | null;
  assignee_name: string | null;
  state: WorkOrderState;
  completion_note: string | null;
  version: number;
  created_at: string;
  updated_at: string;
  ground_works: number;
  ground_findings_open: number;
  ground_plans_received: number;
  asbestos_check: number;
  asbestos_answer: AsbestosAnswer | null;
  asbestos_finds_open: number;
  service_job: number;
  risk_check: number;
}

interface ChangeRow {
  id: string;
  work_order_id: string;
  action: WorkOrderChange['action'];
  actor_user_id: string;
  version_after: number;
  note: string | null;
  occurred_at: string;
}

const SELECT = `SELECT o.*, s.label AS worksite_label, w.display_name AS assignee_name,
  -- Ground works and utility plans (BC27, ADR 0066): the office's mark and open findings.
  EXISTS (SELECT 1 FROM work_order_ground_works g WHERE g.work_order_id = o.id AND g.flagged = 1) AS ground_works,
  (SELECT count(*) FROM ground_findings f WHERE f.work_order_id = o.id AND f.subject = 'ground' AND f.told_at IS NULL) AS ground_findings_open,
  -- ADR 0069: whether a plans-received day is recorded on a marked order, never the day itself.
  EXISTS (SELECT 1 FROM work_order_ground_works g WHERE g.work_order_id = o.id AND g.flagged = 1 AND g.plans_received_on IS NOT NULL) AS ground_plans_received,
  -- The asbestos check (BC48, ADR 0096), only while the company's choice is on.
  EXISTS (SELECT 1 FROM company_choice_values c
    WHERE c.name = 'asbestosCheck' AND c.value = 1) AS asbestos_check,
  (SELECT a.answer FROM work_order_asbestos a WHERE a.work_order_id = o.id) AS asbestos_answer,
  (SELECT count(*) FROM ground_findings f WHERE f.work_order_id = o.id AND f.subject = 'asbestos' AND f.told_at IS NULL) AS asbestos_finds_open,
  -- Risky work or dust the company follows (BC102, BC94; ADRs 0237 and 0238).
  (EXISTS (SELECT 1 FROM company_choice_values c
    WHERE c.name = 'competentPersons' AND c.value = 1)
    OR EXISTS (SELECT 1 FROM dust_kinds)) AS risk_check,
  -- An appliance in service or a complaint (BC57, BC64, ADR 0176), while the company shows it.
  (EXISTS (SELECT 1 FROM company_choice_values c WHERE c.name = 'workerServiceJobs' AND c.value = 1)
    AND ((EXISTS (SELECT 1 FROM appliance_work_orders l WHERE l.work_order_id = o.id)
        AND EXISTS (SELECT 1 FROM company_choice_values c WHERE c.name = 'maintenanceRegister' AND c.value = 1))
      OR (EXISTS (SELECT 1 FROM after_sales_files f WHERE f.work_order_id = o.id)
        AND EXISTS (SELECT 1 FROM company_choice_values c WHERE c.name = 'afterSales' AND c.value = 1)))) AS service_job
  FROM work_orders o
  JOIN worksites s ON s.id = o.worksite_id
  LEFT JOIN workers w ON w.id = o.assignee_worker_id`;

const toOrder = (r: Row): WorkOrder => ({
  id: r.id,
  worksiteId: r.worksite_id,
  worksiteLabel: r.worksite_label,
  title: r.title,
  description: r.description,
  plannedOn: r.planned_on,
  assigneeWorkerId: r.assignee_worker_id,
  assigneeName: r.assignee_name,
  state: r.state,
  completionNote: r.completion_note,
  version: r.version,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
  groundWorks: r.ground_works === 1,
  groundFindingsOpen: r.ground_findings_open,
  groundPlansReceived: r.ground_plans_received === 1,
  ...(r.asbestos_check === 1
    ? { asbestos: { answer: r.asbestos_answer, findsOpen: r.asbestos_finds_open } }
    : {}),
  ...(r.risk_check === 1 ? { riskyWork: true as const } : {}),
  ...(r.service_job === 1 && r.state !== 'accepted' ? { serviceJob: true as const } : {}),
});

export class D1WorkOrderStore implements WorkOrderStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<WorkOrder | null> {
    const rows = await this.db.prepare(`${SELECT} WHERE o.id = ?`).bind(id).all<Row>();
    const row = rows.results[0];
    return row === undefined ? null : toOrder(row);
  }

  async listForWorksite(worksiteId: string): Promise<WorkOrder[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE o.worksite_id = ? ORDER BY o.planned_on DESC, o.created_at DESC LIMIT 500`,
      )
      .bind(worksiteId)
      .all<Row>();
    return rows.results.map(toOrder);
  }

  async listForAssignee(workerId: string, plannedOnOrBefore: string): Promise<WorkOrder[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE o.assignee_worker_id = ? AND o.planned_on <= ? ORDER BY o.planned_on DESC, o.created_at DESC LIMIT 200`,
      )
      .bind(workerId, plannedOnOrBefore)
      .all<Row>();
    return rows.results.map(toOrder);
  }

  async listByState(state: WorkOrderState): Promise<WorkOrder[]> {
    const rows = await this.db
      .prepare(`${SELECT} WHERE o.state = ? ORDER BY o.updated_at LIMIT 200`)
      .bind(state)
      .all<Row>();
    return rows.results.map(toOrder);
  }

  async listPlannedOn(date: string): Promise<WorkOrder[]> {
    const rows = await this.db
      .prepare(`${SELECT} WHERE o.planned_on = ? ORDER BY o.created_at LIMIT 500`)
      .bind(date)
      .all<Row>();
    return rows.results.map(toOrder);
  }

  async getChange(id: string): Promise<WorkOrderChange | null> {
    const rows = await this.db
      .prepare('SELECT * FROM work_order_changes WHERE id = ?')
      .bind(id)
      .all<ChangeRow>();
    const r = rows.results[0];
    return r === undefined
      ? null
      : {
          id: r.id,
          workOrderId: r.work_order_id,
          action: r.action,
          actorUserId: r.actor_user_id,
          versionAfter: r.version_after,
          note: r.note,
          occurredAt: r.occurred_at,
        };
  }

  private changeStatements(change: WorkOrderChange, onlyIfChanged: boolean): D1PreparedStatement[] {
    const guard = onlyIfChanged ? ' WHERE changes() = 1' : '';
    return [
      this.db
        .prepare(
          `INSERT INTO work_order_changes (id, work_order_id, action, actor_user_id, version_after, note, occurred_at)
           SELECT ?, ?, ?, ?, ?, ?, ?${guard}`,
        )
        .bind(
          change.id,
          change.workOrderId,
          change.action,
          change.actorUserId,
          change.versionAfter,
          change.note,
          change.occurredAt,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'work-order', ?, ?, json_object('version', ?)
           WHERE EXISTS (SELECT 1 FROM work_order_changes WHERE id = ? AND work_order_id = ?)`,
        )
        .bind(
          this.newId(),
          change.actorUserId,
          `work-order.${change.action}`,
          change.workOrderId,
          change.occurredAt,
          change.versionAfter,
          change.id,
          change.workOrderId,
        ),
    ];
  }

  async create(
    order: WorkOrderFields,
    change: WorkOrderChange,
  ): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO work_orders (id, worksite_id, title, description, planned_on, assignee_worker_id, state, completion_note, version, created_by, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            order.id,
            order.worksiteId,
            order.title,
            order.description,
            order.plannedOn,
            order.assigneeWorkerId,
            order.state,
            order.completionNote,
            order.version,
            change.actorUserId,
            order.createdAt,
            order.updatedAt,
          ),
        ...this.changeStatements(change, false),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return 'duplicate-id';
      throw error;
    }
  }

  async update(
    order: WorkOrderFields,
    expectedVersion: number,
    change: WorkOrderChange,
  ): Promise<'updated' | 'stale' | 'duplicate-id'> {
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE work_orders SET title = ?, description = ?, planned_on = ?, assignee_worker_id = ?, state = ?,
               completion_note = ?, version = ?, updated_at = ?
             WHERE id = ? AND version = ?`,
          )
          .bind(
            order.title,
            order.description,
            order.plannedOn,
            order.assigneeWorkerId,
            order.state,
            order.completionNote,
            order.version,
            order.updatedAt,
            order.id,
            expectedVersion,
          ),
        // The history row and audit entry are written only when the update applied.
        ...this.changeStatements(change, true),
      ]);
      return (result?.meta.changes ?? 0) === 1 ? 'updated' : 'stale';
    } catch (error: unknown) {
      // A reused mutation id fails the history insert, which rolls the whole batch back.
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return 'duplicate-id';
      throw error;
    }
  }
}
