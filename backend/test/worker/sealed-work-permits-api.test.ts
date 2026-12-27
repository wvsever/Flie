import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { D1OfficeMailLog } from '../../src/worker/adapters/d1-office-mail-log';
import { sealOlderPermits } from '../../src/worker/adapters/d1-work-permits';
import { recordSealer } from '../../src/worker/adapters/record-cipher';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// ADR 0209: what is recorded about a work permit is encrypted, rows from before included. Every
// person, number and day here is invented.
const KEY = btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, index) => index + 1)));
const OTHER_KEY = btoa('x'.repeat(32));
const today = localDateIn(new Date(), 'Europe/Brussels');
const ROBIN = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const KIM = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e03';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
type Fields = Record<string, unknown>;
interface Dossier {
  documents: Fields[];
  unreadablePermits: Fields[];
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});

const send = (method: string, path: string, body?: unknown, key: string | null = KEY) =>
  call(`/api/v1/${path}`, {
    method,
    cookie: admin,
    env: key === null ? {} : { OFFICIAL_ID_KEY: key },
    ...(body === undefined ? {} : { body }),
  });
const reasonOf = async (response: Response): Promise<unknown[]> => [
  response.status,
  (await json<{ reason?: string }>(response)).reason,
];
const dossier = async (key: string | null = KEY): Promise<Dossier> => {
  const response = await send('GET', 'dossier', undefined, key);
  expect(response.status).toBe(200);
  return json<Dossier>(response);
};
const facts = {
  reference: 'DEMO-PERMIT-1',
  validFrom: '2026-01-15',
  validUntil: addDays(today, 40),
  note: 'Seen at the office',
  checkedOn: '2026-01-16',
};
const permit = (over: Fields = {}): Fields & { id: string } => ({
  id: crypto.randomUUID(),
  workerId: KIM,
  kind: 'work-permit',
  ...facts,
  ...over,
});
type Table =
  'dossier_documents' | 'sealed_work_permits' | 'agent_proposals' | 'sealed_permit_proposals';
const raw = (table: Table, id: string): Promise<Fields | null> =>
  env.DB.prepare(`SELECT * FROM ${table} WHERE id = ?`).bind(id).first<Fields>();
const EMPTY = { reference: null, valid_from: null, valid_until: null };
/** A row as every installation wrote it before migration 0289. */
const older = async (id: string, over: Fields = {}): Promise<void> => {
  const row = { ...facts, version: 3, withdrawnOn: null, ...over };
  await env.DB.prepare(
    `INSERT INTO dossier_documents (id, worker_id, kind, reference, valid_from, valid_until, note,
       checked_on, checked_by, withdrawn_on, version, created_at, updated_at)
     VALUES (?, ?, 'work-permit', ?, ?, ?, ?, ?, ?, ?, ?, '2026-01-16T08:00:00Z', '2026-01-17T08:00:00Z')`,
  )
    .bind(
      id,
      KIM,
      row.reference,
      row.validFrom,
      row.validUntil,
      row.note,
      row.checkedOn,
      DEMO.admin,
      row.withdrawnOn,
      row.version,
    )
    .run();
};
const seal = async (key?: string) =>
  sealOlderPermits(env.DB, await recordSealer(key === undefined ? {} : { OFFICIAL_ID_KEY: key }));

describe('a work permit in the dossier', () => {
  it('is stored encrypted, and is corrected, withdrawn and read as before', async () => {
    const one = permit();
    expect((await send('POST', 'dossier-documents', one)).status).toBe(201);
    const replay = await send('POST', 'dossier-documents', one);
    expect(replay.status).toBe(200);
    expect(await raw('dossier_documents', one.id)).toBeNull();
    const stored = await raw('sealed_work_permits', one.id);
    expect(stored).toMatchObject({ worker_id: KIM, withdrawn: 0, version: 1 });
    for (const fact of Object.values(facts)) expect(JSON.stringify(stored)).not.toContain(fact);
    expect((await dossier()).documents).toEqual([
      expect.objectContaining({ ...facts, id: one.id, checkedBy: DEMO.admin, version: 1 }),
    ]);

    const path = `dossier-documents/${one.id}`;
    const change = { version: 1, reference: 'DEMO-PERMIT-2' };
    expect(await json(await send('PATCH', path, change))).toMatchObject({
      ...facts,
      reference: 'DEMO-PERMIT-2',
      version: 2,
    });
    expect(await reasonOf(await send('PATCH', path, change))).toEqual([409, 'stale-version']);
    // A permit is kept apart, so it does not become another document.
    expect(await reasonOf(await send('PATCH', path, { version: 2, kind: 'a1' }))).toEqual([
      422,
      'not-allowed',
    ]);
    const withdrawn = { version: 2, withdrawnOn: today };
    expect((await send('PATCH', path, withdrawn)).status).toBe(200);
    expect((await dossier()).documents).toEqual([]);
    expect(await reasonOf(await send('PATCH', path, { version: 3 }))).toEqual([409, 'withdrawn']);
  });

  it('leaves other documents as they were, also without a key', async () => {
    const a1 = permit({ kind: 'a1', issuingCountry: 'PL' });
    expect((await send('POST', 'dossier-documents', a1, null)).status).toBe(201);
    expect(await raw('dossier_documents', a1.id)).toMatchObject({ reference: facts.reference });
    expect((await dossier(null)).documents).toHaveLength(1);
  });

  it('is never stored without a key', async () => {
    const one = permit();
    expect(await reasonOf(await send('POST', 'dossier-documents', one, null))).toEqual([
      503,
      'personal-data-key-missing',
    ]);
    expect(await raw('dossier_documents', one.id)).toBeNull();
    expect(await raw('sealed_work_permits', one.id)).toBeNull();
  });

  it('counts towards the documents a worker can have', async () => {
    for (let at = 0; at < 20; at += 1)
      expect((await send('POST', 'dossier-documents', permit())).status).toBe(201);
    expect(await reasonOf(await send('POST', 'dossier-documents', permit()))).toEqual([
      409,
      'too-many-documents',
    ]);
  });

  it('is named apart when it does not open, and can still be removed', async () => {
    const one = permit();
    await send('POST', 'dossier-documents', one);
    await send('POST', 'dossier-documents', permit({ kind: 'a1' }));
    for (const key of [null, OTHER_KEY]) {
      const answer = await dossier(key);
      expect(answer.documents.map(({ kind }) => kind)).toEqual(['a1']);
      expect(answer.unreadablePermits).toEqual([{ id: one.id, workerId: KIM }]);
    }
    expect((await send('DELETE', `dossier-documents/${one.id}`, undefined, null)).status).toBe(200);
    expect(await raw('sealed_work_permits', one.id)).toBeNull();
    expect((await send('DELETE', `dossier-documents/${one.id}`)).status).toBe(404);
    const event = await env.DB.prepare(
      "SELECT resource_id, metadata FROM audit_events WHERE action = 'dossier.document-removed'",
    ).first<{ resource_id: string; metadata: string }>();
    expect(event?.resource_id).toBe(KIM);
    expect(JSON.parse(event?.metadata ?? '')).toEqual({
      documentId: one.id,
      kind: 'work-permit',
      version: 1,
    });
  });

  it('is removed by administrators only, and no other document is', async () => {
    const [one, a1] = [permit(), permit({ kind: 'a1' })];
    await send('POST', 'dossier-documents', one);
    await send('POST', 'dossier-documents', a1);
    const supervisor = await signIn(DEMO.supervisor);
    const refused = await call(`/api/v1/dossier-documents/${one.id}`, {
      method: 'DELETE',
      cookie: supervisor,
    });
    expect(refused.status).toBe(403);
    expect((await send('DELETE', `dossier-documents/${a1.id}`)).status).toBe(404);
    expect((await dossier()).documents).toHaveLength(2);
  });
});

describe('permits from before', () => {
  it('stay readable, and the nightly step seals them without changing what they say', async () => {
    const [current, gone] = [crypto.randomUUID(), crypto.randomUUID()];
    await older(current);
    await older(gone, { withdrawnOn: '2026-02-01', note: null, validUntil: null });
    const before = await dossier(null);
    expect(before.documents).toEqual([expect.objectContaining({ ...facts, version: 3 })]);

    expect(await seal()).toBeNull();
    expect(await raw('dossier_documents', current)).not.toBeNull();
    expect(await seal(KEY)).toEqual({ permits: 2, proposals: 0 });
    for (const id of [current, gone]) {
      expect(await raw('dossier_documents', id)).toBeNull();
      expect(await raw('sealed_work_permits', id)).toMatchObject({
        withdrawn: id === gone ? 1 : 0,
        version: 3,
        created_at: '2026-01-16T08:00:00Z',
        updated_at: '2026-01-17T08:00:00Z',
      });
    }
    expect((await dossier()).documents).toEqual(before.documents);
    expect(await seal(KEY)).toEqual({ permits: 0, proposals: 0 });
  });

  it('leaves a permit alone that changed meanwhile, and seals the rest another night', async () => {
    for (let at = 0; at < 3; at += 1) await older(crypto.randomUUID());
    const sealer = await recordSealer({ OFFICIAL_ID_KEY: KEY });
    if (sealer === null) throw new Error('no key');
    // Somebody corrects each permit between the reading and the writing.
    const racing = {
      open: sealer.open.bind(sealer),
      seal: async (scope: string, id: string, value: unknown) => {
        await env.DB.prepare(
          "UPDATE dossier_documents SET reference = 'NEWER', version = version + 1 WHERE id = ?",
        )
          .bind(id)
          .run();
        return sealer.seal(scope, id, value);
      },
    };
    expect(await sealOlderPermits(env.DB, racing)).toEqual({ permits: 0, proposals: 0 });
    const { documents } = await dossier();
    expect(documents.map(({ reference }) => reference)).toEqual(['NEWER', 'NEWER', 'NEWER']);
    expect(await sealOlderPermits(env.DB, sealer, 2)).toEqual({ permits: 2, proposals: 0 });
    expect((await dossier()).documents).toEqual(documents);
    expect(await sealOlderPermits(env.DB, sealer, 2)).toEqual({ permits: 1, proposals: 0 });
  });

  it('deletes nothing when a sealed text does not open again', async () => {
    const id = crypto.randomUUID();
    await older(id);
    const broken = {
      seal: () => Promise.resolve('v1.a.b'),
      open: () => Promise.resolve(undefined),
    };
    await expect(sealOlderPermits(env.DB, broken)).rejects.toThrow('did not open');
    expect(await raw('dossier_documents', id)).toMatchObject({ reference: facts.reference });
    expect(await raw('sealed_work_permits', id)).toBeNull();
  });

  it('are sealed by a correction too', async () => {
    const id = crypto.randomUUID();
    await older(id);
    const path = `dossier-documents/${id}`;
    const change = { version: 3, reference: 'DEMO-PERMIT-2' };
    const stale = await send('PATCH', path, { ...change, version: 2 });
    expect(await reasonOf(stale)).toEqual([409, 'stale-version']);
    expect(await raw('dossier_documents', id)).not.toBeNull();
    expect((await send('PATCH', path, change)).status).toBe(200);
    expect(await raw('dossier_documents', id)).toBeNull();
    expect((await dossier()).documents).toEqual([
      expect.objectContaining({ ...facts, reference: 'DEMO-PERMIT-2', version: 4 }),
    ]);
    const events = await env.DB.prepare(
      "SELECT count(*) AS n FROM audit_events WHERE action = 'dossier.document-changed'",
    ).first('n');
    expect(events).toBe(1);
  });

  it('are removed without a key as well', async () => {
    const id = crypto.randomUUID();
    await older(id);
    expect((await send('DELETE', `dossier-documents/${id}`, undefined, null)).status).toBe(200);
    expect(await raw('dossier_documents', id)).toBeNull();
  });
});

describe('what else reads or deletes a permit', () => {
  it('shows a site’s crew list with the permit, or says that it cannot be read', async () => {
    await send('POST', 'dossier-documents', permit({ workerId: ROBIN }));
    const read = (key: string) => send('GET', `worksites/${HARBOUR}/dossier`, undefined, key);
    const { documents } = await json<Dossier>(await read(KEY));
    expect(documents).toEqual([
      expect.objectContaining({ kind: 'work-permit', validUntil: facts.validUntil }),
    ]);
    expect(await reasonOf(await read(OTHER_KEY))).toEqual([503, 'personal-data-unreadable']);
  });

  it('goes when the worker is erased or deleted, without needing the key', async () => {
    const [erased, deleted] = [crypto.randomUUID(), crypto.randomUUID()];
    const count = (workerId: string) =>
      env.DB.prepare('SELECT count(*) AS n FROM sealed_work_permits WHERE worker_id = ?')
        .bind(workerId)
        .first<number>('n');
    for (const id of [erased, deleted]) {
      await env.DB.prepare(
        "INSERT INTO workers (id, display_name, created_at, updated_at) VALUES (?, 'Former (demo)', '2026-01-01', '2026-01-01')",
      )
        .bind(id)
        .run();
      const made = await send('POST', 'dossier-documents', permit({ workerId: id }));
      expect(made.status, await made.clone().text()).toBe(201);
    }
    const response = await send(
      'POST',
      'privacy/erase',
      { workerId: erased, confirmName: 'Former (demo)' },
      null,
    );
    expect(response.status, await response.clone().text()).toBe(200);
    expect(await count(erased)).toBe(0);
    // The previous Worker, after a rollback, erases without knowing this table.
    await env.DB.prepare(
      `INSERT INTO sealed_work_permits (id, worker_id, sealed, created_at, updated_at)
       VALUES (?, ?, 'v1.a.b', '2026-01-01', '2026-01-01')`,
    )
      .bind(crypto.randomUUID(), erased)
      .run();
    await seal(KEY);
    expect(await count(erased)).toBe(0);
    expect(await count(deleted)).toBe(1);
    await env.DB.prepare('DELETE FROM workers WHERE id = ?').bind(deleted).run();
    expect(await count(deleted)).toBe(0);
  });

  it('gives the person an export with the permit opened, and says when it could not be read', async () => {
    const [one, before] = [permit(), crypto.randomUUID()];
    await send('POST', 'dossier-documents', one);
    await older(before);
    const exported = async (key: string | null) =>
      (
        await json<{ sections: { dossierDocuments: Fields[] } }>(
          await send('GET', `privacy/export?workerId=${KIM}`, undefined, key),
        )
      ).sections.dossierDocuments;
    const rows = await exported(KEY);
    expect(rows.map(({ id }) => id).sort()).toEqual([one.id, before].sort());
    for (const row of rows) {
      expect(row).toMatchObject({ ...facts, kind: 'work-permit' });
      expect(row).not.toHaveProperty('sealed');
      expect(row).not.toHaveProperty('checkedBy');
    }
    expect((await exported(null)).find(({ id }) => id === one.id)).toMatchObject({
      unreadable: true,
    });
  });

  it('counts an encrypted permit in the weekly mail by the days it holds', async () => {
    const sealer = await recordSealer({ OFFICIAL_ID_KEY: KEY });
    const counted = async (key = sealer) =>
      (
        await new D1OfficeMailLog(env.DB, undefined, undefined, undefined, key).open(
          '2026-01-05',
          today,
          today,
        )
      ).counts.dossier;
    const before = await counted();
    for (const over of [
      { validUntil: addDays(today, 120) },
      { validUntil: addDays(today, -1) },
      { validUntil: addDays(today, 121) },
      { validUntil: null },
      { validFrom: addDays(today, 1), validUntil: addDays(today, 5) },
    ])
      expect((await send('POST', 'dossier-documents', permit(over))).status).toBe(201);
    expect((await counted()) - before).toBe(2);
    expect((await counted(null)) - before).toBe(0);
  });
});

describe('a work permit an agent proposes', () => {
  const agent = async (): Promise<string> => {
    const made = await send('POST', 'agents', {
      id: crypto.randomUUID(),
      displayName: 'Office assistant',
      companyPapers: true,
      workerPapers: true,
      sharingConfirmed: true,
    });
    expect(made.status, await made.clone().text()).toBe(201);
    return (await json<{ key: string }>(made)).key;
  };
  const proposal = { ...facts, source: 'mail of 12 December' };
  const propose = async (id: string, key: string | null = KEY): Promise<Response> => {
    const { reference, validFrom, validUntil, source } = proposal;
    return call('/api/v1/agent/proposals', {
      method: 'POST',
      headers: { authorization: `Bearer ${await agent()}` },
      env: key === null ? {} : { OFFICIAL_ID_KEY: key },
      body: { id, workerId: KIM, kind: 'work-permit', reference, validFrom, validUntil, source },
    });
  };

  const waiting = async (): Promise<Fields[]> =>
    (await json<{ proposals: Fields[] }>(await send('GET', 'agent-proposals'))).proposals;

  it('waits encrypted, and is recorded encrypted', async () => {
    const id = crypto.randomUUID();
    const made = await propose(id);
    expect(made.status, await made.clone().text()).toBe(201);
    expect(await raw('agent_proposals', id)).toMatchObject({
      ...EMPTY,
      source: '(encrypted)',
      state: 'waiting',
    });
    expect((await raw('sealed_permit_proposals', id))?.['sealed']).toMatch(/^v1\./);
    expect(await waiting()).toEqual([
      expect.objectContaining({ reference: facts.reference, source: proposal.source }),
    ]);
    const { reference, validFrom, validUntil } = proposal;
    const document = { kind: 'work-permit', label: null, reference, issuingCountry: null };
    const recorded = await send('POST', `agent-proposals/${id}/record`, {
      workerId: KIM,
      ...document,
      validFrom,
      validUntil,
      checked: true,
    });
    expect(recorded.status, await recorded.clone().text()).toBeLessThan(300);
    expect((await dossier()).documents).toEqual([expect.objectContaining({ reference })]);
    expect(await raw('sealed_permit_proposals', id)).toBeNull();
    const plain = env.DB.prepare('SELECT count(*) AS n FROM dossier_documents');
    expect(await plain.first('n')).toBe(0);
  });

  it('is refused without a key', async () => {
    const id = crypto.randomUUID();
    expect(await reasonOf(await propose(id, null))).toEqual([503, 'personal-data-key-missing']);
    expect(await raw('agent_proposals', id)).toBeNull();
  });

  it('is sealed when it waited in plain text, and cleared once decided', async () => {
    const id = crypto.randomUUID();
    await propose(id);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM sealed_permit_proposals WHERE id = ?').bind(id),
      env.DB.prepare(
        `UPDATE agent_proposals SET reference = 'OLDER', valid_from = '2026-01-15',
           source = 'an older mail' WHERE id = ?`,
      ).bind(id),
    ]);
    expect(await seal(KEY)).toEqual({ permits: 0, proposals: 1 });
    expect(await raw('agent_proposals', id)).toMatchObject({ ...EMPTY, source: '(encrypted)' });
    expect(await waiting()).toEqual([
      expect.objectContaining({ reference: 'OLDER', source: 'an older mail' }),
    ]);
    const rejected = await send('POST', `agent-proposals/${id}/reject`, {});
    expect(rejected.status, await rejected.clone().text()).toBe(200);
    expect(await raw('agent_proposals', id)).toMatchObject({ source: null, state: 'rejected' });
    expect(await raw('sealed_permit_proposals', id)).toBeNull();
  });
});
