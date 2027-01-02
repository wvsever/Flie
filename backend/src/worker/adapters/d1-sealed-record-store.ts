import {
  RECORDS_MAX,
  type OfficeRecord,
  type OfficeRecordStore,
} from '../../application/office-records';
import type { EngagementPapers, EngagementPapersReader } from '../../application/ready-check';
import { MissingRecordKey, openRecord, type RecordSealer } from '../../application/sealed-records';
import { stayKeptFrom, type AwayStay } from '../../domain/away-stays';
import type { ContractKind } from '../../domain/contract-kinds';
import type { CompanyContact, WorkingPartner } from '../../domain/employer-people';
import type { DimonaReference, PermitRenewal } from '../../domain/engagement-papers';
import { asksForALook, type FitnessDecision } from '../../domain/fitness-decisions';
import type { FlexiJob } from '../../domain/flexi-jobs';
import type { NinePointsAnswers } from '../../domain/nine-points';
import type { DriverCard } from '../../domain/tachographs';
import type { StudentContract } from '../../domain/student-contracts';
import {
  noticeNumberKeptFrom,
  type WeatherNoticeNumber,
} from '../../domain/weather-notice-numbers';
import type { CompetentPerson } from '../../domain/risky-work';
import type { PreventionContact } from '../../domain/prevention-contacts';
import { claimKeptFrom, type WageClaim } from '../../domain/wage-claims';
import { requestKeptFrom, type WorkerRequest } from '../../domain/worker-requests';

export const SEALED_REGISTERS = [
  'flexi-job',
  'student-contract',
  'worker-request',
  'weather-notice-number',
  'dimona-reference',
  'permit-renewal',
  'nine-points',
  'fitness-decision',
  'away-stay',
  'wage-claim',
  'competent-person',
  'contract-kind',
  'long-service',
  'driver-card',
] as const;
export type SealedRegister = (typeof SEALED_REGISTERS)[number];
/** The registers of people at a company (ADR 0203), in a table of their own. */
export type EmployerRegister = 'working-partner' | 'company-contact';
/** The registers about the company itself (ADR 0235), in a table of their own. */
export type CompanyRegister = 'prevention-contact';
/** What the sealed text is bound to, beside the record's id. */
export const WORKER_SCOPE = 'sealed_worker_records.sealed';
const SCOPE = WORKER_SCOPE;

export interface SealedRow {
  readonly id: string;
  readonly sealed: string;
  readonly version: number;
  readonly [column: string]: string | number | null;
}

/** Where a register's rows are: the table, and the columns with the ids a record is filed under. */
interface Filing {
  readonly table: string;
  /** Per column the field it holds. These stay outside the sealed text, to find and delete by. */
  readonly ids: readonly (readonly [column: string, field: string])[];
  /** Whether a record without such an id says so, instead of leaving the field out. */
  readonly nullable?: true;
}
const BY_WORKER: Filing = {
  table: 'sealed_worker_records',
  ids: [
    ['worker_id', 'workerId'],
    ['engagement_id', 'engagementId'],
  ],
};
const BY_EMPLOYER: Filing = {
  table: 'sealed_employer_records',
  ids: [['employer_id', 'employerId']],
};
const BY_COMPANY: Filing = {
  table: 'sealed_company_records',
  ids: [['worker_id', 'workerId']],
  nullable: true,
};

/**
 * A register about workers, or people at a company, whose facts are encrypted (ADR 0153). Reading and writing need the key;
 * removing does not. Each change is written with its audit event in one batch; the audit never says
 * whom a record is about or what it holds.
 */
export class D1SealedRecordStore<F extends object> implements OfficeRecordStore<F> {
  private readonly select: string;

  constructor(
    protected readonly db: D1Database,
    private readonly key: () => Promise<RecordSealer | null>,
    private readonly register: SealedRegister | EmployerRegister | CompanyRegister,
    /** For a record that belongs to no engagement: from when its keeping period counts. */
    private readonly keptFrom: (fields: F) => string | null = () => null,
    private readonly filing: Filing = BY_WORKER,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {
    const columns = filing.ids.map(([column]) => column).join(', ');
    this.select = `SELECT id, ${columns}, sealed, version FROM ${filing.table}`;
  }

  private get scope(): string {
    return `${this.filing.table}.sealed`;
  }

  /** The facts a row holds with the ids it is filed under. */
  private async toRecord(sealer: RecordSealer, row: SealedRow): Promise<OfficeRecord<F>> {
    const facts = await openRecord<F>(sealer, this.scope, row.id, row.sealed);
    const ids = this.filing.ids.flatMap(([column, field]) => {
      const id = row[column] ?? null;
      return id === null && this.filing.nullable !== true ? [] : [[field, id] as const];
    });
    return { ...facts, ...Object.fromEntries(ids), id: row.id, version: row.version };
  }

  /** The ids a record is filed under, in the order of the filing's columns. */
  private idsOf(fields: F): (string | null)[] {
    const values = new Map<string, unknown>(Object.entries(fields));
    return this.filing.ids.map(([, field]) => {
      const id = values.get(field);
      return typeof id === 'string' ? id : null;
    });
  }

  private async sealer(): Promise<RecordSealer> {
    const sealer = await this.key();
    if (sealer === null) throw new MissingRecordKey();
    return sealer;
  }

  protected async seal(id: string, fields: F): Promise<string> {
    const outside = new Set(this.filing.ids.map(([, field]) => field));
    const facts = Object.fromEntries(Object.entries(fields).filter(([name]) => !outside.has(name)));
    return (await this.sealer()).seal(this.scope, id, facts);
  }

  protected audit(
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

  /** The records as stored, for a batch with other reads; `opened` reads them. */
  listStatement(): D1PreparedStatement {
    return this.db
      .prepare(`${this.select} WHERE register = ? ORDER BY created_at DESC, id LIMIT ?`)
      .bind(this.register, RECORDS_MAX);
  }

  async opened(rows: readonly SealedRow[]): Promise<OfficeRecord<F>[]> {
    const sealer = await this.sealer();
    return Promise.all(rows.map((row) => this.toRecord(sealer, row)));
  }

  async list(): Promise<OfficeRecord<F>[]> {
    // Without a key nothing is read at all.
    await this.sealer();
    return this.opened((await this.listStatement().all<SealedRow>()).results);
  }

  async get(id: string): Promise<OfficeRecord<F> | null> {
    const row = await this.db
      .prepare(`${this.select} WHERE id = ? AND register = ?`)
      .bind(id, this.register)
      .first<SealedRow>();
    return row === null ? null : this.toRecord(await this.sealer(), row);
  }

  async add(id: string, fields: F, actorId: string, at: string): Promise<'added' | 'taken'> {
    const sealed = await this.seal(id, fields);
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO ${this.filing.table} (id, register, kept_from, sealed, created_at, updated_at,
               ${this.filing.ids.map(([column]) => column).join(', ')})
             VALUES (?, ?, ?, ?, ?, ?, ${this.filing.ids.map(() => '?').join(', ')})`,
          )
          .bind(id, this.register, this.keptFrom(fields), sealed, at, at, ...this.idsOf(fields)),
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
            `UPDATE ${this.filing.table}
             SET ${this.filing.ids.map(([column]) => `${column} = ?`).join(', ')}, kept_from = ?,
               sealed = ?, version = version + 1, updated_at = ?
             WHERE id = ? AND register = ? AND version = ?`,
          )
          .bind(
            ...this.idsOf(fields),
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
        .prepare(`DELETE FROM ${this.filing.table} WHERE id = ? AND register = ?`)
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
export const workerRequestStore = (db: D1Database, key: Key): D1SealedRecordStore<WorkerRequest> =>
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

export const dimonaStore = (db: D1Database, key: Key): OfficeRecordStore<DimonaReference> =>
  new D1SealedRecordStore<DimonaReference>(db, key, 'dimona-reference');
export const permitRenewalStore = (db: D1Database, key: Key): OfficeRecordStore<PermitRenewal> =>
  new D1SealedRecordStore<PermitRenewal>(db, key, 'permit-renewal');
export const ninePointsStore = (db: D1Database, key: Key): OfficeRecordStore<NinePointsAnswers> =>
  new D1SealedRecordStore<NinePointsAnswers>(db, key, 'nine-points');
export const fitnessStore = (db: D1Database, key: Key): OfficeRecordStore<FitnessDecision> =>
  new D1SealedRecordStore<FitnessDecision>(db, key, 'fitness-decision');
export const awayStayStore = (db: D1Database, key: Key): OfficeRecordStore<AwayStay> =>
  new D1SealedRecordStore<AwayStay>(db, key, 'away-stay', stayKeptFrom);
export const wageClaimStore = (db: D1Database, key: Key): D1SealedRecordStore<WageClaim> =>
  new D1SealedRecordStore<WageClaim>(db, key, 'wage-claim', claimKeptFrom);
export const competentPersonStore = (
  db: D1Database,
  key: Key,
): OfficeRecordStore<CompetentPerson> =>
  new D1SealedRecordStore<CompetentPerson>(db, key, 'competent-person');
export const contractKindStore = (db: D1Database, key: Key): D1SealedRecordStore<ContractKind> =>
  new D1SealedRecordStore<ContractKind>(db, key, 'contract-kind');
export const driverCardStore = (db: D1Database, key: Key): D1SealedRecordStore<DriverCard> =>
  new D1SealedRecordStore<DriverCard>(db, key, 'driver-card');
export const workingPartnerStore = (db: D1Database, key: Key): OfficeRecordStore<WorkingPartner> =>
  new D1SealedRecordStore<WorkingPartner>(
    db,
    key,
    'working-partner',
    ({ endsOn }) => endsOn,
    BY_EMPLOYER,
  );
export const companyContactStore = (db: D1Database, key: Key): OfficeRecordStore<CompanyContact> =>
  new D1SealedRecordStore<CompanyContact>(db, key, 'company-contact', () => null, BY_EMPLOYER);
export const preventionContactStore = (
  db: D1Database,
  key: Key,
): OfficeRecordStore<PreventionContact> =>
  new D1SealedRecordStore<PreventionContact>(db, key, 'prevention-contact', () => null, BY_COMPANY);

/**
 * What the ready-to-start check asks about the engagements of a day (ADR 0202), in one read. That a
 * Dimona reference is there needs no key. A renewal that does not open is left out: the check then
 * asks about the permit as if nothing was recorded.
 */
export class D1EngagementPapers implements EngagementPapersReader {
  constructor(
    private readonly db: D1Database,
    private readonly key: Key,
  ) {}

  async onEngagements(engagementIds: readonly string[], day: string): Promise<EngagementPapers> {
    const sealer = await this.key();
    const rows = await this.db
      .prepare(
        `SELECT id, register, worker_id, engagement_id, sealed FROM sealed_worker_records
         WHERE register IN ('dimona-reference', 'permit-renewal', 'fitness-decision')
           AND engagement_id IN (SELECT value FROM json_each(?))`,
      )
      .bind(JSON.stringify(engagementIds))
      .all<{
        id: string;
        register: SealedRegister;
        worker_id: string;
        engagement_id: string;
        sealed: string;
      }>();
    const opened = async <F extends object>(
      register: SealedRegister,
    ): Promise<(Omit<F, 'workerId' | 'engagementId'> & { workerId: string })[]> =>
      (
        await Promise.all(
          rows.results
            .filter((row) => row.register === register)
            .map(async (row) => {
              const facts = await sealer?.open(SCOPE, row.id, row.sealed);
              return typeof facts === 'object' && facts !== null
                ? [
                    {
                      ...(facts as Omit<F, 'workerId' | 'engagementId'>),
                      workerId: row.worker_id,
                    },
                  ]
                : [];
            }),
        )
      ).flat();
    const fitness = await opened<FitnessDecision>('fitness-decision');
    return {
      canRecord: sealer !== null,
      withDimona: new Set(
        rows.results
          .filter((row) => row.register === 'dimona-reference')
          .map((row) => row.engagement_id),
      ),
      renewals: await opened<PermitRenewal>('permit-renewal'),
      fitnessLook: fitness
        .filter((decision) => asksForALook(decision, day))
        .map(({ workerId }) => workerId),
    };
  }
}

/** The data export's sections for these registers (ADR 0153). */
export const EXPORT_SECTIONS: Readonly<Record<SealedRegister, string>> = {
  'flexi-job': 'flexiJobs',
  'student-contract': 'studentContracts',
  'worker-request': 'workerRequests',
  'weather-notice-number': 'weatherNoticeNumbers',
  'dimona-reference': 'dimonaReferences',
  'permit-renewal': 'permitRenewals',
  'nine-points': 'ninePointsAnswers',
  'fitness-decision': 'fitnessDecisions',
  'away-stay': 'awayStays',
  'wage-claim': 'wageClaims',
  'competent-person': 'competentPersons',
  'contract-kind': 'contractKinds',
  'long-service': 'longService',
  'driver-card': 'driverCards',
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
  const contacts = await db
    .prepare(
      `SELECT id, sealed, created_at FROM sealed_company_records
       WHERE worker_id = ? ORDER BY created_at, id`,
    )
    .bind(workerId)
    .all<{ id: string; sealed: string; created_at: string }>();
  sections['preventionContacts'] = await Promise.all(
    contacts.results.map(async (row) => {
      const facts = await sealer?.open('sealed_company_records.sealed', row.id, row.sealed);
      return {
        id: row.id,
        ...(typeof facts === 'object' && facts !== null ? facts : { unreadable: true }),
        recordedAt: row.created_at,
      };
    }),
  );
  return sections;
}
