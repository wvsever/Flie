import { describe, expect, it } from 'vitest';
import {
  canonicalize,
  el,
  registerPresencesBody,
  signRegisterPresences,
  signStsRequest,
  syntheticCertificate,
} from './ciaw-ws-security';

// BE1 probe: runs inside the Workers test runtime (workerd) with a synthetic
// key and certificate generated here. Nothing is sent anywhere. Not an
// adapter (that is BE2), and no claim that RSZ accepts it (that is BE3).

const NOW = new Date('2026-12-01T07:00:00Z');
const EXPEDITOR = '000000';
const ASSERTION_ID = 'ID_00000000-0000-4000-8000-000000000000';
// A synthetic SAML 1.1 assertion shaped like the STS sample. It is not signed
// by any STS; the probe only shows that it is carried verbatim.
const ASSERTION =
  `<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:1.0:assertion" AssertionID="${ASSERTION_ID}" ` +
  'IssueInstant="2026-12-01T06:59:00.000Z" Issuer="https://sts.example.invalid/sts" MajorVersion="1" MinorVersion="1">\n' +
  '  <saml:Conditions NotBefore="2026-12-01T06:59:00.000Z" NotOnOrAfter="2026-12-01T07:59:00.000Z"/>\n' +
  '</saml:Assertion>';
// Synthetic identifiers that fail the official mod-97 checks, so they cannot
// belong to a real person or company.
const ITEM = {
  registrationDate: '2026-12-01',
  inss: '99999999999',
  companyId: '0999999999',
  workPlaceId: 'SYNTHETIC0001',
  clientReference: 'flie-probe-1',
} as const;

let keyPair: Promise<CryptoKeyPair> | undefined;

/**
 * One synthetic RSA key pair for the whole file. Making an RSA key searches for large primes,
 * which takes a varying and, on a busy machine, long time; no test needs a key of its own.
 */
function rsaKeys(): Promise<CryptoKeyPair> {
  keyPair ??= crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify'],
  ) as Promise<CryptoKeyPair>;
  return keyPair;
}

/**
 * The measurement signs 100 envelopes on purpose, half of them with 200 registrations, and its
 * time follows the machine's load rather than the code: 0.4 s on an idle 4-core machine, several
 * seconds while other checks share it.
 */
const MEASUREMENT_TIMEOUT_MS = 30_000;

function bytes(base64Text: string): Uint8Array {
  return Uint8Array.from(atob(base64Text), (c) => c.charCodeAt(0));
}

async function verifies(publicKey: CryptoKey, signatureValue: string, signedInfo: string) {
  return crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    publicKey,
    bytes(signatureValue),
    new TextEncoder().encode(signedInfo),
  );
}

describe('exclusive canonicalisation used by the CIAW probe', () => {
  it('declares only visibly used prefixes and sorts attributes as C14N requires', () => {
    const tree = el(
      'soapenv:Envelope',
      {},
      el('soapenv:Body', { 'wsu:Id': 'b', Zeta: '1', Alpha: 'a"<&\n' }, el('v1:X', {}, 'a<b & c>')),
    );
    expect(canonicalize(tree)).toBe(
      '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">' +
        '<soapenv:Body xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd"' +
        ' Alpha="a&quot;&lt;&amp;&#xA;" Zeta="1" wsu:Id="b">' +
        '<v1:X xmlns:v1="http://socialsecurity.be/presenceregistration/v1">a&lt;b &amp; c&gt;</v1:X>' +
        '</soapenv:Body></soapenv:Envelope>',
    );
  });

  it('refuses more than 200 registrations in one call', () => {
    expect(() => registerPresencesBody(Array.from({ length: 201 }, () => ITEM))).toThrow();
  });
});

describe('CIAW WS-Security probe (BE1)', () => {
  it('runs in workerd', () => {
    expect(navigator.userAgent).toBe('Cloudflare-Workers');
  });

  it('builds a synthetic self-signed certificate whose signature checks out', async () => {
    const keys = await rsaKeys();
    const certificate = await syntheticCertificate(keys, 'Synthetic Test Company', NOW);
    expect(certificate[0]).toBe(0x30);
    expect(certificate.length).toBeGreaterThan(600);
  });

  it('signs an STS RequestSecurityToken to the X.509 token profile', async () => {
    const keys = await rsaKeys();
    const certificateDer = await syntheticCertificate(keys, 'Synthetic Test Company', NOW);
    const signed = await signStsRequest({
      privateKey: keys.privateKey,
      certificateDer,
      expeditorNumber: EXPEDITOR,
      now: NOW,
    });

    expect(signed.references.map((reference) => reference.id)).toEqual(['X509-1', 'TS-1', 'id-1']);
    expect(signed.xml).toContain('<wsu:Expires>2026-12-01T07:05:00Z</wsu:Expires>');
    expect(signed.xml).toContain('<auth:Value>000000</auth:Value>');
    expect(await verifies(keys.publicKey, signed.signatureValue, signed.signedInfo)).toBe(true);

    // The SignedInfo in the document is byte-identical to the signed one.
    expect(signed.xml).toContain(
      signed.signedInfo.replace(' xmlns:ds="http://www.w3.org/2000/09/xmldsig#"', ''),
    );
    // A change to the body breaks the body digest.
    const other = await signStsRequest({
      privateKey: keys.privateKey,
      certificateDer,
      expeditorNumber: '000001',
      now: NOW,
    });
    expect(other.references[2]?.digest).not.toBe(signed.references[2]?.digest);
    expect(await verifies(keys.publicKey, signed.signatureValue, other.signedInfo)).toBe(false);
  });

  it('signs a registerPresences call with the assertion carried verbatim (SAML holder-of-key)', async () => {
    const keys = await rsaKeys();
    const signed = await signRegisterPresences({
      privateKey: keys.privateKey,
      assertionXml: ASSERTION,
      assertionId: ASSERTION_ID,
      now: NOW,
      items: [ITEM],
    });

    expect(signed.xml).toContain(ASSERTION);
    expect(signed.references.map((reference) => reference.id)).toEqual(['TS-2', 'id-2']);
    expect(signed.xml).toContain(`>${ASSERTION_ID}</wsse:KeyIdentifier>`);
    expect(signed.xml).toMatch(/<types:INSS xmlns:types="[^"]+">99999999999<\/types:INSS>/);
    expect(await verifies(keys.publicKey, signed.signatureValue, signed.signedInfo)).toBe(true);
  });

  it(
    'measures signing time inside the runtime',
    async () => {
      const keys = await rsaKeys();
      const certificateDer = await syntheticCertificate(keys, 'Synthetic Test Company', NOW);
      const rounds = 50;
      let started = performance.now();
      for (let i = 0; i < rounds; i += 1) {
        await signStsRequest({
          privateKey: keys.privateKey,
          certificateDer,
          expeditorNumber: EXPEDITOR,
          now: NOW,
        });
      }
      const sts = (performance.now() - started) / rounds;
      const items = Array.from({ length: 200 }, (_, i) => ({
        ...ITEM,
        clientReference: `flie-probe-${i}`,
      }));
      started = performance.now();
      for (let i = 0; i < rounds; i += 1) {
        await signRegisterPresences({
          privateKey: keys.privateKey,
          assertionXml: ASSERTION,
          assertionId: ASSERTION_ID,
          now: NOW,
          items,
        });
      }
      const register = (performance.now() - started) / rounds;
      // Recorded in docs/test-and-release-evidence-details.md under Belgian activation.
      console.log(`BE1 CIAW STS request: ${sts.toFixed(3)} ms per signed envelope (workerd clock)`);
      console.log(
        `BE1 CIAW registerPresences x200: ${register.toFixed(3)} ms per signed envelope (workerd clock)`,
      );
      expect(sts).toBeGreaterThanOrEqual(0);
    },
    MEASUREMENT_TIMEOUT_MS,
  );
});
