import type { InspectionDossierLog, MadeDossier } from '../../application/inspection-dossier';

/** That a dossier was made (ADR 0110): for whom, which days and how many people. */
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

  async list(worksiteId: string, limit: number): Promise<MadeDossier[]> {
    const rows = await this.db
      .prepare(
        `SELECT e.occurred_at AS madeAt, json_extract(e.metadata, '$.inspector') AS inspector,
           json_extract(e.metadata, '$.from') AS "from", json_extract(e.metadata, '$.to') AS "to",
           json_extract(e.metadata, '$.people') AS people, u.display_name AS byName
         FROM audit_events e LEFT JOIN users u ON u.id = e.actor_user_id
         WHERE e.resource_type = 'worksite' AND e.resource_id = ?
           AND e.action = 'inspection-dossier.made'
         ORDER BY e.occurred_at DESC, e.rowid DESC LIMIT ?`,
      )
      .bind(worksiteId, limit)
      .all<MadeDossier>();
    return rows.results;
  }
}
