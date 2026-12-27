import type {
  ContractView,
  ContractVisit,
  PeriodInvoice,
  MaintenanceContractStore,
} from '../../application/maintenance-contracts';
import { CONTRACTS_MAX, type ContractFields } from '../../domain/maintenance-contracts';
import { liveOrigin } from './d1-invoice-store';
import { D1Records, type Row } from './d1-records';

const COLUMNS = {
  worksiteId: 'worksite_id',
  label: 'label',
  reference: 'reference',
  customer: 'customer',
  customerKind: 'customer_kind',
  startsOn: 'starts_on',
  endsOn: 'ends_on',
  renewalMonths: 'renewal_months',
  objectBy: 'object_by',
  noticeMonths: 'notice_months',
  remindedOn: 'reminded_on',
  endedOn: 'ended_on',
  billingMonths: 'billing_months',
  priceCents: 'price_cents',
  visitMonths: 'visit_months',
} as const satisfies Record<keyof ContractFields, string>;

/** Visits listed per contract, the latest ones. */
const VISITS_SHOWN = 12;

/** Contracts that run, with only what decides which day is near; never a customer or site. */
export const DATED_CONTRACTS = `(SELECT json_group_array(json_object(
    'customerKind', c.customer_kind, 'startsOn', c.starts_on, 'endsOn', c.ends_on,
    'renewalMonths', c.renewal_months, 'objectBy', c.object_by, 'remindedOn', c.reminded_on,
    'endedOn', c.ended_on, 'visitMonths', c.visit_months,
    'lastVisitOn', (SELECT max(h.shift_date) FROM contract_visits v
      JOIN shifts h ON h.id = v.shift_id WHERE v.contract_id = c.id)))
  FROM maintenance_contracts c
  WHERE c.ended_on IS NULL AND (c.renewal_months IS NOT NULL OR c.visit_months IS NOT NULL))`;

/** Maintenance contracts (BC76, ADR 0132). */
export class D1MaintenanceContractStore
  extends D1Records<ContractFields>
  implements MaintenanceContractStore
{
  constructor(db: D1Database, newId?: () => string) {
    super(
      db,
      { table: 'maintenance_contracts', type: 'maintenance-contract', columns: COLUMNS },
      newId,
    );
  }

  async list(): Promise<ContractView[]> {
    const [contracts, invoices, visits] = await this.db.batch<Row>([
      this.db.prepare(
        `SELECT c.*, s.label AS site_label, s.address AS site_address
         FROM maintenance_contracts c JOIN worksites s ON s.id = c.worksite_id
         ORDER BY s.label, c.label, c.id LIMIT ${String(CONTRACTS_MAX)}`,
      ),
      this.db.prepare(
        `SELECT o.contract_id, o.period_from, o.period_to, i.id, i.number
         FROM invoice_origins o JOIN invoices i ON i.id = o.invoice_id
         WHERE o.contract_id IS NOT NULL AND ${liveOrigin('i')}
         ORDER BY o.period_from`,
      ),
      // The latest visits of each contract; older ones say nothing about the next.
      this.db.prepare(
        `SELECT * FROM (
           SELECT v.contract_id, h.id, h.shift_date, h.starts_at, h.ends_at, h.worker_id,
             w.display_name AS worker_name,
             row_number() OVER (
               PARTITION BY v.contract_id ORDER BY h.shift_date DESC, h.starts_at DESC, h.id
             ) AS place
           FROM contract_visits v JOIN shifts h ON h.id = v.shift_id
             JOIN workers w ON w.id = h.worker_id)
         WHERE place <= ${String(VISITS_SHOWN)}
         ORDER BY shift_date, starts_at, id`,
      ),
    ]);
    const visitsOf = new Map<string, ContractVisit[]>();
    for (const row of visits?.results ?? []) {
      const contract = String(row['contract_id']);
      const visit = {
        shiftId: String(row['id']),
        date: String(row['shift_date']),
        startsAt: String(row['starts_at']),
        endsAt: String(row['ends_at']),
        workerId: String(row['worker_id']),
        workerName: String(row['worker_name']),
      };
      visitsOf.set(contract, [...(visitsOf.get(contract) ?? []), visit]);
    }
    const byContract = new Map<string, PeriodInvoice[]>();
    for (const row of invoices?.results ?? []) {
      const contract = String(row['contract_id']);
      const invoice = {
        invoiceId: String(row['id']),
        number: row['number'] as string | null,
        from: String(row['period_from']),
        to: String(row['period_to']),
      };
      byContract.set(contract, [...(byContract.get(contract) ?? []), invoice]);
    }
    return (contracts?.results ?? []).map((row) => {
      const contract = this.read(row);
      return {
        ...contract,
        siteLabel: String(row['site_label']),
        siteAddress: String(row['site_address']),
        invoices: byContract.get(contract.id) ?? [],
        visits: visitsOf.get(contract.id) ?? [],
      };
    });
  }

  async visitContract(shiftId: string): Promise<string | null> {
    const row = await this.db
      .prepare('SELECT contract_id FROM contract_visits WHERE shift_id = ?')
      .bind(shiftId)
      .first<{ contract_id: string }>();
    return row?.contract_id ?? null;
  }

  async linkVisit(contractId: string, shiftId: string): Promise<void> {
    await this.db
      .prepare(
        // Both may have gone since they were read; then there is nothing to link.
        `INSERT INTO contract_visits (shift_id, contract_id)
         SELECT h.id, c.id FROM shifts h, maintenance_contracts c WHERE h.id = ?1 AND c.id = ?2
         ON CONFLICT (shift_id) DO NOTHING`,
      )
      .bind(shiftId, contractId)
      .run();
  }
}
