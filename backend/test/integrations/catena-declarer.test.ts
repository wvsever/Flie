import { describe, expect, it } from 'vitest';
import type { SubcontractorFacts } from '../../src/application/catena-ports';
import { CatenaSubcontractors } from '../../src/integrations/catena/catena-declarer';
import {
  CATENA_CASES,
  catenaEvidencePack,
  emptyCatenaPack,
  parseCatenaTestData,
  qualifyCatena,
} from '../../src/integrations/catena/catena-qualification';
import { catenaDeclarer } from '../../src/worker/catena-reader';

// BC33, ADR 0187: declaring a subcontractor, against invented answers through an injected fetch.
// Nothing is sent to RSZ, and the company numbers fail their check digits on purpose.

const BASE = 'https://services-sim.socialsecurity.be/REST/enterpriseWorkContractChain/v1';
const REFERENCE = '1Y1SYNTHCAT09';
const FACTS: SubcontractorFacts = {
  contractReference: `${REFERENCE}/1`,
  parentId: 'syn1',
  companyNumber: '0876543200',
  startsOn: '2027-01-04',
  endsOn: '2027-02-26',
  activities: ['maintenance'],
  risks: ['asbestos'],
};

const answering = (answer: () => Response | Promise<Response>) => {
  const calls: { url: string; body: unknown }[] = [];
  const declarer = new CatenaSubcontractors({
    accessToken: () => Promise.resolve('synthetic-token'),
    fetch: async (input, init) => {
      calls.push({
        url: input instanceof Request ? input.url : String(input),
        body: JSON.parse(init?.body as string) as unknown,
      });
      return answer();
    },
  });
  return { declarer, calls };
};
const problem = (status: number): Response =>
  Response.json({ type: 'urn:problem-type:belgif:badRequest', detail: 'SECRET' }, { status });

describe('declaring a subcontractor', () => {
  it('sends the published form once, to simulation, with the slash of the contract encoded', async () => {
    const { declarer, calls } = answering(() => Response.json({ id: 'syn1.a' }, { status: 201 }));
    expect(await declarer.declare(FACTS)).toEqual({ kind: 'declared', relationshipId: 'syn1.a' });
    expect(calls).toEqual([
      {
        url: `${BASE}/contracts/${REFERENCE}%2F1/subcontractingRelationships`,
        body: {
          parent: { id: 'syn1' },
          subContractor: {
            type: 'organization',
            identifier: { type: 'enterpriseNumber', value: '0876543200' },
          },
          startDate: '2027-01-04',
          endDate: '2027-02-26',
          subcontractorActivities: ['maintenance'],
          workRisks: ['asbestos'],
        },
      },
    ]);
  });

  it('leaves out what nobody gave', async () => {
    const { declarer, calls } = answering(() => problem(400));
    await declarer.declare({ ...FACTS, endsOn: null, risks: [] });
    expect(Object.keys(calls[0]?.body as object)).toEqual([
      'parent',
      'subContractor',
      'startDate',
      'subcontractorActivities',
    ]);
  });

  it.each([
    ['a refusal', () => problem(400), { kind: 'refused', code: 'badRequest' }],
    ['a refusal in no form', () => new Response('no', { status: 409 }), { code: 'http-409' }],
    ['an error at RSZ', () => problem(503), { kind: 'unknown', note: 'server-error' }],
    ['RSZ giving up', () => problem(408), { kind: 'unknown', note: 'timeout' }],
    [
      'a success without an id',
      () => Response.json({}, { status: 201 }),
      { kind: 'unknown', note: 'unreadable' },
    ],
    [
      'another success',
      () => Response.json({ id: 'syn1.a' }),
      { kind: 'unknown', note: 'unreadable' },
    ],
    [
      'a lost connection',
      () => Promise.reject(new TypeError('network')),
      { kind: 'unknown', note: 'transport-error' },
    ],
    [
      'no answer in time',
      () => Promise.reject(new DOMException('late', 'TimeoutError')),
      { kind: 'unknown', note: 'timeout' },
    ],
  ])('reports %s as it is, and does not send again', async (_name, answer, expected) => {
    const { declarer, calls } = answering(answer);
    expect(await declarer.declare(FACTS)).toMatchObject(expected);
    expect(calls).toHaveLength(1);
  });

  it('sends nothing without a token, so nothing is unknown', async () => {
    const declarer = new CatenaSubcontractors({
      accessToken: () => Promise.reject(new Error('refused')),
      fetch: () => Promise.reject(new Error('called')),
    });
    expect(await declarer.declare(FACTS)).toEqual({ kind: 'refused', code: 'no-token' });
  });

  it('is possible with the mock on a loopback host only, whatever the settings', () => {
    const mock = { OFFICIAL_ATTENDANCE_MOCK: 'enabled' };
    expect(catenaDeclarer(mock, 'localhost')).not.toBeNull();
    expect(catenaDeclarer(mock, 'flie.example.invalid')).toBeNull();
    const configured = { CATENA_ADAPTER: 'enabled', CATENA_ENVIRONMENT: 'production' };
    expect(catenaDeclarer(configured as object, 'localhost')).toBeNull();
  });
});

const TOKEN = 'synthetic-access-token';
const DATA = {
  testDataFromRsz: true,
  companyNumber: '0123456700',
  declaration: {
    declaration: { purpose: 'specific', activitySector: 'synthetic_sector' },
    contract: { contractor: { email: 'office@example.invalid' } },
  },
  subcontractor: {
    companyNumber: '0876543200',
    startsOn: '2027-01-04',
    endsOn: '2027-02-26',
    activities: ['maintenance'],
  },
};

/** An invented simulation with one declaration at a time. */
class FakeCatena {
  readonly requests: string[] = [];
  lines: string[] = [];
  declarations = 0;
  /** Answers one request, chosen by its method and path, in another way. */
  broken: { readonly at: string; readonly answer: () => Response } | null = null;

  readonly fetch: typeof fetch = (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    expect(url.startsWith(`${BASE}/`)).toBe(true);
    const at = `${init?.method ?? 'GET'} ${url.slice(BASE.length).replace(/\?.*/, '')}`;
    this.requests.push(at);
    if (new Headers(init?.headers).get('authorization') !== `Bearer ${TOKEN}`)
      return Promise.resolve(problem(401));
    if (this.broken?.at === at) return Promise.resolve(this.broken.answer());
    return Promise.resolve(this.answer(at, init?.body as string));
  };

  private answer(at: string, body: string): Response {
    const label = { nl: 'x' };
    if (at === 'GET /refData/subcontractorActivities')
      return Response.json({ items: [{ code: 'maintenance', label }] });
    if (at === 'GET /refData/workRisks') return Response.json({ items: [] });
    if (at === 'POST /declarations/search') return Response.json({ total: 0, items: [] });
    if (at === 'POST /declarations') {
      expect(JSON.parse(body)).toEqual(DATA.declaration);
      this.declarations += 1;
      return Response.json(
        {
          declaration: { id: REFERENCE },
          contract: { id: `${REFERENCE}/1`, subcontractingRelationshipId: 'syn1' },
        },
        { status: 201 },
      );
    }
    if (at === `DELETE /declarations/${REFERENCE}`) {
      this.declarations -= 1;
      return new Response(null, { status: 204 });
    }
    if (at.startsWith('POST /contracts/')) {
      const sent = JSON.parse(body) as { startDate: string; endDate: string };
      if (sent.endDate < sent.startDate) return problem(400);
      const id = `syn1.${String(this.requests.length)}`;
      this.lines.push(id);
      return Response.json({ id }, { status: 201 });
    }
    if (at === 'POST /subcontractingRelationships/search')
      return Response.json({
        items: this.lines.map((id) => ({
          id,
          parent: { id: 'syn1' },
          subContractor: {
            identifier: { type: 'enterpriseNumber', value: DATA.subcontractor.companyNumber },
          },
        })),
      });
    if (at.endsWith('/remarks')) return Response.json({ remarks: [{ code: 'x' }] });
    if (at.startsWith('DELETE /subcontractingRelationships/')) {
      this.lines = this.lines.filter((id) => !at.endsWith(`/${id}`));
      return new Response(null, { status: 204 });
    }
    return problem(404);
  }
}

const tokens = { accessToken: () => Promise.resolve(TOKEN) };
const results = (rows: readonly { id: string; result: string }[]): Record<string, string> =>
  Object.fromEntries(rows.map((row) => [row.id, row.result]));

describe('the qualification run', () => {
  const data = parseCatenaTestData(DATA);

  it('reads the test data only in the documented form', () => {
    expect(data?.subcontractor).toMatchObject({ endsOn: '2027-02-26', risks: [] });
    const { subcontractor } = DATA;
    for (const wrong of [
      { testDataFromRsz: undefined },
      { companyNumber: '123' },
      { declaration: {} },
      { subcontractor: { ...subcontractor, activities: [] } },
      { subcontractor: { ...subcontractor, activities: ['not a code'] } },
      { subcontractor: { ...subcontractor, startsOn: '2027-02-30' } },
      { subcontractor: { ...subcontractor, endsOn: 'later' } },
    ])
      expect(parseCatenaTestData({ ...DATA, ...wrong })).toBeNull();
  });

  it('passes every case and leaves nothing of its own but what the declaration held', async () => {
    const service = new FakeCatena();
    const rows = await qualifyCatena({ tokens, fetch: service.fetch }, data, true);
    expect(results(rows)).toEqual({
      ...Object.fromEntries(CATENA_CASES.map(([id]) => [id, 'passed'])),
      update: 'not-run',
    });
    expect(service.declarations).toBe(0);
    const pack = catenaEvidencePack(rows, { day: '2026-12-24', release: 'synthetic' });
    expect(pack).toContain('12 passed, 0 failed, 1 not run');
    expect(pack).not.toMatch(/0123456700|0876543200|SYNTH|synthetic-access|SECRET|syn1/);
  });

  it('creates nothing unless asked, and searches nothing without test data', async () => {
    const service = new FakeCatena();
    const rows = await qualifyCatena({ tokens, fetch: service.fetch }, data, false);
    expect(results(rows)).toMatchObject({
      'own-declarations': 'passed',
      'create-declaration': 'not-run',
    });
    const lists = new FakeCatena();
    await qualifyCatena({ tokens, fetch: lists.fetch }, null, false);
    expect(lists.requests.every((item) => item.startsWith('GET /refData/'))).toBe(true);
    expect(service.requests.filter((item) => !/refData|search/.test(item))).toEqual([]);
  });

  it('deletes the test declaration also when declaring failed', async () => {
    const service = new FakeCatena();
    service.broken = {
      at: `POST /contracts/${REFERENCE}%2F1/subcontractingRelationships`,
      answer: () => problem(403),
    };
    const rows = await qualifyCatena({ tokens, fetch: service.fetch }, data, true);
    expect(results(rows)).toMatchObject({
      'declare-subcontractor': 'failed',
      'read-back': 'not-run',
      'delete-declaration': 'passed',
    });
    expect(service.declarations).toBe(0);
  });

  it('says to look in simulation when the declaration’s answer cannot be read', async () => {
    const service = new FakeCatena();
    service.broken = { at: 'POST /declarations', answer: () => problem(503) };
    const rows = await qualifyCatena({ tokens, fetch: service.fetch }, data, true);
    expect(rows.find((row) => row.id === 'create-declaration')?.detail).toContain('it may exist');
    expect(service.requests.at(-1)).toBe('POST /declarations');
  });

  it('stops without a token, and lists every case before a run', async () => {
    const service = new FakeCatena();
    const denied = { accessToken: () => Promise.reject(new Error('no')) };
    const rows = await qualifyCatena({ tokens: denied, fetch: service.fetch }, data, true);
    expect(results(rows)).toMatchObject({
      'access-token': 'failed',
      'own-declarations': 'not-run',
    });
    expect(service.requests).toEqual([]);
    expect(new Set(emptyCatenaPack('No settings').map((row) => row.result))).toEqual(
      new Set(['not-run']),
    );
  });
});
