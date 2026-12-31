import type {
  RoofPremium,
  RoofPremiumDue,
  RoofPremiumFacts,
  RoofPremiumStore,
} from '../../application/roof-premiums';
import type { LocalDate } from '../../domain/dates';
import { roofStepDue, type DatedRoof, type RoofPremiumFields } from '../../domain/roof-premiums';

/** Premiums not asked for yet, of a project with a site in Flanders; also after the works. */
const OPEN_ROOFS = `project_roof_premiums r JOIN projects p ON p.id = r.project_id
  WHERE json_extract(r.facts, '$.paymentAskedOn') IS NULL
    AND EXISTS (SELECT 1 FROM worksites w WHERE w.project_id = r.project_id AND w.region = 'flanders')`;
/** Their facts for the weekly office e-mail, without a project (BC111). */
export const DATED_ROOFS = `(SELECT json_group_array(json(r.facts)) FROM ${OPEN_ROOFS})`;

/**
 * The asbestos roof premium of a project (BC111, ADR 0218). Each change is written with an audit
 * event on the project, which holds the version and never a fact.
 */
export class D1RoofPremiumStore implements RoofPremiumStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async facts(projectId: string): Promise<RoofPremiumFacts> {
    const [own, sites] = await this.db.batch([
      this.db
        .prepare('SELECT facts, version FROM project_roof_premiums WHERE project_id = ?')
        .bind(projectId),
      this.db
        .prepare(
          `SELECT EXISTS (SELECT 1 FROM worksites WHERE project_id = ?
             AND region = 'flanders') AS flanders`,
        )
        .bind(projectId),
    ]);
    const row = own?.results[0] as { facts: string; version: number } | undefined;
    const site = sites?.results[0] as { flanders: number } | undefined;
    return {
      premium:
        row === undefined
          ? null
          : { projectId, ...(JSON.parse(row.facts) as RoofPremiumFields), version: row.version },
      inFlanders: site?.flanders === 1,
    };
  }

  async due(today: LocalDate): Promise<RoofPremiumDue[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.project_id AS projectId, p.label AS projectLabel, r.facts FROM ${OPEN_ROOFS} LIMIT 500`,
      )
      .all<{ projectId: string; projectLabel: string; facts: string }>();
    return rows.results
      .flatMap(({ projectId, projectLabel, facts }) => {
        const next = roofStepDue(JSON.parse(facts) as DatedRoof, today);
        return next === null ? [] : [{ projectId, projectLabel, ...next }];
      })
      .sort((a, b) => a.lastOn.localeCompare(b.lastOn));
  }

  /** Written only when the statement before it changed a row. */
  private audit(
    action: string,
    projectId: string,
    metadata: object,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'project', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, projectId, at, JSON.stringify(metadata));
  }

  async save(value: RoofPremium, actorId: string, at: string): Promise<boolean> {
    const { projectId, version, ...facts } = value;
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO project_roof_premiums (project_id, facts, version, created_at, updated_at)
           SELECT ?1, ?2, ?3, ?4, ?4
           WHERE ?3 = 1 OR EXISTS (SELECT 1 FROM project_roof_premiums WHERE project_id = ?1)
           ON CONFLICT (project_id) DO UPDATE SET facts = excluded.facts,
             version = excluded.version, updated_at = excluded.updated_at
           WHERE project_roof_premiums.version = excluded.version - 1`,
        )
        .bind(projectId, JSON.stringify(facts), version, at),
      this.audit('project.roof-premium-saved', projectId, { version }, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(projectId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM project_roof_premiums WHERE project_id = ?').bind(projectId),
      this.audit('project.roof-premium-removed', projectId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
