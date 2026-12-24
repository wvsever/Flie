import type {
  ContractView,
  MaintenanceContractStore,
} from '../../application/maintenance-contracts';
import { CONTRACTS_MAX, type ContractFields } from '../../domain/maintenance-contracts';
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
    const rows = await this.db
      .prepare(
        `SELECT c.*, s.label AS site_label, s.address AS site_address
         FROM maintenance_contracts c JOIN worksites s ON s.id = c.worksite_id
         ORDER BY s.label, c.label, c.id LIMIT ${String(CONTRACTS_MAX)}`,
      )
      .all<Row>();
    return rows.results.map((row) => ({
      ...this.read(row),
      siteLabel: String(row['site_label']),
      siteAddress: String(row['site_address']),
    }));
  }
}
