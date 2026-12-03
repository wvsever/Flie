import type {
  LinkWithProject,
  NewProjectLink,
  ProjectLinkStore,
  StoredProjectLink,
} from '../../application/project-link-ports';

interface Row {
  id: string;
  project_id: string;
  label: string;
  expires_on: string;
  created_by: string;
  created_by_name: string;
  created_at: string;
  revoked_at: string | null;
  open_count: number;
  last_opened_at: string | null;
}

interface RowWithProject extends Row {
  project_label: string;
  project_state: 'active' | 'archived';
}

// Never the token hash: nothing outside findByTokenHash's WHERE clause reads it.
const SELECT = `SELECT l.id, l.project_id, l.label, l.expires_on, l.created_by, u.display_name AS created_by_name,
    l.created_at, l.revoked_at, l.open_count, l.last_opened_at
  FROM project_links l
  JOIN users u ON u.id = l.created_by`;

const toLink = (r: Row): StoredProjectLink => ({
  id: r.id,
  projectId: r.project_id,
  label: r.label,
  expiresOn: r.expires_on,
  createdBy: r.created_by,
  createdByName: r.created_by_name,
  createdAt: r.created_at,
  revokedAt: r.revoked_at,
  openCount: r.open_count,
  lastOpenedAt: r.last_opened_at,
});

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

const changes = (result: D1Result | undefined): number => result?.meta.changes ?? 0;

/** Project links in D1 (BC18 slice 2). Audit events are written in the same batch as changes. */
export class D1ProjectLinkStore implements ProjectLinkStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: string,
    linkId: string,
    at: string,
    projectId: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'project-link', ?, ?, json_object('projectId', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, linkId, at, projectId);
  }

  async listForProject(projectId: string): Promise<StoredProjectLink[]> {
    const rows = await this.db
      .prepare(`${SELECT} WHERE l.project_id = ? ORDER BY l.created_at DESC, l.id LIMIT 200`)
      .bind(projectId)
      .all<Row>();
    return rows.results.map(toLink);
  }

  async get(id: string): Promise<StoredProjectLink | null> {
    const row = await this.db.prepare(`${SELECT} WHERE l.id = ?`).bind(id).first<Row>();
    return row === null ? null : toLink(row);
  }

  async create(
    actorId: string,
    link: NewProjectLink,
    tokenHash: string,
  ): Promise<'created' | 'duplicate-id' | 'project-archived'> {
    try {
      const [inserted] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO project_links (id, project_id, label, token_hash, expires_on, created_by, created_at)
             SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7
             WHERE EXISTS (SELECT 1 FROM projects WHERE id = ?2 AND state = 'active')`,
          )
          .bind(
            link.id,
            link.projectId,
            link.label,
            tokenHash,
            link.expiresOn,
            actorId,
            link.createdAt,
          ),
        this.audit(actorId, 'project-link.created', link.id, link.createdAt, link.projectId),
      ]);
      return changes(inserted) === 1 ? 'created' : 'project-archived';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async revoke(actorId: string, id: string, at: string): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE project_links SET revoked_at = ?1, revoked_by = ?2 WHERE id = ?3 AND revoked_at IS NULL`,
        )
        .bind(at, actorId, id),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'project-link.revoked', 'project-link', id, ?, json_object('projectId', project_id)
           FROM project_links WHERE id = ? AND changes() = 1`,
        )
        .bind(this.newId(), actorId, at, id),
    ]);
    return changes(updated) === 1;
  }

  async findByTokenHash(tokenHash: string): Promise<LinkWithProject | null> {
    const row = await this.db
      .prepare(
        `SELECT l.id, l.project_id, l.label, l.expires_on, l.created_by, u.display_name AS created_by_name,
           l.created_at, l.revoked_at, l.open_count, l.last_opened_at,
           p.label AS project_label, p.state AS project_state
         FROM project_links l
         JOIN users u ON u.id = l.created_by
         JOIN projects p ON p.id = l.project_id
         WHERE l.token_hash = ?`,
      )
      .bind(tokenHash)
      .first<RowWithProject>();
    return row === null
      ? null
      : { ...toLink(row), projectLabel: row.project_label, projectState: row.project_state };
  }

  async recordOpening(id: string, at: string): Promise<void> {
    await this.db
      .prepare(
        `UPDATE project_links SET open_count = open_count + 1, last_opened_at = ?1
         WHERE id = ?2 AND revoked_at IS NULL`,
      )
      .bind(at, id)
      .run();
  }
}
