import type { MailFailure } from '../../application/mail-ports';
import type {
  PermitFile,
  PermitReminderRecord,
  PermitReminderState,
  SitePermitSettings,
  SitePermitStore,
} from '../../application/site-permits';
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
  gipod_reference: string | null;
  gipod_requested_on: string | null;
  gipod_entered_on: string | null;
  file_stored_at: string | null;
  version: number;
}

interface ReminderRow {
  id: string;
  permit_id: string;
  worksite_id: string;
  kind: SitePermitKind;
  valid_until: string;
  send_key: string;
  state: PermitReminderState;
  failure: MailFailure | null;
  provider: string | null;
  provider_message_id: string | null;
  attempts: number;
  created_at: string;
  updated_at: string;
}

const toReminder = (r: ReminderRow): PermitReminderRecord => ({
  id: r.id,
  permitId: r.permit_id,
  worksiteId: r.worksite_id,
  kind: r.kind,
  validUntil: r.valid_until,
  sendKey: r.send_key,
  state: r.state,
  failure: r.failure,
  provider: r.provider,
  providerMessageId: r.provider_message_id,
  attempts: r.attempts,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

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
  gipodReference: r.gipod_reference,
  gipodRequestedOn: r.gipod_requested_on,
  gipodEnteredOn: r.gipod_entered_on,
  hasFile: r.file_stored_at !== null,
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
  'gipod_reference',
  'gipod_requested_on',
  'gipod_entered_on',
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
  p.gipodReference,
  p.gipodRequestedOn,
  p.gipodEnteredOn,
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
      // Its e-mailed reminders (ADR 0052) go with it.
      this.db
        .prepare(
          'DELETE FROM site_permit_reminders WHERE permit_id = ?1 AND NOT EXISTS (SELECT 1 FROM site_permits WHERE id = ?1)',
        )
        .bind(permit.id),
    ]);
    return (removed?.meta.changes ?? 0) === 1;
  }

  async file(id: string): Promise<PermitFile | null> {
    const row = await this.db
      .prepare(
        `SELECT object_key, size_bytes, file_stored_at FROM site_permits
         WHERE id = ? AND object_key IS NOT NULL`,
      )
      .bind(id)
      .first<{ object_key: string; size_bytes: number; file_stored_at: string | null }>();
    return row === null
      ? null
      : {
          objectKey: row.object_key,
          sizeBytes: row.size_bytes,
          stored: row.file_stored_at !== null,
        };
  }

  async reserveFile(id: string, objectKey: string, sizeBytes: number): Promise<boolean> {
    const result = await this.db
      .prepare(
        `UPDATE site_permits SET object_key = ?2, size_bytes = ?3, file_stored_at = NULL
         WHERE id = ?1 AND (object_key IS NULL OR object_key = ?2)`,
      )
      .bind(id, objectKey, sizeBytes)
      .run();
    return result.meta.changes === 1;
  }

  async markFileStored(
    actorId: string,
    permit: SitePermit,
    objectKey: string,
    now: string,
  ): Promise<boolean> {
    const [marked] = await this.db.batch([
      this.db
        .prepare('UPDATE site_permits SET file_stored_at = ? WHERE id = ? AND object_key = ?')
        .bind(now, permit.id, objectKey),
      this.audit(actorId, 'site-permit.file-stored', permit, now),
    ]);
    return (marked?.meta.changes ?? 0) === 1;
  }

  async forgetFile(
    actorId: string,
    permit: SitePermit,
    objectKey: string,
    now: string,
  ): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `UPDATE site_permits SET object_key = NULL, size_bytes = NULL, file_stored_at = NULL
           WHERE id = ? AND object_key = ?`,
        )
        .bind(permit.id, objectKey),
      this.audit(actorId, 'site-permit.file-removed', permit, now),
    ]);
  }

  async settings(): Promise<SitePermitSettings | null> {
    const row = await this.db
      .prepare(
        `SELECT reminder_days, email_reminders, vehicle_paper_email_reminders, version
         FROM site_permit_settings WHERE id = 1`,
      )
      .first<{
        reminder_days: number;
        email_reminders: number;
        vehicle_paper_email_reminders: number;
        version: number;
      }>();
    return row === null
      ? null
      : {
          reminderDays: row.reminder_days,
          emailReminders: row.email_reminders === 1,
          vehiclePaperEmailReminders: row.vehicle_paper_email_reminders === 1,
          version: row.version,
        };
  }

  async saveSettings(
    actorId: string,
    settings: Omit<SitePermitSettings, 'version'>,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const email = settings.emailReminders ? 1 : 0;
    const papers = settings.vehiclePaperEmailReminders ? 1 : 0;
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO site_permit_settings (id, reminder_days, email_reminders,
                 vehicle_paper_email_reminders, version, updated_at)
               VALUES (1, ?, ?, ?, 1, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(settings.reminderDays, email, papers, now)
        : this.db
            .prepare(
              `UPDATE site_permit_settings
               SET reminder_days = ?, email_reminders = ?, vehicle_paper_email_reminders = ?,
                 version = version + 1, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(settings.reminderDays, email, papers, now, expectedVersion);
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'site-permit-settings.update', 'site-permit-settings', '1', ?,
             json_object('reminderDays', ?, 'emailReminders', json(?),
               'vehiclePaperEmailReminders', json(?))
           WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          actorId,
          now,
          settings.reminderDays,
          email === 1 ? 'true' : 'false',
          papers === 1 ? 'true' : 'false',
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  async reminders(limit: number): Promise<PermitReminderRecord[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.* FROM site_permit_reminders r
         WHERE EXISTS (SELECT 1 FROM site_permits p WHERE p.id = r.permit_id)
         ORDER BY r.updated_at DESC, r.id LIMIT ?`,
      )
      .bind(limit)
      .all<ReminderRow>();
    return rows.results.map(toReminder);
  }

  async reminderFor(permitId: string, validUntil: string): Promise<PermitReminderRecord | null> {
    const row = await this.db
      .prepare('SELECT * FROM site_permit_reminders WHERE permit_id = ? AND valid_until = ?')
      .bind(permitId, validUntil)
      .first<ReminderRow>();
    return row === null ? null : toReminder(row);
  }

  async claimReminder(record: PermitReminderRecord): Promise<boolean> {
    const result = await this.db
      .prepare(
        `INSERT INTO site_permit_reminders (id, permit_id, worksite_id, kind, valid_until, send_key,
           state, attempts, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, 'pending', 1, ?, ?)
         ON CONFLICT (permit_id, valid_until) DO NOTHING`,
      )
      .bind(
        record.id,
        record.permitId,
        record.worksiteId,
        record.kind,
        record.validUntil,
        record.sendKey,
        record.createdAt,
        record.updatedAt,
      )
      .run();
    return result.meta.changes === 1;
  }

  async retryReminder(
    before: PermitReminderRecord,
    sendKey: string,
    now: string,
  ): Promise<boolean> {
    const result = await this.db
      .prepare(
        `UPDATE site_permit_reminders
         SET send_key = ?, state = 'pending', failure = NULL, attempts = attempts + 1, updated_at = ?
         WHERE id = ? AND state = ? AND send_key = ? AND updated_at = ?`,
      )
      .bind(sendKey, now, before.id, before.state, before.sendKey, before.updatedAt)
      .run();
    return result.meta.changes === 1;
  }

  async finishReminder(
    id: string,
    outcome:
      | { readonly ok: true; readonly provider: string; readonly messageId: string }
      | { readonly ok: false; readonly provider: string; readonly reason: MailFailure },
    now: string,
  ): Promise<void> {
    await this.db
      .prepare(
        `UPDATE site_permit_reminders
         SET state = ?, failure = ?, provider = ?, provider_message_id = ?, updated_at = ?
         WHERE id = ?`,
      )
      .bind(
        outcome.ok ? 'sent' : 'failed',
        outcome.ok ? null : outcome.reason,
        outcome.provider,
        outcome.ok ? outcome.messageId.slice(0, 200) : null,
        now,
        id,
      )
      .run();
  }
}
