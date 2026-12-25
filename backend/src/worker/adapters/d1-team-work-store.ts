import type {
  TeamEmployment,
  TeamSite,
  TeamWorkEntry,
  TeamWorkStore,
} from '../../application/team-work';
import type { TeamMember, TeamOutcome, TeamPartner, TeamWorkDay } from '../../domain/team-work';

interface Row {
  id: string;
  worksite_id: string;
  work_date: string;
  outcome: TeamOutcome;
  task: string | null;
  partner: TeamPartner | null;
  confirmed_at: string;
  confirmed_by_name: string;
  members: string;
}

const SELECT = `SELECT d.*, u.display_name AS confirmed_by_name,
    (SELECT json_group_array(json_object('workerId', m.worker_id, 'minutes', m.minutes,
        'learner', m.learner))
       FROM (SELECT * FROM team_work_members WHERE team_work_id = d.id ORDER BY worker_id) m)
      AS members
  FROM team_work_days d JOIN users u ON u.id = d.confirmed_by`;

const toEntry = (r: Row): TeamWorkEntry => ({
  id: r.id,
  worksiteId: r.worksite_id,
  date: r.work_date,
  outcome: r.outcome,
  task: r.task,
  partner: r.partner,
  members: (JSON.parse(r.members) as (Omit<TeamMember, 'learner'> & { learner: number })[]).map(
    (member) => ({ ...member, learner: member.learner === 1 }),
  ),
  confirmedAt: r.confirmed_at,
  confirmedByName: r.confirmed_by_name,
});

/**
 * Confirmed team work (BC51, ADR 0125). Each change is written with its audit event in one batch;
 * the audit names the site, the date and the number of people, never who they are or the task.
 */
export class D1TeamWorkStore implements TeamWorkStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async between(from: string, to: string): Promise<TeamWorkEntry[]> {
    const rows = await this.db
      .prepare(
        `${SELECT} WHERE d.work_date BETWEEN ? AND ? ORDER BY d.work_date, d.confirmed_at, d.id`,
      )
      .bind(from, to)
      .all<Row>();
    return rows.results.map(toEntry);
  }

  async get(id: string): Promise<TeamWorkEntry | null> {
    const row = await this.db.prepare(`${SELECT} WHERE d.id = ?`).bind(id).first<Row>();
    return row === null ? null : toEntry(row);
  }

  async people(workerIds: readonly string[], from: string, to: string): Promise<TeamEmployment[]> {
    if (workerIds.length === 0) return [];
    const rows = await this.db
      .prepare(
        `SELECT w.id, w.display_name, e.starts_on, e.ends_on, m.own_company, m.temporary_agency,
           CASE WHEN m.temporary_agency = 1 THEN m.id END AS agency_id,
           CASE WHEN m.temporary_agency = 1 THEN m.display_name END AS agency_name
         FROM json_each(?1) j JOIN workers w ON w.id = j.value
         LEFT JOIN engagements e ON e.worker_id = w.id
           AND e.starts_on <= ?3 AND (e.ends_on IS NULL OR e.ends_on >= ?2)
         LEFT JOIN employers m ON m.id = e.employer_id
         ORDER BY w.display_name COLLATE NOCASE, w.id, e.starts_on`,
      )
      .bind(JSON.stringify(workerIds), from, to)
      .all<{
        id: string;
        display_name: string;
        starts_on: string | null;
        ends_on: string | null;
        own_company: number | null;
        temporary_agency: number | null;
        agency_id: string | null;
        agency_name: string | null;
      }>();
    return rows.results.map((r) => ({
      workerId: r.id,
      workerName: r.display_name,
      employer:
        r.own_company === null
          ? null
          : r.own_company === 1
            ? 'own'
            : r.temporary_agency === 1
              ? 'agency'
              : 'other',
      agency:
        r.own_company === 1 || r.agency_id === null
          ? null
          : { id: r.agency_id, name: r.agency_name ?? '' },
      startsOn: r.starts_on ?? from,
      endsOn: r.ends_on,
    }));
  }

  async sites(ids: readonly string[], from: string, to: string): Promise<TeamSite[]> {
    if (ids.length === 0) return [];
    const list = JSON.stringify(ids);
    const [sites, declarations, notes] = await this.db.batch<
      | { id: string; label: string }
      | {
          worksite_id: string;
          declaration_reference: string;
          starts_on: string;
          ends_on: string | null;
        }
      | { id: string; declaration_note: string }
    >([
      this.db
        .prepare(
          `SELECT id, label FROM worksites WHERE id IN (SELECT value FROM json_each(?))
           ORDER BY label COLLATE NOCASE, id`,
        )
        .bind(list),
      this.db
        .prepare(
          `SELECT worksite_id, declaration_reference, starts_on, ends_on FROM site_declarations
           WHERE worksite_id IN (SELECT value FROM json_each(?1))
             AND starts_on <= ?3 AND (ends_on IS NULL OR ends_on >= ?2) ORDER BY starts_on`,
        )
        .bind(list, from, to),
      this.db
        .prepare(
          `SELECT s.id, p.declaration_note FROM worksites s
           JOIN project_chain_parties p ON p.project_id = s.project_id
           WHERE s.id IN (SELECT value FROM json_each(?)) AND p.own_company = 1
             AND p.declaration_status = 'not-required' AND p.declaration_note IS NOT NULL
           ORDER BY p.id`,
        )
        .bind(list),
    ]);
    const declared = (declarations?.results ?? []) as {
      worksite_id: string;
      declaration_reference: string;
      starts_on: string;
      ends_on: string | null;
    }[];
    const noted = (notes?.results ?? []) as { id: string; declaration_note: string }[];
    return ((sites?.results ?? []) as { id: string; label: string }[]).map((site) => ({
      worksiteId: site.id,
      label: site.label,
      declarations: declared
        .filter((row) => row.worksite_id === site.id)
        .map((row) => ({
          reference: row.declaration_reference,
          startsOn: row.starts_on,
          endsOn: row.ends_on,
        })),
      notRequired: noted.filter((row) => row.id === site.id).map((row) => row.declaration_note),
    }));
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'team-work-day', ?4, ?5,
           json_object('worksiteId', worksite_id, 'date', work_date, 'members',
             (SELECT count(*) FROM team_work_members WHERE team_work_id = ?4))
         FROM team_work_days WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(value: TeamWorkDay, actorId: string, at: string): Promise<'added' | 'duplicate'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO team_work_days
               (id, worksite_id, work_date, outcome, task, partner, confirmed_by, confirmed_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(
            value.id,
            value.worksiteId,
            value.date,
            value.outcome,
            value.task,
            value.partner,
            actorId,
            at,
          ),
        this.db
          .prepare(
            `INSERT INTO team_work_members (team_work_id, worker_id, minutes, learner)
             SELECT ?1, value ->> 'workerId', value ->> 'minutes', value ->> 'learner'
             FROM json_each(?2)`,
          )
          .bind(value.id, JSON.stringify(value.members)),
        this.audit('team-work.confirm', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message)) return 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the rows still say which day it was.
    const results = await this.db.batch([
      this.audit('team-work.remove', id, actorId, at),
      this.db.prepare('DELETE FROM team_work_members WHERE team_work_id = ?').bind(id),
      this.db.prepare('DELETE FROM team_work_days WHERE id = ?').bind(id),
    ]);
    return (results[2]?.meta.changes ?? 0) === 1;
  }
}
