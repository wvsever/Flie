import type {
  AcceptanceFacts,
  ProjectAcceptance,
  ProjectAcceptanceStore,
  WarrantyEnd,
} from '../../application/project-acceptances';

interface Row {
  project_id: string;
  contract_on: string | null;
  single_acceptance: number | null;
  provisional_on: string | null;
  reserved: number | null;
  reservations: string | null;
  final_on: string | null;
  guarantee_ends_on: string | null;
  version: number;
}

const flag = (value: number | null): boolean | null => (value === null ? null : value === 1);
const cell = (value: boolean | null): number | null => (value === null ? null : value ? 1 : 0);

const toAcceptance = (row: Row): ProjectAcceptance => ({
  projectId: row.project_id,
  contractOn: row.contract_on,
  singleAcceptance: flag(row.single_acceptance),
  provisionalOn: row.provisional_on,
  reserved: flag(row.reserved),
  reservations: row.reservations,
  finalOn: row.final_on,
  guaranteeEndsOn: row.guarantee_ends_on,
  version: row.version,
});

/**
 * Active projects with a provisional acceptance of a year ago or more on the day ?1 and no final one:
 * neither a day nor a record of the whole works that was not refused. A public works contract has
 * its own days, and one acceptance is the final one.
 */
export const AWAITING_FINAL = `project_acceptances a JOIN projects p ON p.id = a.project_id
  WHERE p.state = 'active' AND a.final_on IS NULL AND a.single_acceptance IS NOT 1
    AND a.provisional_on <= date(?1, '-1 year')
    AND NOT EXISTS (SELECT 1 FROM public_contracts c WHERE c.project_id = a.project_id)
    AND NOT EXISTS (SELECT 1 FROM acceptance_records r WHERE r.project_id = a.project_id
      AND r.part IS NULL AND r.kind <> 'provisional' AND r.outcome <> 'refused')`;

const WARRANTIES = `SELECT c.id, c.project_id AS projectId, p.label AS projectLabel, c.label,
    c.ends_on AS endsOn
  FROM project_certificates c JOIN projects p ON p.id = c.project_id`;

/**
 * Acceptance and guarantee dates (BC65, ADR 0129). Each change is written with an audit event on
 * the project, which holds the version and never a date or the reservations.
 */
export class D1ProjectAcceptanceStore implements ProjectAcceptanceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async facts(projectId: string): Promise<AcceptanceFacts> {
    const [own, contract, breyne, warranties] = await this.db.batch([
      this.db.prepare('SELECT * FROM project_acceptances WHERE project_id = ?').bind(projectId),
      this.db
        .prepare(
          `SELECT provisional_on AS provisionalOn, final_on AS finalOn
           FROM public_contracts WHERE project_id = ?`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `SELECT c.signed_on AS signedOn, c.provisional_on AS provisionalOn, c.final_on AS finalOn
           FROM quotation_contract_checks c JOIN quotations q ON q.id = c.quotation_id
           WHERE q.project_id = ? AND c.breyne = 'yes' ORDER BY c.updated_at DESC, q.id LIMIT 1`,
        )
        .bind(projectId),
      this.db
        .prepare(
          `${WARRANTIES} WHERE c.project_id = ? AND c.ends_on IS NOT NULL
           ORDER BY c.ends_on, c.label, c.id LIMIT 100`,
        )
        .bind(projectId),
    ]);
    const row = own?.results[0] as Row | undefined;
    return {
      acceptance: row === undefined ? null : toAcceptance(row),
      publicContract: (contract?.results[0] ?? null) as AcceptanceFacts['publicContract'],
      breyne: (breyne?.results[0] ?? null) as AcceptanceFacts['breyne'],
      warranties: (warranties?.results ?? []) as WarrantyEnd[],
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

  async save(value: ProjectAcceptance, actorId: string, at: string): Promise<boolean> {
    const { projectId, version } = value;
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO project_acceptances (project_id, contract_on, single_acceptance,
             provisional_on, reserved, reservations, final_on, guarantee_ends_on, version,
             created_at, updated_at)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?10
           WHERE ?9 = 1 OR EXISTS (SELECT 1 FROM project_acceptances WHERE project_id = ?1)
           ON CONFLICT (project_id) DO UPDATE SET contract_on = excluded.contract_on,
             single_acceptance = excluded.single_acceptance,
             provisional_on = excluded.provisional_on, reserved = excluded.reserved,
             reservations = excluded.reservations, final_on = excluded.final_on,
             guarantee_ends_on = excluded.guarantee_ends_on, version = excluded.version,
             updated_at = excluded.updated_at
           WHERE project_acceptances.version = excluded.version - 1`,
        )
        .bind(
          projectId,
          value.contractOn,
          cell(value.singleAcceptance),
          value.provisionalOn,
          cell(value.reserved),
          value.reservations,
          value.finalOn,
          value.guaranteeEndsOn,
          version,
          at,
        ),
      this.audit('project.acceptance-saved', projectId, { version }, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(projectId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM project_acceptances WHERE project_id = ?').bind(projectId),
      this.audit('project.acceptance-removed', projectId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async awaitingFinal(day: string): ReturnType<ProjectAcceptanceStore['awaitingFinal']> {
    const { results } = await this.db
      .prepare(
        `SELECT a.project_id AS projectId, p.label AS projectLabel, a.provisional_on AS provisionalOn
         FROM ${AWAITING_FINAL} ORDER BY a.provisional_on, p.label, p.id LIMIT 50`,
      )
      .bind(day)
      .all<{ projectId: string; projectLabel: string; provisionalOn: string }>();
    return results;
  }

  async ending(from: string, until: string): ReturnType<ProjectAcceptanceStore['ending']> {
    const [guarantees, warranties] = await this.db.batch([
      this.db
        .prepare(
          `SELECT a.project_id AS projectId, p.label AS projectLabel, a.guarantee_ends_on AS endsOn
           FROM project_acceptances a JOIN projects p ON p.id = a.project_id
           WHERE a.guarantee_ends_on BETWEEN ? AND ?
           ORDER BY a.guarantee_ends_on, p.label, p.id LIMIT 50`,
        )
        .bind(from, until),
      this.db
        .prepare(
          `${WARRANTIES} WHERE c.ends_on BETWEEN ? AND ? ORDER BY c.ends_on, c.label, c.id LIMIT 50`,
        )
        .bind(from, until),
    ]);
    return {
      guarantees: (guarantees?.results ?? []) as {
        projectId: string;
        projectLabel: string;
        endsOn: string;
      }[],
      warranties: (warranties?.results ?? []) as WarrantyEnd[],
    };
  }
}
