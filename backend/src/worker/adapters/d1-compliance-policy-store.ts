import type { CompliancePolicyStore } from '../../application/compliance';
import type { CompliancePolicy } from '../../domain/compliance';

/** The company's compliance choices in D1 (ADR 0025 third amendment), each change audited. */
export class D1CompliancePolicyStore implements CompliancePolicyStore {
  constructor(
    private readonly db: D1Database,
    private readonly newId: () => string = () => crypto.randomUUID(),
  ) {}

  async getPolicy(): Promise<CompliancePolicy | null> {
    const row = await this.db
      .prepare(
        'SELECT supervisors_see_contract_value, export_includes_evidence, version FROM compliance_policy WHERE id = 1',
      )
      .first<{
        supervisors_see_contract_value: number;
        export_includes_evidence: number;
        version: number;
      }>();
    return row === null
      ? null
      : {
          supervisorsSeeContractValue: row.supervisors_see_contract_value === 1,
          exportIncludesEvidence: row.export_includes_evidence === 1,
          version: row.version,
        };
  }

  async savePolicy(
    policy: Omit<CompliancePolicy, 'version'>,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean> {
    const see = policy.supervisorsSeeContractValue ? 1 : 0;
    const exported = policy.exportIncludesEvidence ? 1 : 0;
    const write =
      expectedVersion === 0
        ? this.db
            .prepare(
              `INSERT INTO compliance_policy (id, supervisors_see_contract_value, export_includes_evidence, version, updated_by, updated_at)
               VALUES (1, ?, ?, 1, ?, ?) ON CONFLICT DO NOTHING`,
            )
            .bind(see, exported, actorId, at)
        : this.db
            .prepare(
              `UPDATE compliance_policy SET supervisors_see_contract_value = ?, export_includes_evidence = ?,
                 version = version + 1, updated_by = ?, updated_at = ?
               WHERE id = 1 AND version = ?`,
            )
            .bind(see, exported, actorId, at, expectedVersion);
    const [result] = await this.db.batch([
      write,
      this.db
        .prepare(
          `INSERT INTO audit_events (id, actor_user_id, action, resource_type, resource_id, occurred_at, metadata)
           SELECT ?, ?, 'compliance-policy.update', 'compliance-policy', '1', ?,
             json_object('supervisorsSeeContractValue', ?, 'exportIncludesEvidence', ?)
           WHERE changes() = 1`,
        )
        .bind(this.newId(), actorId, at, see, exported),
    ]);
    return (result?.meta.changes ?? 0) === 1;
  }
}
