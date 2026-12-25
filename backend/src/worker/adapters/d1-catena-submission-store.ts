import type {
  CatenaDeclarationState,
  CatenaSubmission,
  CatenaSubmissionStore,
} from '../../application/catena-declarations';
import type { LocalDate } from '../../domain/dates';

interface Row {
  id: string;
  project_id: string;
  party_id: string;
  contract_reference: string;
  parent_id: string;
  company_number: string;
  starts_on: string;
  ends_on: string | null;
  activities: string;
  risks: string;
  state: CatenaDeclarationState;
  failure: string | null;
  relationship_id: string | null;
  created_at: string;
  updated_at: string;
}

const toSubmission = (row: Row): CatenaSubmission => ({
  id: row.id,
  projectId: row.project_id,
  partyId: row.party_id,
  contractReference: row.contract_reference,
  parentId: row.parent_id,
  companyNumber: row.company_number,
  startsOn: row.starts_on,
  endsOn: row.ends_on,
  activities: JSON.parse(row.activities) as string[],
  risks: JSON.parse(row.risks) as string[],
  state: row.state,
  failure: row.failure,
  relationshipId: row.relationship_id,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

/**
 * Subcontractors declared in Catena (BC33, ADR 0187). Each change is written with its audit event
 * on the project, which holds the line of the chain and the state: no name or number.
 */
export class D1CatenaSubmissionStore implements CatenaSubmissionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(projectId: string): Promise<CatenaSubmission[]> {
    const { results } = await this.db
      .prepare(
        'SELECT * FROM catena_submissions WHERE project_id = ? ORDER BY created_at DESC, id LIMIT 500',
      )
      .bind(projectId)
      .all<Row>();
    return results.map(toSubmission);
  }

  async get(id: string): Promise<CatenaSubmission | null> {
    const row = await this.db
      .prepare('SELECT * FROM catena_submissions WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toSubmission(row);
  }

  private audit(value: CatenaSubmission, actorId: string): D1PreparedStatement {
    // Only when the write just before it counted, so a lost race leaves no event.
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, 'project.catena-submission', 'project', ?3, ?4,
           json_object('partyId', ?5, 'state', ?6)
         WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, value.projectId, value.updatedAt, value.partyId, value.state);
  }

  async add(value: CatenaSubmission, actorId: string): Promise<'added' | 'taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO catena_submissions (id, project_id, party_id, contract_reference, parent_id,
               company_number, starts_on, ends_on, activities, risks, state, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.projectId,
            value.partyId,
            value.contractReference,
            value.parentId,
            value.companyNumber,
            value.startsOn,
            value.endsOn,
            JSON.stringify(value.activities),
            JSON.stringify(value.risks),
            value.state,
            value.createdAt,
            value.updatedAt,
          ),
        this.audit(value, actorId),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'taken';
      throw error;
    }
  }

  async answer(value: CatenaSubmission, sentOn: LocalDate, actorId: string): Promise<boolean> {
    const statements = [
      this.db
        .prepare(
          `UPDATE catena_submissions SET state = ?, failure = ?, relationship_id = ?, updated_at = ?
           WHERE id = ? AND state = 'unconfirmed'`,
        )
        .bind(value.state, value.failure, value.relationshipId, value.updatedAt, value.id),
      this.audit(value, actorId),
    ];
    if (value.state === 'declared')
      statements.push(
        this.db
          .prepare(
            // Only when this answer is the one kept, and not over another declaration.
            `UPDATE project_chain_parties SET declaration_status = 'declared',
               declaration_reference = ?1, declared_on = ?2, declaration_note = NULL,
               version = version + 1, updated_at = ?3
             WHERE id = ?4 AND declaration_status <> 'declared' AND EXISTS (
               SELECT 1 FROM catena_submissions WHERE id = ?5 AND relationship_id = ?6
                 AND updated_at = ?3)`,
          )
          .bind(
            value.contractReference.slice(0, 13),
            sentOn,
            value.updatedAt,
            value.partyId,
            value.id,
            value.relationshipId,
          ),
      );
    const [result] = await this.db.batch(statements);
    return (result?.meta.changes ?? 0) === 1;
  }
}
