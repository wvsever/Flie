import { env } from 'cloudflare:workers';
import { SignJWT, exportJWK } from 'jose';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  beginOidcSignIn,
  completeOidcSignIn,
  createInvitation,
  type IdentityDeps,
  type OidcProviders,
} from '../../src/application/identity';
import {
  authenticateReviewer,
  completeReviewerSignIn,
  type ReviewerDeps,
} from '../../src/application/demo-reviewers';
import { DEFAULT_PROVIDER_ID } from '../../src/domain/sign-in-providers';
import { D1ReviewerStore } from '../../src/worker/adapters/d1-reviewer-store';
import { D1IdentityStore } from '../../src/worker/adapters/d1-identity-store';
import { OauthOidcProvider, type OidcFetch } from '../../src/worker/adapters/oidc-provider';
import { sha256Hex, webRandom } from '../../src/worker/tokens';
import { DEMO, resetDatabase } from '../support/api';
import { syntheticSigningKey } from '../support/synthetic-oidc';

const ISSUER = 'https://id.example.invalid';
const CLIENT_ID = 'flie-test-client';
const REDIRECT = 'http://127.0.0.1:8787/api/v1/auth/callback';

interface PendingCode {
  readonly nonce: string;
  readonly subject: string;
  readonly challenge: string;
}

/** A synthetic OpenID provider served through the adapter's fetch seam. No network is used. */
async function syntheticProvider(
  options: { audience?: string; issuer?: string; nonceOverride?: string; base?: string } = {},
) {
  const base = options.base ?? ISSUER;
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
        body.get('redirect_uri') !== REDIRECT
      ) {
        return Response.json({ error: 'invalid_grant' }, { status: 400 });
      }
      const idToken = await new SignJWT({ nonce: options.nonceOverride ?? pending.nonce })
        .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
        .setIssuer(options.issuer ?? base)
        .setAudience(options.audience ?? CLIENT_ID)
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

  const provider = new OauthOidcProvider({ issuer: base, clientId: CLIENT_ID, fetch: fetcher });
  return {
    provider,
    /** The installation offers this provider alone, under the default id. */
    providers: ((id) => (id === DEFAULT_PROVIDER_ID ? provider : null)) satisfies OidcProviders,
    setSubject(subject: string) {
      nextSubject = subject;
    },
    /** Plays the user approving sign-in at the provider; returns the callback URL. */
    approve(authorizationUrl: URL): URL {
      const code = webRandom.token();
      codes.set(code, {
        nonce: authorizationUrl.searchParams.get('nonce') ?? '',
        subject: nextSubject,
        challenge: authorizationUrl.searchParams.get('code_challenge') ?? '',
      });
      const callback = new URL(REDIRECT);
      callback.searchParams.set('code', code);
      callback.searchParams.set('state', authorizationUrl.searchParams.get('state') ?? '');
      callback.searchParams.set('iss', base);
      return callback;
    },
  };
}

function deps(now = new Date().toISOString()): IdentityDeps {
  return {
    store: new D1IdentityStore(env.DB),
    clock: { now: () => now },
    random: webRandom,
    hash: sha256Hex,
  };
}

function adminActor() {
  return {
    userId: DEMO.admin,
    displayName: 'Alex Admin (demo)',
    role: 'admin' as const,
    sessionHash: 'test',
  };
}

async function invite(role: 'employee' | 'supervisor' | 'admin' = 'employee'): Promise<string> {
  const result = await createInvitation(deps(), adminActor(), {
    displayName: 'Casey New (demo)',
    role,
  });
  if (!result.ok) throw new Error('invite failed');
  return result.value.token;
}

beforeEach(resetDatabase);

describe('OIDC sign-in', () => {
  it('builds an authorization request with PKCE S256, state and nonce', async () => {
    const idp = await syntheticProvider();
    const begin = await beginOidcSignIn(deps(), idp.providers, DEFAULT_PROVIDER_ID, REDIRECT, null);
    expect(begin.ok).toBe(true);
    if (!begin.ok) return;
    const params = begin.value.searchParams;
    expect(begin.value.origin + begin.value.pathname).toBe(`${ISSUER}/authorize`);
    expect(params.get('response_type')).toBe('code');
    expect(params.get('scope')).toBe('openid');
    expect(params.get('code_challenge_method')).toBe('S256');
    expect(params.get('code_challenge')).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(params.get('state')).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(params.get('nonce')).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(params.get('redirect_uri')).toBe(REDIRECT);
  });

  it('accepts an invitation, binds the identity and issues a session', async () => {
    const idp = await syntheticProvider();
    const token = await invite('supervisor');
    const begin = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      REDIRECT,
      token,
    );
    if (!begin.ok) throw new Error('begin failed');
    const result = await completeOidcSignIn(
      deps(),
      idp.providers,
      idp.approve(begin.value),
      REDIRECT,
    );
    expect(result.ok).toBe(true);

    const member = await env.DB.prepare(
      "SELECT role, status, oidc_issuer, oidc_subject FROM users WHERE display_name = 'Casey New (demo)'",
    ).first();
    expect(member).toEqual({
      role: 'supervisor',
      status: 'active',
      oidc_issuer: ISSUER,
      oidc_subject: 'synthetic-subject-1',
    });
    const invitation = await env.DB.prepare('SELECT state FROM invitations').first<{
      state: string;
    }>();
    expect(invitation?.state).toBe('accepted');
  });

  it('signs a returning member in without an invitation', async () => {
    const idp = await syntheticProvider();
    const first = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      REDIRECT,
      await invite(),
    );
    if (!first.ok) throw new Error('begin failed');
    expect(
      (await completeOidcSignIn(deps(), idp.providers, idp.approve(first.value), REDIRECT)).ok,
    ).toBe(true);

    const again = await beginOidcSignIn(deps(), idp.providers, DEFAULT_PROVIDER_ID, REDIRECT, null);
    if (!again.ok) throw new Error('begin failed');
    expect(
      (await completeOidcSignIn(deps(), idp.providers, idp.approve(again.value), REDIRECT)).ok,
    ).toBe(true);
    const count = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM users WHERE oidc_subject = 'synthetic-subject-1'",
    ).first<{ n: number }>();
    expect(count?.n).toBe(1);
  });

  it('refuses an unknown identity without an invitation', async () => {
    const idp = await syntheticProvider();
    const begin = await beginOidcSignIn(deps(), idp.providers, DEFAULT_PROVIDER_ID, REDIRECT, null);
    if (!begin.ok) throw new Error('begin failed');
    const result = await completeOidcSignIn(
      deps(),
      idp.providers,
      idp.approve(begin.value),
      REDIRECT,
    );
    expect(result).toEqual({ ok: false, failure: { kind: 'forbidden' } });
  });

  it('refuses a deactivated member at the identity provider callback', async () => {
    const idp = await syntheticProvider();
    await env.DB.prepare("UPDATE users SET oidc_issuer = ?, oidc_subject = 'former' WHERE id = ?")
      .bind(ISSUER, DEMO.deactivated)
      .run();
    idp.setSubject('former');
    const begin = await beginOidcSignIn(deps(), idp.providers, DEFAULT_PROVIDER_ID, REDIRECT, null);
    if (!begin.ok) throw new Error('begin failed');
    const result = await completeOidcSignIn(
      deps(),
      idp.providers,
      idp.approve(begin.value),
      REDIRECT,
    );
    expect(result).toEqual({ ok: false, failure: { kind: 'forbidden' } });
  });

  it('uses each state value only once', async () => {
    const idp = await syntheticProvider();
    const begin = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      REDIRECT,
      await invite(),
    );
    if (!begin.ok) throw new Error('begin failed');
    const callback = idp.approve(begin.value);
    expect((await completeOidcSignIn(deps(), idp.providers, callback, REDIRECT)).ok).toBe(true);
    expect(await completeOidcSignIn(deps(), idp.providers, callback, REDIRECT)).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'sign-in-expired' },
    });
  });

  it('refuses an expired sign-in attempt', async () => {
    const idp = await syntheticProvider();
    const begin = await beginOidcSignIn(
      deps('2026-01-01T10:00:00.000Z'),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      REDIRECT,
      null,
    );
    if (!begin.ok) throw new Error('begin failed');
    const late = await completeOidcSignIn(
      deps('2026-01-01T10:11:00.000Z'),
      idp.providers,
      idp.approve(begin.value),
      REDIRECT,
    );
    expect(late).toEqual({ ok: false, failure: { kind: 'conflict', reason: 'sign-in-expired' } });
  });

  it.each([
    ['a wrong audience', { audience: 'another-client' }],
    ['a wrong issuer', { issuer: 'https://evil.example.invalid' }],
    ['a replayed nonce', { nonceOverride: 'not-the-nonce-we-sent' }],
  ])('rejects an ID token with %s', async (_name, options) => {
    const idp = await syntheticProvider(options);
    const begin = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      REDIRECT,
      await invite(),
    );
    if (!begin.ok) throw new Error('begin failed');
    const result = await completeOidcSignIn(
      deps(),
      idp.providers,
      idp.approve(begin.value),
      REDIRECT,
    );
    expect(result).toEqual({ ok: false, failure: { kind: 'unauthenticated' } });
    const members = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM users WHERE display_name = 'Casey New (demo)'",
    ).first<{ n: number }>();
    expect(members?.n).toBe(0);
  });

  it('rejects a revoked or expired invitation before contacting the provider', async () => {
    const idp = await syntheticProvider();
    const token = await invite();
    await env.DB.prepare("UPDATE invitations SET state = 'revoked'").run();
    expect(
      await beginOidcSignIn(deps(), idp.providers, DEFAULT_PROVIDER_ID, REDIRECT, token),
    ).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'invitation-unusable' },
    });
  });

  it('lets an invitation be accepted only once', async () => {
    const idp = await syntheticProvider();
    const token = await invite();
    const first = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      REDIRECT,
      token,
    );
    const second = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      REDIRECT,
      token,
    );
    if (!first.ok || !second.ok) throw new Error('begin failed');
    expect(
      (await completeOidcSignIn(deps(), idp.providers, idp.approve(first.value), REDIRECT)).ok,
    ).toBe(true);
    idp.setSubject('someone-else');
    expect(
      await completeOidcSignIn(deps(), idp.providers, idp.approve(second.value), REDIRECT),
    ).toEqual({
      ok: false,
      failure: { kind: 'conflict', reason: 'invitation-unusable' },
    });
  });

  describe('with several providers', () => {
    const SECOND = 'https://second.example.invalid';

    async function twoProviders() {
      const first = await syntheticProvider();
      const second = await syntheticProvider({ base: SECOND });
      const providers: OidcProviders = (id) =>
        id === 'first' ? first.provider : id === 'second' ? second.provider : null;
      return { first, second, providers };
    }

    it('sends the person to the chosen provider and binds that issuer', async () => {
      const { second, providers } = await twoProviders();
      const begin = await beginOidcSignIn(deps(), providers, 'second', REDIRECT, await invite());
      if (!begin.ok) throw new Error('begin failed');
      expect(begin.value.origin).toBe(SECOND);
      const result = await completeOidcSignIn(
        deps(),
        providers,
        second.approve(begin.value),
        REDIRECT,
      );
      expect(result.ok).toBe(true);
      const member = await env.DB.prepare(
        "SELECT oidc_issuer FROM users WHERE display_name = 'Casey New (demo)'",
      ).first<{ oidc_issuer: string }>();
      expect(member?.oidc_issuer).toBe(SECOND);
    });

    it('completes only with the provider the attempt started with', async () => {
      const { second, providers } = await twoProviders();
      const begin = await beginOidcSignIn(deps(), providers, 'first', REDIRECT, await invite());
      if (!begin.ok) throw new Error('begin failed');
      // A code issued by the other provider is redeemed at the first one and refused.
      const result = await completeOidcSignIn(
        deps(),
        providers,
        second.approve(begin.value),
        REDIRECT,
      );
      expect(result).toEqual({ ok: false, failure: { kind: 'unauthenticated' } });
    });

    it('treats the same subject at two providers as two different people', async () => {
      const { first, second, providers } = await twoProviders();
      const joined = await beginOidcSignIn(deps(), providers, 'first', REDIRECT, await invite());
      if (!joined.ok) throw new Error('begin failed');
      expect(
        (await completeOidcSignIn(deps(), providers, first.approve(joined.value), REDIRECT)).ok,
      ).toBe(true);
      const other = await beginOidcSignIn(deps(), providers, 'second', REDIRECT, null);
      if (!other.ok) throw new Error('begin failed');
      expect(
        await completeOidcSignIn(deps(), providers, second.approve(other.value), REDIRECT),
      ).toEqual({ ok: false, failure: { kind: 'forbidden' } });
    });

    it('refuses a provider the installation does not offer', async () => {
      const { providers } = await twoProviders();
      expect(await beginOidcSignIn(deps(), providers, 'third', REDIRECT, null)).toEqual({
        ok: false,
        failure: { kind: 'invalid', field: 'provider', reason: 'unknown' },
      });
    });

    it('expires an attempt whose provider was removed from the configuration', async () => {
      const { first, providers } = await twoProviders();
      const begin = await beginOidcSignIn(deps(), providers, 'first', REDIRECT, null);
      if (!begin.ok) throw new Error('begin failed');
      const withoutFirst: OidcProviders = (id) => (id === 'first' ? null : providers(id));
      expect(
        await completeOidcSignIn(deps(), withoutFirst, first.approve(begin.value), REDIRECT),
      ).toEqual({ ok: false, failure: { kind: 'conflict', reason: 'sign-in-expired' } });
    });
  });
});

describe('demo reviewer sign-in (DEMO-AUTH)', () => {
  const SECOND = 'https://second-id.example.invalid';

  function reviewerDeps(): ReviewerDeps {
    return { ...deps(), reviewers: new D1ReviewerStore(env.DB) };
  }

  async function signInReviewer(
    idp: Awaited<ReturnType<typeof syntheticProvider>>,
    providers: OidcProviders = idp.providers,
    providerId = DEFAULT_PROVIDER_ID,
  ) {
    const begin = await beginOidcSignIn(deps(), providers, providerId, REDIRECT, null);
    if (!begin.ok) throw new Error('begin failed');
    return completeReviewerSignIn(reviewerDeps(), providers, idp.approve(begin.value), REDIRECT);
  }

  it('accepts any valid identity without an invitation, as a reviewer and never a member', async () => {
    const idp = await syntheticProvider();
    const members = await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first('n');
    const result = await signInReviewer(idp);
    if (!result.ok) throw new Error('sign-in failed');
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first('n')).toBe(members);
    const session = await authenticateReviewer(reviewerDeps(), result.value.token);
    expect(session).toMatchObject({ persona: null, personaVersion: 0 });
    // Neither the subject nor the issuer is stored, only a hash of both.
    const stored = await env.DB.prepare('SELECT identity_hash FROM demo_reviewers').first<{
      identity_hash: string;
    }>();
    expect(stored?.identity_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(stored)).not.toContain('synthetic-subject-1');
  });

  it('recognises a returning reviewer and keeps different identities apart', async () => {
    const idp = await syntheticProvider();
    await signInReviewer(idp);
    await signInReviewer(idp);
    idp.setSubject('synthetic-subject-2');
    await signInReviewer(idp);
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM demo_reviewers').first('n')).toBe(2);
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM demo_sessions').first('n')).toBe(3);
  });

  it('keeps the same subject at two providers apart', async () => {
    const first = await syntheticProvider();
    const second = await syntheticProvider({ base: SECOND });
    const providers: OidcProviders = (id) =>
      id === 'first' ? first.provider : id === 'second' ? second.provider : null;
    await signInReviewer(first, providers, 'first');
    await signInReviewer(second, providers, 'second');
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM demo_reviewers').first('n')).toBe(2);
  });

  it('refuses a callback completed at another provider than the one it started with', async () => {
    const first = await syntheticProvider();
    const second = await syntheticProvider({ base: SECOND });
    const providers: OidcProviders = (id) =>
      id === 'first' ? first.provider : id === 'second' ? second.provider : null;
    const begin = await beginOidcSignIn(deps(), providers, 'first', REDIRECT, null);
    if (!begin.ok) throw new Error('begin failed');
    // The second provider answers a request that was started for the first.
    const result = await completeReviewerSignIn(
      reviewerDeps(),
      providers,
      second.approve(begin.value),
      REDIRECT,
    );
    expect(result).toEqual({ ok: false, failure: { kind: 'unauthenticated' } });
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM demo_sessions').first('n')).toBe(0);
  });

  it('refuses an ID token for another client or from another issuer', async () => {
    for (const options of [{ audience: 'another-client' }, { issuer: SECOND }]) {
      const idp = await syntheticProvider(options);
      expect(await signInReviewer(idp)).toEqual({
        ok: false,
        failure: { kind: 'unauthenticated' },
      });
    }
    expect(await env.DB.prepare('SELECT COUNT(*) AS n FROM demo_reviewers').first('n')).toBe(0);
  });

  it('refuses an attempt that carried an invitation', async () => {
    const idp = await syntheticProvider();
    const begin = await beginOidcSignIn(
      deps(),
      idp.providers,
      DEFAULT_PROVIDER_ID,
      REDIRECT,
      await invite(),
    );
    if (!begin.ok) throw new Error('begin failed');
    expect(
      await completeReviewerSignIn(
        reviewerDeps(),
        idp.providers,
        idp.approve(begin.value),
        REDIRECT,
      ),
    ).toEqual({ ok: false, failure: { kind: 'forbidden' } });
  });
});
