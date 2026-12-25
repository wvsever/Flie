import {
  RECORDS_MAX,
  type OfficeRecord,
  type OfficeRecordStore,
} from '../../application/office-records';
import { MissingRecordKey, openRecord, type RecordSealer } from '../../application/sealed-records';
import type { FlexiJob } from '../../domain/flexi-jobs';
import type { StudentContract } from '../../domain/student-contracts';
import {
  noticeNumberKeptFrom,
  type WeatherNoticeNumber,
} from '../../domain/weather-notice-numbers';
import { requestKeptFrom, type WorkerRequest } from '../../domain/worker-requests';

export const SEALED_REGISTERS = [
  'flexi-job',
  'student-contract',
  'worker-request',
  'weather-notice-number',
] as const;
export type SealedRegister = (typeof SEALED_REGISTERS)[number];
/** What the sealed text is bound to, beside the record's id. */
const SCOPE = 'sealed_worker_records.sealed';

interface Row {
  readonly id: string;
  readonly worker_id: string;
  readonly engagement_id: string | null;
  readonly sealed: string;
  readonly version: number;
}
interface About {
  readonly workerId: string;
  readonly engagementId?: string;
}

const SELECT = 'SELECT id, worker_id, engagement_id, sealed, version FROM sealed_worker_records';

/** The facts a row holds with the ids it is filed under. */
async function toRecord<F extends About>(sealer: RecordSealer, row: Row): Promise<OfficeRecord<F>> {
  const facts = await openRecord<F>(sealer, SCOPE, row.id, row.sealed);
  return {
    ...facts,
    workerId: row.worker_id,
    ...(row.engagement_id === null ? {} : { engagementId: row.engagement_id }),
    id: row.id,
    version: row.version,
  };
}

/**
 * A register about workers whose facts are encrypted (ADR 0153). Reading and writing need the key;
 * removing does not. Each change is written with its audit event in one batch; the audit never says
 * whom a record is about or what it holds.
 */
export class D1SealedRecordStore<F extends About> implements OfficeRecordStore<F> {
  constructor(
    private readonly db: D1Database,
    private readonly key: () => Promise<RecordSealer | null>,
    private readonly register: SealedRegister,
    /** For a record that belongs to no engagement: from when its keeping period counts. */
    private readonly keptFrom: (fields: F) => string | null = () => null,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private async sealer(): Promise<RecordSealer> {
    const sealer = await this.key();
    if (sealer === null) throw new MissingRecordKey();
    return sealer;
  }

  private async seal(id: string, fields: F): Promise<string> {
    // The ids stay outside: they are what a record is found and deleted by.
    const facts = Object.fromEntries(
      Object.entries(fields).filter(([name]) => name !== 'workerId' && name !== 'engagementId'),
    );
    return (await this.sealer()).seal(SCOPE, id, facts);
  }

  private audit(
    action: string,
    id: string,
    actorId: string,
    at: string,
    metadata = '{}',
    where = '1 = 1',
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7 WHERE ${where}`,
      )
      .bind(this.newId(), actorId, `${this.register}.${action}`, this.register, id, at, metadata);
  }

  async list(): Promise<OfficeRecord<F>[]> {
    const sealer = await this.sealer();
    const rows = await this.db
      .prepare(`${SELECT} WHERE register = ? ORDER BY created_at DESC, id LIMIT ?`)
      .bind(this.register, RECORDS_MAX)
      .all<Row>();
    return Promise.all(rows.results.map((row) => toRecord<F>(sealer, row)));
  }

  async get(id: string): Promise<OfficeRecord<F> | null> {
    const row = await this.db
      .prepare(`${SELECT} WHERE id = ? AND register = ?`)
      .bind(id, this.register)
      .first<Row>();
    return row === null ? null : toRecord<F>(await this.sealer(), row);
  }

  async add(id: string, fields: F, actorId: string, at: string): Promise<'added' | 'taken'> {
    const sealed = await this.seal(id, fields);
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO sealed_worker_records (id, register, worker_id, engagement_id, kept_from,
               sealed, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            id,
            this.register,
            fields.workerId,
            fields.engagementId ?? null,
            this.keptFrom(fields),
            sealed,
            at,
            at,
          ),
        this.audit('add', id, actorId, at),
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
    const sealed = await this.seal(id, fields);
    try {
      const [written] = await this.db.batch([
        this.db
          .prepare(
            `UPDATE sealed_worker_records SET worker_id = ?, engagement_id = ?, kept_from = ?,
               sealed = ?, version = version + 1, updated_at = ?
             WHERE id = ? AND register = ? AND version = ?`,
          )
          .bind(
            fields.workerId,
            fields.engagementId ?? null,
            this.keptFrom(fields),
            sealed,
            at,
            id,
            this.register,
            version,
          ),
        this.audit('update', id, actorId, at, '{}', 'changes() = 1'),
      ]);
      return written?.meta.changes === 1 ? 'updated' : 'stale';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE/i.test(error.message)) return 'taken';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    const [deleted] = await this.db.batch([
      this.db
        .prepare('DELETE FROM sealed_worker_records WHERE id = ? AND register = ?')
        .bind(id, this.register),
      this.audit('remove', id, actorId, at, '{}', 'changes() = 1'),
    ]);
    return deleted?.meta.changes === 1;
  }

  async viewed(actorId: string, at: string, records: number): Promise<void> {
    await this.audit('view', 'list', actorId, at, JSON.stringify({ records })).run();
  }
}

type Key = () => Promise<RecordSealer | null>;
export const flexiJobStore = (db: D1Database, key: Key): OfficeRecordStore<FlexiJob> =>
  new D1SealedRecordStore<FlexiJob>(db, key, 'flexi-job');
export const studentContractStore = (
  db: D1Database,
  key: Key,
): OfficeRecordStore<StudentContract> =>
  new D1SealedRecordStore<StudentContract>(db, key, 'student-contract');
export const workerRequestStore = (db: D1Database, key: Key): OfficeRecordStore<WorkerRequest> =>
  new D1SealedRecordStore<WorkerRequest>(db, key, 'worker-request', requestKeptFrom);
export const noticeNumberStore = (
  db: D1Database,
  key: Key,
): OfficeRecordStore<WeatherNoticeNumber> =>
  new D1SealedRecordStore<WeatherNoticeNumber>(
    db,
    key,
    'weather-notice-number',
    noticeNumberKeptFrom,
  );

/** The data export's sections for these registers (ADR 0153). */
export const EXPORT_SECTIONS: Readonly<Record<SealedRegister, string>> = {
  'flexi-job': 'flexiJobs',
  'student-contract': 'studentContracts',
  'worker-request': 'workerRequests',
  'weather-notice-number': 'weatherNoticeNumbers',
};

/**
 * One worker's sealed records for their data export, opened. Without the key, or when one does not
 * open, the export still says that the record exists and that Flie could not read it.
 */
export async function exportSealedRecords(
  db: D1Database,
  sealer: RecordSealer | null,
  workerId: string,
): Promise<Record<string, Record<string, unknown>[]>> {
  const rows = await db
    .prepare(
      `SELECT r.id, r.register, r.sealed, r.created_at, e.starts_on, e.ends_on
       FROM sealed_worker_records r LEFT JOIN engagements e ON e.id = r.engagement_id
       WHERE r.worker_id = ? ORDER BY r.created_at, r.id`,
    )
    .bind(workerId)
    .all<{
      id: string;
      register: SealedRegister;
      sealed: string;
      created_at: string;
      starts_on: string | null;
      ends_on: string | null;
    }>();
  const sections: Record<string, Record<string, unknown>[]> = Object.fromEntries(
    SEALED_REGISTERS.map((register) => [EXPORT_SECTIONS[register], []]),
  );
  for (const row of rows.results) {
    const facts = await sealer?.open(SCOPE, row.id, row.sealed);
    sections[EXPORT_SECTIONS[row.register]]?.push({
      id: row.id,
      ...(row.starts_on === null
        ? {}
        : { engagementStartsOn: row.starts_on, engagementEndsOn: row.ends_on }),
      ...(typeof facts === 'object' && facts !== null ? facts : { unreadable: true }),
      recordedAt: row.created_at,
    });
  }
  return sections;
}
