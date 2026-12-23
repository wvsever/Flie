import type { SiteCoordinationStore } from '../../application/site-coordination';
import type {
  RiskActivity,
  RiskActivityDays,
  SiteCoordination,
  SiteCoordinationFacts,
  SiteSurface,
} from '../../domain/site-coordination';

interface Row {
  worksite_id: string;
  starts_on: string | null;
  surface: SiteSurface | null;
  annex_v: number | null;
  risk_activities: string | null;
  risk_activity_days: string | null;
  working_days: number | null;
  peak_workers: number | null;
  man_days: number | null;
  contractors: number | null;
  notice_sent_on: string | null;
  notice_reference: string | null;
  coordinator_appointed_on: string | null;
  coordinator_company: string | null;
  coordinator_worker_id: string | null;
  coordinator_user_id: string | null;
  /** The linked worker's or member's display name, joined on read. */
  coordinator_name: string | null;
  version: number;
}

const toCoordination = (r: Row): SiteCoordination => ({
  worksiteId: r.worksite_id,
  startsOn: r.starts_on,
  surface: r.surface,
  annexV: r.annex_v === null ? null : r.annex_v === 1,
  riskActivities:
    r.risk_activities === null ? null : (JSON.parse(r.risk_activities) as RiskActivity[]),
  riskActivityDays:
    r.risk_activity_days === null ? null : (JSON.parse(r.risk_activity_days) as RiskActivityDays),
  workingDays: r.working_days,
  peakWorkers: r.peak_workers,
  manDays: r.man_days,
  contractors: r.contractors,
  noticeSentOn: r.notice_sent_on,
  noticeReference: r.notice_reference,
  coordinatorAppointedOn: r.coordinator_appointed_on,
  coordinatorCompany: r.coordinator_company,
  coordinatorWorkerId: r.coordinator_worker_id,
  coordinatorMemberId: r.coordinator_user_id,
  coordinatorName: r.coordinator_name,
  version: r.version,
});

const COLUMNS = [
  'starts_on',
  'surface',
  'annex_v',
  'risk_activities',
  'risk_activity_days',
  'working_days',
  'peak_workers',
  'man_days',
  'contractors',
  'notice_sent_on',
  'notice_reference',
  'coordinator_appointed_on',
  'coordinator_company',
  'coordinator_worker_id',
  'coordinator_user_id',
];
const values = (f: SiteCoordinationFacts): unknown[] => [
  f.startsOn,
  f.surface,
  f.annexV === null ? null : f.annexV ? 1 : 0,
  f.riskActivities === null ? null : JSON.stringify(f.riskActivities),
  f.riskActivityDays === null ? null : JSON.stringify(f.riskActivityDays),
  f.workingDays,
  f.peakWorkers,
  f.manDays,
  f.contractors,
  f.noticeSentOn,
  f.noticeReference,
  f.coordinatorAppointedOn,
  f.coordinatorCompany,
  f.coordinatorWorkerId,
  f.coordinatorMemberId,
];

/**
 * True when the facts link nobody, or a worker or member that is not erased: a save that races
 * an erasure writes nothing. Binds the worker and member identifiers.
 */
const LINK_OK = `(?1 IS NULL OR EXISTS (SELECT 1 FROM workers WHERE id = ?1 AND erased_at IS NULL))
  AND (?2 IS NULL OR EXISTS (SELECT 1 FROM users WHERE id = ?2 AND erased_at IS NULL))`;

/** Prior notice and coordination facts per site (BC23, ADR 0046); each save is audited. */
export class D1SiteCoordinationStore implements SiteCoordinationStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(worksiteId: string): Promise<SiteCoordination | null> {
    const row = await this.db
      .prepare(
        `SELECT c.*, coalesce(w.display_name, u.display_name) AS coordinator_name
         FROM site_coordination c
           LEFT JOIN workers w ON w.id = c.coordinator_worker_id
           LEFT JOIN users u ON u.id = c.coordinator_user_id
         WHERE c.worksite_id = ?`,
      )
      .bind(worksiteId)
      .first<Row>();
    return row === null ? null : toCoordination(row);
  }

  async listForSites(worksiteIds: readonly string[]): Promise<readonly SiteCoordination[]> {
    if (worksiteIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT c.*, NULL AS coordinator_name FROM site_coordination c
         WHERE c.worksite_id IN (SELECT value FROM json_each(?))`,
      )
      .bind(JSON.stringify(worksiteIds))
      .all<Row>();
    return rows.results.map((row) => ({
      ...toCoordination(row),
      coordinatorWorkerId: null,
      coordinatorMemberId: null,
    }));
  }

  async linkable(kind: 'worker' | 'member', id: string): Promise<boolean> {
    const row = await this.db
      .prepare(
        `SELECT 1 AS ok FROM ${kind === 'worker' ? 'workers' : 'users'} WHERE id = ? AND erased_at IS NULL`,
      )
      .bind(id)
      .first<{ ok: number }>();
    return row !== null;
  }

  async save(
    actorId: string,
    worksiteId: string,
    facts: SiteCoordinationFacts,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    // ?1 and ?2 are the linked worker and member (LINK_OK), then the row's values in order.
    const link = [facts.coordinatorWorkerId, facts.coordinatorMemberId];
    const numbered = (from: number): string =>
      COLUMNS.map((_, index) => `?${from + index}`).join(', ');
    const after = 3 + COLUMNS.length;
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO site_coordination (worksite_id, ${COLUMNS.join(', ')}, version, updated_at)
               SELECT ?${after}, ${numbered(3)}, 1, ?${after + 1} WHERE ${LINK_OK}
               ON CONFLICT (worksite_id) DO NOTHING`,
            )
            .bind(...link, ...values(facts), worksiteId, now)
        : this.db
            .prepare(
              `UPDATE site_coordination SET ${COLUMNS.map((c, index) => `${c} = ?${3 + index}`).join(', ')},
                 version = version + 1, updated_at = ?${after + 1}
               WHERE worksite_id = ?${after} AND version = ?${after + 2} AND ${LINK_OK}`,
            )
            .bind(...link, ...values(facts), worksiteId, now, expectedVersion);
    const [written] = await this.db.batch([
      write,
      // Which facts are recorded, never the reference, the company, the dates or the person.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'site-coordination.set', 'worksite', ?, ?,
             json_object('version', ?, 'noticeRecorded', json(?), 'coordinatorRecorded', json(?),
               'personLinked', json(?))
           WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          actorId,
          worksiteId,
          now,
          expectedVersion + 1,
          facts.noticeSentOn === null ? 'false' : 'true',
          facts.coordinatorAppointedOn === null ? 'false' : 'true',
          facts.coordinatorWorkerId === null && facts.coordinatorMemberId === null
            ? 'false'
            : 'true',
        ),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }
}
