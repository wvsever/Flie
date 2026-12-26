import type { ChainStore } from '../../application/chain';
import type { ChainParty, ChainRole, ContractClause, DeclarationStatus } from '../../domain/chain';

interface Row {
  id: string;
  project_id: string;
  parent_id: string | null;
  role: ChainRole;
  name: string;
  company_number: string | null;
  own_company: number;
  contract_value_excl_vat_cents: number | null;
  starts_on: string | null;
  ends_on: string | null;
  declaration_status: DeclarationStatus | null;
  declaration_reference: string | null;
  declared_on: string | null;
  declaration_note: string | null;
  instructions_clause: number;
  instructions_clause_on: string | null;
  instructions_clause_reference: string | null;
  contract_clauses: string;
  statement_received_on: string | null;
  evidence_asked_on: string | null;
  evidence_complete_on: string | null;
  evidence_reported_on: string | null;
  wage_statement_signed_on: string | null;
  wage_statement_reference: string | null;
  version: number;
}

const toParty = (r: Row): ChainParty => ({
  id: r.id,
  projectId: r.project_id,
  parentId: r.parent_id,
  role: r.role,
  name: r.name,
  companyNumber: r.company_number,
  ownCompany: r.own_company === 1,
  contractValueExclVatCents: r.contract_value_excl_vat_cents,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  declarationStatus: r.declaration_status,
  declarationReference: r.declaration_reference,
  declaredOn: r.declared_on,
  declarationNote: r.declaration_note,
  instructionsClause: r.instructions_clause === 1,
  instructionsClauseOn: r.instructions_clause_on,
  instructionsClauseReference: r.instructions_clause_reference,
  contractClauses: JSON.parse(r.contract_clauses) as ContractClause[],
  statementReceivedOn: r.statement_received_on,
  evidenceAskedOn: r.evidence_asked_on,
  evidenceCompleteOn: r.evidence_complete_on,
  evidenceReportedOn: r.evidence_reported_on,
  wageStatementSignedOn: r.wage_statement_signed_on,
  wageStatementReference: r.wage_statement_reference,
  version: r.version,
});

const COLUMNS = [
  'parent_id',
  'role',
  'name',
  'company_number',
  'own_company',
  'contract_value_excl_vat_cents',
  'starts_on',
  'ends_on',
  'declaration_status',
  'declaration_reference',
  'declared_on',
  'declaration_note',
  'instructions_clause',
  'instructions_clause_on',
  'instructions_clause_reference',
  'contract_clauses',
  'statement_received_on',
  'evidence_asked_on',
  'evidence_complete_on',
  'evidence_reported_on',
  'wage_statement_signed_on',
  'wage_statement_reference',
];
const values = (p: ChainParty): unknown[] => [
  p.parentId,
  p.role,
  p.name,
  p.companyNumber,
  p.ownCompany ? 1 : 0,
  p.contractValueExclVatCents,
  p.startsOn,
  p.endsOn,
  p.declarationStatus,
  p.declarationReference,
  p.declaredOn,
  p.declarationNote,
  p.instructionsClause ? 1 : 0,
  p.instructionsClauseOn,
  p.instructionsClauseReference,
  JSON.stringify(p.contractClauses),
  p.statementReceivedOn,
  p.evidenceAskedOn,
  p.evidenceCompleteOn,
  p.evidenceReportedOn,
  p.wageStatementSignedOn,
  p.wageStatementReference,
];

/** The chain of companies on a project (BC2, ADR 0030); every change writes an audit event. */
export class D1ChainStore implements ChainStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(projectId: string): Promise<ChainParty[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM project_chain_parties WHERE project_id = ? ORDER BY created_at, id LIMIT 200',
      )
      .bind(projectId)
      .all<Row>();
    return rows.results.map(toParty);
  }

  async listDirect(projectIds: readonly string[]): Promise<ChainParty[]> {
    if (projectIds.length === 0) return [];
    // One JSON parameter, so the number of projects never meets D1's bound-parameter limit.
    const rows = await this.db
      .prepare(
        `SELECT p.* FROM project_chain_parties p
         JOIN project_chain_parties o ON o.id = p.parent_id AND o.own_company = 1
         WHERE p.project_id IN (SELECT value FROM json_each(?))
         ORDER BY p.name COLLATE NOCASE, p.id LIMIT 1000`,
      )
      .bind(JSON.stringify(projectIds))
      .all<Row>();
    return rows.results.map(toParty);
  }

  async get(id: string): Promise<ChainParty | null> {
    const row = await this.db
      .prepare('SELECT * FROM project_chain_parties WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toParty(row);
  }

  private audit(
    actorId: string,
    action: string,
    party: ChainParty,
    now: string,
  ): D1PreparedStatement {
    // No names or numbers in the audit trail: the role, the status, whether the instructions
    // clause is ticked, which contract clauses are, which days of the statement are recorded, and the version.
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'project', ?, ?, json_object('partyId', ?, 'role', ?, 'declarationStatus', ?,
           'instructionsClause', json(?), 'contractClauses', json(?), 'statement', json(?), 'version', ?)
         WHERE changes() = 1`,
      )
      .bind(
        this.newId(),
        actorId,
        action,
        party.projectId,
        now,
        party.id,
        party.role,
        party.declarationStatus,
        party.instructionsClause ? 'true' : 'false',
        JSON.stringify(party.contractClauses),
        JSON.stringify({
          received: party.statementReceivedOn !== null,
          asked: party.evidenceAskedOn !== null,
          complete: party.evidenceCompleteOn !== null,
          reported: party.evidenceReportedOn !== null,
          wages: party.wageStatementSignedOn !== null,
        }),
        party.version,
      );
  }

  async create(actorId: string, party: ChainParty, now: string): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO project_chain_parties (id, project_id, ${COLUMNS.join(', ')}, version, created_at, updated_at)
             VALUES (?, ?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?, ?)`,
          )
          .bind(party.id, party.projectId, ...values(party), now, now),
        this.audit(actorId, 'project.chain-party-added', party, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    party: ChainParty,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE project_chain_parties SET ${COLUMNS.map((c) => `${c} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...values(party), now, party.id, expectedVersion),
      this.audit(actorId, 'project.chain-party-changed', party, now),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }
}
