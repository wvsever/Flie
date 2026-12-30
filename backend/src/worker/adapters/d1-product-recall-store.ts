import type {
  FoundRecord,
  ProductSearchStore,
  RecallNotice,
  RecallNoticeStore,
} from '../../application/product-recalls';
import type { RecordSealer } from '../../application/sealed-records';
import { localDateIn } from '../../domain/dates';
import type { RecallNoticeFields } from '../../domain/product-recalls';
import { D1SealedLetters } from './d1-sealed-letters';

/** What is bound to a sealed line, beside its id; the customer's export opens it too. */
export const RECALL_NOTICE_SCOPE = 'recall_notices.sealed';

const SITE = `s.id AS worksiteId, s.label AS worksiteLabel, s.address AS worksiteAddress,
  s.state = 'archived' AS archived, p.label AS projectLabel`;
/** Who the last issued invoice of the project went to, else who may see the project in Flie. */
const CUSTOMER = `COALESCE((SELECT i.bill_to_name FROM invoices i
    WHERE i.project_id = p.id AND i.state = 'issued' ORDER BY i.issued_on DESC, i.id LIMIT 1),
  (SELECT c.display_name FROM customer_project_access a JOIN customers c ON c.id = a.customer_id
    WHERE a.project_id = p.id AND c.erased_at IS NULL ORDER BY a.starts_on DESC, a.id LIMIT 1))`;
const PLACE = 'LEFT JOIN projects p ON p.id = s.project_id';
/**
 * Every word stands in the text; ?1 holds them as JSON pairs, in lower and upper case. SQLite only
 * folds a to z, so an accented letter is compared both ways.
 */
const holds = (name: string): string =>
  `NOT EXISTS (SELECT 1 FROM json_each(?1) w WHERE instr(lower(${name}), w.value ->> 0) = 0
    AND instr(upper(${name}), w.value ->> 1) = 0)`;

const DEVICE =
  "trim(COALESCE(d.make, '') || ' ' || COALESCE(d.model, '') || ' ' || COALESCE(d.serial, ''))";
const APPLIANCE = "trim(d.label || ' ' || COALESCE(d.identifier, ''))";

/** One query per kind of record: D1 joins at most five with UNION, and each has its own limit. */
const SEARCHES: readonly (readonly [FoundRecord['kind'], string])[] = [
  [
    'order',
    `SELECT o.id || '/' || l.position AS id, l.item AS name, ${SITE},
       COALESCE(max(d.delivered_on), o.ordered_on) AS day, count(d.id) > 0 AS arrived,
       o.supplier_name AS supplier, ${CUSTOMER} AS customer
     FROM purchase_order_lines l JOIN purchase_orders o ON o.id = l.order_id
       JOIN worksites s ON s.id = o.worksite_id ${PLACE}
       LEFT JOIN purchase_deliveries d ON d.order_id = o.id AND d.state = 'recorded'
         AND EXISTS (SELECT 1 FROM purchase_delivery_lines a WHERE a.delivery_id = d.id
           AND a.order_line = l.position AND a.quantity_thousandths > 0)
     WHERE o.state <> 'cancelled' AND ${holds('l.item')}
     GROUP BY o.id, l.position ORDER BY day DESC, id LIMIT ?2`,
  ],
  [
    'device',
    `SELECT d.id, ${DEVICE} AS name, ${SITE}, COALESCE(d.installed_on, d.in_service_on) AS day,
       1 AS arrived, NULL AS supplier,
       COALESCE(NULLIF(trim(COALESCE(d.customer_first_name, '') || ' '
         || COALESCE(d.customer_name, '')), ''), ${CUSTOMER}) AS customer
     FROM installed_devices d JOIN work_orders o ON o.id = d.work_order_id
       JOIN worksites s ON s.id = o.worksite_id ${PLACE}
     WHERE ${holds(DEVICE)} ORDER BY day DESC, d.id LIMIT ?2`,
  ],
  [
    'appliance',
    `SELECT d.id, ${APPLIANCE} AS name, ${SITE}, NULL AS day, 1 AS arrived, NULL AS supplier,
       ${CUSTOMER} AS customer
     FROM maintained_appliances d JOIN worksites s ON s.id = d.worksite_id ${PLACE}
     WHERE ${holds(APPLIANCE)} ORDER BY s.label, d.id LIMIT ?2`,
  ],
  [
    'product',
    `SELECT h.product_id || '/' || h.worksite_id AS id, d.name, ${SITE},
       (SELECT v.delivered_on FROM purchase_deliveries v WHERE v.id = h.delivery_id) AS day,
       1 AS arrived, d.supplier, ${CUSTOMER} AS customer
     FROM hazardous_products d JOIN hazardous_product_sites h ON h.product_id = d.id
       JOIN worksites s ON s.id = h.worksite_id ${PLACE}
     WHERE ${holds('d.name')} ORDER BY s.label, d.id LIMIT ?2`,
  ],
  [
    'material',
    `SELECT d.id, d.item AS name, ${SITE}, d.booked_at AS day, 1 AS arrived, NULL AS supplier,
       ${CUSTOMER} AS customer
     FROM work_order_materials d JOIN work_orders o ON o.id = d.work_order_id
       JOIN worksites s ON s.id = o.worksite_id ${PLACE}
     WHERE d.reverses_id IS NULL
       AND NOT EXISTS (SELECT 1 FROM work_order_materials r WHERE r.reverses_id = d.id)
       AND ${holds('d.item')} ORDER BY day DESC, d.id LIMIT ?2`,
  ],
];

/** Where a product was ordered, installed, serviced, listed or booked (BC106, ADR 0228). */
export class D1ProductSearchStore implements ProductSearchStore {
  constructor(private readonly db: D1Database) {}

  async search(words: readonly string[], limit: number, timeZone: string): Promise<FoundRecord[]> {
    const pairs = JSON.stringify(words.map((word) => [word, word.toUpperCase()]));
    const results = await this.db.batch(
      SEARCHES.map(([, sql]) => this.db.prepare(sql).bind(pairs, limit)),
    );
    type Row = Omit<FoundRecord, 'kind' | 'archived' | 'arrived'> & {
      archived: number;
      arrived: number;
    };
    return SEARCHES.flatMap(([kind], index) =>
      ((results[index]?.results ?? []) as Row[]).map((row) => ({
        ...row,
        kind,
        archived: row.archived === 1,
        arrived: row.arrived === 1,
        // A booking has a moment, everything else a day.
        day:
          kind === 'material' && row.day !== null
            ? localDateIn(new Date(row.day), timeZone)
            : row.day,
      })),
    );
  }
}

/** Whom the company told about a product (BC106, ADR 0228), encrypted. */
export class D1RecallNoticeStore
  extends D1SealedLetters<RecallNoticeFields, Pick<RecallNoticeFields, 'worksiteId' | 'solvedOn'>>
  implements RecallNoticeStore
{
  constructor(db: D1Database, sealer: RecordSealer | null) {
    super(db, sealer, {
      table: 'recall_notices',
      type: 'recall-notice',
      columns: { worksiteId: 'worksite_id', solvedOn: 'solved_on' },
    });
  }

  /** What is not solved first; then by product, so the sites of one recall stand together. */
  async list(): Promise<RecallNotice[]> {
    const notices = await this.found(
      this.db.prepare('SELECT * FROM recall_notices ORDER BY created_at DESC, id'),
    );
    const open = ({ solvedOn }: RecallNotice): number => (solvedOn === null ? 0 : 1);
    return notices.sort((a, b) => open(a) - open(b) || a.product.localeCompare(b.product));
  }

  async worksiteExists(id: string): Promise<boolean> {
    const row = await this.db
      .prepare('SELECT 1 AS found FROM worksites WHERE id = ?')
      .bind(id)
      .first<{ found: number }>();
    return row !== null;
  }
}
