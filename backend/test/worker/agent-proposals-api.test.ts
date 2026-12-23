import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// ADR 0071, step 2: an agent proposes a paper, an administrator records or rejects it.
const OWN = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01';
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';

interface Proposal {
  id: string;
  state: string;
  source: string | null;
  validFrom: string | null;
  reference: string | null;
}
interface Review {
  waiting: number;
  proposals: (Record<string, unknown> & {
    id: string;
    current: { reference: string | null; looksSame: boolean }[];
  })[];
}
interface Document {
  id: string;
  reference: string | null;
  checkedOn: string | null;
  checkedBy: string | null;
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const post = (path: string, body: unknown = {}, cookie: string | null = admin) =>
  call(`/api/v1${path}`, { method: 'POST', cookie, body });
const get = (path: string, cookie: string | null = admin) => call(`/api/v1${path}`, { cookie });
const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

async function agent(permissions: Record<string, boolean> = {}): Promise<{
  id: string;
  key: string;
}> {
  const response = await post('/agents', {
    id: crypto.randomUUID(),
    displayName: 'Office assistant',
    companyPapers: true,
    workerPapers: false,
    sharingConfirmed: true,
    ...permissions,
  });
  expect(response.status).toBe(201);
  const made = await json<{ agent: { id: string }; key: string }>(response);
  return { id: made.agent.id, key: made.key };
}
const as = (key: string, path: string, body?: unknown) =>
  call(`/api/v1/agent${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { authorization: `Bearer ${key}` },
    body,
  });
const paper = (body: Record<string, unknown> = {}): Record<string, unknown> & { id: string } => ({
  id: crypto.randomUUID(),
  companyId: ROOFING,
  kind: 'liability-insurance',
  reference: 'POLICY-9',
  validFrom: '2026-12-01',
  validUntil: '2027-11-30',
  source: 'mail of 12 December, attachment 2',
  ...body,
});
async function propose(key: string, body: Record<string, unknown> = {}): Promise<string> {
  const response = await as(key, '/proposals', paper(body));
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<Proposal>(response)).id;
}
const documents = async (): Promise<Document[]> =>
  (await json<{ documents: Document[] }>(await get('/dossier'))).documents;
const review = async (): Promise<Review> => json<Review>(await get('/agent-proposals'));
const count = async (): Promise<number> =>
  (await json<{ waiting: number }>(await get('/agent-proposals/count'))).waiting;
const events = async (): Promise<
  { action: string; user: string | null; agent: string | null; metadata: string }[]
> =>
  (
    await env.DB.prepare(
      `SELECT action, actor_user_id AS user, actor_agent_id AS agent, metadata FROM audit_events
       WHERE resource_type = 'agent-proposal' ORDER BY rowid`,
    ).all<{ action: string; user: string | null; agent: string | null; metadata: string }>()
  ).results;

describe('proposing', () => {
  it('waits apart from the dossier, and a repeated request is recorded once', async () => {
    const { id: agentId, key } = await agent();
    const before = await (await get('/dossier')).text();
    // The ready check refuses past dates, so a fixed date fails once it has gone by.
    const ready = `/ready-check?date=${addDays(localDateIn(new Date(), 'Europe/Brussels'), 1)}`;
    const readyBefore = await get(ready);
    const body = paper();
    expect((await as(key, '/proposals', body)).status).toBe(201);
    const again = await as(key, '/proposals', body);
    expect(again.status).toBe(200);
    expect((await json<Proposal>(again)).state).toBe('waiting');
    const other = await as(key, '/proposals', { ...body, reference: 'OTHER' });
    expect(other.status).toBe(409);
    expect(await reason(other)).toBe('mutation-reused');

    expect(await count()).toBe(1);
    expect(await (await get('/dossier')).text()).toBe(before);
    const readyAfter = await get(ready);
    expect(readyBefore.status).toBe(200);
    expect(await readyAfter.text()).toBe(await readyBefore.text());
    expect(
      (await json<{ papers: unknown[] }>(await as(key, '/papers'))).papers,
      'not even the agent sees it as a paper',
    ).toEqual([]);
    expect(await events()).toEqual([
      {
        action: 'agent-proposal.created',
        user: null,
        agent: agentId,
        metadata: '{"kind":"liability-insurance"}',
      },
    ]);
  });

  it('follows the rules of a typed document and refuses anything more', async () => {
    const { key } = await agent({ workerPapers: true });
    const wrong: Record<string, unknown>[] = [
      { checkedOn: '2026-12-23' },
      { checkedBy: DEMO.admin },
      { note: 'x' },
      { withdrawnOn: null },
      { kind: 'a1' },
      { kind: 'other' },
      // Recorded by a person only (BC36).
      { kind: 'ten-year-insurance' },
      { kind: 'recognition' },
      { label: 'Not for insurance' },
      { validUntil: '2026-11-30' },
      { validFrom: 'December' },
      { validFrom: null, validUntil: 'soon' },
      { reference: 'x'.repeat(41) },
      { reference: 'POLICY\u202e9' },
      { source: '' },
      { source: undefined },
      { source: 'x'.repeat(161) },
      { source: 'mail\u0000' },
      { workerId: ROBIN },
      { companyId: undefined },
      { id: 'nope' },
    ];
    for (const body of wrong)
      expect((await as(key, '/proposals', paper(body))).status, JSON.stringify(body)).toBe(422);
    expect(await count()).toBe(0);
    // What could not be read is left out, not guessed.
    await propose(key, { validFrom: undefined, validUntil: undefined, reference: undefined });
    const list = await json<{ proposals: Proposal[] }>(await as(key, '/proposals'));
    expect(list.proposals).toEqual([
      expect.objectContaining({ validFrom: null, reference: null, state: 'waiting' }),
    ]);
  });

  it('is only about whom the agent may read', async () => {
    const company = await agent();
    const about = { companyId: undefined, workerId: ROBIN, kind: 'a1' };
    const status = async (key: string, body: Record<string, unknown>): Promise<number> =>
      (await as(key, '/proposals', paper(body))).status;
    expect(await status(company.key, about)).toBe(404);
    expect(await status(company.key, { companyId: OWN })).toBe(404);
    expect(await status(company.key, { companyId: crypto.randomUUID() })).toBe(404);
    const worker = await agent({ companyPapers: false, workerPapers: true });
    expect(await status(worker.key, {})).toBe(404);
    expect(await status(worker.key, about)).toBe(201);
    await env.DB.prepare("UPDATE engagements SET ends_on = '2026-01-31' WHERE worker_id = ?")
      .bind(ROBIN)
      .run();
    expect(await status(worker.key, about)).toBe(404);
  });

  it('keeps at most 200 waiting per agent', async () => {
    const one = await agent();
    const two = await agent();
    await env.DB.prepare(
      `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 199)
       INSERT INTO agent_proposals (id, agent_id, kind, employer_id, source, created_at)
       SELECT 'p' || i, ?, 'other', ?, 'bulk', '2026-12-20T00:00:00.000Z' FROM n`,
    )
      .bind(one.id, ROOFING)
      .run();
    const last = await Promise.all([1, 2].map(() => as(one.key, '/proposals', paper())));
    expect(last.map((r) => r.status).sort()).toEqual([201, 409]);
    expect(await reason(await as(one.key, '/proposals', paper()))).toBe('too-many-proposals');
    await propose(two.key);
    const { waiting, proposals } = await review();
    expect(waiting).toBe(201);
    expect(proposals).toHaveLength(50);
  });

  it("shows and withdraws only the agent's own", async () => {
    const one = await agent();
    const two = await agent();
    const id = await propose(one.key);
    expect((await json<{ proposals: [] }>(await as(two.key, '/proposals'))).proposals).toEqual([]);
    expect((await as(two.key, `/proposals/${id}/withdraw`, {})).status).toBe(404);
    expect((await as(two.key, '/proposals', paper({ id }))).status).toBe(409);
    for (let i = 0; i < 2; i += 1) {
      const withdrawn = await as(one.key, `/proposals/${id}/withdraw`, {});
      expect(await json(withdrawn)).toMatchObject({ state: 'withdrawn', source: null });
    }
    expect(await reason(await post(`/agent-proposals/${id}/record`))).toBe('proposal-decided');
    expect((await events()).map((e) => [e.action, e.agent])).toEqual([
      ['agent-proposal.created', one.id],
      ['agent-proposal.withdrawn', one.id],
    ]);
  });
});

describe('deciding', () => {
  it('shows the agent, the source and the current papers, and who looks the same', async () => {
    const { key } = await agent({ workerPapers: true });
    for (const [reference, validUntil] of [
      ['policy 9', '2027-11-30'],
      ['POLICY-9', '2026-11-30'],
    ])
      await post('/dossier-documents', {
        id: crypto.randomUUID(),
        employerId: ROOFING,
        kind: 'liability-insurance',
        reference,
        validFrom: '2025-12-01',
        validUntil,
      });
    const hostile = '<img src=x onerror=alert(1)> https://example.invalid/';
    await propose(key, { source: hostile });
    await propose(key, { companyId: undefined, workerId: ROBIN, kind: 'a1' });
    const { proposals } = await review();
    expect(proposals[0]).toMatchObject({
      agentName: 'Office assistant',
      source: hostile,
      employerId: ROOFING,
      workerEmployerName: null,
      reference: 'POLICY-9',
    });
    expect(proposals[0]?.current.map((d) => [d.reference, d.looksSame]).sort()).toEqual([
      ['POLICY-9', false],
      ['policy 9', true],
    ]);
    expect(proposals[1]).toMatchObject({ workerId: ROBIN, current: [] });
    expect(proposals[1]?.['subjectName']).toMatch(/Robin/);
    expect(proposals[1]?.['workerEmployerName']).toEqual(expect.any(String));
  });

  it('records with corrections under the administrator, and keeps no contents', async () => {
    const { id: agentId, key } = await agent();
    const id = await propose(key);
    const answer = await post(`/agent-proposals/${id}/record`, {
      reference: 'POLICY-10',
      validUntil: '2027-12-31',
    });
    expect(answer.status, await answer.clone().text()).toBe(201);
    const [document] = await documents();
    expect(document).toMatchObject({ reference: 'POLICY-10', checkedOn: null, checkedBy: null });
    expect(document?.id).not.toBe(id);

    const row = await env.DB.prepare('SELECT * FROM agent_proposals').first();
    expect(row).toMatchObject({ state: 'recorded', decided_by: DEMO.admin });
    expect(JSON.stringify([row, await events()])).not.toMatch(/POLICY|attachment|2027-1/);
    const own = await json<{ proposals: Proposal[] }>(await as(key, '/proposals'));
    expect(own.proposals[0]).toMatchObject({ state: 'recorded', reference: null });
    expect(JSON.stringify(own)).not.toContain(DEMO.admin);

    const [created, recorded] = await events();
    expect([created?.agent, created?.user]).toEqual([agentId, null]);
    expect([recorded?.agent, recorded?.user]).toEqual([null, DEMO.admin]);
    expect(JSON.parse(recorded?.metadata ?? '')).toEqual({
      kind: 'liability-insurance',
      documentId: document?.id,
      changed: ['reference', 'validUntil'],
    });
    const added = await env.DB.prepare(
      "SELECT actor_user_id AS user FROM audit_events WHERE action = 'dossier.document-added'",
    ).all();
    expect(added.results).toEqual([{ user: DEMO.admin }]);
  });

  it('checks a correction again and says who saw the original', async () => {
    const { key } = await agent();
    const id = await propose(key, { validFrom: undefined });
    const missing = await post(`/agent-proposals/${id}/record`);
    expect(missing.status).toBe(422);
    expect(await json(missing)).toMatchObject({ field: 'validFrom' });
    const early = { validFrom: '2028-01-01' };
    expect((await post(`/agent-proposals/${id}/record`, early)).status).toBe(422);
    expect((await documents()).length).toBe(0);
    const seen = { validFrom: '2026-12-01', checkedOn: '2026-12-23' };
    expect((await post(`/agent-proposals/${id}/record`, seen)).status).toBe(201);
    expect((await documents())[0]).toMatchObject({
      checkedOn: '2026-12-23',
      checkedBy: DEMO.admin,
    });
  });

  it('refuses when the subject already has twenty papers, and keeps the proposal', async () => {
    const { key } = await agent();
    const id = await propose(key);
    await env.DB.prepare(
      `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 20)
       INSERT INTO dossier_documents (id, employer_id, kind, label, valid_from, version, created_at, updated_at)
       SELECT 'd' || i, ?, 'other', 'x', '2026-01-01', 1, 'x', 'x' FROM n`,
    )
      .bind(ROOFING)
      .run();
    const full = await post(`/agent-proposals/${id}/record`);
    expect(await reason(full)).toBe('too-many-documents');
    expect(await count()).toBe(1);
  });

  it('is decided once, however many press', async () => {
    const { key } = await agent();
    const id = await propose(key);
    const answers = await Promise.all([
      ...[1, 2, 3].map(() => post(`/agent-proposals/${id}/record`)),
      post(`/agent-proposals/${id}/reject`),
    ]);
    expect(answers.filter((a) => a.ok)).toHaveLength(1);
    expect(answers.filter((a) => a.status === 409)).toHaveLength(3);
    const recorded = answers.slice(0, 3).some((a) => a.ok);
    expect(await documents()).toHaveLength(recorded ? 1 : 0);
    expect(await events()).toHaveLength(2);
  });

  it('rejects without a document', async () => {
    const { key } = await agent();
    const id = await propose(key);
    expect((await post(`/agent-proposals/${id}/reject`)).status).toBe(200);
    expect(await documents()).toEqual([]);
    expect(await review()).toEqual({ waiting: 0, proposals: [] });
    expect((await post(`/agent-proposals/${id}/reject`)).status).toBe(409);
    expect((await post(`/agent-proposals/${crypto.randomUUID()}/reject`)).status).toBe(404);
  });

  it('is for administrators only', async () => {
    const { key } = await agent();
    const id = await propose(key);
    for (const role of ['supervisor', 'employee', null] as const) {
      const cookie = role === null ? null : await signIn(DEMO[role]);
      const refused = role === null ? 401 : 403;
      expect((await get('/agent-proposals', cookie)).status).toBe(refused);
      expect((await get('/agent-proposals/count', cookie)).status).toBe(refused);
      expect((await post(`/agent-proposals/${id}/record`, {}, cookie)).status).toBe(refused);
      expect((await post(`/agent-proposals/${id}/reject`, {}, cookie)).status).toBe(refused);
    }
    expect(await count()).toBe(1);
  });
});

describe('ending', () => {
  const nightly = async (): Promise<void> => {
    const controller: ScheduledController = {
      cron: '17 3 * * *',
      scheduledTime: Date.now(),
      noRetry: () => undefined,
    };
    await worker.scheduled(controller, workerEnv());
  };
  const ago = (days: number): string => new Date(Date.now() - days * 86_400_000).toISOString();
  const rows = async (): Promise<{ id: string; state: string; source: string | null }[]> =>
    (
      await env.DB.prepare('SELECT id, state, source FROM agent_proposals ORDER BY id').all<{
        id: string;
        state: string;
        source: string | null;
      }>()
    ).results;

  it('takes waiting proposals along when the agent is revoked', async () => {
    const one = await agent();
    const two = await agent();
    await propose(one.key);
    const kept = await propose(two.key);
    await post(`/agents/${one.id}/revoke`);
    expect((await review()).proposals.map((p) => p.id)).toEqual([kept]);
    expect((await rows()).find((r) => r.id !== kept)).toMatchObject({
      state: 'withdrawn',
      source: null,
    });
  });

  it('deletes the contents after 30 days and the rest after the audit period', async () => {
    const { key } = await agent();
    const ids = [await propose(key), await propose(key), await propose(key)].sort();
    await post(`/agent-proposals/${ids[2] ?? ''}/reject`);
    const age = (id: string | undefined, column: string, days: number): Promise<unknown> =>
      env.DB.prepare(`UPDATE agent_proposals SET ${column} = ? WHERE id = ?`)
        .bind(ago(days), id ?? '')
        .run();
    await age(ids[0], 'created_at', 29);
    await age(ids[1], 'created_at', 31);
    await age(ids[2], 'decided_at', 5000);
    await nightly();
    expect((await rows()).map((r) => [r.state, r.source === null])).toEqual([
      ['waiting', false],
      ['expired', true],
      ['rejected', true],
    ]);
    const { version } = await json<{ version: number }>(await get('/retention-policy'));
    const policy = await call('/api/v1/retention-policy', {
      method: 'PUT',
      cookie: admin,
      body: { version, auditYears: 10 },
    });
    expect(policy.status, await policy.clone().text()).toBe(200);
    await nightly();
    expect((await rows()).map((r) => r.state)).toEqual(['waiting', 'expired']);
  });

  it('goes with an erased worker and is in their export', async () => {
    const { key } = await agent({ workerPapers: true });
    await propose(key, { companyId: undefined, workerId: ROBIN, kind: 'a1' });
    const kept = await propose(key);
    const { sections } = await json<{ sections: Record<string, unknown[]> }>(
      await get(`/privacy/export?workerId=${ROBIN}`),
    );
    expect(sections['agentProposals']).toEqual([
      expect.objectContaining({ agent: 'Office assistant', reference: 'POLICY-9' }),
    ]);
    await env.DB.batch([
      env.DB.prepare("UPDATE engagements SET ends_on = '2026-01-31' WHERE worker_id = ?").bind(
        ROBIN,
      ),
      env.DB.prepare("UPDATE assignments SET ends_on = '2026-01-31' WHERE worker_id = ?").bind(
        ROBIN,
      ),
      env.DB.prepare('UPDATE workers SET active = 0 WHERE id = ?').bind(ROBIN),
      env.DB.prepare("UPDATE users SET status = 'deactivated' WHERE id = ?").bind(DEMO.employee),
    ]);
    const erased = await post('/privacy/erase', {
      workerId: ROBIN,
      confirmName: 'Robin Worker (demo)',
    });
    expect(erased.status, await erased.clone().text()).toBe(200);
    expect((await rows()).map((r) => r.id)).toEqual([kept]);
  });
});
