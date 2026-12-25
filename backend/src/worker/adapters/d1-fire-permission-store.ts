import type {
  FirePermission,
  FirePermissionStore,
  PlannedFireWork,
} from '../../application/fire-permissions';
import type { CustomerEmploys, FireKind } from '../../domain/fire-permissions';

/*
 * Fire permission of a work order (BC61, ADR 0121). Its audit event is written under the work
 * order, so it goes with the order under work-order retention. The name of who saved it is read
 * from users, never copied, so erasure holds.
 */

interface Row {
  work_order_id: string;
  in_business: number;
  customer_employs: CustomerEmploys;
  fire_risk: number;
  kinds: string;
  risks: string | null;
  measures: string | null;
  risks_sent_on: string | null;
  information_received_on: string | null;
  crew_told_on: string | null;
  signed_on: string | null;
  valid_from: string | null;
  valid_until: string | null;
  paper_place: string | null;
  version: number;
  updated_by_name: string;
  updated_at: string;
}

const COLUMNS = [
  'in_business',
  'customer_employs',
  'fire_risk',
  'kinds',
  'risks',
  'measures',
  'risks_sent_on',
  'information_received_on',
  'crew_told_on',
  'signed_on',
  'valid_from',
  'valid_until',
  'paper_place',
  'version',
  'updated_by',
  'updated_at',
] as const;

const toRecord = (r: Row): FirePermission => ({
  workOrderId: r.work_order_id,
  inBusiness: r.in_business === 1,
  customerEmploys: r.customer_employs,
  fireRisk: r.fire_risk === 1,
  kinds: JSON.parse(r.kinds) as FireKind[],
  risks: r.risks,
  measures: r.measures,
  risksSentOn: r.risks_sent_on,
  informationReceivedOn: r.information_received_on,
  crewToldOn: r.crew_told_on,
  signedOn: r.signed_on,
  validFrom: r.valid_from,
  validUntil: r.valid_until,
  paperPlace: r.paper_place,
  version: r.version,
  updatedByName: r.updated_by_name,
  updatedAt: r.updated_at,
});

export class D1FirePermissionStore implements FirePermissionStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async get(workOrderId: string): Promise<FirePermission | null> {
    const row = await this.db
      .prepare(
        `SELECT f.*, u.display_name AS updated_by_name FROM work_order_fire_permissions f
         JOIN users u ON u.id = f.updated_by WHERE f.work_order_id = ?`,
      )
      .bind(workOrderId)
      .first<Row>();
    return row === null ? null : toRecord(row);
  }

  async save(
    record: Parameters<FirePermissionStore['save']>[0],
    expectedVersion: number,
  ): Promise<'saved' | 'stale'> {
    const values = [
      record.inBusiness ? 1 : 0,
      record.customerEmploys,
      record.fireRisk ? 1 : 0,
      JSON.stringify(record.kinds),
      record.risks,
      record.measures,
      record.risksSentOn,
      record.informationReceivedOn,
      record.crewToldOn,
      record.signedOn,
      record.validFrom,
      record.validUntil,
      record.paperPlace,
      record.version,
      record.updatedBy,
      record.updatedAt,
    ];
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO work_order_fire_permissions (work_order_id, ${COLUMNS.join(', ')})
               VALUES (?${', ?'.repeat(COLUMNS.length)}) ON CONFLICT (work_order_id) DO NOTHING`,
            )
            .bind(record.workOrderId, ...values)
        : this.db
            .prepare(
              `UPDATE work_order_fire_permissions
               SET ${COLUMNS.map((column) => `${column} = ?`).join(', ')}
               WHERE work_order_id = ? AND version = ?`,
            )
            .bind(...values, record.workOrderId, expectedVersion);
    const [result] = await this.db.batch([
      write,
      // Which fields were set, never their values.
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'fire-permission.save', 'work-order', ?, ?,
             json_object('version', ?, 'inBusiness', ?, 'fireRisk', ?, 'risksSent', ?,
               'informationReceived', ?, 'crewTold', ?, 'signed', ?)
           WHERE changes() = 1`,
        )
        .bind(
          this.newId(),
          record.updatedBy,
          record.workOrderId,
          record.updatedAt,
          record.version,
          record.inBusiness ? 1 : 0,
          record.fireRisk ? 1 : 0,
          record.risksSentOn === null ? 0 : 1,
          record.informationReceivedOn === null ? 0 : 1,
          record.crewToldOn === null ? 0 : 1,
          record.signedOn === null ? 0 : 1,
        ),
    ]);
    return (result?.meta.changes ?? 0) === 1 ? 'saved' : 'stale';
  }

  async plannedOn(date: string): Promise<PlannedFireWork[]> {
    const rows = await this.db
      .prepare(
        `SELECT o.id, o.title, o.worksite_id, s.label, s.country, f.customer_employs,
           f.signed_on IS NOT NULL AS signed, f.valid_from, f.valid_until
         FROM work_order_fire_permissions f
         JOIN work_orders o ON o.id = f.work_order_id
         JOIN worksites s ON s.id = o.worksite_id
         WHERE f.in_business = 1 AND f.fire_risk = 1 AND o.state <> 'accepted' AND o.planned_on = ?
         ORDER BY o.created_at, o.id LIMIT 500`,
      )
      .bind(date)
      .all<{
        id: string;
        title: string;
        worksite_id: string;
        label: string;
        country: string;
        customer_employs: CustomerEmploys;
        signed: number;
        valid_from: string | null;
        valid_until: string | null;
      }>();
    return rows.results.map((r) => ({
      workOrderId: r.id,
      title: r.title,
      worksiteId: r.worksite_id,
      worksiteLabel: r.label,
      country: r.country,
      customerEmploys: r.customer_employs,
      signed: r.signed === 1,
      validFrom: r.valid_from,
      validUntil: r.valid_until,
    }));
  }
}
