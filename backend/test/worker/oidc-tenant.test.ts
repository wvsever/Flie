import { SignJWT } from 'jose';
import { describe, expect, it } from 'vitest';
import {
  OauthOidcProvider,
  tenantIssuer,
  validTenantTemplate,
  type OidcFetch,
} from '../../src/worker/adapters/oidc-provider';
import { syntheticSigningKey } from '../support/synthetic-oidc';

// A synthetic multi-tenant provider shaped like Microsoft Entra ID's `common` endpoint
// (DEMO-AUTH2). Everything is invented; no network is used.
const BASE = 'https://login.example.invalid';
const CONFIGURED = `${BASE}/common/v2.0`;
const TEMPLATE = `${BASE}/{tenantid}/v2.0`;
const CLIENT_ID = 'synthetic-multi-tenant-client';
const REDIRECT = 'https://flie-demo.example.invalid/api/v1/auth/callback';
const TENANT_A = '11111111-2222-4333-8444-555555555555';
const TENANT_B = '99999999-8888-4777-8666-555555555555';

interface TokenClaims {
  readonly iss?: string;
  readonly tid?: unknown;
  readonly aud?: string;
  readonly sub?: string;
}

async function multiTenantProvider(
  options: { issuerInDiscovery?: string; tenantIssuer?: boolean } = {},
) {
  const { privateKey } = await syntheticSigningKey();
  let next: TokenClaims = {};
  let nonce = '';

  const fetcher: OidcFetch = async (url, init) => {
    const target = new URL(url);
    if (target.pathname === '/common/v2.0/.well-known/openid-configuration') {
      return Response.json({
        issuer: options.issuerInDiscovery ?? TEMPLATE,
        authorization_endpoint: `${BASE}/common/oauth2/v2.0/authorize`,
        token_endpoint: `${BASE}/common/oauth2/v2.0/token`,
        jwks_uri: `${BASE}/common/discovery/v2.0/keys`,
        response_types_supported: ['code'],
        subject_types_supported: ['pairwise'],
        id_token_signing_alg_values_supported: ['RS256'],
      });
    }
    if (target.pathname === '/common/oauth2/v2.0/token' && init.method === 'POST') {
      const tid = next.tid === undefined ? TENANT_A : next.tid;
      const payload: Record<string, unknown> = { nonce };
      if (tid !== null) payload['tid'] = tid;
      const idToken = await new SignJWT(payload)
        .setProtectedHeader({ alg: 'RS256' })
        .setIssuer(next.iss ?? `${BASE}/${typeof tid === 'string' ? tid : 'none'}/v2.0`)
        .setAudience(next.aud ?? CLIENT_ID)
        .setSubject(next.sub ?? 'synthetic-pairwise-subject')
        .setIssuedAt()
        .setExpirationTime('5m')
        .sign(privateKey);
      return Response.json({
        access_token: 'synthetic-access-token',
        token_type: 'Bearer',
        expires_in: 300,
        id_token: idToken,
      });
    }
    return new Response('not found', { status: 404 });
  };

  const provider = new OauthOidcProvider({
    issuer: CONFIGURED,
    clientId: CLIENT_ID,
    tenantIssuer: options.tenantIssuer ?? true,
    fetch: fetcher,
  });

  return {
    provider,
    /** Signs in once, with the next ID token carrying these claims. */
    async signIn(claims: TokenClaims = {}) {
      next = claims;
      const state = 'synthetic-state-value-with-enough-length-000000';
      nonce = 'synthetic-nonce-value-with-enough-length-0000000';
      const codeVerifier = 'synthetic-code-verifier-with-enough-length-00000000000';
      await provider.authorizationUrl({ redirectUri: REDIRECT, state, nonce, codeVerifier });
      const callbackUrl = new URL(REDIRECT);
      callbackUrl.searchParams.set('code', 'synthetic-code');
      callbackUrl.searchParams.set('state', state);
      return provider.completeSignIn({
        callbackUrl,
        redirectUri: REDIRECT,
        state,
        nonce,
        codeVerifier,
      });
    },
  };
}

describe('multi-tenant issuer (Microsoft Entra ID common endpoint)', () => {
  it('accepts a token whose issuer is the template with its own tenant', async () => {
    const idp = await multiTenantProvider();
    expect(await idp.signIn()).toEqual({
      issuer: `${BASE}/${TENANT_A}/v2.0`,
      subject: 'synthetic-pairwise-subject',
    });
  });

  it('keeps the same subject in two tenants apart, by issuer', async () => {
    const idp = await multiTenantProvider();
    const first = await idp.signIn({ tid: TENANT_A });
    const second = await idp.signIn({ tid: TENANT_B });
    expect(first.subject).toBe(second.subject);
    expect(first.issuer).not.toBe(second.issuer);
  });

  it('refuses an issuer of another tenant than the token names', async () => {
    const idp = await multiTenantProvider();
    await expect(idp.signIn({ tid: TENANT_A, iss: `${BASE}/${TENANT_B}/v2.0` })).rejects.toThrow();
  });

  it('refuses a token without a tenant id, or with one that is not a UUID', async () => {
    const idp = await multiTenantProvider();
    await expect(idp.signIn({ tid: null, iss: `${BASE}/${TENANT_A}/v2.0` })).rejects.toThrow();
    for (const tid of ['common', '../evil', `${TENANT_A}/x`, 42]) {
      await expect(idp.signIn({ tid, iss: `${BASE}/${TENANT_A}/v2.0` })).rejects.toThrow();
    }
  });

  it('still refuses a token for another client', async () => {
    const idp = await multiTenantProvider();
    await expect(idp.signIn({ aud: 'another-client' })).rejects.toThrow();
  });

  it('refuses a discovery document whose issuer is not a template on the same origin', async () => {
    for (const issuerInDiscovery of [
      `${BASE}/${TENANT_A}/v2.0`,
      'https://elsewhere.example.invalid/{tenantid}/v2.0',
      `${BASE}/{tenantid}/{tenantid}/v2.0`,
      'http://login.example.invalid/{tenantid}/v2.0',
    ]) {
      const idp = await multiTenantProvider({ issuerInDiscovery });
      await expect(idp.signIn()).rejects.toThrow();
    }
  });

  it('without the flag, a templated issuer fails the exact issuer check as before', async () => {
    const idp = await multiTenantProvider({ tenantIssuer: false });
    await expect(idp.signIn()).rejects.toThrow();
  });
});

describe('tenant issuer helpers', () => {
  it('fills the template only with a UUID tenant id', () => {
    expect(tenantIssuer(TEMPLATE, { tid: TENANT_A })).toBe(`${BASE}/${TENANT_A}/v2.0`);
    expect(() => tenantIssuer(TEMPLATE, {})).toThrow();
    expect(() => tenantIssuer(TEMPLATE, { tid: 'ABCDEF01-2222-4333-8444-555555555555' })).toThrow();
  });

  it('accepts one placeholder on the configured origin over https', () => {
    expect(validTenantTemplate(CONFIGURED, TEMPLATE)).toBe(true);
    expect(validTenantTemplate(CONFIGURED, `${BASE}/common/v2.0`)).toBe(false);
    expect(validTenantTemplate(CONFIGURED, 'https://other.example.invalid/{tenantid}/v2.0')).toBe(
      false,
    );
  });
});
