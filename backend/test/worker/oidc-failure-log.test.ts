import * as oauth from 'oauth4webapi';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  OauthOidcProvider,
  signInFailureDetails,
  type OidcFetch,
} from '../../src/worker/adapters/oidc-provider';

// A synthetic provider that refuses the token request, as Google does when the client secret is
// missing or wrong. Everything is invented; no network is used.
const ISSUER = 'https://id.example.invalid';
const REDIRECT = 'https://flie.example.invalid/api/v1/auth/callback';
const SECRET_CODE = 'synthetic-authorization-code-never-logged';

const refusingFetch: OidcFetch = (url) => {
  if (url.endsWith('/.well-known/openid-configuration'))
    return Promise.resolve(
      Response.json({
        issuer: ISSUER,
        authorization_endpoint: `${ISSUER}/authorize`,
        token_endpoint: `${ISSUER}/token`,
      }),
    );
  return Promise.resolve(
    Response.json(
      { error: 'invalid_request', error_description: 'client_secret is missing.' },
      { status: 400 },
    ),
  );
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('a failed provider sign-in', () => {
  it('tells the operator why, without the code or token response', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const provider = new OauthOidcProvider({
      issuer: ISSUER,
      clientId: 'synthetic-client',
      fetch: refusingFetch,
    });
    const callbackUrl = new URL(`${REDIRECT}?state=s&code=${SECRET_CODE}`);

    await expect(
      provider.completeSignIn({
        callbackUrl,
        redirectUri: REDIRECT,
        state: 's',
        nonce: 'n',
        codeVerifier: 'v'.repeat(43),
      }),
    ).rejects.toBeInstanceOf(oauth.ResponseBodyError);

    expect(warn).toHaveBeenCalledTimes(1);
    const line = String(warn.mock.calls[0]?.[0]);
    expect(JSON.parse(line)).toMatchObject({
      level: 'warn',
      message: 'oidc sign-in failed',
      issuer: ISSUER,
      error: 'ResponseBodyError',
      code: 'OAUTH_RESPONSE_BODY_ERROR',
      oauthError: 'invalid_request',
      oauthErrorDescription: 'client_secret is missing.',
      status: 400,
    });
    expect(line).not.toContain(SECRET_CODE);
  });

  it('describes a value that is not an error by its type only', () => {
    expect(signInFailureDetails('token-like-string')).toEqual({ error: 'string' });
  });
});
