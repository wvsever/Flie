import type {
  ContractEngagement,
  ContractEngagementStore,
} from '../../application/worker-contracts';
import { localDateIn } from '../../domain/dates';

/** It only bounds the listing. */
const ENGAGEMENTS_MAX = 5000;

/**
 * The company's own engagements with the first day planned or worked in each (ADRs 0154 and 0155):
 * a contract or framework agreement should be signed by then.
 */
export const contractEngagementStore = (db: D1Database): ContractEngagementStore => ({
  async ownEngagements(timeZone: string): Promise<ContractEngagement[]> {
    const rows = await db
      .prepare(
        `SELECT e.id, e.worker_id, e.starts_on, e.ends_on,
           (SELECT MIN(s.shift_date) FROM shifts s WHERE s.worker_id = e.worker_id
             AND s.shift_date >= e.starts_on
             AND s.shift_date <= COALESCE(e.ends_on, '9999-12-31')) AS planned,
           (SELECT MIN(t.occurred_at) FROM time_events t WHERE t.worker_id = e.worker_id
             AND t.event_type = 'start' AND t.occurred_at >= e.starts_on
             AND t.occurred_at < COALESCE(e.ends_on, '9999-12-31') || 'T99') AS worked
         FROM engagements e JOIN employers m ON m.id = e.employer_id
         JOIN workers w ON w.id = e.worker_id
         WHERE m.own_company = 1 AND w.erased_at IS NULL
         ORDER BY e.starts_on DESC, e.id LIMIT ?`,
      )
      .bind(ENGAGEMENTS_MAX)
      .all<{
        id: string;
        worker_id: string;
        starts_on: string;
        ends_on: string | null;
        planned: string | null;
        worked: string | null;
      }>();
    return rows.results.map((row) => {
      const days = [
        row.planned,
        row.worked === null ? null : localDateIn(new Date(row.worked), timeZone),
      ].filter((day) => day !== null);
      return {
        id: row.id,
        workerId: row.worker_id,
        startsOn: row.starts_on,
        endsOn: row.ends_on,
        firstDay: days.sort()[0] ?? null,
      };
    });
  },
});
