import type {
  EnergyDeclaration,
  EnergyDeclarationDue,
  EnergyDeclarationFacts,
  EnergyDeclarationStore,
} from '../../application/energy-declarations';
import { ENERGY_DECLARATIONS_OPEN } from './energy-declarations-due';

interface Row {
  project_id: string;
  to_sell: number | null;
  new_building: number | null;
  reporter_on: string | null;
  start_declared_on: string | null;
  permit_on: string | null;
  first_use_on: string | null;
  works_ended_on: string | null;
  declared_on: string | null;
  deed_clause_on: string | null;
  interim_report_on: string | null;
  data_given_on: string | null;
  certificate_given_on: string | null;
  version: number;
}

const flag = (value: number | null): boolean | null => (value === null ? null : value === 1);
const cell = (value: boolean | null): number | null => (value === null ? null : value ? 1 : 0);

const toDeclaration = (row: Row): EnergyDeclaration => ({
  projectId: row.project_id,
  toSell: flag(row.to_sell),
  newBuilding: flag(row.new_building),
  reporterOn: row.reporter_on,
  startDeclaredOn: row.start_declared_on,
  permitOn: row.permit_on,
  firstUseOn: row.first_use_on,
  worksEndedOn: row.works_ended_on,
  declaredOn: row.declared_on,
  deedClauseOn: row.deed_clause_on,
  interimReportOn: row.interim_report_on,
  dataGivenOn: row.data_given_on,
  certificateGivenOn: row.certificate_given_on,
  version: row.version,
});

/**
 * The energy performance declaration of a project (BC101, ADR 0217). Each change is written with an
 * audit event on the project, which holds the version and never a day.
 */
export class D1EnergyDeclarationStore implements EnergyDeclarationStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async facts(projectId: string): Promise<EnergyDeclarationFacts> {
    const [own, marks] = await this.db.batch([
      this.db
        .prepare('SELECT * FROM project_energy_declarations WHERE project_id = ?')
        .bind(projectId),
      this.db
        .prepare(
          `SELECT EXISTS (SELECT 1 FROM worksites WHERE project_id = ?1 AND state = 'active'
               AND region = 'flanders') AS flanders,
             EXISTS (SELECT 1 FROM quotation_contract_checks c JOIN quotations q
               ON q.id = c.quotation_id WHERE q.project_id = ?1 AND c.breyne = 'yes') AS breyne`,
        )
        .bind(projectId),
    ]);
    const row = own?.results[0] as Row | undefined;
    const mark = marks?.results[0] as { flanders: number; breyne: number } | undefined;
    return {
      declaration: row === undefined ? null : toDeclaration(row),
      inFlanders: mark?.flanders === 1,
      breyne: mark?.breyne === 1,
    };
  }

  async due(until: string): Promise<EnergyDeclarationDue[]> {
    const rows = await this.db
      .prepare(
        `SELECT projectId, projectLabel, lastOn FROM ${ENERGY_DECLARATIONS_OPEN}
         WHERE lastOn <= ? ORDER BY lastOn, projectLabel, projectId LIMIT 50`,
      )
      .bind(until)
      .all<EnergyDeclarationDue>();
    return rows.results;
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

  async save(value: EnergyDeclaration, actorId: string, at: string): Promise<boolean> {
    const { projectId, version } = value;
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO project_energy_declarations (project_id, to_sell, new_building,
             reporter_on, start_declared_on, permit_on, first_use_on, works_ended_on, declared_on, deed_clause_on, interim_report_on, data_given_on, certificate_given_on, version, created_at, updated_at)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?15
           WHERE ?14 = 1
             OR EXISTS (SELECT 1 FROM project_energy_declarations WHERE project_id = ?1)
           ON CONFLICT (project_id) DO UPDATE SET to_sell = excluded.to_sell, new_building = excluded.new_building, reporter_on = excluded.reporter_on, start_declared_on = excluded.start_declared_on, permit_on = excluded.permit_on, first_use_on = excluded.first_use_on, works_ended_on = excluded.works_ended_on, declared_on = excluded.declared_on, deed_clause_on = excluded.deed_clause_on, interim_report_on = excluded.interim_report_on, data_given_on = excluded.data_given_on, certificate_given_on = excluded.certificate_given_on, version = excluded.version, updated_at = excluded.updated_at
           WHERE project_energy_declarations.version = excluded.version - 1`,
        )
        .bind(
          projectId,
          cell(value.toSell),
          cell(value.newBuilding),
          value.reporterOn,
          value.startDeclaredOn,
          value.permitOn,
          value.firstUseOn,
          value.worksEndedOn,
          value.declaredOn,
          value.deedClauseOn,
          value.interimReportOn,
          value.dataGivenOn,
          value.certificateGivenOn,
          version,
          at,
        ),
      this.audit('project.energy-declaration-saved', projectId, { version }, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(projectId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db
        .prepare('DELETE FROM project_energy_declarations WHERE project_id = ?')
        .bind(projectId),
      this.audit('project.energy-declaration-removed', projectId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
