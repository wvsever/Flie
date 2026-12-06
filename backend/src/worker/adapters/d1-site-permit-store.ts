import type { SitePermitSettings, SitePermitStore } from '../../application/site-permits';
import type { SitePermit, SitePermitKind } from '../../domain/site-permits';

interface Row {
  id: string;
  worksite_id: string;
  kind: SitePermitKind;
  label: string | null;
  authority: string | null;
  reference: string | null;
  valid_from: string;
  valid_until: string;
  conditions: string | null;
  notice_posted_on: string | null;
  start_letter_sent_on: string | null;
  must_start_by: string | null;
  version: number;
}

const toPermit = (r: Row): SitePermit => ({
  id: r.id,
  worksiteId: r.worksite_id,
  kind: r.kind,
  label: r.label,
  authority: r.authority,
  reference: r.reference,
  validFrom: r.valid_from,
  validUntil: r.valid_until,
  conditions: r.conditions,
  noticePostedOn: r.notice_posted_on,
  startLetterSentOn: r.start_letter_sent_on,
  mustStartBy: r.must_start_by,
  version: r.version,
});

const COLUMNS = [
  'kind',
  'label',
  'authority',
  'reference',
  'valid_from',
  'valid_until',
  'conditions',
  'notice_posted_on',
  'start_letter_sent_on',
  'must_start_by',
];
const values = (p: SitePermit): unknown[] => [
  p.kind,
  p.label,
  p.authority,
  p.reference,
  p.validFrom,
  p.validUntil,
  p.conditions,
  p.noticePostedOn,
  p.startLetterSentOn,
  p.mustStartBy,
];
/** A site's id list is bounded by the sites one supervisor sees; D1 allows 100 bound values. */
const MAX_IDS = 90;

/** Site permits (BC16, ADR 0036); every change writes an audit event without the values. */
export class D1SitePermitStore implements SitePermitStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(worksiteIds: readonly string[] | 'active'): Promise<SitePermit[]> {
    if (worksiteIds === 'active') {
      const rows = await this.db
        .prepare(
          `SELECT p.* FROM site_permits p JOIN worksites s ON s.id = p.worksite_id
           WHERE s.state = 'active' ORDER BY p.worksite_id, p.valid_until, p.id LIMIT 5000`,
        )
        .all<Row>();
      return rows.results.map(toPermit);
    }
    const permits: SitePermit[] = [];
    for (let start = 0; start < worksiteIds.length; start += MAX_IDS) {
      const ids = worksiteIds.slice(start, start + MAX_IDS);
      const rows = await this.db
        .prepare(
          `SELECT * FROM site_permits WHERE worksite_id IN (${ids.map(() => '?').join(', ')})
           ORDER BY worksite_id, valid_until, id LIMIT 5000`,
        )
        .bind(...ids)
        .all<Row>();
      permits.push(...rows.results.map(toPermit));
    }
    return permits;
  }

  async get(id: string): Promise<SitePermit | null> {
    const row = await this.db
      .prepare('SELECT * FROM site_permits WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toPermit(row);
  }

  async countForSite(worksiteId: string): Promise<number> {
    const row = await this.db
      .prepare('SELECT count(*) AS n FROM site_permits WHERE worksite_id = ?')
      .bind(worksiteId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  private audit(
    actorId: string,
    action: string,
    permit: SitePermit,
    now: string,
  ): D1PreparedStatement {
    // No reference, authority, conditions or dates (the office's included) in the audit trail: the site, kind and version.
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'site-permit', ?, ?, json_object('worksiteId', ?, 'kind', ?, 'version', ?)
         WHERE changes() = 1`,
      )
      .bind(
        this.newId(),
        actorId,
        action,
        permit.id,
        now,
        permit.worksiteId,
        permit.kind,
        permit.version,
      );
  }

  async create(actorId: string, permit: SitePermit, now: string): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO site_permits (id, worksite_id, ${COLUMNS.join(', ')}, version, created_at, updated_at)
             VALUES (?, ?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?, ?)`,
          )
          .bind(permit.id, permit.worksiteId, ...values(permit), now, now),
        this.audit(actorId, 'site-permit.added', permit, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    permit: SitePermit,
    action: 'site-permit.extended' | 'site-permit.changed',
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE site_permits SET ${COLUMNS.map((c) => `${c} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(...values(permit), now, permit.id, expectedVersion),
      this.audit(actorId, action, permit, now),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async remove(
    actorId: string,
    permit: SitePermit,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [removed] = await this.db.batch([
      this.db
        .prepare('DELETE FROM site_permits WHERE id = ? AND version = ?')
        .bind(permit.id, expectedVersion),
      this.audit(actorId, 'site-permit.removed', permit, now),
    ]);
    return (removed?.meta.changes ?? 0) === 1;
  }

  async settings(): Promise<SitePermitSettings | null> {
    const row = await this.db
      .prepare('SELECT reminder_days, version FROM site_permit_settings WHERE id = 1')
      .first<{ reminder_days: number; version: number }>();
    return row === null ? null : { reminderDays: row.reminder_days, version: row.version };
  }

  async saveSettings(
    actorId: string,
    reminderDays: number,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO site_permit_settings (id, reminder_days, version, updated_at)
               VALUES (1, ?, 1, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(reminderDays, now)
        : this.db
            .prepare(
              `UPDATE site_permit_settings SET reminder_days = ?, version = version + 1, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(reminderDays, now, expectedVersion);
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'site-permit-settings.update', 'site-permit-settings', '1', ?,
             json_object('reminderDays', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, now, reminderDays),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
