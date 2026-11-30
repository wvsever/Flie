/**
 * Access tokens for the Social Security REST APIs: the OAuth 2.0 client credentials grant with
 * a signed JWT client assertion (RFC 7521, RFC 7523), through `oauth4webapi`, an audited
 * library; Flie signs nothing itself (ADR 0018). The assertion's audience is the token
 * endpoint, as the REST developer guide requires. Tokens last 10 minutes and are renewed only
 * with less than one minute left.
 */
import * as oauth from 'oauth4webapi';
import { CIAO_SCOPE, CIAO_TOKEN_ENDPOINT } from './ciao-contract';

export type CiaoKeyAlgorithm = 'RS256' | 'ES384';

export interface CiaoTokenConfig {
  /** The Chaman client id, e.g. `self_service_expeditor_X`. */
  readonly clientId: string;
  /** The certificate's private key, PKCS #8 in PEM, from a Worker secret. */
  readonly privateKeyPem: string;
  readonly algorithm: CiaoKeyAlgorithm;
}

/** Renew a token once less than this is left (REST token page). */
export const TOKEN_RENEW_MS = 60_000;

const AUTHORIZATION_SERVER: oauth.AuthorizationServer = {
  issuer: 'https://services.socialsecurity.be',
  token_endpoint: CIAO_TOKEN_ENDPOINT,
};

function pemToDer(pem: string): ArrayBuffer {
  // Drops the PEM armour lines, whatever their label, and keeps the base64 body.
  const base64 = pem.replace(/-----[A-Z ]+-----/g, '').replace(/\s+/g, '');
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes.buffer;
}

export async function importCiaoKey(pem: string, algorithm: CiaoKeyAlgorithm): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'pkcs8',
    pemToDer(pem),
    algorithm === 'RS256'
      ? { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }
      : { name: 'ECDSA', namedCurve: 'P-384' },
    false,
    ['sign'],
  );
}

export class CiaoTokens {
  private key: Promise<CryptoKey> | null = null;
  private cached: { readonly token: string; readonly expiresAt: number } | null = null;

  constructor(
    private readonly config: CiaoTokenConfig,
    private readonly fetchImpl: typeof fetch,
    private readonly now: () => number = Date.now,
  ) {}

  /** A valid access token, from the cache while it has more than a minute left. */
  async accessToken(): Promise<string> {
    const now = this.now();
    if (this.cached !== null && this.cached.expiresAt - now > TOKEN_RENEW_MS)
      return this.cached.token;
    this.key ??= importCiaoKey(this.config.privateKeyPem, this.config.algorithm);
    const client: oauth.Client = { client_id: this.config.clientId };
    const authentication = oauth.PrivateKeyJwt(await this.key, {
      [oauth.modifyAssertion]: (_header, payload) => {
        payload['aud'] = CIAO_TOKEN_ENDPOINT;
      },
    });
    const response = await oauth.clientCredentialsGrantRequest(
      AUTHORIZATION_SERVER,
      client,
      authentication,
      { scope: CIAO_SCOPE },
      { [oauth.customFetch]: this.fetchImpl, signal: AbortSignal.timeout(10_000) },
    );
    const result = await oauth.processClientCredentialsResponse(
      AUTHORIZATION_SERVER,
      client,
      response,
    );
    const lifetime = (result.expires_in ?? 600) * 1000;
    this.cached = { token: result.access_token, expiresAt: now + lifetime };
    return result.access_token;
  }
}
