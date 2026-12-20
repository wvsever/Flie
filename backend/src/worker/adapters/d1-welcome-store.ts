import type { WelcomeStore, WelcomeView } from '../../application/welcome';
import type { HealthSurveillance, WelcomeRecord, WorkstationSheet } from '../../domain/welcome';

interface WelcomeRow {
  id: string;
  engagement_id: string;
  accompanied_by_worker_id: string | null;
  welcomed_on: string;
  organiser_user_id: string;
  version: number;
  created_at: string;
  organiser_name?: string | null;
}

interface SheetRow {
  engagement_id: string;
  sheet_number: string | null;
  sheet_date: string | null;
  health_surveillance: HealthSurveillance;
  version: number;
}

const toWelcome = (r: WelcomeRow): WelcomeRecord => ({
  id: r.id,
  engagementId: r.engagement_id,
  accompaniedByWorkerId: r.accompanied_by_worker_id,
  welcomedOn: r.welcomed_on,
  organiserUserId: r.organiser_user_id,
  version: r.version,
  recordedAt: r.created_at,
});

const toSheet = (r: SheetRow): WorkstationSheet => ({
  engagementId: r.engagement_id,
  sheetNumber: r.sheet_number,
  sheetDate: r.sheet_date,
  healthSurveillance: r.health_surveillance,
  version: r.version,
});

/**
 * Welcome records and workstation sheets (BC44, ADR 0065). Every change writes an audit event
 * that names only the record and its version: never the colleague, the day, the sheet's number
 * or date, or the health surveillance answer.
 */
export class D1WelcomeStore implements WelcomeStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<WelcomeRecord | null> {
    const row = await this.db
      .prepare('SELECT * FROM welcome_records WHERE id = ?')
      .bind(id)
      .first<WelcomeRow>();
    return row === null ? null : toWelcome(row);
  }

  async forEngagements(engagementIds: readonly string[]): Promise<WelcomeView[]> {
    if (engagementIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT r.*, u.display_name AS organiser_name FROM welcome_records r
           LEFT JOIN users u ON u.id = r.organiser_user_id
         WHERE r.engagement_id IN (SELECT value FROM json_each(?)) ORDER BY r.welcomed_on, r.id`,
      )
      .bind(JSON.stringify(engagementIds))
      .all<WelcomeRow>();
    return rows.results.map((row) => ({
      ...toWelcome(row),
      organiserName: row.organiser_name ?? '',
    }));
  }

  private audit(
    actorId: string,
    action: string,
    type: 'welcome-record' | 'workstation-sheet',
    id: string,
    version: number,
    now: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, json_object('version', ?)
         WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, type, id, now, version);
  }

  async create(
    actorId: string,
    record: WelcomeRecord,
    now: string,
  ): Promise<'created' | 'duplicate-id' | 'duplicate-engagement'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO welcome_records (id, engagement_id, accompanied_by_worker_id, welcomed_on,
               organiser_user_id, version, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, 1, ?, ?)`,
          )
          .bind(
            record.id,
            record.engagementId,
            record.accompaniedByWorkerId,
            record.welcomedOn,
            record.organiserUserId,
            now,
            now,
          ),
        this.audit(actorId, 'welcome.recorded', 'welcome-record', record.id, 1, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /engagement_id/i.test(error.message))
        return 'duplicate-engagement';
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return 'duplicate-id';
      throw error;
    }
  }

  async remove(
    actorId: string,
    record: WelcomeRecord,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [removed] = await this.db.batch([
      this.db
        .prepare('DELETE FROM welcome_records WHERE id = ? AND version = ?')
        .bind(record.id, expectedVersion),
      this.audit(actorId, 'welcome.withdrawn', 'welcome-record', record.id, record.version, now),
    ]);
    return (removed?.meta.changes ?? 0) === 1;
  }

  async sheet(engagementId: string): Promise<WorkstationSheet | null> {
    const row = await this.db
      .prepare('SELECT * FROM workstation_sheets WHERE engagement_id = ?')
      .bind(engagementId)
      .first<SheetRow>();
    return row === null ? null : toSheet(row);
  }

  async sheets(engagementIds: readonly string[]): Promise<WorkstationSheet[]> {
    if (engagementIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        'SELECT * FROM workstation_sheets WHERE engagement_id IN (SELECT value FROM json_each(?))',
      )
      .bind(JSON.stringify(engagementIds))
      .all<SheetRow>();
    return rows.results.map(toSheet);
  }

  async saveSheet(
    actorId: string,
    sheet: WorkstationSheet,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    // Version 0 inserts only where none exists; any other updates only that version.
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO workstation_sheets (engagement_id, sheet_number, sheet_date,
                 health_surveillance, version, created_at, updated_at)
               VALUES (?, ?, ?, ?, 1, ?, ?) ON CONFLICT (engagement_id) DO NOTHING`,
            )
            .bind(
              sheet.engagementId,
              sheet.sheetNumber,
              sheet.sheetDate,
              sheet.healthSurveillance,
              now,
              now,
            )
        : this.db
            .prepare(
              `UPDATE workstation_sheets SET sheet_number = ?, sheet_date = ?,
                 health_surveillance = ?, version = version + 1, updated_at = ?
               WHERE engagement_id = ? AND version = ?`,
            )
            .bind(
              sheet.sheetNumber,
              sheet.sheetDate,
              sheet.healthSurveillance,
              now,
              sheet.engagementId,
              expectedVersion,
            );
    const [written] = await this.db.batch([
      write,
      this.audit(
        actorId,
        expectedVersion === 0 ? 'workstation-sheet.recorded' : 'workstation-sheet.changed',
        'workstation-sheet',
        sheet.engagementId,
        sheet.version,
        now,
      ),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }

  async removeSheet(
    actorId: string,
    sheet: WorkstationSheet,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const [removed] = await this.db.batch([
      this.db
        .prepare('DELETE FROM workstation_sheets WHERE engagement_id = ? AND version = ?')
        .bind(sheet.engagementId, expectedVersion),
      this.audit(
        actorId,
        'workstation-sheet.removed',
        'workstation-sheet',
        sheet.engagementId,
        sheet.version,
        now,
      ),
    ]);
    return (removed?.meta.changes ?? 0) === 1;
  }
}
