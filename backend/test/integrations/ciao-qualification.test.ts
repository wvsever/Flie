import { describe, expect, it } from 'vitest';
import {
  CASES,
  emptyPack,
  evidencePack,
  followUp,
  parseQualificationInput,
  qualify,
  type CaseOutcome,
} from '../../src/integrations/ciao/ciao-qualification';

// BC33: the qualification run against an invented simulation. Nothing is sent to RSZ.

const DATA = {
  testDataFromRsz: true,
  nationalNumber: '12345678901',
  enterpriseNumber: '0123456700',
  declarationReference: '1Y1SYNTHETXC0',
  latitude: 51.05,
  longitude: 3.72,
  address: { postCode: '9999', municipalityName: 'Exampletown', streetName: 'Harbour Lane' },
};
const TOKEN = 'synthetic-access-token';

interface Item {
  readonly registrationDate: string;
  readonly customReference: string;
  readonly type: string;
}

/** An invented service that behaves as the contract says, and can lose or refuse registrations. */
class FakeSimulation {
  readonly requests: { readonly url: string; readonly method: string }[] = [];
  readonly stored = new Map<string, Item>();
  /** Called for each registration in turn; "lost" stores nothing and never answers. */
  behaviour: (index: number) => 'normal' | 'lost' | 'lost-after-storing' = () => 'normal';
  remarks: unknown[] = [{ code: 'CIAO25', labels: { nl: 'Sam Synthetic 12345678901' } }];
  private registrations = 0;

  readonly fetch: typeof fetch = (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    const method = init?.method ?? 'GET';
    this.requests.push({ url, method });
    const bearer = new Headers(init?.headers).get('authorization');
    if (bearer === null) return this.problem(401, 'noAccessToken');
    if (bearer !== `Bearer ${TOKEN}`) return this.problem(401, 'invalidAccessToken');
    if (url.includes('/registerInBulk')) return this.register(init?.body as string);
    if (url.includes('/search')) return this.search(init?.body as string);
    if (/\/refData\/[a-z]+$/.test(url))
      return this.json(200, { items: [{ code: 'A1', labels: {} }, { code: 'B2' }] });
    if (url.includes('/refData/')) return this.json(200, { code: 'A1' });
    return this.json(200, { validity: 'pending', ssin: '12345678901', remarks: this.remarks });
  };

  sent(): number {
    return this.registrations;
  }

  private json(status: number, body: unknown): Promise<Response> {
    return Promise.resolve(Response.json(body, { status }));
  }

  private problem(status: number, code: string): Promise<Response> {
    return this.json(status, { type: `urn:problem-type:belgif:${code}`, status });
  }

  private register(body: string): Promise<Response> {
    this.registrations += 1;
    const item = (JSON.parse(body) as { items: [Item] }).items[0];
    const behaviour = this.behaviour(this.registrations);
    if (behaviour === 'lost') return Promise.reject(new TypeError('network'));
    if (Date.now() - Date.parse(item.registrationDate) > 10 * 60_000)
      return this.json(201, {
        items: [
          {
            notCreatedPresenceRegistration: {
              presenceRegistrationSubmitted: item,
              errorList: [{ errorCode: 'error.presence-registration.creation.date' }],
            },
          },
        ],
      });
    const id = String(777000 + this.registrations);
    this.stored.set(id, item);
    if (behaviour === 'lost-after-storing') return Promise.reject(new TypeError('network'));
    return this.json(201, {
      items: [{ createdPresenceRegistration: { ...item, id: Number(id) } }],
    });
  }

  private search(body: string): Promise<Response> {
    const wanted = (JSON.parse(body) as { criteria: { customReference: string } }).criteria
      .customReference;
    const items = [...this.stored]
      .filter(([, item]) => item.customReference === wanted)
      .map(([id, item]) => ({ ...item, id: Number(id) }));
    return this.json(200, { items });
  }
}

const deps = (
  fake: FakeSimulation,
  token: () => Promise<string> = () => Promise.resolve(TOKEN),
) => ({
  tokens: { accessToken: token },
  fetch: fake.fetch,
  timeoutMs: 50,
});
const resultOf = (outcomes: readonly CaseOutcome[], id: string) =>
  outcomes.find((item) => item.id === id);
const input = () => {
  const parsed = parseQualificationInput(DATA);
  if (parsed === null) throw new Error('fixture');
  return parsed;
};

describe('a qualification run', () => {
  it('without sending only reads, and says why the rest was not run', async () => {
    const fake = new FakeSimulation();
    const run = await qualify(deps(fake), input(), false);
    expect(fake.requests.every((request) => request.method === 'GET')).toBe(true);
    for (const item of CASES.filter((entry) => entry.sends))
      expect(resultOf(run.outcomes, item.id)?.result, item.id).toBe('not-run');
    expect(resultOf(run.outcomes, 'reference-activities')).toMatchObject({
      result: 'passed',
      detail: '2 codes: A1, B2',
    });
    expect(resultOf(run.outcomes, 'refused-without-token')?.result).toBe('passed');
    expect(resultOf(run.outcomes, 'refused-invalid-token')?.result).toBe('passed');
  });

  it('exercises every operation once in simulation and nowhere else', async () => {
    const fake = new FakeSimulation();
    const run = await qualify(deps(fake), input(), true);
    const notPassed = run.outcomes.filter((item) => item.result !== 'passed');
    expect(notPassed.map((item) => [item.id, item.result])).toEqual([
      ['later-remarks', 'not-run'],
      ['cancel-or-correct', 'not-run'],
    ]);
    // Too old, arrival, departure, and an arrival and departure by address.
    expect(fake.sent()).toBe(5);
    expect(run.registrationIds).toHaveLength(4);
    expect(
      fake.requests.every((request) =>
        request.url.startsWith('https://services-sim.socialsecurity.be/'),
      ),
    ).toBe(true);
  });

  it('stops when the arrival gets no answer, and sends it only once', async () => {
    const fake = new FakeSimulation();
    fake.behaviour = (index) => (index === 2 ? 'lost' : 'normal');
    const run = await qualify(deps(fake), input(), true);
    expect(resultOf(run.outcomes, 'arrival')).toMatchObject({
      result: 'failed',
      detail: 'Outcome unknown (no-answer); not sent again',
    });
    expect(resultOf(run.outcomes, 'lost-answer')).toMatchObject({
      result: 'not-run',
      detail: 'The arrival was not received',
    });
    expect(fake.sent()).toBe(2);
  });

  it('finds a departure whose answer was really lost, without sending it again', async () => {
    const fake = new FakeSimulation();
    fake.behaviour = (index) => (index === 3 ? 'lost-after-storing' : 'normal');
    const run = await qualify(deps(fake), input(), true);
    expect(resultOf(run.outcomes, 'lost-answer')?.result).toBe('passed');
    expect(fake.sent()).toBe(5);
  });

  it('fails a departure that the search cannot find', async () => {
    const fake = new FakeSimulation();
    fake.behaviour = (index) => (index === 3 ? 'lost' : 'normal');
    const run = await qualify(deps(fake), input(), true);
    expect(resultOf(run.outcomes, 'lost-answer')?.result).toBe('failed');
  });

  it('stops without an access token, and without test data', async () => {
    const fake = new FakeSimulation();
    const run = await qualify(
      deps(fake, () => Promise.reject(new Error('refused'))),
      input(),
      true,
    );
    expect(resultOf(run.outcomes, 'access-token')?.result).toBe('failed');
    expect(resultOf(run.outcomes, 'arrival')?.detail).toBe('No access token');
    const without = await qualify(deps(fake), null, true);
    expect(resultOf(without.outcomes, 'arrival')?.result).toBe('not-run');
    expect(fake.sent()).toBe(0);
  });

  it('reads earlier registrations again on a later day', async () => {
    const fake = new FakeSimulation();
    expect(await followUp(deps(fake), ['777002'])).toMatchObject({
      id: 'later-remarks',
      result: 'passed',
      detail: '1: Validity pending; remarks: CIAO25',
    });
    expect((await followUp(deps(fake), ['../search'])).result).toBe('not-run');
  });
});

describe('the evidence pack', () => {
  it('holds no person, company, declaration, id or token', async () => {
    const fake = new FakeSimulation();
    const run = await qualify(deps(fake), input(), true);
    const pack = evidencePack(run.outcomes, { day: '2026-12-23', release: 'abc' });
    for (const secret of [
      DATA.nationalNumber,
      DATA.enterpriseNumber,
      DATA.declarationReference,
      DATA.address.streetName,
      'Synthetic',
      TOKEN,
      ...run.registrationIds,
    ])
      expect(pack).not.toContain(secret);
    expect(pack).toContain('| arrival |');
    expect(pack).toContain('not an approval by RSZ');
  });

  it('keeps a pipe or a backslash inside its table cell', () => {
    const [first] = emptyPack(String.raw`a\|b`);
    if (first === undefined) throw new Error('no case');
    expect(evidencePack([first], { day: '2026-12-23', release: 'abc' })).toContain(
      String.raw`| a\\\|b |`,
    );
  });

  it('lists every case as not run, with a reason, when nothing ran', () => {
    const pack = emptyPack('No credentials configured');
    expect(pack).toHaveLength(CASES.length);
    expect(pack.every((item) => item.result === 'not-run' && item.detail !== '')).toBe(true);
    expect(evidencePack(pack, { day: '2026-12-23', release: 'abc' })).toContain(
      `0 passed, 0 failed, ${String(CASES.length)} not run`,
    );
  });
});

describe('the test data file', () => {
  it('needs the statement that RSZ gave it, and every field in its form', () => {
    expect(parseQualificationInput(DATA)?.address?.postCode).toBe('9999');
    expect(parseQualificationInput({ ...DATA, address: undefined })?.address).toBeNull();
    for (const wrong of [
      { testDataFromRsz: undefined },
      { nationalNumber: 12345678901 },
      { latitude: '51.05' },
      { address: { postCode: '9999' } },
    ])
      expect(parseQualificationInput({ ...DATA, ...wrong })).toBeNull();
    expect(parseQualificationInput(null)).toBeNull();
  });
});
