import type { PreventionDocumentStore } from '../../application/prevention-documents';
import type { PreventionDocument, PreventionKind } from '../../domain/prevention-documents';

interface Row {
  id: string;
  kind: PreventionKind;
  reference: string | null;
  organisation: string | null;
  starts_on: string;
  ends_on: string | null;
}

const toDocument = (r: Row): PreventionDocument => ({
  id: r.id,
  kind: r.kind,
  reference: r.reference,
  organisation: r.organisation,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
});

/**
 * The company's prevention documents (BC37, ADR 0084). Each change is written with its audit
 * event, which names the kind and first day, never the reference or the service.
 */
export class D1PreventionDocumentStore implements PreventionDocumentStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<PreventionDocument[]> {
    const rows = await this.db
      .prepare('SELECT * FROM prevention_documents ORDER BY kind, starts_on DESC LIMIT 100')
      .all<Row>();
    return rows.results.map(toDocument);
  }

  async get(id: string): Promise<PreventionDocument | null> {
    const row = await this.db
      .prepare('SELECT * FROM prevention_documents WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toDocument(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'prevention-document', id, ?5,
           json_object('kind', kind, 'startsOn', starts_on)
         FROM prevention_documents WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: PreventionDocument,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'start-taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO prevention_documents (id, kind, reference, organisation, starts_on, ends_on, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.kind,
            value.reference,
            value.organisation,
            value.startsOn,
            value.endsOn,
            at,
          ),
        this.audit('company.prevention-document-added', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return error.message.includes('starts_on') ? 'start-taken' : 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('company.prevention-document-removed', id, actorId, at),
      this.db.prepare('DELETE FROM prevention_documents WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
