import type { AfterSalesRepair, JobVisit, ServiceJobStore } from '../../application/service-jobs';
import { REPAIRS_PER_FILE } from '../../domain/service-jobs';
import { isDuplicate } from './d1-records';

const REPAIR = `SELECT id, file_id AS fileId, done_on AS doneOn, outcome, note FROM after_sales_repairs`;

/**
 * What a technician reads and records on a work order (ADR 0176). A change is written with its
 * audit event on the appliance or the complaint, which never holds what was typed.
 */
export class D1ServiceJobStore implements ServiceJobStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async subjects(orderId: string): Promise<{ applianceId: string | null; fileId: string | null }> {
    const row = await this.db
      .prepare(
        `SELECT (SELECT appliance_id FROM appliance_work_orders WHERE work_order_id = ?1) AS applianceId,
           (SELECT id FROM after_sales_files WHERE work_order_id = ?1
             ORDER BY reported_on DESC, id LIMIT 1) AS fileId`,
      )
      .bind(orderId)
      .first<{ applianceId: string | null; fileId: string | null }>();
    return row ?? { applianceId: null, fileId: null };
  }

  async visits(applianceId: string, limit: number): Promise<JobVisit[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, done_on AS doneOn, kind, refrigerant, quantity_grams AS quantityGrams, reason,
           findings, parts
         FROM appliance_visits WHERE appliance_id = ?
         ORDER BY done_on DESC, created_at DESC, id LIMIT ?`,
      )
      .bind(applianceId, limit)
      .all<JobVisit>();
    return rows.results;
  }

  async numbers(
    workerId: string,
  ): Promise<{ workerNumber: string | null; companyNumber: string | null }> {
    const row = await this.db
      .prepare(
        `SELECT worker_number AS workerNumber, company_number AS companyNumber FROM appliance_visits
         WHERE worker_id = ? ORDER BY done_on DESC, created_at DESC, id LIMIT 1`,
      )
      .bind(workerId)
      .first<{ workerNumber: string | null; companyNumber: string | null }>();
    return row ?? { workerNumber: null, companyNumber: null };
  }

  async photoIds(fileId: string): Promise<string[]> {
    const rows = await this.db
      .prepare(
        `SELECT id FROM after_sales_photos WHERE file_id = ? AND state = 'stored'
         ORDER BY created_at, id`,
      )
      .bind(fileId)
      .all<{ id: string }>();
    return rows.results.map(({ id }) => id);
  }

  async repairs(fileId: string): Promise<AfterSalesRepair[]> {
    const rows = await this.db
      .prepare(
        `${REPAIR} WHERE file_id = ? ORDER BY done_on DESC, created_at DESC, id
         LIMIT ${String(REPAIRS_PER_FILE)}`,
      )
      .bind(fileId)
      .all<AfterSalesRepair>();
    return rows.results;
  }

  repair(id: string): Promise<AfterSalesRepair | null> {
    return this.db.prepare(`${REPAIR} WHERE id = ?`).bind(id).first<AfterSalesRepair>();
  }

  /** Written first for a removal, while the row still says which file it belongs to. */
  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'after-sales-file', file_id, ?5,
           json_object('repairId', id, 'doneOn', done_on, 'outcome', outcome)
         FROM after_sales_repairs WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async addRepair(
    repair: AfterSalesRepair,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO after_sales_repairs (id, file_id, done_on, outcome, note, recorded_by, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(repair.id, repair.fileId, repair.doneOn, repair.outcome, repair.note, actorId, at),
        this.audit('after-sales-file.repair-added', repair.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async removeRepair(id: string, actorId: string, at: string): Promise<boolean> {
    const [, result] = await this.db.batch([
      this.audit('after-sales-file.repair-removed', id, actorId, at),
      this.db.prepare('DELETE FROM after_sales_repairs WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async link(applianceId: string, orderId: string, actorId: string, at: string): Promise<boolean> {
    const [, , found] = await this.db.batch<{ found: number }>([
      this.db
        .prepare(
          `INSERT INTO appliance_work_orders (work_order_id, appliance_id, created_at)
           SELECT o.id, a.id, ?3 FROM work_orders o JOIN maintained_appliances a
             ON a.worksite_id = o.worksite_id
           WHERE o.id = ?2 AND a.id = ?1 ON CONFLICT DO NOTHING`,
        )
        .bind(applianceId, orderId, at),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'maintained-appliance.order-linked', 'maintained-appliance', ?, ?,
             json_object('workOrderId', ?) WHERE changes() > 0`,
        )
        .bind(this.newId(), actorId, applianceId, at, orderId),
      this.db
        .prepare(
          'SELECT 1 AS found FROM appliance_work_orders WHERE work_order_id = ? AND appliance_id = ?',
        )
        .bind(orderId, applianceId),
    ]);
    return (found?.results.length ?? 0) > 0;
  }
}
