import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  MOCK_ACTIVITY,
  MOCK_LOST_ANSWER,
  MOCK_LOST_REQUEST,
  MOCK_REFERENCE,
  MOCK_REFUSED,
} from '../../src/integrations/mock/mock-catena';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

// BC33, ADR 0187: a subcontractor of the chain declared in Catena. Only the mock can; synthetic
// companies, and nothing leaves the test.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const MOCK = { OFFICIAL_ATTENDANCE_MOCK: 'enabled' } as const;

interface Party {
  id: string;
  declarationStatus: string;
  declarationReference: string | null;
  declaredOn: string | null;
  version: number;
}
interface Answer {
  outcome?: string;
  reason?: string;
  field?: string;
  submission?: { id: string; state: string; failure: string | null; relationshipId: string | null };
  found?: { id: string }[];
}

let admin = '';
let main = '';
let sequence = 0;

/** A number with valid check digits, another one each time: the mock remembers what it declared. */
function companyNumber(): string {
  sequence += 1;
  const eight = 3_000_000 + sequence;
  return `${String(eight).padStart(8, '0')}${String(97 - (eight % 97)).padStart(2, '0')}`;
}

async function party(body: Record<string, unknown>): Promise<string> {
  const response = await call(`/api/v1/projects/${PROJECT}/chain`, {
    method: 'POST',
    cookie: admin,
    body: { id: crypto.randomUUID(), ...body },
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return (await json<{ party: Party }>(response)).party.id;
}
const hire = (over: Record<string, unknown> = {}): Promise<string> =>
  party({
    role: 'subcontractor',
    parentId: main,
    name: 'Tiler (synthetic)',
    companyNumber: companyNumber(),
    ...over,
  });

beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  const client = await party({ role: 'client', name: 'Owner (synthetic)' });
  main = await party({
    role: 'main-contractor',
    parentId: client,
    name: 'Synthetic Builders',
    companyNumber: '0123456749',
    ownCompany: true,
  });
});

const request = (partyId: string, over: Record<string, unknown> = {}) => ({
  id: crypto.randomUUID(),
  partyId,
  reference: MOCK_REFERENCE,
  parentId: 'mock1',
  startsOn: '2027-01-04',
  endsOn: '2027-02-26',
  activities: [MOCK_ACTIVITY],
  risks: [],
  ...over,
});
const path = `/api/v1/projects/${PROJECT}/catena-submissions`;
async function declare(
  body: unknown,
  { cookie = admin, settings = MOCK }: { cookie?: string; settings?: Record<string, string> } = {},
): Promise<Answer & { status: number }> {
  const response = await call(path, { method: 'POST', cookie, body, env: settings });
  return { ...(await json<Answer>(response)), status: response.status };
}
async function lookUp(id: string, body: unknown = {}): Promise<Answer & { status: number }> {
  const response = await call(`/api/v1/catena-submissions/${id}/look-up`, {
    method: 'POST',
    cookie: admin,
    body,
    env: MOCK,
  });
  return { ...(await json<Answer>(response)), status: response.status };
}
async function chainLine(id: string): Promise<Party | undefined> {
  const response = await call(`/api/v1/projects/${PROJECT}/chain`, { cookie: admin });
  return (await json<{ parties: Party[] }>(response)).parties.find((item) => item.id === id);
}
const rows = async (): Promise<number> =>
  (await env.DB.prepare('SELECT count(*) AS n FROM catena_submissions').first<{ n: number }>())
    ?.n ?? -1;

describe('declaring a subcontractor in Catena', () => {
  it('declares once, records it on the chain and audits the state only', async () => {
    const tiler = await hire();
    const body = request(tiler, { risks: ['asbestos'] });
    const first = await declare(body);
    expect(first).toMatchObject({
      status: 200,
      outcome: 'recorded',
      submission: { id: body.id, state: 'declared', failure: null },
    });
    expect(first.submission?.relationshipId).toMatch(/^mock1\./);
    expect(await chainLine(tiler)).toMatchObject({
      declarationStatus: 'declared',
      declarationReference: MOCK_REFERENCE,
      declaredOn: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/) as string,
      version: 2,
    });

    // The same request again is the same declaration; another one is refused.
    expect((await declare(body)).submission).toEqual(first.submission);
    expect(await declare({ ...body, endsOn: '2027-02-27' })).toMatchObject({
      status: 409,
      reason: 'mutation-reused',
    });
    expect(await declare(request(tiler))).toMatchObject({
      status: 409,
      reason: 'already-in-catena',
    });
    expect(await rows()).toBe(1);

    const listed = await call(path, { cookie: admin, env: MOCK });
    expect(await json(listed)).toMatchObject({
      canDeclare: true,
      submissions: [{ partyId: tiler, state: 'declared', risks: ['asbestos'] }],
    });
    const audit = await env.DB.prepare(
      "SELECT metadata FROM audit_events WHERE action = 'project.catena-submission' ORDER BY rowid",
    ).all<{ metadata: string }>();
    expect(audit.results.map((row) => row.metadata)).toEqual([
      `{"partyId":"${tiler}","state":"unconfirmed"}`,
      `{"partyId":"${tiler}","state":"declared"}`,
    ]);
  });

  it('never sends again after a lost answer, and lets a person link what Catena has', async () => {
    const tiler = await hire();
    const lost = await declare(request(tiler, { activities: [MOCK_LOST_ANSWER] }));
    expect(lost.submission).toMatchObject({ state: 'unconfirmed', failure: 'server-error' });
    expect((await chainLine(tiler))?.declarationStatus).toBe('not-declared');
    const id = lost.submission?.id ?? '';

    const shown = await lookUp(id);
    expect(shown).toMatchObject({
      outcome: 'found',
      found: [{ id: expect.any(String) as string }],
    });
    // Catena has it, so it cannot be called absent; an id it does not show is not taken.
    expect(await lookUp(id, { absent: true })).toMatchObject({ reason: 'already-in-catena' });
    expect(await lookUp(id, { relationshipId: 'mock1.z' })).toMatchObject({
      status: 409,
      reason: 'not-in-catena',
    });
    const relationshipId = shown.found?.[0]?.id;
    expect(await lookUp(id, { relationshipId })).toMatchObject({
      outcome: 'recorded',
      submission: { state: 'declared', relationshipId },
    });
    expect((await chainLine(tiler))?.declarationStatus).toBe('declared');
  });

  it('allows a new one only when a person confirms after a while that it is not there', async () => {
    const tiler = await hire();
    const lost = await declare(request(tiler, { activities: [MOCK_LOST_REQUEST] }));
    const id = lost.submission?.id ?? '';
    expect(await declare(request(tiler))).toMatchObject({ status: 409, reason: 'already-sent' });
    expect(await lookUp(id)).toMatchObject({ outcome: 'found', found: [] });
    expect(await lookUp(id, { absent: true })).toMatchObject({ status: 409, reason: 'too-soon' });
    await env.DB.prepare(
      "UPDATE catena_submissions SET created_at = '2026-12-01T09:00:00.000Z'",
    ).run();
    expect(await lookUp(id, { absent: true })).toMatchObject({ submission: { state: 'absent' } });
    expect(await declare(request(tiler))).toMatchObject({ submission: { state: 'declared' } });
  });

  it('keeps a refusal, changes nothing on the chain, and lets it be tried again', async () => {
    const tiler = await hire();
    expect(await declare(request(tiler, { activities: [MOCK_REFUSED] }))).toMatchObject({
      submission: { state: 'refused', failure: 'badRequest', relationshipId: null },
    });
    expect((await chainLine(tiler))?.declarationStatus).toBe('not-declared');
    expect(await declare(request(tiler))).toMatchObject({ submission: { state: 'declared' } });
  });

  it('sends nothing that does not fit what Catena has', async () => {
    const tiler = await hire();
    const nameless = await hire({ companyNumber: null });
    const lower = await hire({ parentId: tiler });
    const underNameless = await hire({ parentId: nameless });
    const elsewhere = await hire({
      declarationStatus: 'declared',
      declarationReference: 'SYNTHDEM00005',
      declaredOn: '2026-03-02',
    });
    for (const [body, expected] of [
      [request(nameless), { status: 409, reason: 'company-number' }],
      [request(underNameless), { status: 409, reason: 'hirer-number' }],
      [request(elsewhere), { status: 409, reason: 'other-reference' }],
      [request(tiler, { reference: '1Y1SYNTHCAT99' }), { reason: 'not-in-catena' }],
      [request(tiler, { reference: '1Y1SYNTHCAT02' }), { reason: 'hirer-not-in-catena' }],
      [request(tiler, { parentId: 'mock1.zz' }), { reason: 'hirer-not-in-catena' }],
      [request(tiler, { parentId: 'mock1.a' }), { reason: 'hirer-differs' }],
      [request(lower), { reason: 'hirer-differs' }],
      [request(main), { status: 404 }],
      [request(tiler, { startsOn: '2026-11-01' }), { field: 'startsOn', reason: 'outside-hirer' }],
      [request(tiler, { endsOn: null }), { field: 'endsOn', reason: 'required' }],
      [request(tiler, { endsOn: '2027-01-03' }), { field: 'endsOn', reason: 'before-start' }],
      [request(tiler, { activities: [] }), { field: 'activities', reason: 'required' }],
      [request(tiler, { risks: ['a b'] }), { field: 'risks', reason: 'format' }],
    ] as const)
      expect(await declare(body), JSON.stringify(expected)).toMatchObject(expected);
    expect(await rows()).toBe(0);
  });

  it('leaves it to the contractor that declared the works', async () => {
    await env.DB.prepare(
      "UPDATE project_chain_parties SET own_company = (role <> 'main-contractor') WHERE role <> 'client'",
    ).run();
    const tiler = await hire({ ownCompany: true });
    expect(await declare(request(tiler))).toMatchObject({ status: 409, reason: 'not-contractor' });
  });

  it('is off without the mock, and for administrators only', async () => {
    const tiler = await hire();
    expect(await declare(request(tiler), { settings: {} })).toMatchObject({
      status: 409,
      reason: 'catena-off',
    });
    expect(await json(await call(path, { cookie: admin }))).toEqual({
      canDeclare: false,
      submissions: [],
    });
    const codes = (cookie: string, settings: Record<string, string> = MOCK) =>
      call('/api/v1/catena-codes', { cookie, env: settings });
    expect(await json(await codes(admin))).toMatchObject({
      outcome: 'codes',
      codes: { risks: [{ code: 'asbestos' }] },
    });
    expect((await codes(admin, {})).status).toBe(409);
    const kept = (await declare(request(tiler))).submission?.id ?? '';
    for (const cookie of [await signIn(DEMO.supervisor), await signIn(DEMO.employee)]) {
      expect((await declare(request(tiler), { cookie })).status).toBe(403);
      expect((await call(path, { cookie, env: MOCK })).status).toBe(403);
      expect((await codes(cookie)).status).toBe(403);
      const look = { method: 'POST', cookie, body: {}, env: MOCK };
      expect((await call(`/api/v1/catena-submissions/${kept}/look-up`, look)).status).toBe(403);
    }
    expect((await call(path, { env: MOCK })).status).toBe(401);
    expect((await lookUp(crypto.randomUUID())).status).toBe(404);
  });
});
