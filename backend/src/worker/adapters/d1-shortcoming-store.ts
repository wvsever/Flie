import type { ShortcomingParty, ShortcomingStore } from '../../application/shortcomings';
import type { Recorded } from '../../application/records';
import type { LocalDate } from '../../domain/dates';
import {
  SHORTCOMINGS_MAX,
  type ProofDay,
  type ProofLine,
  type ProofSnag,
  type ShortcomingFields,
} from '../../domain/shortcomings';
import { D1Records, type Row } from './d1-records';

const COLUMNS = {
  worksiteId: 'worksite_id',
  employerId: 'employer_id',
  orderId: 'order_id',
  partyName: 'party_name',
  agreed: 'agreed',
  missing: 'missing',
  since: 'since',
  proof: 'proof',
  termOn: 'term_on',
  sentOn: 'sent_on',
  sentHow: 'sent_how',
  answer: 'answer',
  owedCents: 'owed_cents',
  costs: 'costs',
  closedOn: 'closed_on',
} as const satisfies Record<keyof ShortcomingFields, string>;

const byParty = <T>(rows: D1Result<Row> | undefined): Map<string, T[]> => {
  const found = new Map<string, T[]>();
  for (const { party, ...fact } of rows?.results ?? [])
    found.set(String(party), [...(found.get(String(party)) ?? []), fact as unknown as T]);
  return found;
};

/** Files about a party who does not deliver, and the proof Flie holds (BC86, ADR 0146). */
export class D1ShortcomingStore extends D1Records<ShortcomingFields> implements ShortcomingStore {
  constructor(db: D1Database, newId?: () => string) {
    super(db, { table: 'shortcomings', type: 'shortcoming', columns: COLUMNS }, newId);
  }

  async list(
    worksiteIds: readonly string[] | null,
  ): Promise<(Recorded<ShortcomingFields> & { siteLabel: string })[]> {
    const rows = await this.db
      .prepare(
        `SELECT f.*, s.label AS site_label FROM shortcomings f JOIN worksites s ON s.id = f.worksite_id
         WHERE ?1 IS NULL OR f.worksite_id IN (SELECT value FROM json_each(?1))
         ORDER BY f.closed_on IS NOT NULL, f.since DESC, f.id LIMIT ${String(SHORTCOMINGS_MAX)}`,
      )
      .bind(worksiteIds === null ? null : JSON.stringify(worksiteIds))
      .all<Row>();
    return rows.results.map((row) => ({
      ...this.read(row),
      siteLabel: String(row['site_label']),
    }));
  }

  async parties(
    worksiteId: string,
    since: LocalDate,
    until: LocalDate,
  ): Promise<ShortcomingParty[]> {
    const [employers, orders, dayRows, snagRows, lineRows] = await this.db.batch<Row>([
      this.db.prepare(
        `SELECT id, display_name AS name FROM employers WHERE state = 'active' AND own_company = 0
         ORDER BY display_name COLLATE NOCASE, id LIMIT 200`,
      ),
      this.db
        .prepare(
          `SELECT id, supplier_name || COALESCE(' ' || reference, '') || ' (' || ordered_on || ')' AS name
           FROM purchase_orders WHERE worksite_id = ? AND state = 'ordered'
           ORDER BY ordered_on DESC, id LIMIT 100`,
        )
        .bind(worksiteId),
      this.db
        .prepare(
          `SELECT g.employer_id AS party, h.shift_date AS date, count(DISTINCT h.worker_id) AS people
           FROM shifts h JOIN engagements g ON g.worker_id = h.worker_id
             AND g.starts_on <= h.shift_date AND (g.ends_on IS NULL OR g.ends_on >= h.shift_date)
           WHERE h.worksite_id = ? AND h.shift_date BETWEEN ? AND ?
           GROUP BY g.employer_id, h.shift_date ORDER BY h.shift_date DESC LIMIT 2000`,
        )
        .bind(worksiteId, since, until),
      this.db
        .prepare(
          `SELECT n.responsible_employer_id AS party, n.id, n.location || ': ' || n.description AS text,
             (SELECT count(*) FROM snag_photos p WHERE p.snag_id = n.id AND p.state = 'stored') AS photos
           FROM snags n WHERE n.worksite_id = ? AND n.state = 'open'
             AND n.responsible_employer_id IS NOT NULL ORDER BY n.recorded_at, n.id LIMIT 500`,
        )
        .bind(worksiteId),
      this.db
        .prepare(
          `SELECT * FROM (
             SELECT l.order_id AS party, l.position, l.item, l.unit, l.quantity_thousandths
               - COALESCE((SELECT SUM(d.quantity_thousandths) FROM purchase_delivery_lines d
                   JOIN purchase_deliveries v ON v.id = d.delivery_id AND v.state = 'recorded'
                   WHERE v.order_id = l.order_id AND d.order_line = l.position), 0)
               AS missingThousandths
             FROM purchase_order_lines l JOIN purchase_orders o ON o.id = l.order_id
             WHERE o.worksite_id = ? AND o.state = 'ordered')
           WHERE missingThousandths > 0 ORDER BY party, position LIMIT 2000`,
        )
        .bind(worksiteId),
    ]);
    const days = byParty<ProofDay>(dayRows);
    const snags = byParty<ProofSnag>(snagRows);
    const lines = byParty<ProofLine>(lineRows);
    const party =
      (kind: ShortcomingParty['kind']) =>
      (row: Row): ShortcomingParty => {
        const id = String(row['id']);
        return {
          kind,
          id,
          name: String(row['name']),
          days: days.get(id) ?? [],
          snags: snags.get(id) ?? [],
          lines: lines.get(id) ?? [],
        };
      };
    return [
      ...(employers?.results ?? []).map(party('employer')),
      ...(orders?.results ?? []).map(party('order')),
    ];
  }
}
