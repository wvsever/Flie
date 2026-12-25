import type {
  OfficeDue,
  OfficeRegisterStore,
  RegisterRecord,
  RegisterRefusal,
} from '../../application/office-registers';
import type { RegisterSpec } from '../../domain/office-registers';
import type { LocalDate } from '../../domain/dates';

const changed = (result: D1Result | undefined): boolean => (result?.meta.changes ?? 0) > 0;

/** Which refusal of the database is the caller's to correct; anything else is a fault. */
function refusal(error: unknown): RegisterRefusal {
  const text = error instanceof Error ? error.message : '';
  if (/FOREIGN KEY|CHECK/i.test(text)) return 'unknown';
  if (/UNIQUE/i.test(text)) return 'taken';
  throw error;
}

const columns = (spec: RegisterSpec): [name: string, column: string][] =>
  Object.entries(spec.fields).map(([name, { column }]) => [name, column]);
const select = (spec: RegisterSpec): string =>
  `SELECT id, version, ${columns(spec)
    .map(([name, column]) => `${column} AS ${name}`)
    .join(', ')} FROM ${spec.table}`;

/**
 * What asks for a look on the day ?1: a paper whose notice or end day is within 30 days or past; a
 * yearly task of the company due within 30 days or past and not ticked, also one of next year that is
 * due early in January; a hired item due back
 * within 7 days, or any item whose inspection day is within 30; and an open damage file with a day
 * to tell or answer the insurer within 14. `office-rules.ts` in the browser marks the same lines.
 */
export const OFFICE_DUE = `SELECT
  (SELECT COUNT(*) FROM company_papers p
   WHERE p.closed_on IS NULL
     AND NOT EXISTS (SELECT 1 FROM company_papers n WHERE n.replaces_id = p.id)
     AND MIN(COALESCE(p.notice_by, '9999'), COALESCE(p.ends_on, '9999')) <= date(?1, '+30 days')
  ) AS papers,
  (SELECT COUNT(*) FROM office_tasks t
   JOIN (SELECT CAST(substr(?1, 1, 4) AS INTEGER) AS year
     UNION ALL SELECT CAST(substr(?1, 1, 4) AS INTEGER) + 1) y
     ON y.year BETWEEN t.first_year AND COALESCE(t.last_year, 9999)
   WHERE t.due_month IS NOT NULL
     AND printf('%04d-%02d-%02d', y.year, t.due_month, t.due_day) <= date(?1, '+30 days')
     AND NOT EXISTS (SELECT 1 FROM office_ticks k WHERE k.task_id = t.id AND k.year = y.year)
  ) AS tasks,
  (SELECT COUNT(*) FROM tools
   WHERE gone_on IS NULL
     AND (hire_ends_on <= date(?1, '+7 days') OR next_inspection_on <= date(?1, '+30 days'))
  ) AS tools,
  (SELECT COUNT(*) FROM damage_files
   WHERE closed_on IS NULL
     AND ((reported_on IS NULL AND report_by <= date(?1, '+14 days'))
       OR answer_by <= date(?1, '+14 days'))
  ) AS damage`;

/**
 * The office's plain registers (ADRs 0137 to 0140). Table and column names come from the domain's
 * description only, never from a request. Each change is written with its audit event, which holds
 * the kinds and days the description lists, never what was typed.
 */
export class D1OfficeRegisterStore implements OfficeRegisterStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(spec: RegisterSpec): Promise<RegisterRecord[]> {
    const rows = await this.db
      .prepare(`${select(spec)} ORDER BY ${spec.order} LIMIT ${String(spec.max)}`)
      .all<RegisterRecord>();
    return rows.results;
  }

  async get(spec: RegisterSpec, id: string): Promise<RegisterRecord | null> {
    return this.db
      .prepare(`${select(spec)} WHERE id = ?`)
      .bind(id)
      .first<RegisterRecord>();
  }

  /** Written after a change, only when that change was made; before a removal with `always`. */
  private audit(
    spec: RegisterSpec,
    action: 'added' | 'changed' | 'removed',
    id: string,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    const facts = spec.audit.map((name) => `'${name}', ${spec.fields[name]?.column ?? 'NULL'}`);
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, ?4, id, ?6, json_object(${facts.join(', ')})
         FROM ${spec.table} WHERE id = ?5 ${action === 'removed' ? '' : 'AND changes() > 0'}`,
      )
      .bind(this.newId(), actorId, `${spec.resource}.${action}`, spec.resource, id, at);
  }

  async add(
    spec: RegisterSpec,
    record: RegisterRecord,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'full' | RegisterRefusal> {
    const names = columns(spec);
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO ${spec.table} (${names.map(([, column]) => column).join(', ')},
               id, created_at, updated_at)
             SELECT ${names.map(() => '?').join(', ')}, ?, ?, ?
             WHERE (SELECT COUNT(*) FROM ${spec.table}) < ?
             ON CONFLICT (id) DO NOTHING`,
          )
          .bind(...names.map(([name]) => record[name] ?? null), record.id, at, at, spec.max),
        this.audit(spec, 'added', record.id, actorId, at),
      ]);
      if (changed(result)) return 'added';
    } catch (error: unknown) {
      // A replay can meet another UNIQUE rule before the id: the line itself is there.
      const reason = refusal(error);
      if (reason === 'unknown' || (await this.get(spec, record.id)) === null) return reason;
      return 'duplicate';
    }
    return (await this.get(spec, record.id)) === null ? 'full' : 'duplicate';
  }

  async update(
    spec: RegisterSpec,
    record: RegisterRecord,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<'changed' | 'stale' | RegisterRefusal> {
    const names = columns(spec);
    try {
      const [result] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE ${spec.table} SET ${names.map(([, column]) => `${column} = ?`).join(', ')},
               version = version + 1, updated_at = ?
             WHERE id = ? AND version = ?`,
          )
          .bind(...names.map(([name]) => record[name] ?? null), at, record.id, expectedVersion),
        this.audit(spec, 'changed', record.id, actorId, at),
      ]);
      return changed(result) ? 'changed' : 'stale';
    } catch (error: unknown) {
      return refusal(error);
    }
  }

  async remove(spec: RegisterSpec, id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit(spec, 'removed', id, actorId, at),
      this.db.prepare(`DELETE FROM ${spec.table} WHERE id = ?`).bind(id),
    ]);
    return changed(result);
  }

  async due(today: LocalDate): Promise<OfficeDue> {
    const row = await this.db.prepare(OFFICE_DUE).bind(today).first<OfficeDue>();
    return row ?? { papers: 0, tasks: 0, tools: 0, damage: 0 };
  }
}
