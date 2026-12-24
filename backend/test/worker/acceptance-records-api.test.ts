import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { canonicalAcceptance, type ShownAcceptance } from '../../src/domain/acceptance-records';
import { localDateIn } from '../../src/domain/dates';
import { addDays } from '../../src/domain/timesheets';
import { sha256Hex } from '../../src/application/signatures';
import worker from '../../src/worker/index';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// BC65, ADR 0194: acceptance records of the whole works or a phase, also signed on the screen.
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const PATH = `/projects/${PROJECT}/acceptance-records`;
/** A synthetic 256-bit test key. */
const KEYED = {
  OFFICIAL_ID_KEY: btoa(String.fromCharCode(...Array.from({ length: 32 }, (_, i) => i + 1))),
};
const today = localDateIn(new Date(), 'Europe/Brussels');

type Fields = Record<string, unknown>;
interface View {
  id: string;
  part: string | null;
  snags: string[];
  locked: boolean;
  signed: { client: { name: string }; contractor: { name: string }; digest: string } | null;
}
let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
const send = (method: string, path: string, body?: Fields, keys: object = KEYED) =>
  call(`/api/v1${path}`, {
    method,
    cookie: admin,
    env: keys,
    ...(body === undefined ? {} : { body }),
  });
const list = async (keys: object = KEYED): Promise<{ records: View[]; canSign: boolean }> => {
  const response = await send('GET', PATH, undefined, keys);
  expect(response.status).toBe(200);
  return json(response);
};
const reasonOf = async (answer: Response): Promise<unknown[]> => {
  const { field, reason } = await json<{ field?: string; reason?: string }>(answer);
  return [answer.status, field, reason];
};
const record = (over: Fields = {}): Fields => ({
  id: crypto.randomUUID(),
  part: '  Building   A ',
  kind: 'provisional',
  acceptedOn: today,
  outcome: 'without',
  ...over,
});
const client = { name: 'Ann Peeters (synthetic)', strokes: '10,10 200,120;300,40' };
const contractor = { name: 'Alex Admin (synthetic)', strokes: '5,5 90,90' };

/** What the browser shows, from what the server gives it. */
async function shown(over: Partial<ShownAcceptance> = {}): Promise<ShownAcceptance> {
  const [page, company] = await Promise.all([
    send('GET', `/projects/${PROJECT}/acceptance`).then((r) => json<{ projectLabel: string }>(r)),
    send('GET', '/company').then((r) => json<{ displayName: string }>(r)),
  ]);
  return {
    project: page.projectLabel,
    contractor: company.displayName,
    part: 'Building A',
    kind: 'provisional',
    acceptedOn: today,
    outcome: 'without',
    remarks: null,
    snags: [],
    ...over,
  };
}
const signatures = async (what: ShownAcceptance): Promise<Fields> => ({
  client,
  contractor,
  shownDigest: await sha256Hex(canonicalAcceptance(what)),
});
async function snag(description: string): Promise<string> {
  const id = crypto.randomUUID();
  const response = await send('POST', `/worksites/${HARBOUR}/snags`, {
    id,
    location: 'Hall',
    description,
  });
  expect(response.status, await response.clone().text()).toBe(201);
  return id;
}

describe('acceptance records', () => {
  it('keeps a paper record per phase without a key, and gives a repeat the same answer', async () => {
    const body = record();
    expect((await send('POST', PATH, body, {})).status).toBe(201);
    expect((await send('POST', PATH, body, {})).status).toBe(200);
    expect(await reasonOf(await send('POST', PATH, { ...body, kind: 'final' }, {}))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);
    const { records, canSign } = await list({});
    expect(canSign).toBe(false);
    expect(records).toMatchObject([{ part: 'Building A', signed: null, locked: false }]);
  });

  it('stores both signatures encrypted, for exactly what was shown', async () => {
    const id = await snag('Scratched door (synthetic)');
    const what = await shown({
      outcome: 'with',
      remarks: 'Paint (synthetic)',
      snags: ['Harbour site, Hall: Scratched door (synthetic)'],
    });
    const label = (
      await env.DB.prepare('SELECT label FROM worksites WHERE id = ?')
        .bind(HARBOUR)
        .first<{ label: string }>()
    )?.label;
    const exact = { ...what, snags: [`${String(label)}, Hall: Scratched door (synthetic)`] };
    const body = record({ outcome: 'with', remarks: 'Paint (synthetic)', snagIds: [id] });
    const wrong = { ...body, signatures: await signatures({ ...exact, remarks: 'Other' }) };
    expect(await reasonOf(await send('POST', PATH, wrong))).toEqual([
      409,
      undefined,
      'changed-since-shown',
    ]);
    const signed = { ...body, signatures: await signatures(exact) };
    expect(await reasonOf(await send('POST', PATH, signed, {}))).toEqual([
      503,
      undefined,
      'personal-data-key-missing',
    ]);
    expect((await send('POST', PATH, signed)).status).toBe(201);
    expect((await send('POST', PATH, signed)).status).toBe(200);
    const other = {
      ...signed,
      signatures: { ...(signed.signatures), client: { ...client, name: 'Somebody' } },
    };
    expect(await reasonOf(await send('POST', PATH, other))).toEqual([
      409,
      undefined,
      'mutation-reused',
    ]);

    expect((await list()).records).toMatchObject([
      { snags: exact.snags, locked: false, signed: { client, contractor } },
    ]);
    expect((await list({})).records).toMatchObject([{ signed: null, locked: true }]);
    const row = await env.DB.prepare('SELECT * FROM acceptance_records').first();
    expect(JSON.stringify(row)).not.toContain('Peeters');
    const { results } = await env.DB.prepare(
      "SELECT action, metadata FROM audit_events WHERE action LIKE 'project.acceptance-rec%'",
    ).all<{ action: string; metadata: string }>();
    expect(results).toHaveLength(1);
    expect(results[0]?.metadata).not.toMatch(/synthetic/i);
  });

  it('refuses what is incomplete, later than today or no longer open', async () => {
    const cases: [Fields, unknown[]][] = [
      [{ kind: null }, [422, 'kind', 'required']],
      [{ acceptedOn: addDays(today, 1) }, [422, 'acceptedOn', 'not-after-today']],
      [{ outcome: 'refused' }, [422, 'remarks', 'required']],
      [{ remarks: 'Paint' }, [422, 'remarks', 'not-allowed']],
      [
        { outcome: 'with', snagIds: [crypto.randomUUID()] },
        [409, undefined, 'changed-since-shown'],
      ],
      [
        {
          signatures: {
            client,
            contractor: { name: 'X', strokes: '' },
            shownDigest: '0'.repeat(64),
          },
        },
        [422, 'contractorStrokes', 'required'],
      ],
    ];
    for (const [over, answer] of cases)
      expect(await reasonOf(await send('POST', PATH, record(over)))).toEqual(answer);
    expect((await list()).records).toEqual([]);
  });

  it('is for administrators, and goes when removed or with its archived project', async () => {
    for (const role of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(role);
      expect((await call(`/api/v1${PATH}`, { cookie })).status).toBe(403);
    }
    const body = record({ part: null, signatures: await signatures(await shown({ part: null })) });
    expect((await send('POST', PATH, body)).status).toBe(201);
    const path = `/acceptance-records/${String(body['id'])}`;
    // Removing needs no key.
    expect((await send('DELETE', path, undefined, {})).status).toBe(200);
    expect((await send('DELETE', path)).status).toBe(404);

    const policy = await json(await send('GET', '/retention-policy'));
    expect(
      (await send('PUT', '/retention-policy', { ...policy, endedRecordYears: 1 })).status,
    ).toBe(200);
    const project = crypto.randomUUID();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO projects (id, label, state, version, created_at, updated_at) VALUES (?, 'Old (synthetic)', 'archived', 1, '2001-01-01', '2001-01-01')",
      ).bind(project),
      env.DB.prepare(
        "INSERT INTO acceptance_records (id, project_id, kind, accepted_on, outcome, created_at) VALUES (?, ?, 'final', '2001-01-01', 'without', '2001-01-01')",
      ).bind(crypto.randomUUID(), project),
    ]);
    for (let night = 0; night < 2; night += 1)
      await worker.scheduled(
        { cron: '17 3 * * *', scheduledTime: Date.now(), noRetry: () => undefined },
        workerEnv({ DEV_SIGN_IN: undefined }),
      );
    const left = await env.DB.prepare(
      'SELECT (SELECT count(*) FROM acceptance_records) + (SELECT count(*) FROM projects WHERE id = ?) AS n',
    )
      .bind(project)
      .first<{ n: number }>();
    expect(left?.n).toBe(0);
  });
});
