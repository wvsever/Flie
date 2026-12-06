import { importJWK, exportJWK, jwtVerify } from 'jose';
import { describe, expect, it } from 'vitest';
import {
  SOCIAL_SECURITY_TOKEN_ENDPOINT,
  keyGenParams,
  signClientAssertion,
  signatureParams,
  tokenRequestBody,
  type AssertionAlgorithm,
} from './ciao-client-assertion';

// BE1 probe: runs inside the Workers test runtime (workerd) with synthetic keys
// generated here. Nothing is sent anywhere. Not an adapter (that is BE2).

const CLIENT_ID = 'self_service_expeditor_0000-synthetic';
const NOW = 1_796_000_000;

const keyPairs = new Map<AssertionAlgorithm, Promise<CryptoKeyPair>>();

/**
 * One synthetic key pair per algorithm for the whole file. Making an RSA key searches for large
 * primes, which takes a varying and, on a busy machine, long time; no test needs a key of its own.
 */
function generate(algorithm: AssertionAlgorithm): Promise<CryptoKeyPair> {
  let keys = keyPairs.get(algorithm);
  if (keys === undefined) {
    keys = crypto.subtle.generateKey(keyGenParams(algorithm), true, [
      'sign',
      'verify',
    ]) as Promise<CryptoKeyPair>;
    keyPairs.set(algorithm, keys);
  }
  return keys;
}

/**
 * The measurement signs and verifies 50 assertions with each algorithm on purpose, and its time
 * follows the machine's load rather than the code: 0.2 s on an idle 4-core machine, several
 * seconds while other checks share it.
 */
const MEASUREMENT_TIMEOUT_MS = 30_000;

function decodeSegment(segment: string): unknown {
  const base64 = segment.replaceAll('-', '+').replaceAll('_', '/');
  return JSON.parse(atob(base64 + '='.repeat((4 - (base64.length % 4)) % 4)));
}

describe('CIaO client assertion probe (BE1)', () => {
  it('runs in workerd', () => {
    expect(navigator.userAgent).toBe('Cloudflare-Workers');
  });

  for (const algorithm of ['RS256', 'ES384'] as const) {
    it(`signs a client assertion with ${algorithm} that an independent verifier accepts`, async () => {
      const keys = await generate(algorithm);
      const assertion = await signClientAssertion({
        clientId: CLIENT_ID,
        privateKey: keys.privateKey,
        algorithm,
        issuedAt: NOW,
        lifetimeSeconds: 300,
        jwtId: crypto.randomUUID(),
      });

      const [header, payload, signature] = assertion.jwt.split('.');
      expect(signature).toBeDefined();
      expect(decodeSegment(header ?? '')).toEqual({ alg: algorithm, typ: 'JWT' });
      expect(decodeSegment(payload ?? '')).toMatchObject({
        iss: CLIENT_ID,
        sub: CLIENT_ID,
        aud: SOCIAL_SECURITY_TOKEN_ENDPOINT,
        exp: NOW + 300,
      });

      // jose is an existing development dependency; it verifies independently of the probe code.
      const publicJwk = await exportJWK(keys.publicKey);
      const verified = await jwtVerify(assertion.jwt, await importJWK(publicJwk, algorithm), {
        algorithms: [algorithm],
        issuer: CLIENT_ID,
        subject: CLIENT_ID,
        audience: SOCIAL_SECURITY_TOKEN_ENDPOINT,
        currentDate: new Date((NOW + 10) * 1000),
      });
      expect(verified.payload.jti).toBe(assertion.payload['jti']);

      // A changed claim breaks the signature.
      const tampered = `${assertion.signingInput.replace(/.$/, 'A')}.${signature ?? ''}`;
      await expect(
        jwtVerify(tampered, await importJWK(publicJwk, algorithm), {
          currentDate: new Date((NOW + 10) * 1000),
        }),
      ).rejects.toThrow();
    });
  }

  it('builds the documented token request body without sending it', async () => {
    const keys = await generate('RS256');
    const { jwt } = await signClientAssertion({
      clientId: CLIENT_ID,
      privateKey: keys.privateKey,
      algorithm: 'RS256',
      issuedAt: NOW,
      lifetimeSeconds: 300,
      jwtId: 'jti-synthetic',
    });
    const form = new URLSearchParams(tokenRequestBody(jwt));
    expect(form.get('grant_type')).toBe('client_credentials');
    expect(form.get('client_assertion_type')).toBe(
      'urn:ietf:params:oauth:client-assertion-type:jwt-bearer',
    );
    expect(form.get('client_assertion')).toBe(jwt);
    // The developer guide advises against sending a scope unless restricting the client.
    expect(form.has('scope')).toBe(false);
  });

  it(
    'measures signing time inside the runtime',
    async () => {
      for (const algorithm of ['RS256', 'ES384'] as const) {
        const keys = await generate(algorithm);
        const rounds = 50;
        const started = performance.now();
        for (let i = 0; i < rounds; i += 1) {
          const assertion = await signClientAssertion({
            clientId: CLIENT_ID,
            privateKey: keys.privateKey,
            algorithm,
            issuedAt: NOW,
            lifetimeSeconds: 300,
            jwtId: `jti-${i}`,
          });
          expect(
            await crypto.subtle.verify(
              signatureParams(algorithm),
              keys.publicKey,
              Uint8Array.from(
                atob(
                  (assertion.jwt.split('.')[2] ?? '').replaceAll('-', '+').replaceAll('_', '/') +
                    '='.repeat((4 - ((assertion.jwt.split('.')[2] ?? '').length % 4)) % 4),
                ),
                (c) => c.charCodeAt(0),
              ),
              new TextEncoder().encode(assertion.signingInput),
            ),
          ).toBe(true);
        }
        const perAssertion = (performance.now() - started) / rounds;
        // Recorded in docs/test-and-release-evidence-details.md under Belgian activation.
        console.log(
          `BE1 CIaO ${algorithm}: ${perAssertion.toFixed(3)} ms per sign+verify (workerd clock)`,
        );
        expect(perAssertion).toBeGreaterThanOrEqual(0);
      }
    },
    MEASUREMENT_TIMEOUT_MS,
  );
});
