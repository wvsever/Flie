import type { SiteCoordinationStore } from '../../application/site-coordination';
import type {
  RiskActivity,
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
  working_days: number | null;
  peak_workers: number | null;
  man_days: number | null;
  contractors: number | null;
  notice_sent_on: string | null;
  notice_reference: string | null;
  coordinator_appointed_on: string | null;
  coordinator_company: string | null;
  version: number;
}

const toCoordination = (r: Row): SiteCoordination => ({
  worksiteId: r.worksite_id,
  startsOn: r.starts_on,
  surface: r.surface,
  annexV: r.annex_v === null ? null : r.annex_v === 1,
  riskActivities:
    r.risk_activities === null ? null : (JSON.parse(r.risk_activities) as RiskActivity[]),
  workingDays: r.working_days,
  peakWorkers: r.peak_workers,
  manDays: r.man_days,
  contractors: r.contractors,
  noticeSentOn: r.notice_sent_on,
  noticeReference: r.notice_reference,
  coordinatorAppointedOn: r.coordinator_appointed_on,
  coordinatorCompany: r.coordinator_company,
  version: r.version,
});

const COLUMNS = [
  'starts_on',
  'surface',
  'annex_v',
  'risk_activities',
  'working_days',
  'peak_workers',
  'man_days',
  'contractors',
  'notice_sent_on',
  'notice_reference',
  'coordinator_appointed_on',
  'coordinator_company',
];
const values = (f: SiteCoordinationFacts): unknown[] => [
  f.startsOn,
  f.surface,
  f.annexV === null ? null : f.annexV ? 1 : 0,
  f.riskActivities === null ? null : JSON.stringify(f.riskActivities),
  f.workingDays,
  f.peakWorkers,
  f.manDays,
  f.contractors,
  f.noticeSentOn,
  f.noticeReference,
  f.coordinatorAppointedOn,
  f.coordinatorCompany,
];

/** Prior notice and coordination facts per site (BC23, ADR 0046); each save is audited. */
export class D1SiteCoordinationStore implements SiteCoordinationStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(worksiteId: string): Promise<SiteCoordination | null> {
    const row = await this.db
      .prepare('SELECT * FROM site_coordination WHERE worksite_id = ?')
      .bind(worksiteId)
      .first<Row>();
    return row === null ? null : toCoordination(row);
  }

  async save(
    actorId: string,
    worksiteId: string,
    facts: SiteCoordinationFacts,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO site_coordination (worksite_id, ${COLUMNS.join(', ')}, version, updated_at)
               VALUES (?, ${COLUMNS.map(() => '?').join(', ')}, 1, ?)
               ON CONFLICT (worksite_id) DO NOTHING`,
            )
            .bind(worksiteId, ...values(facts), now)
        : this.db
            .prepare(
              `UPDATE site_coordination SET ${COLUMNS.map((c) => `${c} = ?`).join(', ')},
                 version = version + 1, updated_at = ?
               WHERE worksite_id = ? AND version = ?`,
            )
            .bind(...values(facts), now, worksiteId, expectedVersion);
    const [written] = await this.db.batch([
      write,
      // Which facts are recorded, never the reference, the company or the dates.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'site-coordination.set', 'worksite', ?, ?,
             json_object('version', ?, 'noticeRecorded', json(?), 'coordinatorRecorded', json(?))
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
        ),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }
}
