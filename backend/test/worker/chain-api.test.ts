import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC2, ADR 0030: the chain of companies on a project, administrators only. Nothing is sent.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';

interface Party {
  id: string;
  parentId: string | null;
  role: string;
  name: string;
  companyNumber: string | null;
  declarationStatus: string | null;
  declarationReference: string | null;
  version: number;
}

let admin = '';
let supervisor = '';
let worker = '';

beforeEach(async () => {
  await resetDatabase();
  [admin, supervisor, worker] = await Promise.all([
    signIn(DEMO.admin),
    signIn(DEMO.supervisor),
    signIn(DEMO.employee),
  ]);
});

async function add(body: Record<string, unknown>, cookie = admin, project = PROJECT) {
  return call(`/api/v1/projects/${project}/chain`, {
    method: 'POST',
    cookie,
    body: { id: crypto.randomUUID(), ...body },
  });
}

async function party(response: Response, status = 201): Promise<Party> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ party: Party }>(response)).party;
}

async function reason(response: Response): Promise<string | undefined> {
  return (await json<{ reason?: string }>(response)).reason;
}

describe('the chain of a project', () => {
  it('records client, main contractor and subcontractors, with what is known of each declaration', async () => {
    const client = await party(await add({ role: 'client', name: 'Owner (synthetic)' }));
    const main = await party(
      await add({
        role: 'main-contractor',
        parentId: client.id,
        name: 'Synthetic Builders',
        companyNumber: '0123.456.749',
        ownCompany: true,
        contractValueExclVatCents: 165_000_000,
      }),
    );
    expect(main).toMatchObject({ companyNumber: '0123456749', declarationStatus: 'not-declared' });
    const roofer = await party(
      await add({
        role: 'subcontractor',
        parentId: main.id,
        name: 'Roofing (synthetic)',
        companyNumber: 'BE 0876 543 270',
        declarationStatus: 'declared',
        declarationReference: 'synth30b 0000a',
        declaredOn: '2026-11-02',
      }),
    );
    // The same 13-character rule as a site's declaration, in capitals (ADR 0030 amendment).
    expect(roofer.declarationReference).toBe('SYNTH30B0000A');
    const free = await add({
      role: 'subcontractor',
      parentId: main.id,
      name: 'Free text (synthetic)',
      declarationStatus: 'declared',
      declarationReference: 'SYNTH-30BIS-1',
      declaredOn: '2026-11-02',
    });
    expect(free.status).toBe(422);
    expect(await reason(free)).toBe('format');

    const list = await call(`/api/v1/projects/${PROJECT}/chain`, { cookie: admin });
    expect((await json<{ parties: Party[] }>(list)).parties.map((p) => p.role)).toEqual([
      'client',
      'main-contractor',
      'subcontractor',
    ]);

    // An adviser says no declaration is needed: the reason is kept, the reference is not.
    const changed = await call(`/api/v1/chain-parties/${roofer.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: {
        version: roofer.version,
        declarationStatus: 'not-required',
        declarationNote: 'Below threshold per adviser',
      },
    });
    expect(changed.status, await changed.clone().text()).toBe(200);
    expect(await json<Party>(changed)).toMatchObject({
      declarationStatus: 'not-required',
      declarationReference: null,
      version: 2,
    });
    const stale = await call(`/api/v1/chain-parties/${roofer.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: roofer.version, name: 'Again' },
    });
    expect(await reason(stale)).toBe('stale-version');
    // The audit trail names the change, not the company.
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action LIKE 'project.chain-party-%'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(4);
    expect(JSON.stringify(audit.results)).not.toContain('Roofing');

    // The reason is the office's own note: emptying it keeps the status.
    const bare = await call(`/api/v1/chain-parties/${roofer.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: 2, declarationStatus: 'not-required', declarationNote: '' },
    });
    expect(bare.status, await bare.clone().text()).toBe(200);
    expect(await json<Party>(bare)).toMatchObject({
      declarationStatus: 'not-required',
      declarationNote: null,
    });
  });

  it('keeps the chain a tree, and refuses bad numbers and declarations without their facts', async () => {
    const client = await party(await add({ role: 'client', name: 'Owner (synthetic)' }));
    expect(await reason(await add({ role: 'client', name: 'Second owner' }))).toBe('client-exists');
    expect(
      await reason(await add({ role: 'subcontractor', parentId: client.id, name: 'Too high' })),
    ).toBe('sub-under-contractor');
    expect(
      (
        await add({
          role: 'main-contractor',
          parentId: client.id,
          name: 'X',
          companyNumber: '0123456748',
        })
      ).status,
    ).toBe(422);
    expect(
      (
        await add({
          role: 'main-contractor',
          parentId: client.id,
          name: 'X',
          declarationStatus: 'declared',
        })
      ).status,
    ).toBe(422);
    const main = await party(
      await add({ role: 'main-contractor', parentId: client.id, name: 'Main' }),
    );
    const sub = await party(await add({ role: 'subcontractor', parentId: main.id, name: 'Sub' }));
    const lower = await party(
      await add({ role: 'subcontractor', parentId: sub.id, name: 'Lower' }),
    );
    const cycle = await call(`/api/v1/chain-parties/${sub.id}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: sub.version, parentId: lower.id },
    });
    expect(await reason(cycle)).toBe('cycle');
    const id = crypto.randomUUID();
    const body = { id, role: 'subcontractor', parentId: main.id, name: 'Replayed' };
    expect((await add(body)).status).toBe(201);
    expect((await add(body)).status).toBe(200);
    expect(await reason(await add({ ...body, name: 'Other' }))).toBe('mutation-reused');
  });

  // BC36, ADR 0031 amendment of 24 December 2026 (Wage Protection Act, art. 35/6/3).
  it('records the day both signed the statement on wages due, and where it is kept', async () => {
    const client = await party(await add({ role: 'client', name: 'Owner (synthetic)' }));
    const main = await party(
      await add({ role: 'main-contractor', parentId: client.id, name: 'Main', ownCompany: true }),
    );
    const sub = await party(await add({ role: 'subcontractor', parentId: main.id, name: 'Sub' }));
    const patch = (body: Record<string, unknown>, cookie = admin) =>
      call(`/api/v1/chain-parties/${sub.id}`, { method: 'PATCH', cookie, body });
    const stored = async () => {
      const list = await call(`/api/v1/projects/${PROJECT}/chain`, { cookie: admin });
      return (await json<{ parties: Party[] }>(list)).parties.at(-1);
    };
    const signed = {
      wageStatementSignedOn: '2026-01-05',
      wageStatementReference: 'SYN-1',
    };
    const saved = await patch({ version: 1, ...signed });
    expect(saved.status, await saved.clone().text()).toBe(200);
    // Another change keeps it; clearing the day clears where it was kept.
    await patch({ version: 2, name: 'Sub (renamed)' });
    expect(await stored()).toMatchObject(signed);
    expect(await reason(await patch({ version: 3, wageStatementSignedOn: '2999-01-01' }))).toBe(
      'future',
    );
    expect(await reason(await patch({ version: 3, wageStatementReference: 'x'.repeat(41) }))).toBe(
      'length',
    );
    expect((await patch({ version: 3, wageStatementSignedOn: null }, supervisor)).status).toBe(403);
    await patch({ version: 3, wageStatementSignedOn: null });
    expect(await stored()).toMatchObject({
      wageStatementSignedOn: null,
      wageStatementReference: null,
    });
  });

  // BC4, ADR 0030 amendment of 24 December 2026.
  it('keeps the clauses ticked for a subcontractor’s contract, for administrators', async () => {
    const client = await party(await add({ role: 'client', name: 'Owner (synthetic)' }));
    const main = await party(
      await add({ role: 'main-contractor', parentId: client.id, name: 'Main', ownCompany: true }),
    );
    const sub = await party(await add({ role: 'subcontractor', parentId: main.id, name: 'Sub' }));
    expect(sub).toMatchObject({ contractClauses: [] });
    const patch = (body: Record<string, unknown>, cookie = admin) =>
      call(`/api/v1/chain-parties/${sub.id}`, { method: 'PATCH', cookie, body });
    const contractClauses = ['safety-duties', 'attendance-means'];
    expect((await patch({ version: 1, contractClauses }, supervisor)).status).toBe(403);
    expect(await reason(await patch({ version: 1, contractClauses: ['price'] }))).toBe(
      'unknown-clause',
    );
    expect((await patch({ version: 1, contractClauses })).status).toBe(200);
    await patch({ version: 2, name: 'Sub (renamed)' });
    const list = await call(`/api/v1/projects/${PROJECT}/chain`, { cookie: admin });
    expect((await json<{ parties: Party[] }>(list)).parties.at(-1)).toMatchObject({
      contractClauses,
    });
  });

  // BC36 with BC4, ADR 0031 amendment of 23 December 2026.
  it('records the days a statement and its documents were received, and audits no day', async () => {
    const client = await party(await add({ role: 'client', name: 'Owner (synthetic)' }));
    const main = await party(
      await add({ role: 'main-contractor', parentId: client.id, name: 'Main', ownCompany: true }),
    );
    const sub = await party(await add({ role: 'subcontractor', parentId: main.id, name: 'Sub' }));
    expect(sub).toMatchObject({ statementReceivedOn: null, evidenceAskedOn: null });
    const patch = (body: Record<string, unknown>, cookie = admin) =>
      call(`/api/v1/chain-parties/${sub.id}`, { method: 'PATCH', cookie, body });
    const days = { statementReceivedOn: '2026-01-05', evidenceAskedOn: '2026-01-05' };
    const saved = await patch({ version: 1, ...days });
    expect(saved.status, await saved.clone().text()).toBe(200);
    // Another change to the same company keeps the days.
    await patch({ version: 2, name: 'Sub (renamed)' });
    const list = await call(`/api/v1/projects/${PROJECT}/chain`, { cookie: admin });
    expect((await json<{ parties: Party[] }>(list)).parties.at(-1)).toMatchObject({
      name: 'Sub (renamed)',
      ...days,
      evidenceCompleteOn: null,
      evidenceReportedOn: null,
    });
    expect(await reason(await patch({ version: 3, evidenceCompleteOn: '2999-01-01' }))).toBe(
      'future',
    );
    expect(await reason(await patch({ version: 3, evidenceReportedOn: '2026-01-04' }))).toBe(
      'before-asked',
    );
    expect((await patch({ version: 3, statementReceivedOn: null }, supervisor)).status).toBe(403);
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'project.chain-party-changed' ORDER BY rowid LIMIT 1",
    ).first<{ metadata: string }>();
    expect(JSON.parse(audit?.metadata ?? '{}')).toMatchObject({
      statement: { received: true, asked: true, complete: false, reported: false },
    });
    expect(audit?.metadata).not.toContain('2026-01-05');
  });

  it('is for administrators only', async () => {
    for (const cookie of [supervisor, worker]) {
      expect((await call(`/api/v1/projects/${PROJECT}/chain`, { cookie })).status).toBe(403);
      // Neither the chain nor the projects that prefill a site's declaration reach a supervisor,
      // so no other site's contract or reference is ever filled in for one (ADR 0030 amendment).
      expect((await call('/api/v1/projects', { cookie })).status).toBe(403);
      expect((await add({ role: 'client', name: 'X' }, cookie)).status).toBe(403);
    }
    expect((await call(`/api/v1/projects/${PROJECT}/chain`)).status).toBe(401);
    expect((await add({ role: 'client', name: 'X' }, admin, crypto.randomUUID())).status).toBe(404);
  });
});

describe('fetching from Catena (BC33, ADR 0043)', () => {
  const MOCK = { OFFICIAL_ATTENDANCE_MOCK: 'enabled' } as const;
  const fetchCatena = (
    body: unknown,
    { cookie = admin, project = PROJECT, mock = true } = {},
  ): Promise<Response> =>
    call(`/api/v1/projects/${project}/catena`, {
      method: 'POST',
      cookie,
      body,
      ...(mock ? { env: MOCK } : {}),
    });
  const mode = async (envOverrides: object): Promise<string | null> =>
    (
      await json<{ catena: string | null }>(
        await call(`/api/v1/projects/${PROJECT}/chain`, { cookie: admin, ...envOverrides }),
      )
    ).catena;

  it('is off unless configured, and the chain says so', async () => {
    expect(await mode({})).toBeNull();
    expect(await mode({ env: MOCK })).toBe('mock');
    const off = await fetchCatena({}, { mock: false });
    expect(off.status).toBe(409);
    expect(await reason(off)).toBe('catena-off');
  });

  it('needs our own company number, then lists the declarations and reads one, storing nothing', async () => {
    const without = await fetchCatena({});
    expect(without.status).toBe(409);
    expect(await reason(without)).toBe('own-company-number');
    const client = await party(await add({ role: 'client', name: 'Owner (synthetic)' }));
    await add({
      role: 'main-contractor',
      parentId: client.id,
      name: 'Synthetic Builders',
      companyNumber: '0123.456.749',
      ownCompany: true,
    });
    const before = await env.DB.prepare('SELECT * FROM project_chain_parties').all();
    const list = await json<{ outcome: string; declarations: { items: { reference: string }[] } }>(
      await fetchCatena({}),
    );
    expect(list.outcome).toBe('declarations');
    const reference = list.declarations.items[0]?.reference;
    const one = await json<{ outcome: string; chain: { relationships: { total: number } } }>(
      await fetchCatena({ reference }),
    );
    expect(one).toMatchObject({ outcome: 'chain', chain: { relationships: { total: 3 } } });
    expect((await env.DB.prepare('SELECT * FROM project_chain_parties').all()).results).toEqual(
      before.results,
    );
    expect((await fetchCatena({ reference: 'OIL' })).status).toBe(422);
  });

  it('is for administrators only', async () => {
    for (const cookie of [supervisor, worker])
      expect((await fetchCatena({}, { cookie })).status).toBe(403);
    expect((await fetchCatena({}, { cookie: '' })).status).toBe(401);
    expect((await fetchCatena({}, { project: crypto.randomUUID() })).status).toBe(404);
  });
});

describe('the copy of the declaration of works on a site', () => {
  const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
  const YARD = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b02';
  const read = (site: string, cookie: string) =>
    call(`/api/v1/worksites/${site}/works-declarations`, { cookie });

  it('gives the site’s supervisor the main contractor’s declaration, without a value', async () => {
    await env.DB.prepare('UPDATE worksites SET project_id = ? WHERE id = ?')
      .bind(PROJECT, SITE)
      .run();
    const client = await party(await add({ role: 'client', name: 'Owner (synthetic)' }));
    const declared = {
      contractValueExclVatCents: 165_000_000,
      declarationStatus: 'declared',
      declarationReference: 'SYNTHDEM00005',
      declaredOn: '2026-03-02',
    };
    const main = await party(
      await add({
        ...declared,
        role: 'main-contractor',
        parentId: client.id,
        name: 'Synthetic Builders',
        ownCompany: true,
      }),
    );
    await party(
      await add({ ...declared, role: 'subcontractor', parentId: main.id, name: 'Roofer' }),
    );
    for (const cookie of [supervisor, admin])
      expect(await json(await read(SITE, cookie))).toEqual({
        declarations: [
          {
            declaredBy: 'Synthetic Builders',
            ownCompany: true,
            reference: 'SYNTHDEM00005',
            declaredOn: '2026-03-02',
          },
        ],
      });
    expect((await read(YARD, supervisor)).status).toBe(404);
    expect((await read(SITE, worker)).status).toBe(403);
    expect((await call(`/api/v1/worksites/${SITE}/works-declarations`)).status).toBe(401);
  });
});
