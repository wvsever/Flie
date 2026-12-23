import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC4, ADR 0031: the subcontractor and posted-worker dossier, administrators only. No copies of
// documents, nothing sent, and no rule reads it.
const EMPLOYER = {
  own: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d01',
  roofing: '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02',
};
const WORKER = {
  sam: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01',
  robin: '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02',
};
const ENGAGEMENT = { robin: '6a3d2e5c-8f4b-4c1d-9e2a-3b4c5d6e7f02' };
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const UNKNOWN = '00000000-0000-4000-8000-000000000000';

interface Document {
  id: string;
  workerId: string | null;
  employerId: string | null;
  kind: string;
  reference: string | null;
  issuingCountry: string | null;
  validUntil: string | null;
  checkedOn: string | null;
  checkedBy: string | null;
  withdrawnOn: string | null;
  version: number;
}
interface Dossier {
  documents: Document[];
  onwardSubcontracting: { employerId: string; projectId: string; projectLabel: string }[];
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

const a1 = {
  workerId: WORKER.robin,
  kind: 'a1',
  reference: 'SYNTH-A1-0001',
  issuingCountry: 'PL',
  validFrom: '2026-10-01',
  validUntil: '2027-03-31',
  checkedOn: '2026-10-02',
};

async function add(body: Record<string, unknown>, cookie = admin, id = crypto.randomUUID()) {
  return call('/api/v1/dossier-documents', { method: 'POST', cookie, body: { id, ...body } });
}

async function document(response: Response, status = 201): Promise<Document> {
  expect(response.status, await response.clone().text()).toBe(status);
  return (await json<{ document: Document }>(response)).document;
}

const reason = async (response: Response): Promise<string | undefined> =>
  (await json<{ reason?: string }>(response)).reason;

describe('the dossier', () => {
  it('records a ten-year insurance and a recognition for a company only (migration 0104)', async () => {
    const insurance = await document(
      await add({
        employerId: EMPLOYER.roofing,
        kind: 'ten-year-insurance',
        label: 'Synthetic Insurer 0000.000.097',
        reference: 'SYNTH-POLICY-10Y',
        validFrom: '2026-01-01',
      }),
    );
    expect(insurance).toMatchObject({ kind: 'ten-year-insurance', version: 1 });
    const recognition = { kind: 'recognition', validFrom: '2026-01-01', validUntil: '2028-12-31' };
    expect(
      await document(await add({ employerId: EMPLOYER.roofing, ...recognition })),
    ).toMatchObject({ kind: 'recognition', reference: null });
    expect((await add({ workerId: WORKER.robin, ...recognition })).status).toBe(422);
  });

  it('records documents for a worker and an employer, and lists them', async () => {
    const certificate = await document(await add(a1));
    expect(certificate).toMatchObject({ issuingCountry: 'PL', version: 1, withdrawnOn: null });
    expect(certificate.checkedBy).not.toBeNull();
    const insurance = await document(
      await add({
        employerId: EMPLOYER.roofing,
        kind: 'liability-insurance',
        reference: 'SYNTH-POLICY-7',
        validFrom: '2026-01-01',
        validUntil: '2026-12-31',
      }),
    );
    expect(insurance.checkedBy).toBeNull();

    const dossier = await json<Dossier>(await call('/api/v1/dossier', { cookie: admin }));
    expect(dossier.documents.map((d) => d.kind).sort()).toEqual(['a1', 'liability-insurance']);

    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'dossier.document-added'",
    ).all<{ metadata: string }>();
    expect(audit.results).toHaveLength(2);
    // No reference in the audit trail.
    expect(audit.results.map((r) => r.metadata).join()).not.toContain('SYNTH');
  });

  it('is for administrators only', async () => {
    const created = await document(await add(a1));
    for (const cookie of [supervisor, worker]) {
      expect((await call('/api/v1/dossier', { cookie })).status).toBe(403);
      expect((await add(a1, cookie)).status).toBe(403);
      const patch = await call(`/api/v1/dossier-documents/${created.id}`, {
        method: 'PATCH',
        cookie,
        body: { version: 1, reference: 'X' },
      });
      expect(patch.status).toBe(403);
      const posting = await call(`/api/v1/engagements/${ENGAGEMENT.robin}/posting`, {
        method: 'PUT',
        cookie,
        body: { version: 1, postingStatus: 'posted' },
      });
      expect(posting.status).toBe(403);
    }
    expect((await call('/api/v1/dossier')).status).toBe(401);
  });

  it('refuses unknown workers, employers and documents with 404', async () => {
    expect((await add({ ...a1, workerId: UNKNOWN })).status).toBe(404);
    expect(
      (
        await add({
          employerId: UNKNOWN,
          kind: 'other',
          label: 'Permit',
          validFrom: '2026-01-01',
        })
      ).status,
    ).toBe(404);
    const patch = await call(`/api/v1/dossier-documents/${UNKNOWN}`, {
      method: 'PATCH',
      cookie: admin,
      body: { version: 1 },
    });
    expect(patch.status).toBe(404);
    const posting = await call(`/api/v1/engagements/${UNKNOWN}/posting`, {
      method: 'PUT',
      cookie: admin,
      body: { version: 1, postingStatus: 'posted' },
    });
    expect(posting.status).toBe(404);
  });

  it('checks each kind against its subject and its fields', async () => {
    const refused = async (body: Record<string, unknown>): Promise<string | undefined> => {
      const response = await add(body);
      expect(response.status, JSON.stringify(body)).toBe(422);
      return (await json<{ field?: string }>(response)).field;
    };
    expect(await refused({ ...a1, kind: 'liability-insurance' })).toBe('kind');
    expect(await refused({ ...a1, workerId: undefined, employerId: EMPLOYER.roofing })).toBe(
      'kind',
    );
    expect(await refused({ ...a1, employerId: EMPLOYER.roofing })).toBe('workerId');
    expect(await refused({ ...a1, issuingCountry: 'XX' })).toBe('issuingCountry');
    expect(await refused({ ...a1, kind: 'limosa' })).toBe('issuingCountry');
    expect(await refused({ ...a1, kind: 'qualification', issuingCountry: null })).toBe('label');
    expect(await refused({ ...a1, label: 'Course' })).toBe('label');
    expect(await refused({ ...a1, validUntil: '2026-09-30' })).toBe('validUntil');
    expect(await refused({ ...a1, validFrom: '1 October' })).toBe('validFrom');
    expect(await refused({ ...a1, reference: 'R'.repeat(41) })).toBe('reference');
    expect(await refused({ ...a1, withdrawnOn: '2026-10-03' })).toBe('withdrawnOn');
  });

  it('answers a replayed create with the same document, and refuses a reused id', async () => {
    const id = crypto.randomUUID();
    const first = await document(await add(a1, admin, id));
    const again = await document(await add(a1, admin, id), 200);
    expect(again).toEqual(first);
    const reused = await add({ ...a1, kind: 'limosa', issuingCountry: null }, admin, id);
    expect(reused.status).toBe(409);
    expect(await reason(reused)).toBe('mutation-reused');
  });

  it('corrects against the version read, and withdraws a document for good', async () => {
    const created = await document(await add(a1));
    const patch = (body: Record<string, unknown>) =>
      call(`/api/v1/dossier-documents/${created.id}`, { method: 'PATCH', cookie: admin, body });
    const corrected = await patch({ version: 1, validUntil: '2027-04-30', checkedOn: null });
    expect(corrected.status).toBe(200);
    expect(await json(corrected)).toMatchObject({
      validUntil: '2027-04-30',
      reference: 'SYNTH-A1-0001',
      checkedBy: null,
      version: 2,
    });
    const stale = await patch({ version: 1, reference: 'SYNTH-A1-0002' });
    expect(stale.status).toBe(409);
    expect(await reason(stale)).toBe('stale-version');

    expect((await patch({ version: 2, withdrawnOn: '2026-12-01' })).status).toBe(200);
    const after = await patch({ version: 3, reference: 'SYNTH-A1-0003' });
    expect(after.status).toBe(409);
    expect(await reason(after)).toBe('withdrawn');
    const dossier = await json<Dossier>(await call('/api/v1/dossier', { cookie: admin }));
    expect(dossier.documents).toEqual([]);
  });

  it('keeps at most 20 current documents per worker', async () => {
    for (let index = 0; index < 20; index += 1)
      await document(
        await add({
          workerId: WORKER.robin,
          kind: 'qualification',
          label: `Course ${index}`,
          validFrom: '2026-01-01',
        }),
      );
    const over = await add(a1);
    expect(over.status).toBe(409);
    expect(await reason(over)).toBe('too-many-documents');
  });

  it('records a posting status per engagement, with a reason for an exemption', async () => {
    const put = (body: Record<string, unknown>) =>
      call(`/api/v1/engagements/${ENGAGEMENT.robin}/posting`, {
        method: 'PUT',
        cookie: admin,
        body,
      });
    const workers = await json<{
      workers: {
        id: string;
        engagements: { id: string; postingStatus: string; version: number }[];
      }[];
    }>(await call('/api/v1/workers', { cookie: admin }));
    const robin = workers.workers.find((w) => w.id === WORKER.robin)?.engagements[0];
    expect(robin?.postingStatus).toBe('unknown');
    const version = robin?.version ?? 0;

    const tooLong = await put({ version, postingStatus: 'exempt', postingNote: 'x'.repeat(161) });
    expect(tooLong.status).toBe(422);
    expect(await json(tooLong)).toMatchObject({ field: 'postingNote', reason: 'length' });
    expect((await put({ version, postingStatus: 'sideways' })).status).toBe(422);

    const exempt = await put({
      version,
      postingStatus: 'exempt',
      postingNote: 'Adviser: short assembly work',
    });
    expect(exempt.status).toBe(200);
    expect(await json(exempt)).toMatchObject({ postingStatus: 'exempt', version: version + 1 });
    const stale = await put({ version, postingStatus: 'posted' });
    expect(stale.status).toBe(409);
    const posted = await put({
      version: version + 1,
      postingStatus: 'posted',
      postingNote: 'ignored',
    });
    expect(await json(posted)).toMatchObject({ postingStatus: 'posted', postingNote: null });
    // No duty asks for the adviser's reason: an exemption without a note is kept.
    const bare = await put({ version: version + 2, postingStatus: 'exempt' });
    expect(bare.status).toBe(200);
    expect(await json(bare)).toMatchObject({ postingStatus: 'exempt', postingNote: null });
  });

  it('shows an employer that hires further subcontractors on a project', async () => {
    const number = '0876543270';
    await call(`/api/v1/employers/${EMPLOYER.roofing}/official-number`, {
      method: 'PUT',
      cookie: admin,
      body: { kind: 'enterprise', number },
    });
    const chain = (body: Record<string, unknown>) =>
      call(`/api/v1/projects/${PROJECT}/chain`, {
        method: 'POST',
        cookie: admin,
        body: { id: crypto.randomUUID(), ...body },
      }).then(async (r) => (await json<{ party: { id: string } }>(r)).party.id);
    const client = await chain({ role: 'client', name: 'Owner (synthetic)' });
    const main = await chain({
      role: 'main-contractor',
      parentId: client,
      name: 'Main (synthetic)',
    });
    const roofer = await chain({
      role: 'subcontractor',
      parentId: main,
      name: 'Roofing (synthetic)',
      companyNumber: number,
    });
    const before = await json<Dossier>(await call('/api/v1/dossier', { cookie: admin }));
    expect(before.onwardSubcontracting).toEqual([]);
    await chain({ role: 'subcontractor', parentId: roofer, name: 'Gutters (synthetic)' });
    const after = await json<Dossier>(await call('/api/v1/dossier', { cookie: admin }));
    expect(after.onwardSubcontracting.map((o) => [o.employerId, o.projectId])).toEqual([
      [EMPLOYER.roofing, PROJECT],
    ]);
  });
});
