import { describe, expect, it } from 'vitest';
import {
  complianceOverview,
  keepEvaluation,
  type ComplianceDeps,
  type EvidenceStore,
  type KeptEvaluation,
} from '../../src/application/compliance';
import type { Actor } from '../../src/application/identity-ports';
import { RULES, type RuleVersion } from '../../src/domain/compliance';
import type { SiteDeclaration } from '../../src/domain/declarations';
import type { Worksite } from '../../src/domain/sites';

// BC1 acceptance: a new rule version changes what a later day evaluates to, but never an
// evaluation already kept as evidence. In memory, with an injected catalogue.

const admin: Actor = { userId: 'u-admin', displayName: 'Alex', role: 'admin', sessionHash: 'h' };
const site: Worksite = {
  id: 's1',
  projectId: null,
  label: 'Synthetic site',
  address: '1 Example Street',
  timezone: 'Europe/Brussels',
  latitude: null,
  longitude: null,
  officialAttendanceUrl: null,
  state: 'active',
  version: 1,
};
const declaration: SiteDeclaration = {
  id: 'd1',
  worksiteId: 's1',
  startsOn: '2026-01-01',
  endsOn: null,
  activity: 'construction',
  declarationReference: 'SYNTH0000001A',
  amountExclVatCents: 20_000_000,
  subcontractingLevels: null,
  version: 1,
};

class MemoryEvidence implements EvidenceStore {
  readonly rows = new Map<string, KeptEvaluation>();
  get(id: string) {
    return Promise.resolve(this.rows.get(id) ?? null);
  }
  listOn(date: string) {
    return Promise.resolve(
      [...this.rows.values()]
        .filter((row) => row.date === date)
        .map((row) => ({ ...row, recordedByName: 'Alex', statusByName: null })),
    );
  }
  create(kept: KeptEvaluation) {
    this.rows.set(kept.id, kept);
    return Promise.resolve();
  }
  setStatus() {
    return Promise.resolve(false);
  }
}

function deps(rules: readonly RuleVersion[], evidence: MemoryEvidence): ComplianceDeps {
  return {
    rules,
    evidence,
    declarations: { listOn: () => Promise.resolve([declaration]) },
    store: {
      listWorksites: () => Promise.resolve([site]),
      listProjects: () => Promise.resolve([]),
      worksiteIdsForUser: () => Promise.resolve([]),
    },
    clock: { now: () => '2027-02-01T09:00:00.000Z' },
    companyTimeZone: () => Promise.resolve('Europe/Brussels'),
    ciaoStartDate: '2099-01-01',
  };
}

const ciaw = RULES.find((rule) => rule.obligation === 'attendance-ciaw');
if (ciaw === undefined) throw new Error('catalogue without CIAW');
// A synthetic version 2 from 1 January 2027 that requires CIAW at any amount.
const v1: RuleVersion = { ...ciaw, validUntil: '2027-01-01' };
const v2: RuleVersion = {
  ...ciaw,
  version: 2,
  validFrom: '2027-01-01',
  decide: () => ({ state: 'required', reason: 'threshold-reached' }),
};

describe('a new rule version', () => {
  it('changes later days, not an earlier day, and never what was kept', async () => {
    const evidence = new MemoryEvidence();
    const before = await keepEvaluation(deps([ciaw], evidence), admin, {
      id: '8f0e7a3c-1d2b-4c5e-9f6a-7b8c9d0e1f2a',
      worksiteId: 's1',
      date: '2027-01-15',
      obligation: 'attendance-ciaw',
    });
    expect(before.ok && before.value.kept.evaluation).toMatchObject({
      ruleVersion: 1,
      state: 'not-applicable',
      reason: 'below-threshold',
    });

    // The catalogue gains version 2 from 1 January 2027.
    const withV2 = deps([v1, v2], evidence);
    const later = await complianceOverview(withV2, admin, '2027-01-15');
    const earlier = await complianceOverview(withV2, admin, '2026-12-31');
    if (!later.ok || !earlier.ok) throw new Error('overview refused');
    const [laterSite] = later.value.sites;
    expect(laterSite?.evaluations[0]).toMatchObject({ ruleVersion: 2, state: 'required' });
    expect(earlier.value.sites[0]?.evaluations[0]).toMatchObject({
      ruleVersion: 1,
      state: 'not-applicable',
    });
    // The kept evaluation is unchanged and now marked stale.
    expect(laterSite?.kept[0]).toMatchObject({
      evaluation: { ruleVersion: 1, state: 'not-applicable' },
      stale: true,
    });
    expect(evidence.rows.get('8f0e7a3c-1d2b-4c5e-9f6a-7b8c9d0e1f2a')?.evaluation.ruleVersion).toBe(
      1,
    );
  });
});
