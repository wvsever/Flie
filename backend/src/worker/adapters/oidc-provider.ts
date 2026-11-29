import * as oauth from 'oauth4webapi';
import type { OidcProvider } from '../../application/identity-ports';

/** The fetch signature oauth4webapi accepts for its custom-fetch option. */
export type OidcFetch = (
  url: string,
  options: oauth.CustomFetchOptions<'GET' | 'POST', URLSearchParams | undefined>,
) => Promise<Response>;

export interface OidcConfig {
  readonly issuer: string;
  readonly clientId: string;
  /** Optional: confidential clients authenticate with client_secret_basic; public clients rely on PKCE. */
  readonly clientSecret?: string | undefined;
  /** Test seam: lets tests serve a synthetic identity provider without network access. */
  readonly fetch?: OidcFetch | undefined;
}

/**
 * OIDC authorization code flow with PKCE (S256), state and nonce, built on
 * oauth4webapi (OpenID Certified). The library validates the ID token's
 * issuer, audience, expiry, issued-at and nonce. The token comes directly
 * from the token endpoint over TLS, which OIDC Core 3.1.3.7 accepts in place
 * of a signature check.
 */
export class OauthOidcProvider implements OidcProvider {
  private metadata: Promise<oauth.AuthorizationServer> | null = null;
  private readonly client: oauth.Client;
  private readonly clientAuth: oauth.ClientAuth;

  constructor(private readonly config: OidcConfig) {
    this.client = { client_id: config.clientId };
    this.clientAuth =
      config.clientSecret === undefined || config.clientSecret === ''
        ? oauth.None()
        : oauth.ClientSecretBasic(config.clientSecret);
  }

  private options(): { [oauth.customFetch]?: OidcFetch } {
    return this.config.fetch === undefined ? {} : { [oauth.customFetch]: this.config.fetch };
  }

  private authorizationServer(): Promise<oauth.AuthorizationServer> {
    if (this.metadata === null) {
      const issuer = new URL(this.config.issuer);
      this.metadata = oauth
        .discoveryRequest(issuer, { algorithm: 'oidc', ...this.options() })
        .then((response) => oauth.processDiscoveryResponse(issuer, response))
        .catch((error: unknown) => {
          this.metadata = null; // retry discovery on the next sign-in
          throw error;
        });
    }
    return this.metadata;
  }

  async authorizationUrl(input: {
    redirectUri: string;
    state: string;
    nonce: string;
    codeVerifier: string;
  }): Promise<URL> {
    const as = await this.authorizationServer();
    if (as.authorization_endpoint === undefined)
      throw new Error('Identity provider has no authorization endpoint');
    const url = new URL(as.authorization_endpoint);
    url.searchParams.set('client_id', this.client.client_id);
    url.searchParams.set('redirect_uri', input.redirectUri);
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('scope', 'openid');
    url.searchParams.set(
      'code_challenge',
      await oauth.calculatePKCECodeChallenge(input.codeVerifier),
    );
    url.searchParams.set('code_challenge_method', 'S256');
    url.searchParams.set('state', input.state);
    url.searchParams.set('nonce', input.nonce);
    return url;
  }

  async completeSignIn(input: {
    callbackUrl: URL;
    redirectUri: string;
    state: string;
    nonce: string;
    codeVerifier: string;
  }): Promise<{ issuer: string; subject: string }> {
    const as = await this.authorizationServer();
    const params = oauth.validateAuthResponse(as, this.client, input.callbackUrl, input.state);
    const response = await oauth.authorizationCodeGrantRequest(
      as,
      this.client,
      this.clientAuth,
      params,
      input.redirectUri,
      input.codeVerifier,
      this.options(),
    );
    const result = await oauth.processAuthorizationCodeResponse(as, this.client, response, {
      expectedNonce: input.nonce,
      requireIdToken: true,
    });
    const claims = oauth.getValidatedIdTokenClaims(result);
    if (claims === undefined) throw new Error('No ID token');
    return { issuer: claims.iss, subject: claims.sub };
  }
}
