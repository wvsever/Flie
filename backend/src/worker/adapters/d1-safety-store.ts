import type {
  SafetyProfile,
  SafetyStore,
  SiteFirstDay,
  SiteRequirements,
  SiteProductName,
  SiteTemporaryMobile,
} from '../../application/safety';
import { localDateIn } from '../../domain/dates';
import {
  isSafetyKind,
  type ExemptionGround,
  type SafetyKind,
  type SafetyQualification,
  type TemporaryMobile,
  type TrainingLevel,
} from '../../domain/safety';

/**
 * The sites that count as a construction site for a worker's first day (ADR 0039, amendment of
 * 5 December 2026): recorded as temporary or mobile, or where the company requires basic safety
 * training.
 */
const CONSTRUCTION_SITES = `SELECT worksite_id FROM worksite_temporary_mobile WHERE answer = 'yes'
  UNION SELECT r.worksite_id FROM worksite_safety_requirements r, json_each(r.kinds) k
  WHERE k.value = 'basic-safety'`;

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
  exemption_ground: ExemptionGround | null;
  training_level: TrainingLevel | null;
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
  exemptionGround: r.exemption_ground,
  trainingLevel: r.training_level,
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
  'exemption_ground',
  'training_level',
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
  q.exemptionGround,
  q.trainingLevel,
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

  async listTemporaryMobile(): Promise<SiteTemporaryMobile[]> {
    const rows = await this.db
      .prepare(
        `SELECT t.worksite_id, t.answer FROM worksite_temporary_mobile t
         JOIN worksites s ON s.id = t.worksite_id AND s.state = 'active'
         ORDER BY t.worksite_id LIMIT 2000`,
      )
      .all<{ worksite_id: string; answer: 'yes' | 'no' }>();
    return rows.results.map((r) => ({ worksiteId: r.worksite_id, answer: r.answer }));
  }

  async listDiisocyanateProducts(): Promise<SiteProductName[]> {
    const { results } = await this.db
      .prepare(
        `SELECT l.worksite_id AS worksiteId, p.name FROM hazardous_product_sites l
         JOIN hazardous_products p ON p.id = l.product_id AND p.diisocyanates = 'yes'
         JOIN worksites s ON s.id = l.worksite_id AND s.state = 'active'
         LEFT JOIN work_orders o ON o.id = l.work_order_id
         WHERE o.id IS NULL OR o.state <> 'accepted'
         ORDER BY l.worksite_id, p.name COLLATE NOCASE, p.id LIMIT 5000`,
      )
      .all<SiteProductName>();
    return results;
  }

  async getTemporaryMobile(worksiteId: string): Promise<TemporaryMobile> {
    const row = await this.db
      .prepare('SELECT answer FROM worksite_temporary_mobile WHERE worksite_id = ?')
      .bind(worksiteId)
      .first<{ answer: 'yes' | 'no' }>();
    return row?.answer ?? 'unknown';
  }

  async setTemporaryMobile(
    actorId: string,
    worksiteId: string,
    answer: TemporaryMobile,
    now: string,
  ): Promise<void> {
    await this.db.batch([
      answer === 'unknown'
        ? this.db
            .prepare('DELETE FROM worksite_temporary_mobile WHERE worksite_id = ?')
            .bind(worksiteId)
        : this.db
            .prepare(
              `INSERT INTO worksite_temporary_mobile (worksite_id, answer, updated_at) VALUES (?1, ?2, ?3)
               ON CONFLICT (worksite_id) DO UPDATE SET answer = excluded.answer, updated_at = excluded.updated_at
               WHERE worksite_temporary_mobile.answer IS NOT excluded.answer`,
            )
            .bind(worksiteId, answer, now),
      // A fact about the site, not about a person: the answer is in the trail.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'safety.temporary-mobile-set', 'worksite', ?, ?, json_object('answer', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, worksiteId, now, answer),
    ]);
  }

  async firstSiteDays(workerIds: readonly string[] | null): Promise<SiteFirstDay[]> {
    const workers = workerIds === null ? null : JSON.stringify(workerIds);
    const scope = '(?1 IS NULL OR worker_id IN (SELECT value FROM json_each(?1)))';
    const [planned, recorded] = await this.db.batch<{
      worker_id: string;
      worksite_id: string;
      first: string;
      timezone: string | null;
    }>([
      this.db
        .prepare(
          `SELECT worker_id, worksite_id, MIN(shift_date) AS first, NULL AS timezone FROM shifts
           WHERE worksite_id IN (${CONSTRUCTION_SITES}) AND ${scope}
           GROUP BY worker_id, worksite_id LIMIT 5000`,
        )
        .bind(workers),
      // A start without a site counts at the site a person later linked it to.
      this.db
        .prepare(
          `SELECT e.worker_id, e.site AS worksite_id, MIN(e.occurred_at) AS first, s.timezone FROM (
             SELECT worker_id, occurred_at, COALESCE((SELECT c.worksite_id FROM time_corrections c
               WHERE c.event_id = time_events.id AND c.kind = 'link-site'), worksite_id) AS site
             FROM time_events WHERE event_type = 'start' AND ${scope}) e
           JOIN worksites s ON s.id = e.site
           WHERE e.site IN (${CONSTRUCTION_SITES})
           GROUP BY e.worker_id, e.site LIMIT 5000`,
        )
        .bind(workers),
    ]);
    // One row per worker and site, the earlier of the first planned and first recorded day.
    const first = new Map<string, SiteFirstDay>();
    const keep = (workerId: string, worksiteId: string, day: string): void => {
      const key = `${workerId}/${worksiteId}`;
      const known = first.get(key);
      if (known === undefined || day < known.firstDay)
        first.set(key, { workerId, worksiteId, firstDay: day });
    };
    for (const row of planned?.results ?? []) keep(row.worker_id, row.worksite_id, row.first);
    for (const row of recorded?.results ?? [])
      keep(row.worker_id, row.worksite_id, localDateIn(new Date(row.first), row.timezone ?? 'UTC'));
    return [...first.values()].sort(
      (a, b) => a.workerId.localeCompare(b.workerId) || a.worksiteId.localeCompare(b.worksiteId),
    );
  }

  async listProfiles(): Promise<SafetyProfile[]> {
    const rows = await this.db
      .prepare(
        `SELECT p.worker_id, p.pc124_blue_collar, p.sector_entry_on FROM worker_safety_profiles p
         JOIN workers w ON w.id = p.worker_id WHERE w.active = 1
         ORDER BY p.worker_id LIMIT 2000`,
      )
      .all<{ worker_id: string; pc124_blue_collar: number; sector_entry_on: string | null }>();
    return rows.results.map((r) => ({
      workerId: r.worker_id,
      pc124BlueCollar: r.pc124_blue_collar === 1,
      sectorEntryOn: r.sector_entry_on,
    }));
  }

  async setProfile(actorId: string, profile: SafetyProfile, now: string): Promise<void> {
    await this.db.batch([
      this.db
        .prepare(
          `INSERT INTO worker_safety_profiles (worker_id, pc124_blue_collar, sector_entry_on, updated_at)
           VALUES (?1, ?2, ?3, ?4)
           ON CONFLICT (worker_id) DO UPDATE SET pc124_blue_collar = excluded.pc124_blue_collar,
             sector_entry_on = excluded.sector_entry_on, updated_at = excluded.updated_at
           WHERE worker_safety_profiles.pc124_blue_collar IS NOT excluded.pc124_blue_collar
             OR worker_safety_profiles.sector_entry_on IS NOT excluded.sector_entry_on`,
        )
        .bind(profile.workerId, profile.pc124BlueCollar ? 1 : 0, profile.sectorEntryOn, now),
      // Personal data: the trail names the change, never the values.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'safety.profile-set', 'worker', ?, ?, json_object()
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, profile.workerId, now),
    ]);
  }
}
