import type {
  NewVisitFlag,
  Visit,
  VisitChange,
  VisitFields,
  VisitFlag,
  VisitStore,
} from '../../application/visits-ports';
import type { VisitState, VisitWindow } from '../../domain/visits';

interface Row {
  id: string;
  project_id: string;
  worksite_id: string;
  site_label: string;
  site_timezone: string;
  visit_date: string;
  time_window: VisitWindow;
  state: VisitState;
  prepare_note: string | null;
  moved_from_date: string | null;
  moved_from_window: VisitWindow | null;
  version: number;
  created_at: string;
  updated_at: string;
}

interface ChangeRow {
  id: string;
  visit_id: string;
  action: VisitChange['action'];
  actor_user_id: string;
  version_after: number;
  state_before: VisitState | null;
  state_after: VisitState;
  date_before: string | null;
  window_before: VisitWindow | null;
  date_after: string;
  window_after: VisitWindow;
  note_after: string | null;
  occurred_at: string;
}

interface FlagRow {
  id: string;
  visit_id: string;
  customer_id: string;
  customer_name: string;
  note: string;
  created_at: string;
  resolved_at: string | null;
  resolved_by: string | null;
  resolve_mutation_id: string | null;
}

const SELECT = `SELECT v.*, s.label AS site_label, s.timezone AS site_timezone
  FROM visits v
  JOIN worksites s ON s.id = v.worksite_id`;

const FLAG_SELECT = `SELECT f.*, c.display_name AS customer_name
  FROM visit_flags f
  JOIN customers c ON c.id = f.customer_id`;

/** Bound parameters only; flags are read for at most this many visits per statement. */
const IDS_PER_STATEMENT = 90;

const toVisit = (r: Row): Visit => ({
  id: r.id,
  projectId: r.project_id,
  worksiteId: r.worksite_id,
  siteLabel: r.site_label,
  siteTimeZone: r.site_timezone,
  date: r.visit_date,
  window: r.time_window,
  state: r.state,
  prepareNote: r.prepare_note,
  movedFrom:
    r.moved_from_date === null || r.moved_from_window === null
      ? null
      : { date: r.moved_from_date, window: r.moved_from_window },
  version: r.version,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

const toFlag = (r: FlagRow): VisitFlag => ({
  id: r.id,
  visitId: r.visit_id,
  customerId: r.customer_id,
  customerName: r.customer_name,
  note: r.note,
  createdAt: r.created_at,
  resolvedAt: r.resolved_at,
  resolvedBy: r.resolved_by,
  resolveMutationId: r.resolve_mutation_id,
});

const isUniqueViolation = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

export class D1VisitStore implements VisitStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(id: string): Promise<Visit | null> {
    const rows = await this.db.prepare(`${SELECT} WHERE v.id = ?`).bind(id).all<Row>();
    const row = rows.results[0];
    return row === undefined ? null : toVisit(row);
  }

  async listForProject(projectId: string): Promise<Visit[]> {
    const rows = await this.db
      .prepare(`${SELECT} WHERE v.project_id = ? ORDER BY v.visit_date, v.created_at LIMIT 1000`)
      .bind(projectId)
      .all<Row>();
    return rows.results.map(toVisit);
  }

  async getChange(id: string): Promise<VisitChange | null> {
    const rows = await this.db
      .prepare('SELECT * FROM visit_changes WHERE id = ?')
      .bind(id)
      .all<ChangeRow>();
    const r = rows.results[0];
    return r === undefined
      ? null
      : {
          id: r.id,
          visitId: r.visit_id,
          action: r.action,
          actorUserId: r.actor_user_id,
          versionAfter: r.version_after,
          stateBefore: r.state_before,
          stateAfter: r.state_after,
          before:
            r.date_before === null || r.window_before === null
              ? null
              : { date: r.date_before, window: r.window_before },
          after: { date: r.date_after, window: r.window_after },
          noteAfter: r.note_after,
          occurredAt: r.occurred_at,
        };
  }

  private changeStatements(change: VisitChange, onlyIfChanged: boolean): D1PreparedStatement[] {
    const guard = onlyIfChanged ? ' WHERE changes() = 1' : '';
    return [
      this.db
        .prepare(
          `INSERT INTO visit_changes (id, visit_id, action, actor_user_id, version_after, state_before, state_after,
             date_before, window_before, date_after, window_after, note_after, occurred_at)
           SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?${guard}`,
        )
        .bind(
          change.id,
          change.visitId,
          change.action,
          change.actorUserId,
          change.versionAfter,
          change.stateBefore,
          change.stateAfter,
          change.before?.date ?? null,
          change.before?.window ?? null,
          change.after.date,
          change.after.window,
          change.noteAfter,
          change.occurredAt,
        ),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, ?, 'visit', ?, ?, json_object('version', ?)
           WHERE EXISTS (SELECT 1 FROM visit_changes WHERE id = ? AND visit_id = ?)`,
        )
        .bind(
          this.newId(),
          change.actorUserId,
          `visit.${change.action}`,
          change.visitId,
          change.occurredAt,
          change.versionAfter,
          change.id,
          change.visitId,
        ),
    ];
  }

  async create(visit: VisitFields, change: VisitChange): Promise<'created' | 'duplicate-id'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO visits (id, project_id, worksite_id, visit_date, time_window, state, prepare_note,
               moved_from_date, moved_from_window, version, created_by, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            visit.id,
            visit.projectId,
            visit.worksiteId,
            visit.date,
            visit.window,
            visit.state,
            visit.prepareNote,
            visit.movedFrom?.date ?? null,
            visit.movedFrom?.window ?? null,
            visit.version,
            change.actorUserId,
            visit.createdAt,
            visit.updatedAt,
          ),
        ...this.changeStatements(change, false),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async update(
    visit: VisitFields,
    expectedVersion: number,
    change: VisitChange,
  ): Promise<'updated' | 'stale' | 'duplicate-id'> {
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE visits SET visit_date = ?, time_window = ?, state = ?, prepare_note = ?,
               moved_from_date = ?, moved_from_window = ?, version = ?, updated_at = ?
             WHERE id = ? AND version = ?`,
          )
          .bind(
            visit.date,
            visit.window,
            visit.state,
            visit.prepareNote,
            visit.movedFrom?.date ?? null,
            visit.movedFrom?.window ?? null,
            visit.version,
            visit.updatedAt,
            visit.id,
            expectedVersion,
          ),
        // The history row and audit entry are written only when the update applied.
        ...this.changeStatements(change, true),
      ]);
      return (result?.meta.changes ?? 0) === 1 ? 'updated' : 'stale';
    } catch (error: unknown) {
      // A reused mutation id fails the history insert, which rolls the whole batch back.
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }

  async listFlags(visitIds: readonly string[]): Promise<VisitFlag[]> {
    const flags: VisitFlag[] = [];
    for (let start = 0; start < visitIds.length; start += IDS_PER_STATEMENT) {
      const chunk = visitIds.slice(start, start + IDS_PER_STATEMENT);
      const rows = await this.db
        .prepare(
          `${FLAG_SELECT} WHERE f.visit_id IN (${chunk.map(() => '?').join(', ')}) ORDER BY f.created_at, f.id`,
        )
        .bind(...chunk)
        .all<FlagRow>();
      flags.push(...rows.results.map(toFlag));
    }
    return flags.sort((a, b) =>
      a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0,
    );
  }

  private async oneFlag(where: string, value: string): Promise<VisitFlag | null> {
    const rows = await this.db.prepare(`${FLAG_SELECT} WHERE ${where}`).bind(value).all<FlagRow>();
    const row = rows.results[0];
    return row === undefined ? null : toFlag(row);
  }

  getFlag(id: string): Promise<VisitFlag | null> {
    return this.oneFlag('f.id = ?', id);
  }

  findFlagByResolveMutation(mutationId: string): Promise<VisitFlag | null> {
    return this.oneFlag('f.resolve_mutation_id = ?', mutationId);
  }

  async createFlag(flag: NewVisitFlag): Promise<'created' | 'duplicate-id' | 'flag-open'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO visit_flags (id, visit_id, customer_id, note, created_at) VALUES (?, ?, ?, ?, ?)`,
          )
          .bind(flag.id, flag.visitId, flag.customerId, flag.note, flag.createdAt),
        // A customer is not a member, so the audit event names no user; the metadata names them.
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             VALUES (?, NULL, 'visit-flag.create', 'visit-flag', ?, ?, json_object('visitId', ?, 'customerId', ?))`,
          )
          .bind(this.newId(), flag.id, flag.createdAt, flag.visitId, flag.customerId),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (!isUniqueViolation(error)) throw error;
      return (await this.getFlag(flag.id)) === null ? 'flag-open' : 'duplicate-id';
    }
  }

  async resolveFlag(
    id: string,
    actorUserId: string,
    mutationId: string,
    at: string,
  ): Promise<'resolved' | 'already-resolved' | 'duplicate-id'> {
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE visit_flags SET resolved_at = ?, resolved_by = ?, resolve_mutation_id = ?
             WHERE id = ? AND resolved_at IS NULL`,
          )
          .bind(at, actorUserId, mutationId, id),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, ?, 'visit-flag.resolve', 'visit-flag', ?, ?, '{}' WHERE changes() = 1`,
          )
          .bind(this.newId(), actorUserId, id, at),
      ]);
      return (result?.meta.changes ?? 0) === 1 ? 'resolved' : 'already-resolved';
    } catch (error: unknown) {
      if (isUniqueViolation(error)) return 'duplicate-id';
      throw error;
    }
  }
}
