import type {
  ApprovedExtra,
  ProjectTerm,
  ProjectTermFacts,
  ProjectTermStore,
} from '../../application/project-terms';
import { surroundings, toWeather } from './d1-public-term-store';

interface Row {
  label: string;
  public_contract: number;
  /** Null, like the rest, when no term is recorded. */
  version: number | null;
  term_count: number;
  term_unit: ProjectTerm['termUnit'];
  saturdays: number;
  start_on: string;
  extra_days: number;
  completed_on: string | null;
  accepted_days: string;
  delay_cents: number | null;
  delay_unit: ProjectTerm['delayUnit'];
  delay_max_cents: number | null;
}

/**
 * The term of a contract with a private customer (BC97, ADR 0222 amendment of 1 January 2027). Each
 * change is written with an audit event on the project, which holds the version and never a day.
 */
export class D1ProjectTermStore implements ProjectTermStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async facts(projectId: string): Promise<ProjectTermFacts | null> {
    const [terms, weather, daysOff, extras] = await this.db.batch([
      this.db
        .prepare(
          `SELECT p.label, EXISTS (SELECT 1 FROM public_contracts c WHERE c.project_id = p.id)
             AS public_contract, t.*
           FROM projects p LEFT JOIN project_terms t ON t.project_id = p.id WHERE p.id = ?`,
        )
        .bind(projectId),
      ...surroundings(this.db, 'project_terms', projectId),
      // The newest accepted version of each extra, with the customer's approval of that version.
      this.db
        .prepare(
          `SELECT q.id, r.title, a.answered_on AS approvedOn
           FROM quotations q JOIN quotation_extras e ON e.quotation_id = q.id
             JOIN quotation_revisions r ON r.quotation_id = q.id AND r.state = 'accepted'
             JOIN quotation_answers a ON a.revision_id = r.id AND a.answer = 'approved'
           WHERE q.project_id = ? AND r.number = (SELECT max(n.number) FROM quotation_revisions n
             WHERE n.quotation_id = q.id AND n.state = 'accepted')
           ORDER BY a.answered_on DESC, r.title LIMIT 20`,
        )
        .bind(projectId),
    ]);
    const row = terms?.results[0] as Row | undefined;
    if (row === undefined) return null;
    return {
      projectLabel: row.label,
      publicContract: row.public_contract === 1,
      term:
        row.version === null
          ? null
          : {
              projectId,
              termCount: row.term_count,
              termUnit: row.term_unit,
              saturdays: row.saturdays === 1,
              startOn: row.start_on,
              extraDays: row.extra_days,
              completedOn: row.completed_on,
              acceptedDays: JSON.parse(row.accepted_days) as string[],
              delayCents: row.delay_cents,
              delayUnit: row.delay_unit,
              delayMaxCents: row.delay_max_cents,
              version: row.version,
            },
      weather: toWeather(weather?.results ?? []),
      daysOff: (daysOff?.results ?? []) as ProjectTermFacts['daysOff'],
      extras: (extras?.results ?? []) as unknown as ApprovedExtra[],
    };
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

  async save(value: ProjectTerm, actorId: string, at: string): Promise<boolean> {
    const { projectId, version } = value;
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO project_terms (project_id, term_count, term_unit, saturdays, start_on,
             extra_days, completed_on, accepted_days, version, updated_at,
             delay_cents, delay_unit, delay_max_cents)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13
           WHERE ?9 = 1 OR EXISTS (SELECT 1 FROM project_terms WHERE project_id = ?1)
           ON CONFLICT (project_id) DO UPDATE SET term_count = excluded.term_count,
             term_unit = excluded.term_unit, saturdays = excluded.saturdays,
             start_on = excluded.start_on, extra_days = excluded.extra_days,
             completed_on = excluded.completed_on, accepted_days = excluded.accepted_days,
             version = excluded.version, updated_at = excluded.updated_at,
             delay_cents = excluded.delay_cents, delay_unit = excluded.delay_unit,
             delay_max_cents = excluded.delay_max_cents
           WHERE project_terms.version = excluded.version - 1`,
        )
        .bind(
          projectId,
          value.termCount,
          value.termUnit,
          value.saturdays ? 1 : 0,
          value.startOn,
          value.extraDays,
          value.completedOn,
          JSON.stringify(value.acceptedDays),
          version,
          at,
          value.delayCents,
          value.delayUnit,
          value.delayMaxCents,
        ),
      this.audit('project.term-saved', projectId, { version }, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(projectId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM project_terms WHERE project_id = ?').bind(projectId),
      this.audit('project.term-removed', projectId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
