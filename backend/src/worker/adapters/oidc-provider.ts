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
  /** See `SignInProviderConfig.tenantIssuer`: Microsoft Entra ID's multi-tenant endpoints. */
  readonly tenantIssuer?: boolean | undefined;
  /** Test seam: lets tests serve a synthetic identity provider without network access. */
  readonly fetch?: OidcFetch | undefined;
}

/** The placeholder Microsoft Entra ID's multi-tenant discovery documents put in the issuer. */
export const TENANT_PLACEHOLDER = '{tenantid}';
const TENANT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * The issuer a multi-tenant ID token must carry: the discovered template with the token's own
 * tenant id. Throws, so the library refuses the token, when the tenant id is missing or not a
 * UUID. This is Microsoft's documented validation for the `common`, `organizations` and
 * `consumers` endpoints; the token's `iss` must still match it exactly.
 */
export function tenantIssuer(template: string, claims: Readonly<Record<string, unknown>>): string {
  const tenant = claims['tid'];
  if (typeof tenant !== 'string' || !TENANT_ID.test(tenant))
    throw new Error('ID token has no valid tenant id');
  return template.replace(TENANT_PLACEHOLDER, tenant);
}

/**
 * Checks a multi-tenant discovery document's issuer: an https URL on the configured issuer's
 * own origin with exactly one tenant placeholder, which is the only part allowed to differ.
 */
export function validTenantTemplate(configuredIssuer: string, discoveredIssuer: string): boolean {
  const parts = discoveredIssuer.split(TENANT_PLACEHOLDER);
  if (parts.length !== 2) return false;
  let discovered: URL;
  try {
    discovered = new URL(discoveredIssuer.replace(TENANT_PLACEHOLDER, 'tenant'));
  } catch {
    return false;
  }
  return discovered.protocol === 'https:' && discovered.origin === new URL(configuredIssuer).origin;
}

/** The ID token's claims from a token response, unverified: only to pick the expected issuer. */
async function unverifiedIdTokenClaims(response: Response): Promise<Record<string, unknown>> {
  const body: unknown = await response
    .clone()
    .json()
    .catch(() => null);
  const token =
    typeof body === 'object' && body !== null && 'id_token' in body ? body.id_token : undefined;
  const payload = typeof token === 'string' ? token.split('.')[1] : undefined;
  if (payload === undefined) return {};
  try {
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const claims: unknown = JSON.parse(json);
    return typeof claims === 'object' && claims !== null ? (claims as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

/**
 * What an operator log may say about a failed sign-in: the error's class, the library's code and
 * message, and the provider's OAuth error. Never its cause, which can hold the token response.
 */
export function signInFailureDetails(error: unknown): Record<string, string | number> {
  if (!(error instanceof Error)) return { error: typeof error };
  const details: Record<string, string | number> = {
    error: error.name,
    reason: error.message.slice(0, 300),
  };
  if (
    error instanceof oauth.ResponseBodyError ||
    error instanceof oauth.AuthorizationResponseError
  ) {
    details['oauthError'] = error.error.slice(0, 100);
    if (error.error_description !== undefined)
      details['oauthErrorDescription'] = error.error_description.slice(0, 300);
  }
  if (error instanceof oauth.ResponseBodyError) details['status'] = error.status;
  const code = (error as { code?: unknown }).code;
  if (typeof code === 'string') details['code'] = code;
  return details;
}

/**
 * How the client proves itself at the token endpoint. A public client relies on PKCE alone. A
 * confidential client sends its credentials in the form body (client_secret_post) whenever the
 * provider advertises it, and in a Basic header otherwise, the default of RFC 6749 and OIDC.
 * The body is preferred because RFC 6749 form-encodes the header's id and secret, turning `-`
 * and `.` into `%2D` and `%2E`, and Google does not decode them: it then answers that the
 * OAuth client was not found.
 */
export function clientAuthentication(
  as: Pick<oauth.AuthorizationServer, 'token_endpoint_auth_methods_supported'>,
  clientSecret: string | undefined,
): oauth.ClientAuth {
  if (clientSecret === undefined || clientSecret === '') return oauth.None();
  return as.token_endpoint_auth_methods_supported?.includes('client_secret_post') === true
    ? oauth.ClientSecretPost(clientSecret)
    : oauth.ClientSecretBasic(clientSecret);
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

  constructor(private readonly config: OidcConfig) {
    this.client = { client_id: config.clientId };
  }

  private options(): { [oauth.customFetch]?: OidcFetch } {
    return this.config.fetch === undefined ? {} : { [oauth.customFetch]: this.config.fetch };
  }

  private authorizationServer(): Promise<oauth.AuthorizationServer> {
    if (this.metadata === null) {
      const issuer = new URL(this.config.issuer);
      const tenant = this.config.tenantIssuer === true;
      this.metadata = oauth
        .discoveryRequest(issuer, { algorithm: 'oidc', ...this.options() })
        .then(async (response) => {
          if (!tenant) return oauth.processDiscoveryResponse(issuer, response);
          // The document names a templated issuer. Check the template, then let the library
          // match the document against exactly that template; each ID token is held to the
          // tenant-specific issuer in completeSignIn.
          const document: unknown = await response.clone().json();
          const template =
            typeof document === 'object' && document !== null && 'issuer' in document
              ? document.issuer
              : undefined;
          if (typeof template !== 'string' || !validTenantTemplate(this.config.issuer, template))
            throw new Error('Identity provider issuer is not a tenant template');
          return oauth.processDiscoveryResponse(new URL(template), response);
        })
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
    try {
      return await this.exchange(input);
    } catch (error) {
      // The person only sees that sign-in could not be verified; the operator needs to know why.
      console.warn(
        JSON.stringify({
          level: 'warn',
          message: 'oidc sign-in failed',
          issuer: this.config.issuer,
          ...signInFailureDetails(error),
        }),
      );
      throw error;
    }
  }

  private async exchange(input: {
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
      clientAuthentication(as, this.config.clientSecret),
      params,
      input.redirectUri,
      input.codeVerifier,
      this.options(),
    );
    // A multi-tenant provider: the expected issuer is the template with this token's tenant.
    // Reading the tenant id here verifies nothing; the library below checks the token's
    // issuer against it, with its audience, expiry and nonce, as for any other provider.
    const expected =
      this.config.tenantIssuer === true
        ? { ...as, issuer: tenantIssuer(as.issuer, await unverifiedIdTokenClaims(response)) }
        : as;
    const result = await oauth.processAuthorizationCodeResponse(expected, this.client, response, {
      expectedNonce: input.nonce,
      requireIdToken: true,
    });
    const claims = oauth.getValidatedIdTokenClaims(result);
    if (claims === undefined) throw new Error('No ID token');
    return { issuer: claims.iss, subject: claims.sub };
  }
}
