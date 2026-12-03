import type {
  NewSnagLink,
  SnagLinkEmployer,
  SnagLinkStore,
  SnagLinkWithSite,
  StoredSnagLink,
} from '../../application/snag-link-ports';

interface Row {
  id: string;
  worksite_id: string;
  employer_id: string;
  employer_name: string;
  label: string;
  expires_on: string;
  created_by: string;
  created_by_name: string;
  created_at: string;
  revoked_at: string | null;
  open_count: number;
  last_opened_at: string | null;
}

interface RowWithSite extends Row {
  site_label: string;
  site_state: 'active' | 'archived';
}

// Never the token hash: nothing outside findByTokenHash's WHERE clause reads it.
const COLUMNS = `l.id, l.worksite_id, l.employer_id, e.display_name AS employer_name, l.label,
    l.expires_on, l.created_by, u.display_name AS created_by_name, l.created_at, l.revoked_at,
    l.open_count, l.last_opened_at`;
const FROM = `FROM snag_links l
  JOIN users u ON u.id = l.created_by
  JOIN employers e ON e.id = l.employer_id`;

const toLink = (r: Row): StoredSnagLink => ({
  id: r.id,
  worksiteId: r.worksite_id,
  employerId: r.employer_id,
  employerName: r.employer_name,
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

/** Snag links in D1 (BC19 second slice). Audit events are written in the same batch as changes. */
export class D1SnagLinkStore implements SnagLinkStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async listForSite(worksiteId: string): Promise<StoredSnagLink[]> {
    const rows = await this.db
      .prepare(
        `SELECT ${COLUMNS} ${FROM} WHERE l.worksite_id = ? ORDER BY l.created_at DESC, l.id LIMIT 200`,
      )
      .bind(worksiteId)
      .all<Row>();
    return rows.results.map(toLink);
  }

  async employersWithSnags(worksiteId: string): Promise<SnagLinkEmployer[]> {
    const rows = await this.db
      .prepare(
        `SELECT e.id, e.display_name, count(*) AS snag_count
         FROM snags n JOIN employers e ON e.id = n.responsible_employer_id
         WHERE n.worksite_id = ? AND e.own_company = 0
         GROUP BY e.id ORDER BY e.display_name COLLATE NOCASE, e.id LIMIT 200`,
      )
      .bind(worksiteId)
      .all<{ id: string; display_name: string; snag_count: number }>();
    return rows.results.map((r) => ({
      id: r.id,
      displayName: r.display_name,
      snagCount: r.snag_count,
    }));
  }

  async get(id: string): Promise<StoredSnagLink | null> {
    const row = await this.db
      .prepare(`SELECT ${COLUMNS} ${FROM} WHERE l.id = ?`)
      .bind(id)
      .first<Row>();
    return row === null ? null : toLink(row);
  }

  async create(
    actorId: string,
    link: NewSnagLink,
    tokenHash: string,
  ): Promise<'created' | 'duplicate-id' | 'site-archived'> {
    try {
      const [inserted] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO snag_links (id, worksite_id, employer_id, label, token_hash, expires_on, created_by, created_at)
             SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8
             WHERE EXISTS (SELECT 1 FROM worksites WHERE id = ?2 AND state = 'active')`,
          )
          .bind(
            link.id,
            link.worksiteId,
            link.employerId,
            link.label,
            tokenHash,
            link.expiresOn,
            actorId,
            link.createdAt,
          ),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, ?, 'snag-link.created', 'snag-link', ?, ?, json_object('worksiteId', ?, 'employerId', ?)
             WHERE changes() = 1`,
          )
          .bind(this.newId(), actorId, link.id, link.createdAt, link.worksiteId, link.employerId),
      ]);
      return changes(inserted) === 1 ? 'created' : 'site-archived';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async revoke(actorId: string, id: string, at: string): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE snag_links SET revoked_at = ?1, revoked_by = ?2 WHERE id = ?3 AND revoked_at IS NULL`,
        )
        .bind(at, actorId, id),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'snag-link.revoked', 'snag-link', id, ?,
             json_object('worksiteId', worksite_id, 'employerId', employer_id)
           FROM snag_links WHERE id = ? AND changes() = 1`,
        )
        .bind(this.newId(), actorId, at, id),
    ]);
    return changes(updated) === 1;
  }

  async findByTokenHash(tokenHash: string): Promise<SnagLinkWithSite | null> {
    const row = await this.db
      .prepare(
        `SELECT ${COLUMNS}, s.label AS site_label, s.state AS site_state ${FROM}
         JOIN worksites s ON s.id = l.worksite_id
         WHERE l.token_hash = ?`,
      )
      .bind(tokenHash)
      .first<RowWithSite>();
    return row === null
      ? null
      : { ...toLink(row), siteLabel: row.site_label, siteState: row.site_state };
  }

  async recordOpening(id: string, at: string): Promise<void> {
    await this.db
      .prepare(
        `UPDATE snag_links SET open_count = open_count + 1, last_opened_at = ?1
         WHERE id = ?2 AND revoked_at IS NULL`,
      )
      .bind(at, id)
      .run();
  }
}
