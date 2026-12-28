import type {
  PartnershipShare,
  PartyRecognition,
  RecognitionStore,
} from '../../application/recognitions';
import type { CompanyRecognition } from '../../domain/recognitions';

interface Row {
  id: string;
  category: string;
  class: number;
  register_number: string | null;
  provisional: number;
  valid_until: string | null;
}

const toRecognition = (r: Row): CompanyRecognition => ({
  id: r.id,
  category: r.category,
  recognitionClass: r.class,
  registerNumber: r.register_number,
  provisional: r.provisional === 1,
  validUntil: r.valid_until,
});

/**
 * The company's recognitions (BC31, ADR 0083). Each change is written with its audit event, which
 * names the category and class, never the register number.
 */
export class D1RecognitionStore implements RecognitionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<CompanyRecognition[]> {
    const rows = await this.db
      .prepare('SELECT * FROM company_recognitions ORDER BY category LIMIT 100')
      .all<Row>();
    return rows.results.map(toRecognition);
  }

  async get(id: string): Promise<CompanyRecognition | null> {
    const row = await this.db
      .prepare('SELECT * FROM company_recognitions WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toRecognition(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'company-recognition', id, ?5,
           json_object('category', category, 'class', class)
         FROM company_recognitions WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: CompanyRecognition,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'category-taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO company_recognitions (id, category, class, register_number, provisional, valid_until, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.category,
            value.recognitionClass,
            value.registerNumber,
            value.provisional ? 1 : 0,
            value.validUntil,
            at,
          ),
        this.audit('company.recognition-added', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return error.message.includes('category') ? 'category-taken' : 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('company.recognition-removed', id, actorId, at),
      this.db.prepare('DELETE FROM company_recognitions WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async ofChain(projectId: string): Promise<PartyRecognition[]> {
    const rows = await this.db
      .prepare(
        `SELECT c.id AS party_id, d.label, d.reference, d.valid_from, d.valid_until
         FROM project_chain_parties c
         JOIN employer_official_ids o ON o.kind = 'enterprise' AND o.number = c.company_number
         JOIN dossier_documents d ON d.employer_id = o.employer_id
           AND d.kind = 'recognition' AND d.withdrawn_on IS NULL
         WHERE c.project_id = ?
         ORDER BY c.id, d.valid_from DESC, d.id LIMIT 500`,
      )
      .bind(projectId)
      .all<{
        party_id: string;
        label: string | null;
        reference: string | null;
        valid_from: string;
        valid_until: string | null;
      }>();
    return rows.results.map((r) => ({
      partyId: r.party_id,
      label: r.label,
      reference: r.reference,
      validFrom: r.valid_from,
      validUntil: r.valid_until,
    }));
  }

  async shares(): Promise<PartnershipShare[]> {
    const rows = await this.db
      .prepare(
        `SELECT project_id AS projectId, own_share_basis_points AS basisPoints
         FROM public_contracts WHERE own_share_basis_points IS NOT NULL ORDER BY project_id`,
      )
      .all<PartnershipShare>();
    return rows.results;
  }
}
