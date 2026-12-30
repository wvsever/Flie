import type { PublicContractStore } from '../../application/public-contracts';
import type {
  ClaimLine,
  PublicClaim,
  PublicContract,
  PublicEvent,
} from '../../domain/public-contracts';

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
  concluded_on: string | null;
  guarantee_posted_on: string | null;
  verification_days: number | null;
  buyer: PublicContract['buyer'];
  own_share_basis_points: number | null;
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
  slow_notice_on: string | null;
  version: number;
}

interface EventRow {
  id: string;
  project_id: string;
  kind: PublicEvent['kind'];
  occurred_on: string;
  occurred_at: string | null;
  description: string;
  effect: string | null;
  answer_by: string | null;
  sent_on: string | null;
  figures_sent_on: string | null;
  worksite_id: string | null;
  site_label: string | null;
  version: number;
}

const EVENTS =
  'SELECT e.*, w.label AS site_label FROM public_events e LEFT JOIN worksites w ON w.id = e.worksite_id';

interface LineRow {
  claim_id: string;
  kind: ClaimLine['kind'];
  item_key: string | null;
  description: string;
  unit: ClaimLine['unit'];
  unit_price_cents: number;
  listed_thousandths: number | null;
  quantity_thousandths: number;
  revision_factor: number | null;
  revision_base_cents: number | null;
  accepted_cents: number | null;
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
  concludedOn: r.concluded_on,
  guaranteePostedOn: r.guarantee_posted_on,
  verificationDays: r.verification_days,
  buyer: r.buyer,
  ownShareBasisPoints: r.own_share_basis_points,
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
  slowNoticeOn: r.slow_notice_on,
  version: r.version,
});

const toEvent = (r: EventRow): PublicEvent => ({
  id: r.id,
  projectId: r.project_id,
  kind: r.kind,
  occurredOn: r.occurred_on,
  occurredAt: r.occurred_at,
  description: r.description,
  effect: r.effect,
  answerBy: r.answer_by,
  sentOn: r.sent_on,
  figuresSentOn: r.figures_sent_on,
  worksiteId: r.worksite_id,
  siteLabel: r.site_label,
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
    // D1 also counts rows a foreign key deleted along, such as a claim's statement lines.
    return (result?.meta.changes ?? 0) >= 1;
  }

  saveContract(value: PublicContract, actorId: string, at: string): Promise<boolean> {
    // A new row only for version 1; a change only over the version before it.
    const statement = this.db
      .prepare(
        `INSERT INTO public_contracts (project_id, authority, reference, guarantee_basis_points,
           warranty_months, processing_days, estimated_value_cents, ordered_on, completed_on,
           provisional_on, final_on, version, updated_at, category,
           concluded_on, guarantee_posted_on, verification_days, buyer,
           own_share_basis_points)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18,
           ?19
         WHERE ?12 = 1 OR EXISTS (SELECT 1 FROM public_contracts WHERE project_id = ?1)
         ON CONFLICT (project_id) DO UPDATE SET authority = excluded.authority,
           reference = excluded.reference, guarantee_basis_points = excluded.guarantee_basis_points,
           warranty_months = excluded.warranty_months, processing_days = excluded.processing_days,
           estimated_value_cents = excluded.estimated_value_cents, ordered_on = excluded.ordered_on,
           completed_on = excluded.completed_on, provisional_on = excluded.provisional_on,
           final_on = excluded.final_on, category = excluded.category,
           concluded_on = excluded.concluded_on, guarantee_posted_on = excluded.guarantee_posted_on,
           verification_days = excluded.verification_days, buyer = excluded.buyer,
           own_share_basis_points = excluded.own_share_basis_points,
           version = excluded.version,
           updated_at = excluded.updated_at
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
        value.concludedOn,
        value.guaranteePostedOn,
        value.verificationDays,
        value.buyer,
        value.ownShareBasisPoints,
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
             AND NOT EXISTS (SELECT 1 FROM public_claims WHERE project_id = ?1)
             AND NOT EXISTS (SELECT 1 FROM public_events WHERE project_id = ?1)
             AND NOT EXISTS (SELECT 1 FROM public_advances WHERE project_id = ?1)
             AND NOT EXISTS (SELECT 1 FROM public_terms WHERE project_id = ?1)`,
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
           invoice_on, suspended_days, paid_on, version, updated_at, slow_notice_on)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12
         WHERE EXISTS (SELECT 1 FROM public_contracts WHERE project_id = ?2)
           AND (?10 = 1 OR EXISTS (SELECT 1 FROM public_claims WHERE id = ?1))
         ON CONFLICT (id) DO UPDATE SET label = excluded.label,
           amount_cents = excluded.amount_cents, received_on = excluded.received_on,
           record_on = excluded.record_on, invoice_on = excluded.invoice_on,
           suspended_days = excluded.suspended_days, paid_on = excluded.paid_on,
           slow_notice_on = excluded.slow_notice_on,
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
        value.slowNoticeOn,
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

  async events(projectId: string): Promise<PublicEvent[]> {
    const rows = await this.db
      .prepare(
        `${EVENTS} WHERE e.project_id = ? ORDER BY e.occurred_on DESC, e.occurred_at DESC, e.id LIMIT 200`,
      )
      .bind(projectId)
      .all<EventRow>();
    return rows.results.map(toEvent);
  }

  async event(id: string): Promise<PublicEvent | null> {
    const row = await this.db.prepare(`${EVENTS} WHERE e.id = ?`).bind(id).first<EventRow>();
    return row === null ? null : toEvent(row);
  }

  saveEvent(value: PublicEvent, actorId: string, at: string): Promise<boolean> {
    const statement = this.db
      .prepare(
        `INSERT INTO public_events (id, project_id, kind, occurred_on, occurred_at, description,
           effect, answer_by, sent_on, figures_sent_on, version, updated_at,
           worksite_id)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13
         WHERE EXISTS (SELECT 1 FROM public_contracts WHERE project_id = ?2)
           AND (?11 = 1 OR EXISTS (SELECT 1 FROM public_events WHERE id = ?1))
         ON CONFLICT (id) DO UPDATE SET kind = excluded.kind, occurred_on = excluded.occurred_on,
           occurred_at = excluded.occurred_at, description = excluded.description,
           effect = excluded.effect, answer_by = excluded.answer_by, sent_on = excluded.sent_on,
           figures_sent_on = excluded.figures_sent_on, version = excluded.version,
           updated_at = excluded.updated_at
         WHERE public_events.version = excluded.version - 1`,
      )
      .bind(
        value.id,
        value.projectId,
        value.kind,
        value.occurredOn,
        value.occurredAt,
        value.description,
        value.effect,
        value.answerBy,
        value.sentOn,
        value.figuresSentOn,
        value.version,
        at,
        value.worksiteId,
      );
    const metadata = { eventId: value.id, kind: value.kind, version: value.version };
    return this.write(
      statement,
      this.audit('project.public-event-saved', value.projectId, metadata, actorId, at),
    );
  }

  async removeEvent(id: string, actorId: string, at: string): Promise<boolean> {
    const stored = await this.event(id);
    if (stored === null) return false;
    return this.write(
      this.db.prepare('DELETE FROM public_events WHERE id = ?').bind(id),
      this.audit('project.public-event-removed', stored.projectId, { eventId: id }, actorId, at),
    );
  }

  async statements(projectId: string): Promise<ReadonlyMap<string, readonly ClaimLine[]>> {
    const rows = await this.db
      .prepare(
        `SELECT l.* FROM public_claims c JOIN public_claim_lines l ON l.claim_id = c.id
         WHERE c.project_id = ? ORDER BY c.received_on, c.id, l.position`,
      )
      .bind(projectId)
      .all<LineRow>();
    const statements = new Map<string, ClaimLine[]>();
    for (const r of rows.results) {
      const lines = statements.get(r.claim_id) ?? [];
      lines.push({
        kind: r.kind,
        itemKey: r.item_key,
        description: r.description,
        unit: r.unit,
        unitPriceCents: r.unit_price_cents,
        listedThousandths: r.listed_thousandths,
        quantityThousandths: r.quantity_thousandths,
        revisionFactor: r.revision_factor,
        revisionBaseCents: r.revision_base_cents,
        acceptedCents: r.accepted_cents,
      });
      statements.set(r.claim_id, lines);
    }
    return statements;
  }

  async saveStatement(
    claim: PublicClaim,
    lines: readonly ClaimLine[],
    actorId: string,
    at: string,
  ): Promise<boolean> {
    // The audit event exists only when the claim was still at the version read, so the lines are
    // replaced on that condition and a save that lost the race changes nothing.
    const auditId = this.newId();
    const [result] = await this.db.batch([
      this.db
        .prepare(
          `UPDATE public_claims SET amount_cents = ?, version = ?, updated_at = ?
           WHERE id = ? AND version = ?`,
        )
        .bind(claim.amountCents, claim.version, at, claim.id, claim.version - 1),
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'project.public-claim-statement-saved', 'project', ?, ?, ?
           WHERE changes() = 1`,
        )
        .bind(
          auditId,
          actorId,
          claim.projectId,
          at,
          JSON.stringify({ claimId: claim.id, version: claim.version, lines: lines.length }),
        ),
      this.db
        .prepare(
          `DELETE FROM public_claim_lines
           WHERE claim_id = ? AND EXISTS (SELECT 1 FROM audit_events WHERE id = ?)`,
        )
        .bind(claim.id, auditId),
      this.db
        .prepare(
          `INSERT INTO public_claim_lines (claim_id, position, kind, item_key, description, unit,
             unit_price_cents, listed_thousandths, quantity_thousandths, revision_factor,
             revision_base_cents, accepted_cents)
           SELECT ?1, j.key + 1, j.value ->> 'kind', j.value ->> 'itemKey',
             j.value ->> 'description', j.value ->> 'unit', j.value ->> 'unitPriceCents',
             j.value ->> 'listedThousandths', j.value ->> 'quantityThousandths',
             j.value ->> 'revisionFactor', j.value ->> 'revisionBaseCents',
             j.value ->> 'acceptedCents'
           FROM json_each(?2) j WHERE EXISTS (SELECT 1 FROM audit_events WHERE id = ?3)`,
        )
        .bind(claim.id, JSON.stringify(lines), auditId),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
