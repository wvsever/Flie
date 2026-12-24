import type {
  CertificateRegion,
  ProjectCertificateStore,
} from '../../application/project-certificates';
import type { CertificateKind, ProjectCertificate } from '../../domain/project-certificates';

interface Row {
  id: string;
  project_id: string;
  kind: CertificateKind;
  label: string | null;
  state: ProjectCertificate['state'];
  reference: string | null;
  issuer: string | null;
  issued_on: string | null;
  ends_on: string | null;
}

const toCertificate = (r: Row): ProjectCertificate => ({
  id: r.id,
  projectId: r.project_id,
  kind: r.kind,
  label: r.label,
  state: r.state,
  reference: r.reference,
  issuer: r.issuer,
  issuedOn: r.issued_on,
  endsOn: r.ends_on,
});

/**
 * A project's certificate checklist (BC40, ADR 0079). Each change is written with its audit event
 * on the project; the audit names the kind and the state, never the reference or the issuer.
 */
export class D1ProjectCertificateStore implements ProjectCertificateStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(projectId: string): Promise<ProjectCertificate[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM project_certificates WHERE project_id = ? ORDER BY kind, label, id LIMIT 200',
      )
      .bind(projectId)
      .all<Row>();
    return rows.results.map(toCertificate);
  }

  async siteRegions(projectId: string): Promise<CertificateRegion[]> {
    const rows = await this.db
      .prepare(
        `SELECT DISTINCT region FROM worksites
         WHERE project_id = ? AND state = 'active' AND region IS NOT NULL ORDER BY region`,
      )
      .bind(projectId)
      .all<{ region: CertificateRegion }>();
    return rows.results.map((row) => row.region);
  }

  async inBelgium(projectId: string): Promise<boolean> {
    const row = await this.db
      .prepare(
        `SELECT 1 AS found FROM worksites
         WHERE project_id = ? AND state = 'active' AND country = 'BE' LIMIT 1`,
      )
      .bind(projectId)
      .first<{ found: number }>();
    return row !== null;
  }

  async get(id: string): Promise<ProjectCertificate | null> {
    const row = await this.db
      .prepare('SELECT * FROM project_certificates WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toCertificate(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'project', project_id, ?5,
           json_object('certificateId', id, 'kind', kind, 'state', state)
         FROM project_certificates WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: ProjectCertificate,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'kind-taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO project_certificates (id, project_id, kind, label, state, reference, issuer, issued_on, ends_on, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.projectId,
            value.kind,
            value.label,
            value.state,
            value.reference,
            value.issuer,
            value.issuedOn,
            value.endsOn,
            at,
          ),
        this.audit('project.certificate-added', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return /project_id|kind/.test(error.message) ? 'kind-taken' : 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says which project it was.
    const [, result] = await this.db.batch([
      this.audit('project.certificate-removed', id, actorId, at),
      this.db.prepare('DELETE FROM project_certificates WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
