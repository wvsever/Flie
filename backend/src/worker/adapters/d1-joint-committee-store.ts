import type { JointCommitteeStore } from '../../application/joint-committees';
import type { JointCommittee, StaffGroup } from '../../domain/joint-committees';

interface Row {
  id: string;
  staff_group: StaffGroup;
  committee: string | null;
  starts_on: string;
}

const toValue = (r: Row): JointCommittee => ({
  id: r.id,
  staffGroup: r.staff_group,
  committee: r.committee,
  startsOn: r.starts_on,
});

/**
 * The joint committee per staff group, from a date (BC29, ADR 0050). Each change is written with
 * its audit event in one batch; the audit names the staff group, the committee and the date.
 */
export class D1JointCommitteeStore implements JointCommitteeStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async list(): Promise<JointCommittee[]> {
    const rows = await this.db
      .prepare('SELECT * FROM joint_committees ORDER BY staff_group, starts_on LIMIT 1000')
      .all<Row>();
    return rows.results.map(toValue);
  }

  async get(id: string): Promise<JointCommittee | null> {
    const row = await this.db
      .prepare('SELECT * FROM joint_committees WHERE id = ?')
      .bind(id)
      .first<Row>();
    return row === null ? null : toValue(row);
  }

  private audit(action: string, id: string, actorId: string, at: string): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?1, ?2, ?3, 'joint-committee', ?4, ?5,
           json_object('staffGroup', staff_group, 'committee', committee, 'startsOn', starts_on)
         FROM joint_committees WHERE id = ?4`,
      )
      .bind(this.newId(), actorId, action, id, at);
  }

  async add(
    value: JointCommittee,
    actorId: string,
    at: string,
  ): Promise<'added' | 'duplicate' | 'date-taken'> {
    try {
      await this.db.batch([
        this.db
          .prepare(
            `INSERT INTO joint_committees (id, staff_group, committee, starts_on, created_at)
             VALUES (?, ?, ?, ?, ?)`,
          )
          .bind(value.id, value.staffGroup, value.committee, value.startsOn, at),
        this.audit('joint-committee.add', value.id, actorId, at),
      ]);
      return 'added';
    } catch (error: unknown) {
      if (error instanceof Error && /UNIQUE|PRIMARY KEY/i.test(error.message))
        return /staff_group|starts_on/.test(error.message) ? 'date-taken' : 'duplicate';
      throw error;
    }
  }

  async remove(id: string, actorId: string, at: string): Promise<boolean> {
    // The audit event is written first, while the row still says what it was.
    const [, result] = await this.db.batch([
      this.audit('joint-committee.remove', id, actorId, at),
      this.db.prepare('DELETE FROM joint_committees WHERE id = ?').bind(id),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
