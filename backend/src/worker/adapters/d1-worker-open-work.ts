import type { WorkerOpenWork } from '../../application/worker-open-work';
import type { LocalDate } from '../../domain/dates';

/** Reads what a worker still has on the sites (BC53, ADR 0095 amendment). */
export class D1WorkerOpenWork {
  constructor(private readonly db: D1Database) {}

  async of(workerId: string, today: LocalDate): Promise<WorkerOpenWork> {
    const [assignments, workOrders] = await this.db.batch([
      this.db
        .prepare(
          `SELECT a.worksite_id AS worksiteId, s.label AS siteLabel, a.site_role AS siteRole,
             a.starts_on AS startsOn, a.ends_on AS endsOn
           FROM assignments a JOIN worksites s ON s.id = a.worksite_id
           WHERE a.worker_id = ?1 AND s.state = 'active' AND (a.ends_on IS NULL OR a.ends_on >= ?2)
           ORDER BY a.site_role DESC, s.label COLLATE NOCASE, a.id LIMIT 200`,
        )
        .bind(workerId, today),
      this.db
        .prepare(
          `SELECT o.id, o.worksite_id AS worksiteId, s.label AS siteLabel, o.title,
             o.planned_on AS plannedOn
           FROM work_orders o JOIN worksites s ON s.id = o.worksite_id
           WHERE o.assignee_worker_id = ? AND o.state IN ('assigned', 'in-progress')
             AND s.state = 'active'
           ORDER BY o.planned_on, o.id LIMIT 200`,
        )
        .bind(workerId),
    ]);
    return {
      assignments: (assignments?.results ?? []) as unknown as WorkerOpenWork['assignments'],
      workOrders: (workOrders?.results ?? []) as unknown as WorkerOpenWork['workOrders'],
    };
  }
}
