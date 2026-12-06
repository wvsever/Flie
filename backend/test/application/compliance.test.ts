import { describe, expect, it } from 'vitest';
import {
  complianceOverview,
  keepEvaluation,
  myDuties,
  type ComplianceDeps,
  type EvidenceStore,
  type KeptEvaluation,
} from '../../src/application/compliance';
import type { Actor } from '../../src/application/identity-ports';
import { RULES, type RuleVersion } from '../../src/domain/compliance';
import type { SiteDeclaration } from '../../src/domain/declarations';
import type { AssignmentView } from '../../src/application/site-ports';
import type { Project, Worker, Worksite } from '../../src/domain/sites';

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
  region: null,
  country: 'BE',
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
    policy: { getPolicy: () => Promise.resolve(null), savePolicy: () => Promise.resolve(true) },
    declarations: { listOn: () => Promise.resolve([declaration]) },
    chain: { list: () => Promise.resolve([]) },
    store: {
      listWorksites: () => Promise.resolve([site]),
      listProjects: () => Promise.resolve([]),
      getProject: () => Promise.resolve(null),
      worksiteIdsForUser: () => Promise.resolve([]),
      findWorkerByUser: () => Promise.resolve(null),
      listAssignmentsOn: () => Promise.resolve([]),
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

describe('site region and project scope (second amendment)', () => {
  const project: Project = {
    id: 'p1',
    label: 'Synthetic project',
    contractValueExclVatCents: null,
    contractRole: null,
    subcontractingLevels: null,
    priorNotice: null,
    state: 'active',
    version: 1,
  };
  // A synthetic Flemish rule: the catalogue itself has no regional rule yet.
  const flemish: RuleVersion = {
    ...ciaw,
    jurisdiction: 'flanders',
    decide: () => ({ state: 'required', reason: 'threshold-reached' }),
  };

  function scoped(
    evidence: MemoryEvidence,
    current: { site: Worksite; project: Project },
  ): ComplianceDeps {
    const base = deps([flemish], evidence);
    return {
      ...base,
      store: {
        ...base.store,
        listWorksites: () => Promise.resolve([current.site]),
        listProjects: () => Promise.resolve([current.project]),
        getProject: (id: string) =>
          Promise.resolve(id === current.project.id ? current.project : null),
        worksiteIdsForUser: () => Promise.resolve([]),
      },
    };
  }

  it('reads the stored region: unknown until set, then decided; the inputs name the facts', async () => {
    const evidence = new MemoryEvidence();
    const current: { site: Worksite; project: Project } = {
      site: { ...site, projectId: 'p1' },
      project,
    };
    const unset = await complianceOverview(scoped(evidence, current), admin, '2027-01-15');
    if (!unset.ok) throw new Error('overview refused');
    expect(unset.value.sites[0]?.evaluations[0]).toMatchObject({
      state: 'unknown',
      reason: 'region-unknown',
      nextAction: 'record-region',
    });
    expect(unset.value.sites[0]?.inputs).toMatchObject({
      region: null,
      projectId: 'p1',
      contractValueExclVatCents: null,
      contractRole: null,
      projectSubcontractingLevels: null,
    });

    current.site = { ...current.site, region: 'wallonia' };
    const other = await complianceOverview(scoped(evidence, current), admin, '2027-01-15');
    expect(other.ok && other.value.sites[0]?.evaluations[0]).toMatchObject({
      state: 'not-applicable',
      reason: 'other-region',
    });
    current.site = { ...current.site, region: 'flanders' };
    const set = await complianceOverview(scoped(evidence, current), admin, '2027-01-15');
    expect(set.ok && set.value.sites[0]?.evaluations[0]).toMatchObject({ state: 'required' });
  });

  it('keeps the region and project scope with an evaluation, and marks it stale when they change', async () => {
    const evidence = new MemoryEvidence();
    const current: { site: Worksite; project: Project } = {
      site: { ...site, projectId: 'p1', region: 'flanders' },
      project: {
        ...project,
        contractValueExclVatCents: 90_000_000,
        contractRole: 'main-contractor',
        subcontractingLevels: 1,
      },
    };
    const kept = await keepEvaluation(scoped(evidence, current), admin, {
      id: '2b7c4e1a-9d3f-4a6b-8c5e-1f2a3b4c5d6e',
      worksiteId: 's1',
      date: '2027-01-15',
      obligation: 'attendance-ciaw',
    });
    expect(kept.ok && kept.value.kept.inputs).toMatchObject({
      region: 'flanders',
      projectId: 'p1',
      contractValueExclVatCents: 90_000_000,
      contractRole: 'main-contractor',
      projectSubcontractingLevels: 1,
    });

    const staleAfter = async (): Promise<boolean | undefined> => {
      const read = await complianceOverview(scoped(evidence, current), admin, '2027-01-15');
      if (!read.ok) throw new Error('overview refused');
      return read.value.sites[0]?.kept[0]?.stale;
    };
    expect(await staleAfter()).toBe(false);
    // Another contract value: the result is the same, but a fact it read changed.
    current.project = { ...current.project, contractValueExclVatCents: 95_000_000 };
    expect(await staleAfter()).toBe(true);
    current.project = { ...current.project, contractValueExclVatCents: 90_000_000 };
    expect(await staleAfter()).toBe(false);
    current.project = { ...current.project, subcontractingLevels: 2 };
    expect(await staleAfter()).toBe(true);
    current.project = { ...current.project, subcontractingLevels: 1 };
    current.site = { ...current.site, region: 'brussels' };
    expect(await staleAfter()).toBe(true);
    // The kept record itself never changed.
    expect(evidence.rows.get('2b7c4e1a-9d3f-4a6b-8c5e-1f2a3b4c5d6e')?.inputs.region).toBe(
      'flanders',
    );
  });
});

describe('duties per person on site (fourth amendment)', () => {
  // CIaO applies to construction from 1 January 2027 at this synthetic installation.
  const big: SiteDeclaration = { ...declaration, amountExclVatCents: 60_000_000 };
  const other: Worksite = { ...site, id: 's2', label: 'Other synthetic site' };
  const archived: Worksite = { ...site, id: 's3', label: 'Archived site', state: 'archived' };
  const worker = (id: string, userId: string | null): Worker => ({
    id,
    displayName: `Synthetic ${id}`,
    userId,
    active: true,
    erased: false,
    version: 1,
  });
  const assignment = (
    id: string,
    workerId: string,
    worksiteId: string,
    siteRole: 'crew' | 'supervisor',
  ): AssignmentView => ({
    id,
    workerId,
    worksiteId,
    siteRole,
    startsOn: '2027-01-01',
    endsOn: null,
    version: 1,
    workerName: `Synthetic ${workerId}`,
  });
  const assignments = [
    assignment('a1', 'w-sup', 's1', 'supervisor'),
    assignment('a2', 'w1', 's1', 'crew'),
    assignment('a3', 'w2', 's2', 'crew'),
    assignment('a4', 'w1', 's3', 'crew'),
  ];
  const workers = [worker('w-sup', 'u-sup'), worker('w1', 'u-w1'), worker('w2', 'u-w2')];

  function crew(): ComplianceDeps {
    const base = deps(RULES, new MemoryEvidence());
    return {
      ...base,
      ciaoStartDate: '2027-01-01',
      declarations: { listOn: () => Promise.resolve([big]) },
      store: {
        ...base.store,
        listWorksites: (ids?: readonly string[]) =>
          Promise.resolve(
            [site, other, archived].filter((row) => ids === undefined || ids.includes(row.id)),
          ),
        worksiteIdsForUser: (userId: string) => Promise.resolve(userId === 'u-sup' ? ['s1'] : []),
        findWorkerByUser: (userId: string) =>
          Promise.resolve(workers.find((row) => row.userId === userId) ?? null),
        listAssignmentsOn: (_date: string, workerId?: string) =>
          Promise.resolve(
            assignments.filter((row) => workerId === undefined || row.workerId === workerId),
          ),
      },
    };
  }
  const member = (userId: string, role: Actor['role']): Actor => ({
    userId,
    displayName: userId,
    role,
    sessionHash: 'h',
  });

  it('gives each person on a site their own duties from the site facts', async () => {
    const read = await complianceOverview(crew(), admin, '2027-02-01');
    if (!read.ok) throw new Error('overview refused');
    const first = read.value.sites.find((row) => row.worksiteId === 's1');
    expect(first?.people.map((person) => [person.workerId, person.siteRole])).toEqual([
      ['w-sup', 'supervisor'],
      ['w1', 'crew'],
    ]);
    const duties = first?.people[1]?.evaluations ?? [];
    expect(duties.every((row) => row.party === 'person-on-site')).toBe(true);
    expect(duties.find((row) => row.obligation === 'attendance-ciao-construction')).toMatchObject({
      state: 'required',
      nextAction: 'register-arrival-departure',
    });
    // Neither CIAW nor the declaration of works (version 3, ADR 0045) gives the person a duty.
    expect(duties.find((row) => row.obligation === 'attendance-ciaw')).toMatchObject({
      state: 'not-applicable',
    });
    expect(duties.find((row) => row.obligation === 'declaration-of-works')).toMatchObject({
      ruleVersion: 3,
      state: 'not-applicable',
      reason: 'no-duty-for-party',
    });
    // The company's duty on the same site is to provide the means.
    expect(
      first?.evaluations.find((row) => row.obligation === 'attendance-ciao-construction'),
    ).toMatchObject({ party: 'company', nextAction: 'provide-registration-means' });
    // An archived site is not evaluated, so its assignment lists no one.
    expect(read.value.sites.some((row) => row.worksiteId === 's3')).toBe(false);
  });

  it('keeps a person unknown where the site is unknown', async () => {
    const base = crew();
    const read = await complianceOverview(
      { ...base, declarations: { listOn: () => Promise.resolve([]) } },
      admin,
      '2027-02-01',
    );
    if (!read.ok) throw new Error('overview refused');
    const person = read.value.sites[0]?.people[0];
    expect(
      person?.evaluations.find((row) => row.obligation === 'attendance-ciao-construction'),
    ).toMatchObject({ state: 'unknown', reason: 'activity-unknown' });
  });

  it('shows a supervisor only the people of the sites they supervise', async () => {
    const read = await complianceOverview(crew(), member('u-sup', 'supervisor'), '2027-02-01');
    if (!read.ok) throw new Error('overview refused');
    expect(read.value.sites.map((row) => row.worksiteId)).toEqual(['s1']);
    expect(read.value.sites.flatMap((row) => row.people.map((person) => person.workerId))).toEqual([
      'w-sup',
      'w1',
    ]);
  });

  it('gives a worker only their own active sites today, without facts or other people', async () => {
    const read = await myDuties(crew(), member('u-w1', 'employee'));
    if (!read.ok) throw new Error('my duties refused');
    expect(read.value.date).toBe('2027-02-01');
    expect(read.value.sites.map((row) => row.worksiteId)).toEqual(['s1']);
    const json = JSON.stringify(read.value);
    expect(json).not.toContain('w2');
    expect(json).not.toContain('w-sup');
    expect(json).not.toContain('amountExclVatCents');
    expect(json).not.toContain('SYNTH0000001A');
    expect(
      read.value.sites[0]?.evaluations.find(
        (row) => row.obligation === 'attendance-ciao-construction',
      ),
    ).toMatchObject({ party: 'person-on-site', nextAction: 'register-arrival-departure' });
  });

  it('gives a member without a worker, or no member, nothing', async () => {
    const none = await myDuties(crew(), admin);
    expect(none.ok && none.value.sites).toEqual([]);
    const anonymous = await myDuties(crew(), null);
    expect(anonymous.ok).toBe(false);
  });
});
