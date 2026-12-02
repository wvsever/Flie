import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PROVIDER_ID,
  MAX_SIGN_IN_PROVIDERS,
  parseSignInProviders,
  providerBrand,
  readSignInProviders,
} from '../../src/domain/sign-in-providers';

const first = {
  id: 'first',
  name: 'First ID',
  issuer: 'https://first.example.invalid',
  clientId: 'a',
};
const second = {
  id: 'second',
  name: 'Second ID',
  issuer: 'https://second.example.invalid',
  clientId: 'b',
};

describe('sign-in provider configuration', () => {
  it('offers nothing when nothing is configured', () => {
    expect(parseSignInProviders({})).toEqual([]);
    expect(parseSignInProviders({ issuer: 'https://id.example.invalid', clientId: ' ' })).toEqual(
      [],
    );
  });

  it('reads one unnamed provider from the single variables', () => {
    expect(
      parseSignInProviders({
        issuer: 'https://id.example.invalid',
        clientId: 'flie',
        clientSecret: 'synthetic',
      }),
    ).toEqual([
      {
        id: DEFAULT_PROVIDER_ID,
        name: null,
        issuer: 'https://id.example.invalid',
        clientId: 'flie',
        clientSecret: 'synthetic',
      },
    ]);
  });

  it('reads a list in order and attaches each secret by id', () => {
    const providers = parseSignInProviders({
      providersJson: JSON.stringify([first, second]),
      secretsJson: JSON.stringify({ second: 'synthetic' }),
    });
    expect(providers).toEqual([
      { ...first, clientSecret: undefined },
      { ...second, clientSecret: 'synthetic' },
    ]);
  });

  it('lets the list replace the single variables', () => {
    const providers = parseSignInProviders({
      providersJson: JSON.stringify([first]),
      issuer: 'https://id.example.invalid',
      clientId: 'flie',
    });
    expect(providers.map((provider) => provider.id)).toEqual(['first']);
  });

  it.each([
    ['text that is not JSON', 'not json'],
    ['an object instead of a list', JSON.stringify(first)],
    ['an empty list', '[]'],
    ['a missing name', JSON.stringify([{ ...first, name: '' }])],
    ['an id with capitals or spaces', JSON.stringify([{ ...first, id: 'First ID' }])],
    [
      'an issuer without https',
      JSON.stringify([{ ...first, issuer: 'http://first.example.invalid' }]),
    ],
    ['a missing client id', JSON.stringify([{ ...first, clientId: '' }])],
    ['a repeated id', JSON.stringify([first, { ...second, id: 'first' }])],
    ['a repeated issuer', JSON.stringify([first, { ...second, issuer: first.issuer }])],
    [
      'too many providers',
      JSON.stringify(
        Array.from({ length: MAX_SIGN_IN_PROVIDERS + 1 }, (_, index) => ({
          ...first,
          id: `p${index}`,
          issuer: `https://p${index}.example.invalid`,
        })),
      ),
    ],
  ])('offers no provider at all for %s', (_name, providersJson) => {
    expect(parseSignInProviders({ providersJson })).toEqual([]);
  });

  it('offers no provider when the secrets cannot be read', () => {
    for (const secretsJson of ['not json', '[]', '{"first":1}']) {
      expect(parseSignInProviders({ providersJson: JSON.stringify([first]), secretsJson })).toEqual(
        [],
      );
    }
  });

  it('marks a multi-tenant provider only when the list says so, as a boolean', () => {
    const tenant = { ...second, issuer: 'https://login.example.invalid/common/v2.0' };
    expect(
      parseSignInProviders({
        providersJson: JSON.stringify([first, { ...tenant, tenantIssuer: true }]),
      }),
    ).toEqual([
      { ...first, clientSecret: undefined },
      { ...tenant, clientSecret: undefined, tenantIssuer: true },
    ]);
    expect(
      parseSignInProviders({ providersJson: JSON.stringify([{ ...tenant, tenantIssuer: false }]) }),
    ).toEqual([{ ...tenant, clientSecret: undefined }]);
    expect(
      parseSignInProviders({ providersJson: JSON.stringify([{ ...tenant, tenantIssuer: 'yes' }]) }),
    ).toEqual([]);
  });

  it('recognises a brand only from the Google or Microsoft https issuer', () => {
    expect(providerBrand('https://accounts.google.com')).toBe('google');
    expect(providerBrand('https://login.microsoftonline.com/common/v2.0')).toBe('microsoft');
    expect(
      providerBrand('https://login.microsoftonline.com/11111111-2222-4333-8444-555555555555/v2.0'),
    ).toBe('microsoft');
    for (const issuer of [
      'http://accounts.google.com',
      'https://accounts.google.com.example.invalid',
      'https://accounts.google.com/evil',
      'https://login.microsoftonline.com.example.invalid/common/v2.0',
      'https://id.example.invalid',
      'not a url',
    ])
      expect(providerBrand(issuer)).toBeNull();
  });
});

describe('why sign-in provider configuration offers nothing', () => {
  const providersJson = JSON.stringify([first, second]);

  it('names a secrets setting that is not JSON, such as one typed with curly quotes', () => {
    const reading = readSignInProviders({
      providersJson,
      secretsJson: '{\u201cfirst\u201d:\u201csynthetic-secret\u201d}',
    });
    expect(reading).toEqual({ providers: [], problem: 'secrets-not-json', unmatchedSecretIds: [] });
  });

  it('names secrets that are not an object of strings', () => {
    expect(readSignInProviders({ providersJson, secretsJson: '"synthetic"' }).problem).toBe(
      'secrets-not-object',
    );
    expect(readSignInProviders({ providersJson, secretsJson: '{"first":1}' }).problem).toBe(
      'secret-not-string',
    );
  });

  it('names the list entry and rule that failed', () => {
    const reading = readSignInProviders({
      providersJson: JSON.stringify([
        first,
        { ...second, issuer: 'http://second.example.invalid' },
      ]),
    });
    expect(reading).toMatchObject({ providers: [], problem: 'provider-issuer', entry: 1 });
    expect(readSignInProviders({ providersJson: '{' }).problem).toBe('providers-not-json');
    expect(readSignInProviders({ providersJson: '{}' }).problem).toBe('providers-not-list');
    expect(readSignInProviders({ providersJson: '[]' }).problem).toBe('providers-count');
  });

  it('lists secret keys that match no provider, such as a capitalised id', () => {
    const reading = readSignInProviders({
      providersJson,
      secretsJson: JSON.stringify({ First: 'synthetic-secret', second: 'synthetic-secret' }),
    });
    expect(reading.problem).toBeNull();
    expect(reading.unmatchedSecretIds).toEqual(['First']);
    expect(reading.providers.map((provider) => provider.clientSecret)).toEqual([
      undefined,
      'synthetic-secret',
    ]);
  });

  it('reports no problem when nothing is configured', () => {
    expect(readSignInProviders({})).toEqual({
      providers: [],
      problem: null,
      unmatchedSecretIds: [],
    });
  });
});

describe('an email-code provider', () => {
  it('keeps the email-code kind and refuses any other kind', () => {
    const code = { ...first, kind: 'email-code' };
    expect(parseSignInProviders({ providersJson: JSON.stringify([code]) })).toEqual([
      { ...first, clientSecret: undefined, kind: 'email-code' },
    ]);
    expect(
      readSignInProviders({ providersJson: JSON.stringify([first, { ...second, kind: 'sms' }]) }),
    ).toMatchObject({ providers: [], problem: 'provider-kind', entry: 1 });
  });
});
