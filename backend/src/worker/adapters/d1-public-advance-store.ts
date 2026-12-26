import type {
  PublicAdvance,
  PublicAdvanceFacts,
  PublicAdvanceStore,
} from '../../application/public-advances';

interface Row {
  label: string;
  authority: string;
  reference: string | null;
  value_cents: number | null;
  estimated_value_cents: number | null;
  claimed_cents: number;
  authority_kind: PublicAdvance['authorityKind'];
  procedure: PublicAdvance['procedure'];
  excluded_kind: number;
  duration_tenths: number | null;
  documents_basis_points: number | null;
  /** Null when no advance is recorded. */
  vat: PublicAdvance['vat'] | null;
  own_set_off: number;
  higher_advance: number;
  higher_basis_points: number | null;
  asked_on: string | null;
  received_on: string | null;
  received_cents: number | null;
  version: number;
}

/**
 * The advance on a public works contract (BC81, ADR 0157). Each change is written with an audit
 * event on the project, which holds the version and never an amount.
 */
export class D1PublicAdvanceStore implements PublicAdvanceStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async facts(projectId: string): Promise<PublicAdvanceFacts | null> {
    const row = await this.db
      .prepare(
        `SELECT p.label, p.contract_value_excl_vat_cents AS value_cents, c.authority, c.reference,
           c.estimated_value_cents,
           (SELECT coalesce(sum(amount_cents), 0) FROM public_claims
            WHERE project_id = c.project_id) AS claimed_cents,
           a.authority_kind, a.procedure, a.excluded_kind, a.duration_tenths,
           a.documents_basis_points, a.vat, a.own_set_off, a.higher_advance,
           a.higher_basis_points, a.asked_on, a.received_on, a.received_cents, a.version
         FROM public_contracts c JOIN projects p ON p.id = c.project_id
         LEFT JOIN public_advances a ON a.project_id = c.project_id
         WHERE c.project_id = ?`,
      )
      .bind(projectId)
      .first<Row>();
    if (row === null) return null;
    return {
      projectLabel: row.label,
      authority: row.authority,
      reference: row.reference,
      valueCents: row.value_cents,
      estimatedValueCents: row.estimated_value_cents,
      claimedCents: row.claimed_cents,
      advance:
        row.vat === null
          ? null
          : {
              projectId,
              authorityKind: row.authority_kind,
              procedure: row.procedure,
              excludedKind: row.excluded_kind === 1,
              durationTenths: row.duration_tenths,
              documentsBasisPoints: row.documents_basis_points,
              vat: row.vat,
              ownSetOff: row.own_set_off === 1,
              higherAdvance: row.higher_advance === 1,
              higherBasisPoints: row.higher_basis_points,
              askedOn: row.asked_on,
              receivedOn: row.received_on,
              receivedCents: row.received_cents,
              version: row.version,
            },
    };
  }

  /** Written only when the statement before it changed a row. */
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

  async save(value: PublicAdvance, actorId: string, at: string): Promise<boolean> {
    const { projectId, version } = value;
    const [result] = await this.db.batch([
      // A new row only for version 1; a change only over the version before it.
      this.db
        .prepare(
          `INSERT INTO public_advances (project_id, authority_kind, procedure, excluded_kind,
             duration_tenths, documents_basis_points, vat, own_set_off, asked_on, received_on,
             received_cents, version, updated_at, higher_advance, higher_basis_points)
           SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15
           WHERE ?12 = 1 OR EXISTS (SELECT 1 FROM public_advances WHERE project_id = ?1)
           ON CONFLICT (project_id) DO UPDATE SET authority_kind = excluded.authority_kind,
             procedure = excluded.procedure, excluded_kind = excluded.excluded_kind,
             duration_tenths = excluded.duration_tenths,
             documents_basis_points = excluded.documents_basis_points, vat = excluded.vat,
             own_set_off = excluded.own_set_off, higher_advance = excluded.higher_advance,
             higher_basis_points = excluded.higher_basis_points, asked_on = excluded.asked_on,
             received_on = excluded.received_on, received_cents = excluded.received_cents,
             version = excluded.version, updated_at = excluded.updated_at
           WHERE public_advances.version = excluded.version - 1`,
        )
        .bind(
          projectId,
          value.authorityKind,
          value.procedure,
          value.excludedKind ? 1 : 0,
          value.durationTenths,
          value.documentsBasisPoints,
          value.vat,
          value.ownSetOff ? 1 : 0,
          value.askedOn,
          value.receivedOn,
          value.receivedCents,
          version,
          at,
          value.higherAdvance ? 1 : 0,
          value.higherBasisPoints,
        ),
      this.audit('project.public-advance-saved', projectId, { version }, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }

  async remove(projectId: string, actorId: string, at: string): Promise<boolean> {
    const [result] = await this.db.batch([
      this.db.prepare('DELETE FROM public_advances WHERE project_id = ?').bind(projectId),
      this.audit('project.public-advance-removed', projectId, {}, actorId, at),
    ]);
    return (result?.meta.changes ?? 0) >= 1;
  }
}
