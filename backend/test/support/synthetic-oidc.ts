import { SignJWT, exportJWK, generateKeyPair } from 'jose';
import type { OidcProviders } from '../../src/application/identity';
import { DEFAULT_PROVIDER_ID } from '../../src/domain/sign-in-providers';
import { OauthOidcProvider, type OidcFetch } from '../../src/worker/adapters/oidc-provider';
import { webRandom } from '../../src/worker/tokens';

export const SYNTHETIC_ISSUER = 'https://id.example.invalid';
export const SYNTHETIC_CLIENT_ID = 'flie-test-client';
export const SYNTHETIC_REDIRECT = 'http://127.0.0.1:8787/api/v1/auth/callback';

let signingKey: ReturnType<typeof generateKeyPair> | undefined;

/**
 * The RSA key every synthetic provider in a test file signs with, made once per file. Making an
 * RSA key searches for large primes: tens to hundreds of milliseconds, varying from key to key,
 * and many times that on a busy machine, where tests that made a key per provider passed their
 * time limit. No test relies on two providers holding different keys: what they refuse is
 * another issuer, audience, nonce or subject, which the claims carry.
 */
export function syntheticSigningKey(): ReturnType<typeof generateKeyPair> {
  signingKey ??= generateKeyPair('RS256');
  return signingKey;
}

interface PendingCode {
  readonly nonce: string;
  readonly subject: string;
  readonly challenge: string;
}

/**
 * A synthetic OpenID provider served through the adapter's fetch seam: it signs real ID tokens
 * with a key made for the test, so the audited library validates them as it would a provider's.
 * No network is used and no identity is real.
 */
export async function syntheticProvider() {
  const base = SYNTHETIC_ISSUER;
  const { privateKey, publicKey } = await syntheticSigningKey();
  const jwk = { ...(await exportJWK(publicKey)), kid: 'test-key', alg: 'RS256', use: 'sig' };
  const codes = new Map<string, PendingCode>();
  let nextSubject = 'synthetic-subject-1';

  const fetcher: OidcFetch = async (url, init) => {
    const target = new URL(url);
    if (target.pathname === '/.well-known/openid-configuration') {
      return Response.json({
        issuer: base,
        authorization_endpoint: `${base}/authorize`,
        token_endpoint: `${base}/token`,
        jwks_uri: `${base}/jwks`,
        response_types_supported: ['code'],
        subject_types_supported: ['public'],
        id_token_signing_alg_values_supported: ['RS256'],
        code_challenge_methods_supported: ['S256'],
      });
    }
    if (target.pathname === '/jwks') return Response.json({ keys: [jwk] });
    if (target.pathname === '/token' && init.method === 'POST') {
      const body = init.body as URLSearchParams;
      const pending = codes.get(body.get('code') ?? '');
      codes.delete(body.get('code') ?? '');
      const verifier = body.get('code_verifier') ?? '';
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
      const challenge = btoa(String.fromCharCode(...new Uint8Array(digest)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
      if (
        pending === undefined ||
        challenge !== pending.challenge ||
        body.get('redirect_uri') !== SYNTHETIC_REDIRECT
      ) {
        return Response.json({ error: 'invalid_grant' }, { status: 400 });
      }
      const idToken = await new SignJWT({ nonce: pending.nonce })
        .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
        .setIssuer(base)
        .setAudience(SYNTHETIC_CLIENT_ID)
        .setSubject(pending.subject)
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
    issuer: base,
    clientId: SYNTHETIC_CLIENT_ID,
    fetch: fetcher,
  });
  return {
    providers: ((id) => (id === DEFAULT_PROVIDER_ID ? provider : null)) satisfies OidcProviders,
    setSubject(subject: string) {
      nextSubject = subject;
    },
    /** Plays the person approving sign-in at the provider; returns the callback URL. */
    approve(authorizationUrl: URL): URL {
      const code = webRandom.token();
      codes.set(code, {
        nonce: authorizationUrl.searchParams.get('nonce') ?? '',
        subject: nextSubject,
        challenge: authorizationUrl.searchParams.get('code_challenge') ?? '',
      });
      const callback = new URL(SYNTHETIC_REDIRECT);
      callback.searchParams.set('code', code);
      callback.searchParams.set('state', authorizationUrl.searchParams.get('state') ?? '');
      callback.searchParams.set('iss', base);
      return callback;
    },
  };
}
