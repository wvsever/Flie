import { describe, expect, it } from 'vitest';
import { OauthOidcProvider, type OidcFetch } from '../../src/worker/adapters/oidc-provider';

// A synthetic provider that records the token request. Google answers "The OAuth client was not
// found" when the client id arrives form-encoded in a Basic header (`-` as `%2D`, `.` as `%2E`),
// so a provider that advertises client_secret_post must get the credentials in the body.
// Everything is invented; no network is used.
const ISSUER = 'https://id.example.invalid';
const REDIRECT = 'https://flie.example.invalid/api/v1/auth/callback';
const CLIENT_ID = '000000000000-synthetic.apps.example.invalid';
const SECRET = 'synthetic';

interface TokenRequest {
  readonly authorization: string | null;
  readonly body: URLSearchParams;
}

async function tokenRequest(methods: readonly string[] | undefined): Promise<TokenRequest> {
  const seen: TokenRequest[] = [];
  const fetch: OidcFetch = (url, options) => {
    if (url.endsWith('/.well-known/openid-configuration'))
      return Promise.resolve(
        Response.json({
          issuer: ISSUER,
          authorization_endpoint: `${ISSUER}/authorize`,
          token_endpoint: `${ISSUER}/token`,
          ...(methods === undefined ? {} : { token_endpoint_auth_methods_supported: methods }),
        }),
      );
    seen.push({
      authorization: new Headers(options.headers).get('authorization'),
      body: new URLSearchParams(String(options.body)),
    });
    return Promise.resolve(Response.json({ error: 'invalid_grant' }, { status: 400 }));
  };
  const provider = new OauthOidcProvider({
    issuer: ISSUER,
    clientId: CLIENT_ID,
    clientSecret: SECRET,
    fetch,
  });
  await provider
    .completeSignIn({
      callbackUrl: new URL(`${REDIRECT}?state=s&code=c`),
      redirectUri: REDIRECT,
      state: 's',
      nonce: 'n',
      codeVerifier: 'v'.repeat(43),
    })
    .catch(() => undefined);
  const [request] = seen;
  if (request === undefined) throw new Error('no token request was made');
  return request;
}

describe('client authentication at the token endpoint', () => {
  it('sends the id and secret unencoded in the body when the provider supports it', async () => {
    const request = await tokenRequest(['client_secret_basic', 'client_secret_post']);
    expect(request.authorization).toBeNull();
    expect(request.body.get('client_id')).toBe(CLIENT_ID);
    expect(request.body.get('client_secret')).toBe(SECRET);
  });

  it('uses a Basic header, the standard default, when the provider does not list the body', async () => {
    for (const methods of [undefined, ['client_secret_basic']]) {
      const request = await tokenRequest(methods);
      expect(request.authorization?.startsWith('Basic ')).toBe(true);
      expect(request.body.get('client_secret')).toBeNull();
    }
  });
});
