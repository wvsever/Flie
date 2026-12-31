import type {
  HeadcountFound,
  OfficeDue,
  OwnItem,
  OfficeRegisterStore,
  RegisterRecord,
  RegisterRefusal,
  SiteAbroad,
  SiteTool,
  ToolPlace,
} from '../../application/office-registers';
import type { RegisterSpec } from '../../domain/office-registers';
import type { LocalDate } from '../../domain/dates';
import { HALF_DAYS, HEADCOUNT_DUE, PEOPLE_TODAY } from './headcount-sql';
import { PAY_DAYS_DUE } from './pay-days-due';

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
 * Days that come back at the company's own buildings (BC100 and BC120): a check still to plan, the
 * latest done of each kind and name, and the exercise a year after the last one, within 30 days or
 * past. A building the company left is out. `premise-rules.ts` in the browser marks the same.
 */
const PREMISES_DUE = `(
  (SELECT COUNT(*) FROM (
     SELECT c.next_on, c.last_on, ROW_NUMBER() OVER (
       PARTITION BY c.premise_id, c.kind, lower(COALESCE(c.name, '')), c.last_on IS NULL
       ORDER BY c.last_on DESC, c.created_at DESC, c.id) AS place
     FROM premise_checks c JOIN own_premises p ON p.id = c.premise_id AND p.closed_on IS NULL)
   WHERE (last_on IS NULL OR place = 1) AND next_on <= date(?1, '+30 days'))
  + (SELECT COUNT(*) FROM (
     SELECT MAX(d.held_on) AS held_on FROM fire_drills d
     JOIN own_premises p ON p.id = d.premise_id AND p.closed_on IS NULL GROUP BY d.premise_id)
   WHERE date(held_on, '+1 year') <= date(?1, '+30 days')))`;

/**
 * What asks for a look on the day ?1: a paper whose notice or end day is within 30 days or past; a
 * yearly task of the company, or a line of Flie's with a day the company chose, due within 30 days or
 * past and not ticked, also one of next year that is due early in January; a hired item due back
 * within 7 days, or any item whose inspection day is within 30; and an open damage file with a day
 * to tell or answer the insurer within 14; while the company keeps the contacts, the yearly notice
 * about the company doctor when none was printed in the last eleven months (BC110). The company's own
 * buildings, pay days and number of people have their own rules (ADRs 0230 to 0232).
 * `office-rules.ts` in the browser marks the same lines.
 */
export const OFFICE_DUE = `SELECT
  (SELECT COUNT(*) FROM company_papers p
   WHERE p.closed_on IS NULL
     AND NOT EXISTS (SELECT 1 FROM company_papers n WHERE n.replaces_id = p.id)
     AND MIN(COALESCE(p.notice_by, '9999'), COALESCE(p.ends_on, '9999')) <= date(?1, '+30 days')
  ) AS papers,
  (SELECT COUNT(*) FROM (
     SELECT id, NULL AS line, due_month, due_day, first_year, last_year FROM office_tasks
     UNION ALL SELECT NULL, line, due_month, due_day, first_year, NULL FROM office_line_days) t
   JOIN (SELECT CAST(substr(?1, 1, 4) AS INTEGER) AS year
     UNION ALL SELECT CAST(substr(?1, 1, 4) AS INTEGER) + 1) y
     ON y.year BETWEEN t.first_year AND COALESCE(t.last_year, 9999)
   WHERE t.due_month IS NOT NULL
     AND printf('%04d-%02d-%02d', y.year, t.due_month, t.due_day) <= date(?1, '+30 days')
     AND NOT EXISTS (SELECT 1 FROM office_ticks k WHERE k.year = y.year
       AND (k.task_id = t.id OR k.line = t.line))
  ) AS tasks,
  (SELECT COUNT(*) FROM tools
   WHERE gone_on IS NULL
     AND (hire_ends_on <= date(?1, '+7 days') OR next_inspection_on <= date(?1, '+30 days'))
  ) AS tools,
  (SELECT COUNT(*) FROM damage_files
   WHERE closed_on IS NULL
     AND ((reported_on IS NULL AND report_by <= date(?1, '+14 days'))
       OR answer_by <= date(?1, '+14 days'))
  ) AS damage,
  (SELECT COUNT(*) FROM company_choice_values c
   WHERE c.name = 'preventionContacts' AND c.value = 1
     AND NOT EXISTS (SELECT 1 FROM prevention_notices n
       WHERE n.printed_on > date(?1, '-1 year', '+30 days'))
  ) AS doctorNotice,
  (SELECT COUNT(*) FROM work_rules_changes
   WHERE sent_on IS NULL AND COALESCE(starts_on,
     CASE WHEN remarks = 'yes' THEN NULL ELSE date(posted_on, '+15 days') END) <= ?1
  ) + (SELECT COUNT(*) FROM work_rules_items
   WHERE item = 'review' AND checked_on <= date(?1, '-1 year')
  ) AS workRules,
  -- No day recorded is no day passed: the page says that it is missing.
  (SELECT COUNT(*) FROM dust_kinds WHERE analysis_on <= date(?1, '-1 year', '+30 days')) AS dust,
  ${PREMISES_DUE} AS premises,
  ${PAY_DAYS_DUE} AS payDays,
  ${HEADCOUNT_DUE} AS headcount`;

/** The line of `tool_places` a tool's current place is compared with. */
const LATEST_PLACE = `SELECT l.id FROM tool_places l WHERE l.tool_id = ?1
  ORDER BY l.recorded_at DESC, l.rowid DESC LIMIT 1`;
const PLACES_KEPT = 50;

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
    action: 'added' | 'reported' | 'changed' | 'removed',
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

  /**
   * Keeps where a tool was (BC72): a new line when its site or vehicle differs from the last one, a
   * corrected day on that line when only the day does, and never more than fifty. They compare with
   * what is stored, so a refused or repeated change writes nothing.
   */
  private places(toolId: string, at: string): D1PreparedStatement[] {
    return [
      this.db
        .prepare(
          `UPDATE tool_places SET placed_on = t.placed_on FROM tools t
           WHERE t.id = ?1 AND tool_places.id = (${LATEST_PLACE})
             AND tool_places.worksite_id IS t.worksite_id AND tool_places.vehicle_id IS t.vehicle_id
             AND tool_places.placed_on IS NOT t.placed_on`,
        )
        .bind(toolId),
      this.db
        .prepare(
          `INSERT INTO tool_places (id, tool_id, worksite_id, vehicle_id, placed_on, recorded_at)
           SELECT ?2, t.id, t.worksite_id, t.vehicle_id, t.placed_on, ?3 FROM tools t
           WHERE t.id = ?1 AND NOT EXISTS (SELECT 1 FROM tool_places p
             WHERE p.id = (${LATEST_PLACE})
               AND p.worksite_id IS t.worksite_id AND p.vehicle_id IS t.vehicle_id)`,
        )
        .bind(toolId, this.newId(), at),
      this.db
        .prepare(
          `DELETE FROM tool_places WHERE id IN (SELECT id FROM tool_places WHERE tool_id = ?1
             ORDER BY recorded_at DESC, rowid DESC LIMIT -1 OFFSET ${String(PLACES_KEPT)})`,
        )
        .bind(toolId),
    ];
  }

  async toolPlaces(id: string): Promise<ToolPlace[] | null> {
    const [tool, places] = await this.db.batch<ToolPlace>([
      this.db.prepare('SELECT id FROM tools WHERE id = ?').bind(id),
      this.db
        .prepare(
          `SELECT worksite_id AS worksiteId, vehicle_id AS vehicleId, placed_on AS placedOn,
             recorded_at AS recordedAt
           FROM tool_places WHERE tool_id = ? ORDER BY recorded_at DESC, rowid DESC`,
        )
        .bind(id),
    ]);
    return tool?.results.length === 1 ? (places?.results ?? []) : null;
  }

  async add(
    spec: RegisterSpec,
    record: RegisterRecord,
    actorId: string,
    at: string,
    action: 'added' | 'reported' = 'added',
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
        this.audit(spec, action, record.id, actorId, at),
        ...(spec.keepsPlaces ? this.places(record.id, at) : []),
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
        ...(spec.keepsPlaces ? this.places(record.id, at) : []),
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

  async siteTools(worksiteId: string): Promise<SiteTool[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, kind, name, identifier, placed_on AS placedOn, hire_ends_on AS hireEndsOn,
           next_inspection_on AS nextInspectionOn
         FROM tools WHERE worksite_id = ? AND gone_on IS NULL ORDER BY name, id LIMIT 500`,
      )
      .bind(worksiteId)
      .all<SiteTool>();
    return rows.results;
  }

  async siteAbroad(worksiteId: string): Promise<SiteAbroad[]> {
    const rows = await this.db
      .prepare(
        // After a part came back, the line says how many are still there.
        `SELECT id, number, name, identifier, left_on AS leftOn,
           CASE WHEN returned_quantity < quantity THEN quantity - returned_quantity
             ELSE quantity END AS quantity,
           CASE WHEN returned_quantity < quantity THEN NULL ELSE returned_on END AS returnedOn
         FROM equipment_abroad WHERE worksite_id = ?
         ORDER BY returnedOn IS NOT NULL, number DESC LIMIT 500`,
      )
      .bind(worksiteId)
      .all<SiteAbroad>();
    return rows.results;
  }

  async itemsWith(workerId: string): Promise<OwnItem[]> {
    const rows = await this.db
      .prepare(
        `SELECT id, kind, name, identifier, quantity, given_on AS givenOn FROM worker_items
         WHERE worker_id = ? AND returned_on IS NULL
         ORDER BY given_on DESC, name COLLATE NOCASE, id LIMIT 500`,
      )
      .bind(workerId)
      .all<OwnItem>();
    return rows.results;
  }

  async due(today: LocalDate): Promise<OfficeDue> {
    const row = await this.db.prepare(OFFICE_DUE).bind(today).first<OfficeDue>();
    return (
      row ?? {
        papers: 0,
        tasks: 0,
        tools: 0,
        damage: 0,
        doctorNotice: 0,
        workRules: 0,
        dust: 0,
        premises: 0,
        payDays: 0,
        headcount: 0,
      }
    );
  }

  async headcount(day: LocalDate): Promise<HeadcountFound> {
    const row = await this.db
      .prepare(`SELECT ${HALF_DAYS} AS halfDays, ${PEOPLE_TODAY} AS today`)
      .bind(day)
      .first<HeadcountFound>();
    return row ?? { halfDays: 0, today: 0 };
  }
}
