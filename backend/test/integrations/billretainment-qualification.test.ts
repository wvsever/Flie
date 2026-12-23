import { describe, expect, it } from 'vitest';
import {
  emptyRetainmentPack,
  parseTestCompanies,
  qualifyRetainment,
  retainmentEvidencePack,
} from '../../src/integrations/billretainment/billretainment-qualification';

// BC34: the qualification run against an invented simulation. Nothing is sent to RSZ, and the
// company numbers fail their check digits on purpose.

const TOKEN = 'synthetic-access-token';
const DATA = {
  testDataFromRsz: true,
  companies: [
    { scenario: 1, companyNumber: '0123456700', socialPercentage: 35, tax: 'obligation' },
    { scenario: 2, companyNumber: '1123456700', socialPercentage: 0, tax: 'not-in-domain' },
  ],
};
const tokens = { accessToken: () => Promise.resolve(TOKEN) };

class FakeSimulation {
  readonly requests: { readonly url: string; readonly number: string }[] = [];
  /** How a number without its leading zero is met. */
  short: 'refused' | 'zero-added' | 'lost' = 'refused';
  social = 35;

  readonly fetch: typeof fetch = (input, init) => {
    const url = input instanceof Request ? input.url : String(input);
    const body = JSON.parse(init?.body as string) as { enterpriseIdentifiers: [string] };
    const number = body.enterpriseIdentifiers[0];
    this.requests.push({ url, number });
    if (new Headers(init?.headers).get('authorization') !== `Bearer ${TOKEN}`)
      return this.json(401, { type: 'urn:problem-type:belgif:invalidAccessToken' });
    if (number.length < 10) {
      if (this.short === 'lost') return Promise.reject(new TypeError('network'));
      if (this.short === 'refused')
        return this.json(400, {
          type: 'urn:problem-type:belgif:badRequest',
          detail: `Sentence with ${number}`,
        });
    }
    const obliged = number.endsWith('123456700') && !number.startsWith('1123');
    return this.json(200, {
      total: 1,
      items: [
        {
          enterpriseIdentifiers: { enterpriseNumber: number.padStart(10, '0') },
          retainmentCheckReference: 'SYNTHSECRET1',
          socialSection: obliged
            ? { situation: 'obligation', socialWithholdingPercentage: this.social }
            : { situation: 'noObligation', socialWithholdingPercentage: 0 },
          fiscalSection: obliged
            ? { situation: 'obligation', fiscalWithholdingPercentage: 15 }
            : { situation: 'notInDomain', fiscalWithholdingPercentage: 0 },
        },
      ],
    });
  };

  private json(status: number, body: unknown): Promise<Response> {
    return Promise.resolve(Response.json(body, { status }));
  }
}

const results = (rows: readonly { id: string; result: string }[]): Record<string, string> =>
  Object.fromEntries(rows.map((row) => [row.id, row.result]));

describe('the test data file', () => {
  it('is read in the documented form', () => {
    expect(parseTestCompanies(DATA)).toEqual(DATA.companies);
  });

  const [first, second] = DATA.companies;
  it.each([
    ['without the statement', { ...DATA, testDataFromRsz: undefined }],
    ['without companies', { ...DATA, companies: [] }],
    ['with too many', { ...DATA, companies: Array.from({ length: 51 }, () => first) }],
    ['with a scenario twice', { ...DATA, companies: [first, { ...second, scenario: 1 }] }],
    ['with a short number', { ...DATA, companies: [{ ...first, companyNumber: '123456700' }] }],
    ['with another percentage', { ...DATA, companies: [{ ...first, socialPercentage: 40 }] }],
    ['with one bad row', { ...DATA, companies: [first, { ...second, tax: 'maybe' }] }],
  ])('is refused %s', (_name, value) => {
    expect(parseTestCompanies(value)).toBeNull();
  });
});

describe('the run', () => {
  const companies = parseTestCompanies(DATA);

  it('searches each company once, in simulation only', async () => {
    const service = new FakeSimulation();
    const rows = await qualifyRetainment({ tokens, fetch: service.fetch }, companies);
    expect(results(rows)).toEqual({
      'refused-invalid-token': 'passed',
      'access-token': 'passed',
      'scenario-1': 'passed',
      'scenario-2': 'passed',
      'without-leading-zero': 'passed',
      'payment-preparations': 'not-run',
    });
    expect(service.requests.map((item) => item.number)).toEqual([
      '0123456700',
      '0123456700',
      '1123456700',
      '123456700',
    ]);
    expect(new Set(service.requests.map((item) => item.url))).toEqual(
      new Set([
        'https://services-sim.socialsecurity.be/REST/billRetainment/v2/retainmentObligations/search',
      ]),
    );
  });

  it('fails a scenario with another status and goes on', async () => {
    const service = new FakeSimulation();
    service.social = 50;
    const rows = await qualifyRetainment({ tokens, fetch: service.fetch }, companies);
    expect(results(rows)).toMatchObject({ 'scenario-1': 'failed', 'scenario-2': 'passed' });
    expect(rows.find((row) => row.id === 'scenario-1')?.detail).toBe(
      'Social obligation 50%; tax obligation 15%',
    );
  });

  it.each([
    ['refused', 'passed', 'Refused: badRequest'],
    ['zero-added', 'passed', 'Accepted, but answered in another form or with the zero added'],
    ['lost', 'failed', 'No answer: transport-error'],
  ] as const)('records a number without its zero: %s', async (short, result, detail) => {
    const service = new FakeSimulation();
    service.short = short;
    const rows = await qualifyRetainment({ tokens, fetch: service.fetch }, companies);
    expect(rows.find((row) => row.id === 'without-leading-zero')).toMatchObject({ result, detail });
  });

  it('searches nothing without companies or without a token', async () => {
    const service = new FakeSimulation();
    expect(results(await qualifyRetainment({ tokens, fetch: service.fetch }, null))).toMatchObject({
      'access-token': 'passed',
      scenarios: 'not-run',
    });
    const refused = { accessToken: () => Promise.reject(new Error('synthetic')) };
    expect(
      results(await qualifyRetainment({ tokens: refused, fetch: service.fetch }, companies)),
    ).toEqual({
      'refused-invalid-token': 'not-run',
      'access-token': 'failed',
      scenarios: 'not-run',
      'without-leading-zero': 'not-run',
      'payment-preparations': 'not-run',
    });
    expect(service.requests).toEqual([]);
  });

  it('writes a pack without a company, reference, token or sentence', async () => {
    const service = new FakeSimulation();
    const rows = await qualifyRetainment({ tokens, fetch: service.fetch }, companies);
    const pack = retainmentEvidencePack(rows, { day: '2026-12-23', release: 'abc' });
    expect(pack).toContain('5 passed, 0 failed, 1 not run');
    for (const secret of ['123456700', 'SYNTHSECRET1', TOKEN, 'Sentence'])
      expect(pack).not.toContain(secret);
  });

  it('lists every case as not run before anything ran', () => {
    expect(emptyRetainmentPack('No access').every((row) => row.result === 'not-run')).toBe(true);
  });
});
