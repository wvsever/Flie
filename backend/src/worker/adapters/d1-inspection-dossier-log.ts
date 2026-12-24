import type { InspectionDossierLog } from '../../application/inspection-dossier';

/** Records that a dossier was made (ADR 0110): for whom, which days and how many people. */
export class D1InspectionDossierLog implements InspectionDossierLog {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async made(entry: Parameters<InspectionDossierLog['made']>[0]): Promise<void> {
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, 'inspection-dossier.made', 'worksite', ?, ?,
           json_object('inspector', ?, 'from', ?, 'to', ?, 'people', ?))`,
      )
      .bind(
        this.newId(),
        entry.actorId,
        entry.worksiteId,
        entry.at,
        entry.inspector,
        entry.from,
        entry.to,
        entry.people,
      )
      .run();
  }
}
