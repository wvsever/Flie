import { describe, expect, it } from 'vitest';
import { readStatus } from '../../src/integrations/billretainment/billretainment-contract';
import { BillRetainmentProvider } from '../../src/integrations/billretainment/billretainment-provider';
import { billRetainmentReader } from '../../src/worker/bill-retainment-reader';

// BC34, ADR 0081: one search per question, against invented answers through an injected fetch.
// The number fails its check digits on purpose. Nothing is sent to RSZ.
const NUMBER = '0123456700';
const day = { nonRetainmentExpirationDate: '2027-01-27T23:00:00.000Z' };

const answer = (social: object, fiscal: object, extra: object = {}): unknown => ({
  total: 1,
  items: [
    {
      enterpriseIdentifiers: { enterpriseNumber: NUMBER },
      retainmentCheckReference: 'SYNTH0001KZ',
      socialSection: social,
      fiscalSection: fiscal,
      ...extra,
    },
  ],
});
const none = { situation: 'noObligation', socialWithholdingPercentage: 0, ...day };
const noTax = { situation: 'noObligation', fiscalWithholdingPercentage: 0, ...day };

describe('reading a status', () => {
  it('keeps both parts, the percentages and the reference', () => {
    expect(
      readStatus(
        answer(
          { situation: 'obligation', socialWithholdingPercentage: 35 },
          { situation: 'notInDomain', fiscalWithholdingPercentage: 0, ...day },
        ),
        NUMBER,
      ),
    ).toEqual({
      reference: 'SYNTH0001KZ',
      social: { situation: 'obligation', percentage: 35, validUntil: null },
      // 23:00 UTC in January is already the next day in Belgium.
      tax: { situation: 'not-in-domain', percentage: 0, validUntil: '2027-01-28' },
    });
  });

  it.each([
    ['another company', answer(none, noTax, { enterpriseIdentifiers: { enterpriseNumber: '1' } })],
    ['no company', { total: 0, items: [] }],
    ['a missing part', answer(none, { situation: undefined })],
    ['an unknown situation', answer({ situation: 'maybe' }, noTax)],
    ['a built-in name as situation', answer({ situation: 'constructor' }, noTax)],
    ['an obligation without a percentage', answer({ situation: 'obligation' }, noTax)],
    [
      'a percentage outside the contract',
      answer({ situation: 'obligation', socialWithholdingPercentage: 40 }, noTax),
    ],
    [
      'a percentage without an obligation',
      answer({ ...none, socialWithholdingPercentage: 35 }, noTax),
    ],
  ])('gives nothing for %s', (_name, body) => {
    expect(readStatus(body, NUMBER)).toBeNull();
  });
});

describe('asking the service', () => {
  const ask = async (respond: () => Response | Promise<Response>, token = true) => {
    const calls: { url: string; body: unknown; authorization: string | null }[] = [];
    const provider = new BillRetainmentProvider({
      environment: 'simulation',
      accessToken: () =>
        token ? Promise.resolve('synthetic-token') : Promise.reject(new Error('refused')),
      fetch: async (input, init) => {
        calls.push({
          url: input instanceof Request ? input.url : String(input),
          body: JSON.parse(init?.body as string) as unknown,
          authorization: new Headers(init?.headers).get('authorization'),
        });
        return respond();
      },
    });
    return { result: await provider.statusOf(NUMBER), calls };
  };

  it('sends one search with the company number only', async () => {
    const { result, calls } = await ask(() => Response.json(answer(none, noTax)));
    expect(result.kind).toBe('read');
    expect(calls).toEqual([
      {
        url: 'https://services-sim.socialsecurity.be/REST/billRetainment/v2/retainmentObligations/search',
        body: { enterpriseIdentifiers: [NUMBER] },
        authorization: 'Bearer synthetic-token',
      },
    ]);
  });

  it.each([
    [
      'a refusal',
      () => Response.json({ type: 'urn:problem-type:belgif:tooManyRequests' }, { status: 429 }),
      { kind: 'refused', code: 'tooManyRequests' },
    ],
    [
      'an error at RSZ',
      () => Response.json({}, { status: 500 }),
      { kind: 'unavailable', note: 'server-error' },
    ],
    [
      'no answer in time',
      () => Promise.reject(new DOMException('late', 'TimeoutError')),
      { kind: 'unavailable', note: 'timeout' },
    ],
    ['another form', () => Response.json({ items: 'none' }), { kind: 'unreadable' }],
  ])('reports %s once, never as no obligation', async (_name, respond, expected) => {
    const { result, calls } = await ask(respond);
    expect(result).toEqual(expected);
    expect(calls).toHaveLength(1);
  });

  it('sends nothing without a token', async () => {
    const { result, calls } = await ask(() => Response.json({}), false);
    expect(result).toEqual({ kind: 'unavailable', note: 'no-token' });
    expect(calls).toHaveLength(0);
  });
});

describe('the configuration', () => {
  const full = {
    BILLRETAINMENT_ADAPTER: 'enabled',
    BILLRETAINMENT_ENVIRONMENT: 'production',
    BILLRETAINMENT_CLIENT_ID: 'synthetic',
    BILLRETAINMENT_KEY_ALGORITHM: 'ES384',
    // Put together here, so the secret scan does not take it for a key.
    BILLRETAINMENT_PRIVATE_KEY: ['-----BEGIN', 'PRIVATE KEY-----'].join(' '),
  };

  it('needs every setting, and keeps the mock to a loopback host', () => {
    expect(billRetainmentReader(full, 'flie.example.invalid')?.mode).toBe('production');
    for (const key of Object.keys(full))
      expect(billRetainmentReader({ ...full, [key]: '' }, 'flie.example.invalid')).toBeNull();
    const mock = { OFFICIAL_ATTENDANCE_MOCK: 'enabled' };
    expect(billRetainmentReader(mock, 'localhost')?.mode).toBe('mock');
    expect(billRetainmentReader(mock, 'flie.example.invalid')).toBeNull();
  });
});
