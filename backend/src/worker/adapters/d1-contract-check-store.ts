import type { ContractCheckStore, OpenWithdrawal, Seller } from '../../application/contract-checks';
import type {
  Answer,
  ContractChecks,
  ContractFacts,
  Guarantee,
  LiabilityInsurance,
} from '../../domain/contract-checks';

interface Row {
  breyne: Answer | null;
  architect_required: Answer | null;
  off_premises: Answer | null;
  new_or_converted: Answer | null;
  breyne_items: string;
  deposit_cents: number | null;
  works_done_cents: number | null;
  asked_cents: number | null;
  guarantee: Guarantee | null;
  certificate_given_on: string | null;
  signed_on: string | null;
  condition_met_on: string | null;
  guarantee_proof_on: string | null;
  provisional_on: string | null;
  first_release_on: string | null;
  final_on: string | null;
  second_release_on: string | null;
  urgent_repair: Answer | null;
  withdrawal_info_on: string | null;
  early_start_asked_on: string | null;
  withdrawn_on: string | null;
  done_percent: number | null;
  version: number;
}

const toChecks = (r: Row): ContractChecks => ({
  breyne: r.breyne,
  architectRequired: r.architect_required,
  offPremises: r.off_premises,
  newOrConverted: r.new_or_converted,
  breyneItems: JSON.parse(r.breyne_items) as ContractFacts['breyneItems'],
  depositCents: r.deposit_cents,
  worksDoneCents: r.works_done_cents,
  askedCents: r.asked_cents,
  guarantee: r.guarantee,
  certificateGivenOn: r.certificate_given_on,
  signedOn: r.signed_on,
  conditionMetOn: r.condition_met_on,
  guaranteeProofOn: r.guarantee_proof_on,
  provisionalOn: r.provisional_on,
  firstReleaseOn: r.first_release_on,
  finalOn: r.final_on,
  secondReleaseOn: r.second_release_on,
  urgentRepair: r.urgent_repair,
  withdrawalInfoOn: r.withdrawal_info_on,
  earlyStartAskedOn: r.early_start_asked_on,
  withdrawnOn: r.withdrawn_on,
  donePercent: r.done_percent,
  version: r.version,
});

const COLUMNS: Readonly<Record<Exclude<keyof Row, 'version'>, (f: ContractFacts) => unknown>> = {
  breyne: (f) => f.breyne,
  architect_required: (f) => f.architectRequired,
  off_premises: (f) => f.offPremises,
  new_or_converted: (f) => f.newOrConverted,
  breyne_items: (f) => JSON.stringify(f.breyneItems),
  deposit_cents: (f) => f.depositCents,
  works_done_cents: (f) => f.worksDoneCents,
  asked_cents: (f) => f.askedCents,
  guarantee: (f) => f.guarantee,
  certificate_given_on: (f) => f.certificateGivenOn,
  signed_on: (f) => f.signedOn,
  condition_met_on: (f) => f.conditionMetOn,
  guarantee_proof_on: (f) => f.guaranteeProofOn,
  provisional_on: (f) => f.provisionalOn,
  first_release_on: (f) => f.firstReleaseOn,
  final_on: (f) => f.finalOn,
  second_release_on: (f) => f.secondReleaseOn,
  urgent_repair: (f) => f.urgentRepair,
  withdrawal_info_on: (f) => f.withdrawalInfoOn,
  early_start_asked_on: (f) => f.earlyStartAskedOn,
  withdrawn_on: (f) => f.withdrawnOn,
  done_percent: (f) => f.donePercent,
};
const NAMES = Object.keys(COLUMNS);
const values = (facts: ContractFacts): unknown[] =>
  Object.values(COLUMNS).map((read) => read(facts));

/**
 * Contract checks per quotation and the company's ten-year insurance (BC24, ADR 0087). Each save
 * writes an audit event with the version only, never an answer, amount, date or policy number.
 */
export class D1ContractCheckStore implements ContractCheckStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  private audit(
    actorId: string,
    action: string,
    type: 'quotation' | 'liability-insurance',
    id: string,
    version: number,
    now: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, ?, ?, ?, json_object('version', ?) WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, type, id, now, version);
  }

  async get(quotationId: string): Promise<ContractChecks | null> {
    const row = await this.db
      .prepare('SELECT * FROM quotation_contract_checks WHERE quotation_id = ?')
      .bind(quotationId)
      .first<Row>();
    return row === null ? null : toChecks(row);
  }

  async save(
    actorId: string,
    quotationId: string,
    facts: ContractFacts,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO quotation_contract_checks (quotation_id, ${NAMES.join(', ')}, version, updated_at)
               VALUES (?, ${NAMES.map(() => '?').join(', ')}, 1, ?)
               ON CONFLICT (quotation_id) DO NOTHING`,
            )
            .bind(quotationId, ...values(facts), now)
        : this.db
            .prepare(
              `UPDATE quotation_contract_checks
               SET ${NAMES.map((name) => `${name} = ?`).join(', ')},
                 version = version + 1, updated_at = ?
               WHERE quotation_id = ? AND version = ?`,
            )
            .bind(...values(facts), now, quotationId, expectedVersion);
    const [written] = await this.db.batch([
      write,
      this.audit(
        actorId,
        'quotation.contract-checks-saved',
        'quotation',
        quotationId,
        expectedVersion + 1,
        now,
      ),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }

  async insurance(): Promise<LiabilityInsurance | null> {
    const row = await this.db.prepare('SELECT * FROM liability_insurance WHERE id = 1').first<{
      insurer_name: string;
      insurer_number: string;
      policy_number: string;
      version: number;
    }>();
    return row === null
      ? null
      : {
          insurerName: row.insurer_name,
          insurerNumber: row.insurer_number,
          policyNumber: row.policy_number,
          version: row.version,
        };
  }

  async saveInsurance(
    actorId: string,
    insurance: LiabilityInsurance,
    expectedVersion: number,
    now: string,
  ): Promise<boolean> {
    const { insurerName, insurerNumber, policyNumber, version } = insurance;
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO liability_insurance (id, insurer_name, insurer_number, policy_number, version, updated_at)
               VALUES (1, ?, ?, ?, 1, ?) ON CONFLICT (id) DO NOTHING`,
            )
            .bind(insurerName, insurerNumber, policyNumber, now)
        : this.db
            .prepare(
              `UPDATE liability_insurance SET insurer_name = ?, insurer_number = ?, policy_number = ?,
                 version = version + 1, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(insurerName, insurerNumber, policyNumber, now, expectedVersion);
    const [written] = await this.db.batch([
      write,
      this.audit(actorId, 'liability-insurance.changed', 'liability-insurance', '1', version, now),
    ]);
    return (written?.meta.changes ?? 0) === 1;
  }

  async seller(): Promise<Seller | null> {
    const row = await this.db
      .prepare('SELECT seller_name, seller_address FROM invoice_settings WHERE id = 1')
      .first<{ seller_name: string; seller_address: string }>();
    return row === null ? null : { name: row.seller_name, address: row.seller_address };
  }

  async openWithdrawals(since: string, uninformedSince: string): Promise<OpenWithdrawal[]> {
    const rows = await this.db
      .prepare(
        `SELECT q.id AS quotationId, p.label AS projectLabel, c.signed_on AS signedOn,
           c.withdrawal_info_on AS withdrawalInfoOn, c.early_start_asked_on AS earlyStartAskedOn,
           (SELECT json_group_array(s.id) FROM worksites s WHERE s.project_id = p.id) AS worksiteIds
         FROM quotation_contract_checks c JOIN quotations q ON q.id = c.quotation_id
         JOIN projects p ON p.id = q.project_id
         WHERE c.off_premises = 'yes' AND c.new_or_converted = 'no'
           AND c.urgent_repair IS NOT 'yes' AND c.withdrawn_on IS NULL
           AND (max(c.signed_on, COALESCE(c.withdrawal_info_on, '')) >= ?1
             OR (c.withdrawal_info_on IS NULL AND c.signed_on >= ?2))
         ORDER BY c.signed_on DESC, q.id LIMIT 500`,
      )
      .bind(since, uninformedSince)
      .all<Omit<OpenWithdrawal, 'worksiteIds'> & { worksiteIds: string }>();
    // The newest when there are too many, oldest first.
    return rows.results.reverse().map((row) => ({
      ...row,
      worksiteIds: JSON.parse(row.worksiteIds) as string[],
    }));
  }
}
