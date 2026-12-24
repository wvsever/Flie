import type {
  ContractView,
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
} as const satisfies Record<keyof ContractFields, string>;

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
    const [contracts, invoices] = await this.db.batch<Row>([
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
    ]);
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
      };
    });
  }
}
