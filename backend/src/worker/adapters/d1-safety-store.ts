import type { SafetyStore, SiteRequirements } from '../../application/safety';
import { isSafetyKind, type SafetyKind, type SafetyQualification } from '../../domain/safety';

interface Row {
  id: string;
  worker_id: string;
  kind: SafetyKind;
  label: string | null;
  issuer: string | null;
  reference: string | null;
  obtained_on: string;
  valid_until: string | null;
  exemption_reason: string | null;
  withdrawn_on: string | null;
  version: number;
}

const toQualification = (r: Row): SafetyQualification => ({
  id: r.id,
  workerId: r.worker_id,
  kind: r.kind,
  label: r.label,
  issuer: r.issuer,
  reference: r.reference,
  obtainedOn: r.obtained_on,
  validUntil: r.valid_until,
  exemptionReason: r.exemption_reason,
  withdrawnOn: r.withdrawn_on,
  version: r.version,
});

const COLUMNS = [
  'kind',
  'label',
  'issuer',
  'reference',
  'obtained_on',
  'valid_until',
  'exemption_reason',
  'withdrawn_on',
];
const values = (q: SafetyQualification): unknown[] => [
  q.kind,
  q.label,
  q.issuer,
  q.reference,
  q.obtainedOn,
  q.validUntil,
  q.exemptionReason,
  q.withdrawnOn,
];

/** Reads the stored list of kinds, keeping only kinds this build knows. */
function kindsOf(json: string): SafetyKind[] {
  const parsed: unknown = JSON.parse(json);
  return Array.isArray(parsed) ? parsed.filter(isSafetyKind) : [];
}

/** Safety qualifications and site requirements (BC8, ADR 0039); audited without the values. */
export class D1SafetyStore implements SafetyStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<SafetyQualification[]> {
    const rows = await this.db
      .prepare(
        `SELECT q.* FROM safety_qualifications q JOIN workers w ON w.id = q.worker_id
         WHERE q.withdrawn_on IS NULL AND w.active = 1
         ORDER BY q.obtained_on, q.id LIMIT 6000`,
      )
      .all<Row>();
    return rows.results.map(toQualification);
  }

  async listForWorkers(workerIds: readonly string[]): Promise<SafetyQualification[]> {
    if (workerIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT * FROM safety_qualifications
         WHERE withdrawn_on IS NULL AND worker_id IN (SELECT value FROM json_each(?))
         ORDER BY obtained_on, id LIMIT 6000`,
      )
      .bind(JSON.stringify(workerIds))
      .all<Row>();
    return rows.results.map(toQualification);
  }

  async get(id: string): Promise<SafetyQualification | null> {
    const row = await this.db
      .prepare('SELECT * FROM safety_qualifications WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toQualification(row);
  }

  async countCurrent(workerId: string): Promise<number> {
    const row = await this.db
      .prepare(
        'SELECT count(*) AS n FROM safety_qualifications WHERE worker_id = ? AND withdrawn_on IS NULL',
      )
      .bind(workerId)
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  private audit(
    actorId: string,
    action: string,
    qualification: SafetyQualification,
    now: string,
  ): D1PreparedStatement {
    // No issuer, reference, reason or dates in the audit trail: the kind and the version.
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'worker', ?, ?, json_object('qualificationId', ?, 'kind', ?, 'version', ?)
         WHERE changes() = 1`,
      )
      .bind(
        this.newId(),
        actorId,
        action,
        qualification.workerId,
        now,
        qualification.id,
        qualification.kind,
        qualification.version,
      );
  }

  async create(
    actorId: string,
    qualification: SafetyQualification,
    now: string,
  ): Promise<'created' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO safety_qualifications (id, worker_id, ${COLUMNS.join(', ')}, version, created_at, updated_at)
             VALUES (?, ?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?, ?)`,
          )
          .bind(qualification.id, qualification.workerId, ...values(qualification), now, now),
        this.audit(actorId, 'safety.qualification-added', qualification, now),
      ]);
      return 'created';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async update(
    actorId: string,
    qualification: SafetyQualification,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const action =
      qualification.withdrawnOn !== null
        ? 'safety.qualification-withdrawn'
        : 'safety.qualification-changed';
    const [updated] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE safety_qualifications SET ${COLUMNS.map((c) => `${c} = ?`).join(', ')},
             version = version + 1, updated_at = ?
           WHERE id = ? AND version = ? AND withdrawn_on IS NULL`,
        )
        .bind(...values(qualification), now, qualification.id, expectedVersion),
      this.audit(actorId, action, qualification, now),
    ]);
    return (updated?.meta.changes ?? 0) === 1;
  }

  async listRequirements(): Promise<SiteRequirements[]> {
    const rows = await this.db
      .prepare(
        `SELECT r.worksite_id, r.kinds, r.version FROM worksite_safety_requirements r
         JOIN worksites s ON s.id = r.worksite_id AND s.state = 'active'
         ORDER BY r.worksite_id LIMIT 2000`,
      )
      .all<{ worksite_id: string; kinds: string; version: number }>();
    return rows.results.map((r) => ({
      worksiteId: r.worksite_id,
      kinds: kindsOf(r.kinds),
      version: r.version,
    }));
  }

  async getRequirements(worksiteId: string): Promise<SiteRequirements> {
    const row = await this.db
      .prepare('SELECT kinds, version FROM worksite_safety_requirements WHERE worksite_id = ?')
      .bind(worksiteId)
      .first<{ kinds: string; version: number }>();
    return row === null
      ? { worksiteId, kinds: [], version: 0 }
      : { worksiteId, kinds: kindsOf(row.kinds), version: row.version };
  }

  async setRequirements(
    actorId: string,
    worksiteId: string,
    kinds: readonly SafetyKind[],
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const json = JSON.stringify(kinds);
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO worksite_safety_requirements (worksite_id, kinds, version, updated_at)
               VALUES (?, ?, 1, ?) ON CONFLICT (worksite_id) DO NOTHING`,
            )
            .bind(worksiteId, json, now)
        : this.db
            .prepare(
              `UPDATE worksite_safety_requirements SET kinds = ?, version = version + 1, updated_at = ?
               WHERE worksite_id = ? AND version = ?`,
            )
            .bind(json, now, worksiteId, expectedVersion);
    const [written] = await this.db.batch([
      write,
      // The kinds are the company's choice, not personal data.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'safety.requirements-set', 'worksite', ?, ?, json_object('kinds', json(?), 'version', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, worksiteId, now, json, expectedVersion + 1),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }
}
