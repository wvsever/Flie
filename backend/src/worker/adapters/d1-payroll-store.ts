import type {
  ApprovedAbsenceDay,
  PayrollMapping,
  PayrollStore,
} from '../../application/payroll-ports';
import type { AbsenceCategory } from '../../domain/absence-requests';
import { PAYROLL_KINDS, type PayrollCodes, type PayrollMappingInput } from '../../domain/payroll';

interface MappingRow {
  version: number;
  effective_from: string;
  format_name: string;
  codes: string;
  created_at: string;
}

interface AbsenceDayRow {
  request_id: string;
  worker_id: string;
  worker_name: string;
  category: AbsenceCategory;
  day_date: string;
  starts_at: string;
  ends_at: string;
  minutes: number;
}

/** Explicit mapping both ways: the stored JSON uses the same kind names as the contract. */
function toCodes(json: string): PayrollCodes {
  const stored = JSON.parse(json) as Record<string, unknown>;
  const codes = {} as Record<(typeof PAYROLL_KINDS)[number], string | null>;
  for (const kind of PAYROLL_KINDS) {
    const code = stored[kind];
    codes[kind] = typeof code === 'string' ? code : null;
  }
  return codes;
}

const toMapping = (r: MappingRow): PayrollMapping => ({
  version: r.version,
  effectiveFrom: r.effective_from,
  formatName: r.format_name,
  codes: toCodes(r.codes),
  createdAt: r.created_at,
});

const COLUMNS = 'version, effective_from, format_name, codes, created_at';

const isDuplicate = (error: unknown): boolean =>
  error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message);

export class D1PayrollStore implements PayrollStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private async many(sql: string, ...values: unknown[]): Promise<PayrollMapping[]> {
    const rows = await this.db
      .prepare(`SELECT ${COLUMNS} FROM payroll_mappings ${sql}`)
      .bind(...values)
      .all<MappingRow>();
    return rows.results.map(toMapping);
  }

  list(): Promise<PayrollMapping[]> {
    return this.many('ORDER BY version DESC');
  }

  async get(version: number): Promise<PayrollMapping | null> {
    return (await this.many('WHERE version = ?', version))[0] ?? null;
  }

  async byMutation(mutationId: string): Promise<PayrollMapping | null> {
    return (await this.many('WHERE mutation_id = ?', mutationId))[0] ?? null;
  }

  async create(
    mapping: PayrollMappingInput,
    basedOnVersion: number,
    mutationId: string,
    actorUserId: string,
    now: string,
  ): Promise<'created' | 'stale' | 'duplicate'> {
    const codes: Record<string, string | null> = {};
    for (const kind of PAYROLL_KINDS) codes[kind] = mapping.codes[kind];
    try {
      const [result] = await this.db.batch([
        // Only on top of the version the administrator saw, and only from a later Monday.
        this.db
          .prepare(
            `INSERT INTO payroll_mappings (version, effective_from, format_name, codes, mutation_id, created_at)
             SELECT ?1 + 1, ?2, ?3, ?4, ?5, ?6
             WHERE coalesce((SELECT max(version) FROM payroll_mappings), 0) = ?1
               AND ?2 > coalesce((SELECT max(effective_from) FROM payroll_mappings), '')`,
          )
          .bind(
            basedOnVersion,
            mapping.effectiveFrom,
            mapping.formatName,
            JSON.stringify(codes),
            mutationId,
            now,
          ),
        this.db
          .prepare(
            `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
             SELECT ?, ?, 'payroll-mapping.create', 'payroll-mapping', ?, ?,
               json_object('version', ?, 'effectiveFrom', ?)
             WHERE EXISTS (SELECT 1 FROM payroll_mappings WHERE mutation_id = ? AND created_at = ?)
               AND changes() = 1`,
          )
          .bind(
            this.newId(),
            actorUserId,
            String(basedOnVersion + 1),
            now,
            basedOnVersion + 1,
            mapping.effectiveFrom,
            mutationId,
            now,
          ),
      ]);
      return (result?.meta.changes ?? 0) === 1 ? 'created' : 'stale';
    } catch (error: unknown) {
      if (isDuplicate(error)) return 'duplicate';
      throw error;
    }
  }

  async approvedAbsenceDays(from: string, to: string): Promise<ApprovedAbsenceDay[]> {
    const rows = await this.db
      .prepare(
        `SELECT d.request_id, r.worker_id, w.display_name AS worker_name, r.category, d.day_date,
           d.starts_at, d.ends_at, d.minutes
         FROM absence_request_days d
         JOIN absence_requests r ON r.id = d.request_id
         JOIN workers w ON w.id = r.worker_id
         WHERE r.state = 'approved' AND d.day_date BETWEEN ?1 AND ?2
         ORDER BY r.worker_id, d.day_date, d.starts_at LIMIT 5000`,
      )
      .bind(from, to)
      .all<AbsenceDayRow>();
    return rows.results.map((r) => ({
      requestId: r.request_id,
      workerId: r.worker_id,
      workerName: r.worker_name,
      category: r.category,
      date: r.day_date,
      startsAt: r.starts_at,
      endsAt: r.ends_at,
      minutes: r.minutes,
    }));
  }
}
