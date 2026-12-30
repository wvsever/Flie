import type {
  OfficeRecord,
  OfficeRecordStore,
  ApartEngagement,
  LeaveYearDeps,
  OwnEngagement,
} from '../../application/office-records';
import { RECORDS_MAX } from '../../application/office-records';
import type { Apprentice } from '../../domain/apprentices';
import type { LeaveAllowance } from '../../domain/leave-allowances';
import type { SickPayClaim } from '../../domain/sick-pay-claims';
import type { Training, TrainingAttendance } from '../../domain/trainings';

type Cell = string | number | null;
interface Column {
  readonly name: string;
  /** Between the field and what is stored; left out when they are the same. */
  readonly encode?: (value: unknown) => Cell;
  readonly decode?: (value: Cell) => unknown;
}
/** Every name here is written in this file, never taken from a request. */
interface Table<F> {
  readonly table: string;
  /** The audit events' resource type, and the start of their action. */
  readonly resource: string;
  readonly order: string;
  readonly columns: Readonly<Record<keyof F & string, Column>>;
}

const flag: Pick<Column, 'encode' | 'decode'> = {
  encode: (value) => (value === true ? 1 : 0),
  decode: (value) => value === 1,
};

/**
 * One of the office's registers (ADRs 0141 to 0144). Each change is written with its audit event in
 * one batch; the audit never says whom a record is about or what it holds.
 */
class D1OfficeRecordStore<F extends object> implements OfficeRecordStore<F> {
  constructor(
    protected readonly db: D1Database,
    private readonly def: Table<F>,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private get fields(): (readonly [keyof F & string, Column])[] {
    return Object.entries(this.def.columns) as [keyof F & string, Column][];
  }

  protected select(): string {
    return `SELECT r.* FROM ${this.def.table} r`;
  }

  protected toRecord(row: Readonly<Record<string, Cell>>): OfficeRecord<F> {
    const fields = Object.fromEntries(
      this.fields.map(([field, { name, decode }]) => {
        const cell = row[name] ?? null;
        return [field, decode === undefined ? cell : decode(cell)];
      }),
    );
    return { ...(fields as F), id: String(row['id']), version: Number(row['version']) };
  }

  private cells(fields: F): Cell[] {
    return this.fields.map(([field, { encode }]) =>
      encode === undefined ? (fields[field] as Cell) : encode(fields[field]),
    );
  }

  /** What a record holds in another table, written only if the change's audit event was. */
  protected parts?(id: string, fields: F, auditId: string): D1PreparedStatement[];

  protected dropParts?(id: string): D1PreparedStatement[];

  private audit(
    auditId: string,
    action: string,
    id: string,
    actorId: string,
    at: string,
    where: string,
  ): D1PreparedStatement {
    const { resource } = this.def;
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, '${resource}', ?4, ?5, '{}' WHERE ${where}`,
      )
      .bind(auditId, actorId, `${resource}.${action}`, id, at);
  }

  async list(): Promise<OfficeRecord<F>[]> {
    const rows = await this.db
      .prepare(`${this.select()} ORDER BY ${this.def.order}, r.id LIMIT ?`)
      .bind(RECORDS_MAX)
      .all<Record<string, Cell>>();
    return rows.results.map((row) => this.toRecord(row));
  }

  async get(id: string): Promise<OfficeRecord<F> | null> {
    const row = await this.db
      .prepare(`${this.select()} WHERE r.id = ?`)
      .bind(id)
      .first<Record<string, Cell>>();
    return row === null ? null : this.toRecord(row);
  }

  async add(id: string, fields: F, actorId: string, at: string): Promise<'added' | 'taken'> {
    const names = this.fields.map(([, { name }]) => name);
    const auditId = this.newId();
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO ${this.def.table} (id, ${names.join(', ')}, created_at, updated_at)
             VALUES (?, ${names.map(() => '?').join(', ')}, ?, ?)`,
          )
          .bind(id, ...this.cells(fields), at, at),
        this.audit(auditId, 'add', id, actorId, at, 'changes() = 1'),
        ...(this.parts?.(id, fields, auditId) ?? []),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'taken';
      throw error;
    }
  }

  async update(
    id: string,
    fields: F,
    version: number,
    actorId: string,
    at: string,
  ): Promise<'updated' | 'stale' | 'taken'> {
    const names = this.fields.map(([, { name }]) => `${name} = ?`);
    const auditId = this.newId();
    try {
      const [written] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE ${this.def.table} SET ${names.join(', ')}, version = version + 1, updated_at = ?
             WHERE id = ? AND version = ?`,
          )
          .bind(...this.cells(fields), at, id, version),
        this.audit(auditId, 'update', id, actorId, at, 'changes() = 1'),
        ...(this.parts?.(id, fields, auditId) ?? []),
      ]);
      return written?.meta.changes === 1 ? 'updated' : 'stale';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE/i.test(error.message)) return 'taken';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    const { table } = this.def;
    const results = await this.db.batch([
      this.audit(
        this.newId(),
        'remove',
        id,
        actorId,
        at,
        `EXISTS (SELECT 1 FROM ${table} WHERE id = ?4)`,
      ),
      ...(this.dropParts?.(id) ?? []),
      this.db.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(id),
    ]);
    return results.at(-1)?.meta.changes === 1;
  }

  async viewed(actorId: string, at: string, records: number): Promise<void> {
    const { resource } = this.def;
    await this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         VALUES (?, ?, '${resource}.view', '${resource}', 'list', ?, json_object('records', ?))`,
      )
      .bind(this.newId(), actorId, at, records)
      .run();
  }
}

export const sickPayClaimStore = (db: D1Database): OfficeRecordStore<SickPayClaim> =>
  new D1OfficeRecordStore<SickPayClaim>(db, {
    table: 'sick_pay_claims',
    resource: 'sick-pay-claim',
    order: 'r.first_day DESC',
    columns: {
      workerId: { name: 'worker_id' },
      firstDay: { name: 'first_day' },
      kind: { name: 'kind' },
      sentOn: { name: 'sent_on' },
      confirmedOn: { name: 'confirmed_on' },
      outcome: { name: 'outcome' },
      outcomeOn: { name: 'outcome_on' },
    },
  });

export const leaveAllowanceStore = (db: D1Database): OfficeRecordStore<LeaveAllowance> =>
  new D1OfficeRecordStore<LeaveAllowance>(db, {
    table: 'leave_allowances',
    resource: 'leave-allowance',
    order: 'r.year DESC',
    columns: {
      workerId: { name: 'worker_id' },
      year: { name: 'year' },
      halfDays: { name: 'half_days' },
      correctionHalfDays: { name: 'correction_half_days' },
    },
  });

export const apprenticeStore = (db: D1Database): OfficeRecordStore<Apprentice> =>
  new D1OfficeRecordStore<Apprentice>(db, {
    table: 'apprentices',
    resource: 'apprentice',
    order: 'r.starts_on DESC',
    columns: {
      workerId: { name: 'worker_id' },
      mentorWorkerId: { name: 'mentor_worker_id' },
      kind: { name: 'kind' },
      startsOn: { name: 'starts_on' },
      endsOn: { name: 'ends_on' },
      schoolDays: {
        name: 'school_days',
        encode: (value) => (value as readonly number[]).join(''),
        decode: (value) => Array.from(String(value ?? ''), Number),
      },
      adultOn: { name: 'adult_on' },
    },
  });

/** A training with its attendance in a second table, written and read together (BC74). */
export class D1TrainingStore extends D1OfficeRecordStore<Training> {
  constructor(db: D1Database) {
    super(db, {
      table: 'trainings',
      resource: 'training',
      order: 'r.starts_on DESC',
      // `attendance` comes from its own table: see select, toRecord and parts.
      columns: {
        title: { name: 'title' },
        provider: { name: 'provider' },
        kind: { name: 'kind' },
        formal: { name: 'formal', ...flag },
        startsOn: { name: 'starts_on' },
        endsOn: { name: 'ends_on' },
        plannedPeople: { name: 'planned_people' },
        planSentOn: { name: 'plan_sent_on' },
        planApprovedOn: { name: 'plan_approved_on' },
        proof: { name: 'proof' },
        askedOn: { name: 'asked_on' },
        outcome: { name: 'outcome' },
        outcomeOn: { name: 'outcome_on' },
      } as Readonly<Record<keyof Training, Column>>,
    });
  }

  protected override select(): string {
    return `SELECT r.*, (SELECT json_group_array(json_object('workerId', a.worker_id,
        'date', a.training_date, 'minutes', a.minutes))
      FROM (SELECT * FROM training_attendance WHERE training_id = r.id
        ORDER BY training_date, worker_id) a) AS attendance FROM trainings r`;
  }

  protected override toRecord(row: Readonly<Record<string, Cell>>): OfficeRecord<Training> {
    return {
      ...super.toRecord(row),
      attendance: JSON.parse(String(row['attendance'])) as TrainingAttendance[],
    };
  }

  protected override parts(id: string, fields: Training, auditId: string): D1PreparedStatement[] {
    // A stale change wrote no event, so it touches no line.
    const current = 'EXISTS (SELECT 1 FROM audit_events WHERE id = ?2)';
    return [
      this.db
        .prepare(`DELETE FROM training_attendance WHERE training_id = ?1 AND ${current}`)
        .bind(id, auditId),
      this.db
        .prepare(
          `INSERT INTO training_attendance (training_id, worker_id, training_date, minutes)
           SELECT ?1, value ->> 'workerId', value ->> 'date', value ->> 'minutes'
           FROM json_each(?3) WHERE ${current}`,
        )
        .bind(id, auditId, JSON.stringify(fields.attendance)),
    ];
  }

  protected override dropParts(id: string): D1PreparedStatement[] {
    return [this.db.prepare('DELETE FROM training_attendance WHERE training_id = ?').bind(id)];
  }
}

/** The company's own engagements, for whose holiday the year's list is (BC71). */
export const ownEngagements = (db: D1Database): LeaveYearDeps['engagements'] => ({
  async ownBetween(from: string, to: string): Promise<OwnEngagement[]> {
    const rows = await db
      .prepare(
        `SELECT e.worker_id AS workerId, e.starts_on AS startsOn, e.ends_on AS endsOn
         FROM engagements e JOIN employers m ON m.id = e.employer_id
         JOIN workers w ON w.id = e.worker_id
         WHERE m.own_company = 1 AND w.erased_at IS NULL
           AND e.starts_on <= ?2 AND (e.ends_on IS NULL OR e.ends_on >= ?1)
         ORDER BY e.worker_id, e.starts_on`,
      )
      .bind(from, to)
      .all<OwnEngagement>();
    return rows.results;
  },

  /** Which list an engagement is on is readable without the key (ADR 0153). */
  async apartBetween(from: string, to: string): Promise<ApartEngagement[]> {
    const rows = await db
      .prepare(
        `SELECT e.worker_id AS workerId, e.starts_on AS startsOn, e.ends_on AS endsOn,
           CASE WHEN m.own_company = 1 THEN r.register ELSE 'agency' END AS kind
         FROM engagements e JOIN employers m ON m.id = e.employer_id
         JOIN workers w ON w.id = e.worker_id
         LEFT JOIN sealed_worker_records r ON r.engagement_id = e.id
           AND r.register IN ('student-contract', 'flexi-job')
         WHERE w.erased_at IS NULL
           AND (m.own_company = 1 AND r.id IS NOT NULL OR m.own_company = 0 AND m.temporary_agency = 1)
           AND e.starts_on <= ?2 AND (e.ends_on IS NULL OR e.ends_on >= ?1)
         ORDER BY e.worker_id, e.starts_on`,
      )
      .bind(from, to)
      .all<ApartEngagement>();
    return rows.results;
  },
});
