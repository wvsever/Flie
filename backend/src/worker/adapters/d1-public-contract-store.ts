import type { PublicContractStore } from '../../application/public-contracts';
import type { PublicClaim, PublicContract } from '../../domain/public-contracts';

interface ContractRow {
  project_id: string;
  authority: string;
  reference: string | null;
  guarantee_basis_points: number;
  warranty_months: number;
  processing_days: number;
  estimated_value_cents: number | null;
  ordered_on: string | null;
  completed_on: string | null;
  provisional_on: string | null;
  final_on: string | null;
  category: string | null;
  version: number;
}
interface ClaimRow {
  id: string;
  project_id: string;
  label: string;
  amount_cents: number;
  received_on: string;
  record_on: string | null;
  invoice_on: string | null;
  suspended_days: number;
  paid_on: string | null;
  version: number;
}

const toContract = (r: ContractRow): PublicContract => ({
  projectId: r.project_id,
  authority: r.authority,
  reference: r.reference,
  guaranteeBasisPoints: r.guarantee_basis_points,
  warrantyMonths: r.warranty_months,
  processingDays: r.processing_days,
  estimatedValueCents: r.estimated_value_cents,
  orderedOn: r.ordered_on,
  completedOn: r.completed_on,
  provisionalOn: r.provisional_on,
  finalOn: r.final_on,
  category: r.category,
  version: r.version,
});
const toClaim = (r: ClaimRow): PublicClaim => ({
  id: r.id,
  projectId: r.project_id,
  label: r.label,
  amountCents: r.amount_cents,
  receivedOn: r.received_on,
  recordOn: r.record_on,
  invoiceOn: r.invoice_on,
  suspendedDays: r.suspended_days,
  paidOn: r.paid_on,
  version: r.version,
});

/**
 * Public contracts and their claims (BC25, ADR 0082). Each change is written with its audit event
 * on the project, in one batch; the audit holds the version and the claim's id, never the
 * authority, a day or an amount.
 */
export class D1PublicContractStore implements PublicContractStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async contract(projectId: string): Promise<PublicContract | null> {
    const row = await this.db
      .prepare('SELECT * FROM public_contracts WHERE project_id = ?')
      .bind(projectId)
      .first<ContractRow>();
    return row === null ? null : toContract(row);
  }

  /** The audit event, written only when the statement just before it changed a row. */
  private audit(
    action: string,
    projectId: string,
    metadata: object,
    actorId: string,
    at: string,
  ): D1PreparedStatement {
    return this.db
      .prepare(
        `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
         SELECT ?, ?, ?, 'project', ?, ?, ? WHERE changes() = 1`,
      )
      .bind(this.newId(), actorId, action, projectId, at, JSON.stringify(metadata));
  }

  private async write(
    statement: D1PreparedStatement,
    audit: D1PreparedStatement,
  ): Promise<boolean> {
    const [result] = await this.db.batch([statement, audit]);
    return (result?.meta.changes ?? 0) === 1;
  }

  saveContract(value: PublicContract, actorId: string, at: string): Promise<boolean> {
    // A new row only for version 1; a change only over the version before it.
    const statement = this.db
      .prepare(
        `INSERT INTO public_contracts (project_id, authority, reference, guarantee_basis_points,
           warranty_months, processing_days, estimated_value_cents, ordered_on, completed_on,
           provisional_on, final_on, version, updated_at, category)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14
         WHERE ?12 = 1 OR EXISTS (SELECT 1 FROM public_contracts WHERE project_id = ?1)
         ON CONFLICT (project_id) DO UPDATE SET authority = excluded.authority,
           reference = excluded.reference, guarantee_basis_points = excluded.guarantee_basis_points,
           warranty_months = excluded.warranty_months, processing_days = excluded.processing_days,
           estimated_value_cents = excluded.estimated_value_cents, ordered_on = excluded.ordered_on,
           completed_on = excluded.completed_on, provisional_on = excluded.provisional_on,
           final_on = excluded.final_on, category = excluded.category, version = excluded.version, updated_at = excluded.updated_at
         WHERE public_contracts.version = excluded.version - 1`,
      )
      .bind(
        value.projectId,
        value.authority,
        value.reference,
        value.guaranteeBasisPoints,
        value.warrantyMonths,
        value.processingDays,
        value.estimatedValueCents,
        value.orderedOn,
        value.completedOn,
        value.provisionalOn,
        value.finalOn,
        value.version,
        at,
        value.category,
      );
    const { projectId, version } = value;
    return this.write(
      statement,
      this.audit('project.public-contract-saved', projectId, { version }, actorId, at),
    );
  }

  removeContract(projectId: string, actorId: string, at: string): Promise<boolean> {
    return this.write(
      this.db
        .prepare(
          `DELETE FROM public_contracts WHERE project_id = ?1
             AND NOT EXISTS (SELECT 1 FROM public_claims WHERE project_id = ?1)`,
        )
        .bind(projectId),
      this.audit('project.public-contract-removed', projectId, {}, actorId, at),
    );
  }

  async claims(projectId: string): Promise<PublicClaim[]> {
    const rows = await this.db
      .prepare(
        'SELECT * FROM public_claims WHERE project_id = ? ORDER BY received_on DESC, label, id LIMIT 200',
      )
      .bind(projectId)
      .all<ClaimRow>();
    return rows.results.map(toClaim);
  }

  async claim(id: string): Promise<PublicClaim | null> {
    const row = await this.db
      .prepare('SELECT * FROM public_claims WHERE id = ?')
      .bind(id)
      .first<ClaimRow>();
    return row === null ? null : toClaim(row);
  }

  saveClaim(value: PublicClaim, actorId: string, at: string): Promise<boolean> {
    const statement = this.db
      .prepare(
        `INSERT INTO public_claims (id, project_id, label, amount_cents, received_on, record_on,
           invoice_on, suspended_days, paid_on, version, updated_at)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11
         WHERE EXISTS (SELECT 1 FROM public_contracts WHERE project_id = ?2)
           AND (?10 = 1 OR EXISTS (SELECT 1 FROM public_claims WHERE id = ?1))
         ON CONFLICT (id) DO UPDATE SET label = excluded.label,
           amount_cents = excluded.amount_cents, received_on = excluded.received_on,
           record_on = excluded.record_on, invoice_on = excluded.invoice_on,
           suspended_days = excluded.suspended_days, paid_on = excluded.paid_on,
           version = excluded.version, updated_at = excluded.updated_at
         WHERE public_claims.version = excluded.version - 1`,
      )
      .bind(
        value.id,
        value.projectId,
        value.label,
        value.amountCents,
        value.receivedOn,
        value.recordOn,
        value.invoiceOn,
        value.suspendedDays,
        value.paidOn,
        value.version,
        at,
      );
    const metadata = { claimId: value.id, version: value.version };
    return this.write(
      statement,
      this.audit('project.public-claim-saved', value.projectId, metadata, actorId, at),
    );
  }

  async removeClaim(id: string, actorId: string, at: string): Promise<boolean> {
    const stored = await this.claim(id);
    if (stored === null) return false;
    return this.write(
      this.db.prepare('DELETE FROM public_claims WHERE id = ?').bind(id),
      this.audit('project.public-claim-removed', stored.projectId, { claimId: id }, actorId, at),
    );
  }
}
