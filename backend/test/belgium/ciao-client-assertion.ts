/**
 * BE1 probe, not an adapter: builds and signs the OAuth 2.0 client assertion
 * that the Social Security REST APIs, including CIaO presenceRegistration,
 * expect at their token endpoint. Web Crypto only, no library, no network.
 *
 * Profile from the public REST documentation (retrieved 30 November 2026):
 * client credentials grant with a signed JWT client assertion (RFC 7521 and
 * RFC 7523); claims jti, iss and sub (both the Chaman client ID), aud (the
 * token endpoint), exp, and optional nbf and iat; a recommended JWS algorithm
 * from RFC 7518 section 3.1. The Chaman certificate may be RSA 2048, 3072 or
 * 4096, or EC P-384 or P-521. See docs/belgium.md.
 *
 * Self-contained on purpose: no imports, so the same file can be loaded by a
 * one-off Node script for independent verification.
 */

/** The token endpoint and audience named by the REST developer guide. */
export const SOCIAL_SECURITY_TOKEN_ENDPOINT =
  'https://services.socialsecurity.be/REST/oauth/v5/token';

export type AssertionAlgorithm = 'RS256' | 'ES384';

export interface ClientAssertionInput {
  /** Client ID shown by Chaman, for example `self_service_expeditor_X`. Synthetic in tests. */
  readonly clientId: string;
  readonly privateKey: CryptoKey;
  readonly algorithm: AssertionAlgorithm;
  /** Seconds since the epoch. */
  readonly issuedAt: number;
  /** Lifetime in seconds; the probe uses a short one, the documentation sets no maximum. */
  readonly lifetimeSeconds: number;
  readonly jwtId: string;
  readonly keyId?: string;
}

export interface ClientAssertion {
  readonly jwt: string;
  readonly signingInput: string;
  readonly header: Readonly<Record<string, string>>;
  readonly payload: Readonly<Record<string, string | number>>;
}

const encoder = new TextEncoder();

export function base64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

export function signatureParams(algorithm: AssertionAlgorithm): string | SubtleCryptoSignAlgorithm {
  return algorithm === 'RS256' ? 'RSASSA-PKCS1-v1_5' : { name: 'ECDSA', hash: 'SHA-384' };
}

export function keyGenParams(algorithm: AssertionAlgorithm): SubtleCryptoGenerateKeyAlgorithm {
  return algorithm === 'RS256'
    ? {
        name: 'RSASSA-PKCS1-v1_5',
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: 'SHA-256',
      }
    : { name: 'ECDSA', namedCurve: 'P-384' };
}

export async function signClientAssertion(input: ClientAssertionInput): Promise<ClientAssertion> {
  const header: Record<string, string> = { alg: input.algorithm, typ: 'JWT' };
  if (input.keyId !== undefined) header['kid'] = input.keyId;
  const payload = {
    jti: input.jwtId,
    iss: input.clientId,
    sub: input.clientId,
    aud: SOCIAL_SECURITY_TOKEN_ENDPOINT,
    iat: input.issuedAt,
    nbf: input.issuedAt,
    exp: input.issuedAt + input.lifetimeSeconds,
  };
  const signingInput = `${base64Url(encoder.encode(JSON.stringify(header)))}.${base64Url(
    encoder.encode(JSON.stringify(payload)),
  )}`;
  // Web Crypto returns ECDSA signatures as raw r||s, which is the JWS format.
  const signature = new Uint8Array(
    await crypto.subtle.sign(
      signatureParams(input.algorithm),
      input.privateKey,
      encoder.encode(signingInput),
    ),
  );
  return { jwt: `${signingInput}.${base64Url(signature)}`, signingInput, header, payload };
}

/** The form body of the token request; it is never sent by the probe. */
export function tokenRequestBody(assertion: string): string {
  return new URLSearchParams({
    grant_type: 'client_credentials',
    client_assertion_type: 'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
    client_assertion: assertion,
  }).toString();
}
