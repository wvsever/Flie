import type { FinishedProject, ProjectReferenceStore } from '../../application/project-references';

/** Finished projects to ask about as a reference (BC114, ADR 0224). */
export class D1ProjectReferenceStore implements ProjectReferenceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async finished(): Promise<FinishedProject[]> {
    // A public contract holds its own days; the acceptance page keeps those of other projects.
    const { results } = await this.db
      .prepare(
        `SELECT p.id AS projectId, p.label, c.authority AS client, c.category,
           CASE WHEN c.own_share_basis_points IS NULL THEN
             (SELECT sum(i.net_cents) FROM invoices i
              WHERE i.project_id = p.id AND i.state = 'issued')
             ELSE p.contract_value_excl_vat_cents END AS amountCents,
           c.own_share_basis_points AS shareBasisPoints,
           coalesce(t.start_on, (SELECT min(h.shift_date) FROM shifts h
             JOIN worksites s ON s.id = h.worksite_id
             WHERE s.project_id = p.id AND h.day_off_reason IS NULL)) AS startedOn,
           CASE WHEN c.project_id IS NULL THEN coalesce(a.provisional_on, a.final_on)
             ELSE coalesce(c.completed_on, c.provisional_on, c.final_on) END AS endedOn,
           n.project_id IS NOT NULL AS refused
         FROM projects p
         LEFT JOIN public_contracts c ON c.project_id = p.id
         LEFT JOIN public_terms t ON t.project_id = p.id
         LEFT JOIN project_acceptances a ON a.project_id = p.id
         LEFT JOIN project_reference_refusals n ON n.project_id = p.id
         WHERE CASE WHEN c.project_id IS NULL THEN a.final_on ELSE c.final_on END IS NOT NULL
           AND NOT EXISTS (SELECT 1 FROM project_references r WHERE r.project_id = p.id)
         ORDER BY endedOn DESC, p.label, p.id LIMIT 200`,
      )
      .all<Omit<FinishedProject, 'refused'> & { refused: number }>();
    return results.map((row) => ({
      ...row,
      // Only credited, or nothing left: no amount to propose.
      amountCents: (row.amountCents ?? 0) > 0 ? row.amountCents : null,
      refused: row.refused === 1,
    }));
  }

  async projectExists(projectId: string): Promise<boolean> {
    return (
      (await this.db.prepare('SELECT 1 FROM projects WHERE id = ?').bind(projectId).first()) !==
      null
    );
  }

  async refuse(projectId: string, refused: boolean, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      refused
        ? this.db
            .prepare(
              `INSERT INTO project_reference_refusals (project_id, refused_at)
               SELECT id, ?2 FROM projects WHERE id = ?1 ON CONFLICT DO NOTHING`,
            )
            .bind(projectId, at)
        : this.db
            .prepare('DELETE FROM project_reference_refusals WHERE project_id = ?')
            .bind(projectId),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'project', ?, ?, '{}' WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          actorId,
          refused ? 'project.reference-refused' : 'project.reference-refusal-undone',
          projectId,
          at,
        ),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
