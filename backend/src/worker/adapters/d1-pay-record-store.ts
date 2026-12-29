import type { PayRecordStore } from '../../application/pay-records';
import type { FromSite } from '../../application/site-crew-entry';
import type { OwnTools, SupplementHours, ToolTrade } from '../../domain/pay-records';

interface HoursRow {
  id: string;
  worker_id: string;
  work_date: string;
  supplement: string;
  case_no: number;
  minutes: number;
}

interface ToolsRow {
  id: string;
  worker_id: string;
  trade: ToolTrade | null;
  starts_on: string;
}

const toHours = (r: HoursRow): SupplementHours => ({
  id: r.id,
  workerId: r.worker_id,
  date: r.work_date,
  supplement: r.supplement,
  caseNo: r.case_no,
  minutes: r.minutes,
});

const toTools = (r: ToolsRow): OwnTools => ({
  id: r.id,
  workerId: r.worker_id,
  trade: r.trade,
  startsOn: r.starts_on,
});

/** The two tables, with the column that holds a row's day and the audit's resource type. */
const HOURS = { table: 'supplement_hours', day: 'work_date', type: 'supplement-hours' } as const;
const TOOLS = { table: 'own_tools', day: 'starts_on', type: 'own-tools' } as const;
type Kind = typeof HOURS | typeof TOOLS;

/**
 * Hours with a supplement and own tools per worker (BC35, ADR 0118). Each change is written with
 * its audit event in one batch; the audit names the worker and the date, never the kind of work,
 * the time or the trade.
 */
export class D1PayRecordStore implements PayRecordStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  hours(month: string): Promise<SupplementHours[]> {
    return this.hoursBetween(`${month}-01`, `${month}-31`);
  }

  async hoursBetween(from: string, to: string): Promise<SupplementHours[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM supplement_hours WHERE work_date BETWEEN ? AND ?
         ORDER BY work_date, worker_id, supplement, case_no LIMIT 20000`,
      )
      .bind(from, to)
      .all<HoursRow>();
    return rows.results.map(toHours);
  }

  async hoursFromSite(month: string): Promise<FromSite[]> {
    const { results } = await this.db
      .prepare(
        `SELECT h.id, u.display_name AS "by"
         FROM supplement_hours h
         JOIN audit_events e ON e.resource_type = 'supplement-hours' AND e.resource_id = h.id
         JOIN users u ON u.id = e.actor_user_id
         WHERE h.work_date BETWEEN ?1 || '-01' AND ?1 || '-31'
           AND e.action = 'supplement-hours.reported'
         ORDER BY h.id LIMIT 20000`,
      )
      .bind(month)
      .all<FromSite>();
    return results;
  }

  async hoursOf(workerId: string, from: string): Promise<SupplementHours[]> {
    const rows = await this.db
      .prepare(
        `SELECT * FROM supplement_hours WHERE worker_id = ? AND work_date >= ?
         ORDER BY work_date DESC, supplement, case_no LIMIT 500`,
      )
      .bind(workerId, from)
      .all<HoursRow>();
    return rows.results.map(toHours);
  }

  async getHours(id: string): Promise<SupplementHours | null> {
    const row = await this.db
      .prepare('SELECT * FROM supplement_hours WHERE id = ?')
      .bind(id)
      .first<HoursRow>();
    return row === null ? null : toHours(row);
  }

  async tools(): Promise<OwnTools[]> {
    const rows = await this.db
      .prepare('SELECT * FROM own_tools ORDER BY worker_id, starts_on LIMIT 20000')
      .all<ToolsRow>();
    return rows.results.map(toTools);
  }

  async getTools(id: string): Promise<OwnTools | null> {
    const row = await this.db
      .prepare('SELECT * FROM own_tools WHERE id = ?')
      .bind(id)
      .first<ToolsRow>();
    return row === null ? null : toTools(row);
  }

  // Table and column names come from the two constants above, never from a request.
  private audit(
    kind: Kind,
    verb: 'add' | 'remove' | 'reported',
    id: string,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, json_object('workerId', worker_id, 'date', ${kind.day})
         FROM ${kind.table} WHERE id = ?5`,
      )
      .bind(this.newId(), actorId, `${kind.type}.${verb}`, kind.type, id, at);
  }

  private async insert(
    kind: Kind,
    statement: D1PreparedStatement,
    id: string,
    actorId: string,
    at: string,
    how: 'add' | 'reported' = 'add',
  ): Promise<'added' | 'duplicate' | 'taken'> {
    try {
      await this.db.batch([statement, this.audit(kind, how, id, actorId, at)]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return error.message.includes(kind.day) ? 'taken' : 'duplicate';
      throw error;
    }
  }

  private async remove(kind: Kind, id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says whose it was.
    const [, result] = await this.db.batch([
      this.audit(kind, 'remove', id, actorId, at),
      this.db.prepare(`DELETE FROM ${kind.table} WHERE id = ?`).bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }

  addHours(
    value: SupplementHours,
    actorId: string,
    at: string,
    how: 'add' | 'reported' = 'add',
  ): Promise<'added' | 'duplicate' | 'taken'> {
    const { id, workerId, date, supplement, caseNo, minutes } = value;
    const statement = this.db
      .prepare(
        `INSERT INTO supplement_hours (id, worker_id, work_date, supplement, case_no, minutes, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(id, workerId, date, supplement, caseNo, minutes, at);
    return this.insert(HOURS, statement, id, actorId, at, how);
  }

  addTools(value: OwnTools, actorId: string, at: string): Promise<'added' | 'duplicate' | 'taken'> {
    const statement = this.db
      .prepare(
        'INSERT INTO own_tools (id, worker_id, trade, starts_on, created_at) VALUES (?, ?, ?, ?, ?)',
      )
      .bind(value.id, value.workerId, value.trade, value.startsOn, at);
    return this.insert(TOOLS, statement, value.id, actorId, at);
  }

  removeHours(id: string, actorId: string, at: string): Promise<boolean> {
    return this.remove(HOURS, id, actorId, at);
  }

  removeTools(id: string, actorId: string, at: string): Promise<boolean> {
    return this.remove(TOOLS, id, actorId, at);
  }
}
