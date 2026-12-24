import type {
  FirstAidCard,
  FirstAidCardStore,
  FirstAidCardValues,
} from '../../application/first-aid-card';

interface Row {
  reach: string;
  box_place: string;
  prevention: string;
  work_rules_place: string;
  version: number;
}

/** The first-aid card in D1 (BC44, ADR 0065): one row, and a link per person who gives first aid. */
export class D1FirstAidCardStore implements FirstAidCardStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(): Promise<FirstAidCard | null> {
    const [card, people] = await this.db.batch([
      this.db.prepare('SELECT * FROM first_aid_card WHERE id = 1'),
      this.db.prepare(
        `SELECT w.id, w.display_name AS name FROM first_aid_card_workers f
         JOIN workers w ON w.id = f.worker_id WHERE w.active = 1 ORDER BY f.position`,
      ),
    ]);
    const row = card?.results[0] as Row | undefined;
    if (row === undefined) return null;
    return {
      reach: row.reach,
      boxPlace: row.box_place,
      prevention: row.prevention,
      workRulesPlace: row.work_rules_place,
      people: (people?.results ?? []) as { id: string; name: string }[],
      version: row.version,
    };
  }

  async countActive(workerIds: readonly string[]): Promise<number> {
    const row = await this.db
      .prepare(
        `SELECT COUNT(*) AS n FROM workers
         WHERE active = 1 AND id IN (SELECT value FROM json_each(?))`,
      )
      .bind(JSON.stringify(workerIds))
      .first<{ n: number }>();
    return row?.n ?? 0;
  }

  async save(
    values: FirstAidCardValues,
    expectedVersion: number,
    actorId: string,
    now: string,
  ): Promise<boolean> {
    const texts = [values.reach, values.boxPlace, values.prevention, values.workRulesPlace];
    const ids = JSON.stringify(values.workerIds);
    const auditId = this.newId();
    // The later statements run only for the save this batch made: its audit event exists.
    const mine = 'EXISTS (SELECT 1 FROM audit_events WHERE id = ?)';
    const [written] = await this.db.batch([
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO first_aid_card (id, reach, box_place, prevention, work_rules_place,
                 version, updated_at) VALUES (1, ?, ?, ?, ?, 1, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(...texts, now)
        : this.db
            .prepare(
              `UPDATE first_aid_card SET reach = ?, box_place = ?, prevention = ?,
                 work_rules_place = ?, version = version + 1, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(...texts, now, expectedVersion),
      // Neither the texts nor who gives first aid: the version only.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'first-aid-card.update', 'first-aid-card', '1', ?, json_object('version', ?)
           WHERE changes() = 1`,
        )
        .bind(auditId, actorId, now, expectedVersion + 1),
      this.db.prepare(`DELETE FROM first_aid_card_workers WHERE ${mine}`).bind(auditId),
      this.db
        .prepare(
          `INSERT INTO first_aid_card_workers (worker_id, position)
           SELECT value, key FROM json_each(?) WHERE ${mine}`,
        )
        .bind(ids, auditId),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }
}
