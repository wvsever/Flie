/**
 * BE1 probe, not an adapter: builds and signs Checkinatwork (CIAW) SOAP
 * requests to the security profile published for PresenceRegistration v1.11,
 * with Web Crypto only, no library and no network.
 *
 * Published profile (retrieved 30 November 2026, see docs/belgium.md):
 * - The PresenceRegistration endpoints use the SAML Token Profile,
 *   holder-of-key, SHA-256 (WS-SecurityPolicy Basic256Sha256). The contract
 *   archive also ships an X.509 Token Profile SHA-256 WSDL.
 * - The consumer first asks the SecurityTokenService v2 for a SAML 1.1
 *   assertion with a WS-Trust 1.3 RequestSecurityToken claiming its expeditor
 *   number. That request is signed to the X.509 profile: a BinarySecurityToken
 *   with the certificate, a Timestamp valid for at most 5 minutes and an
 *   XML signature over the token, the timestamp and the body, each reference
 *   exclusive-canonicalised and hashed with SHA-256, signed RSA-SHA256.
 * - The business call carries the STS assertion unchanged, a Timestamp and a
 *   signature over the timestamp and the body, whose KeyInfo names the
 *   assertion by its AssertionID. The STS response itself is not signed at
 *   message level; the assertion inside it is signed by the STS.
 * - Transport is one-way TLS. No client TLS certificate is involved.
 *
 * The XML here is produced from a small element tree whose serialisation is
 * already exclusive canonical XML, so the digests can be computed without a
 * general XML parser. Parsing the STS response is not probed; the assertion
 * is treated as an opaque string to be copied verbatim.
 *
 * Self-contained on purpose: no imports, so a one-off Node script can load it
 * for independent verification with another canonicaliser.
 */

export const NS = {
  soapenv: 'http://schemas.xmlsoap.org/soap/envelope/',
  wsse: 'http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd',
  wsu: 'http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd',
  ds: 'http://www.w3.org/2000/09/xmldsig#',
  wst: 'http://docs.oasis-open.org/ws-sx/ws-trust/200512',
  auth: 'http://schemas.xmlsoap.org/ws/2006/12/authorization',
  v1: 'http://socialsecurity.be/presenceregistration/v1',
  types: 'http://socialsecurity.be/presenceregistration/schemas/v1',
} as const;

export type Prefix = keyof typeof NS;

const ALG = {
  excC14n: 'http://www.w3.org/2001/10/xml-exc-c14n#',
  rsaSha256: 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
  sha256: 'http://www.w3.org/2001/04/xmlenc#sha256',
  base64Binary:
    'http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-soap-message-security-1.0#Base64Binary',
  x509v3: 'http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-x509-token-profile-1.0#X509v3',
  samlAssertionId:
    'http://docs.oasis-open.org/wss/oasis-wss-saml-token-profile-1.0#SAMLAssertionID',
  samlV11: 'http://docs.oasis-open.org/wss/oasis-wss-saml-token-profile-1.1#SAMLV1.1',
  issue: 'http://docs.oasis-open.org/ws-sx/ws-trust/200512/Issue',
  authClaims: 'http://schemas.xmlsoap.org/ws/2006/12/authorization/authclaims',
} as const;

export const STS_ENDPOINT_SIMULATION =
  'https://services-sim.socialsecurity.be/SecurityTokenService/v2';
export const PRESENCE_REGISTRATION_ENDPOINT_SIMULATION =
  'https://services-sim.socialsecurity.be/PresenceRegistration/v1';
export const SOAP_ACTION_REGISTER =
  'http://socialsecurity.be/presenceregistration/v1/registerPresences';

// ---------------------------------------------------------------------------
// Element tree and exclusive XML canonicalisation (no InclusiveNamespaces).

export interface XmlElement {
  readonly kind: 'element';
  readonly prefix: Prefix;
  readonly local: string;
  /** Attribute name is `local` (no namespace) or `prefix:local`. */
  readonly attributes: Readonly<Record<string, string>>;
  readonly children: readonly XmlNode[];
}

/** Text copied verbatim into the document, never canonicalised (the STS assertion). */
export interface RawXml {
  readonly kind: 'raw';
  readonly xml: string;
}

export type XmlNode = XmlElement | RawXml | string;

export function el(
  name: `${Prefix}:${string}`,
  attributes: Readonly<Record<string, string>> = {},
  ...children: XmlNode[]
): XmlElement {
  const [prefix, local] = name.split(':') as [Prefix, string];
  return { kind: 'element', prefix, local, attributes, children };
}

function escapeText(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('\r', '&#xD;');
}

function escapeAttribute(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;')
    .replaceAll('\t', '&#x9;')
    .replaceAll('\n', '&#xA;')
    .replaceAll('\r', '&#xD;');
}

function attributeNamespace(name: string): string {
  const colon = name.indexOf(':');
  return colon < 0 ? '' : NS[name.slice(0, colon) as Prefix];
}

function attributeLocal(name: string): string {
  const colon = name.indexOf(':');
  return colon < 0 ? name : name.slice(colon + 1);
}

/**
 * Exclusive canonical form of an element subtree: each element declares the
 * prefixes it visibly uses that no rendered ancestor in the subtree declared,
 * declarations sorted by prefix, attributes by namespace URI then local name,
 * and no empty-element shorthand. Starting from the document root this is
 * also the document's serialisation.
 */
export function canonicalize(node: XmlNode, rendered: ReadonlySet<Prefix> = new Set()): string {
  if (typeof node === 'string') return escapeText(node);
  if (node.kind === 'raw') {
    throw new Error('A verbatim fragment is never part of a signed reference.');
  }
  const used = new Set<Prefix>([node.prefix]);
  for (const name of Object.keys(node.attributes)) {
    const colon = name.indexOf(':');
    if (colon >= 0) used.add(name.slice(0, colon) as Prefix);
  }
  const declare = [...used].filter((prefix) => !rendered.has(prefix)).sort();
  const inScope = new Set<Prefix>([...rendered, ...declare]);
  const attributes = Object.entries(node.attributes).sort(([a], [b]) => {
    const byNamespace = attributeNamespace(a).localeCompare(attributeNamespace(b), 'en');
    return byNamespace !== 0
      ? byNamespace
      : attributeLocal(a) < attributeLocal(b)
        ? -1
        : attributeLocal(a) > attributeLocal(b)
          ? 1
          : 0;
  });
  const qname = `${node.prefix}:${node.local}`;
  const open =
    `<${qname}` +
    declare.map((prefix) => ` xmlns:${prefix}="${escapeAttribute(NS[prefix])}"`).join('') +
    attributes.map(([name, value]) => ` ${name}="${escapeAttribute(value)}"`).join('') +
    '>';
  const inner = node.children
    .map((child) =>
      typeof child !== 'string' && child.kind === 'raw' ? child.xml : canonicalize(child, inScope),
    )
    .join('');
  return `${open}${inner}</${qname}>`;
}

/** Finds the element with the given wsu:Id. */
function findById(node: XmlNode, id: string): XmlElement | undefined {
  if (typeof node === 'string' || node.kind === 'raw') return undefined;
  if (node.attributes['wsu:Id'] === id) return node;
  for (const child of node.children) {
    const found = findById(child, id);
    if (found !== undefined) return found;
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// Encoding helpers.

const encoder = new TextEncoder();

export function base64(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export async function sha256Base64(text: string): Promise<string> {
  return base64(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(text))));
}

// ---------------------------------------------------------------------------
// A minimal DER writer, enough for a synthetic self-signed test certificate.

function derLength(length: number): number[] {
  if (length < 0x80) return [length];
  const bytes: number[] = [];
  for (let rest = length; rest > 0; rest >>= 8) bytes.unshift(rest & 0xff);
  return [0x80 | bytes.length, ...bytes];
}

function der(tag: number, ...contents: readonly Uint8Array[]): Uint8Array {
  const body = contents.reduce((sum, part) => sum + part.length, 0);
  const head = [tag, ...derLength(body)];
  const out = new Uint8Array(head.length + body);
  out.set(head, 0);
  let offset = head.length;
  for (const part of contents) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

const seq = (...parts: Uint8Array[]): Uint8Array => der(0x30, ...parts);

function oid(dotted: string): Uint8Array {
  const arcs = dotted.split('.').map(Number);
  const bytes = [(arcs[0] ?? 0) * 40 + (arcs[1] ?? 0)];
  for (const arc of arcs.slice(2)) {
    const chunk = [arc & 0x7f];
    for (let rest = arc >> 7; rest > 0; rest >>= 7) chunk.unshift(0x80 | (rest & 0x7f));
    bytes.push(...chunk);
  }
  return der(0x06, new Uint8Array(bytes));
}

function utcTime(date: Date): Uint8Array {
  const pad = (n: number): string => String(n).padStart(2, '0');
  const text =
    pad(date.getUTCFullYear() % 100) +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z';
  return der(0x17, encoder.encode(text));
}

function name(commonName: string): Uint8Array {
  return seq(
    der(0x31, seq(oid('2.5.4.6'), der(0x13, encoder.encode('BE')))),
    der(0x31, seq(oid('2.5.4.3'), der(0x0c, encoder.encode(commonName)))),
  );
}

/**
 * Self-signs a synthetic X.509 v3 certificate (SHA256withRSA) with the key
 * usages of the official self-signed example: digitalSignature and
 * nonRepudiation, not a CA. Test use only.
 */
export async function syntheticCertificate(
  keys: CryptoKeyPair,
  commonName: string,
  notBefore: Date,
): Promise<Uint8Array> {
  const sha256WithRsa = seq(oid('1.2.840.113549.1.1.11'), der(0x05));
  const serial = crypto.getRandomValues(new Uint8Array(16));
  serial[0] = (serial[0] ?? 0) & 0x7f;
  const spki = new Uint8Array(
    (await crypto.subtle.exportKey('spki', keys.publicKey)) as ArrayBuffer,
  );
  const notAfter = new Date(notBefore.getTime() + 365 * 24 * 3600 * 1000);
  const extensions = der(
    0xa3,
    seq(
      seq(oid('2.5.29.19'), der(0x01, new Uint8Array([0xff])), der(0x04, seq())),
      seq(
        oid('2.5.29.15'),
        der(0x01, new Uint8Array([0xff])),
        der(0x04, der(0x03, new Uint8Array([0x06, 0xc0]))),
      ),
    ),
  );
  const tbs = seq(
    der(0xa0, der(0x02, new Uint8Array([0x02]))),
    der(0x02, serial),
    sha256WithRsa,
    name(commonName),
    seq(utcTime(notBefore), utcTime(notAfter)),
    name(commonName),
    spki,
    extensions,
  );
  const signature = new Uint8Array(
    await crypto.subtle.sign('RSASSA-PKCS1-v1_5', keys.privateKey, tbs),
  );
  return seq(tbs, sha256WithRsa, der(0x03, new Uint8Array([0x00]), signature));
}

// ---------------------------------------------------------------------------
// WS-Security headers.

export interface SignedReference {
  readonly id: string;
  readonly digest: string;
}

export interface SignedEnvelope {
  readonly xml: string;
  readonly signedInfo: string;
  readonly signatureValue: string;
  readonly references: readonly SignedReference[];
}

function timestamp(id: string, created: Date, lifetimeSeconds: number): XmlElement {
  if (lifetimeSeconds > 300)
    throw new Error('The platform accepts a timestamp of at most 5 minutes.');
  const iso = (date: Date): string => date.toISOString().replace(/\.\d{3}Z$/, 'Z');
  return el(
    'wsu:Timestamp',
    { 'wsu:Id': id },
    el('wsu:Created', {}, iso(created)),
    el('wsu:Expires', {}, iso(new Date(created.getTime() + lifetimeSeconds * 1000))),
  );
}

async function signedInfoFor(
  envelopeWithoutSignature: XmlElement,
  ids: readonly string[],
): Promise<{ signedInfo: XmlElement; references: SignedReference[] }> {
  const references: SignedReference[] = [];
  for (const id of ids) {
    const target = findById(envelopeWithoutSignature, id);
    if (target === undefined) throw new Error(`No element with wsu:Id ${id}.`);
    references.push({ id, digest: await sha256Base64(canonicalize(target)) });
  }
  const signedInfo = el(
    'ds:SignedInfo',
    {},
    el('ds:CanonicalizationMethod', { Algorithm: ALG.excC14n }),
    el('ds:SignatureMethod', { Algorithm: ALG.rsaSha256 }),
    ...references.map((reference) =>
      el(
        'ds:Reference',
        { URI: `#${reference.id}` },
        el('ds:Transforms', {}, el('ds:Transform', { Algorithm: ALG.excC14n })),
        el('ds:DigestMethod', { Algorithm: ALG.sha256 }),
        el('ds:DigestValue', {}, reference.digest),
      ),
    ),
  );
  return { signedInfo, references };
}

function envelope(
  securityChildren: readonly XmlNode[],
  bodyId: string,
  payload: XmlElement,
): XmlElement {
  return el(
    'soapenv:Envelope',
    {},
    el(
      'soapenv:Header',
      {},
      el('wsse:Security', { 'soapenv:mustUnderstand': '1' }, ...securityChildren),
    ),
    el('soapenv:Body', { 'wsu:Id': bodyId }, payload),
  );
}

async function sign(
  privateKey: CryptoKey,
  securityBefore: readonly XmlNode[],
  keyInfo: XmlElement,
  bodyId: string,
  payload: XmlElement,
  referenceIds: readonly string[],
): Promise<SignedEnvelope> {
  // Digests are taken over subtrees, which exclusive canonicalisation makes
  // independent of where the Signature element later lands in the header.
  const unsigned = envelope(securityBefore, bodyId, payload);
  const { signedInfo, references } = await signedInfoFor(unsigned, referenceIds);
  const signedInfoC14n = canonicalize(signedInfo);
  const signatureValue = base64(
    new Uint8Array(
      await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, encoder.encode(signedInfoC14n)),
    ),
  );
  const signature = el(
    'ds:Signature',
    {},
    signedInfo,
    el('ds:SignatureValue', {}, signatureValue),
    el('ds:KeyInfo', {}, keyInfo),
  );
  const signed = envelope([...securityBefore, signature], bodyId, payload);
  return {
    xml: `<?xml version="1.0" encoding="UTF-8"?>${canonicalize(signed)}`,
    signedInfo: signedInfoC14n,
    signatureValue,
    references,
  };
}

/**
 * Step 1: the WS-Trust RequestSecurityToken to the STS, claiming the
 * expeditor number, signed to the X.509 token profile.
 */
export async function signStsRequest(input: {
  readonly privateKey: CryptoKey;
  readonly certificateDer: Uint8Array;
  readonly expeditorNumber: string;
  readonly now: Date;
}): Promise<SignedEnvelope> {
  const rst = el(
    'wst:RequestSecurityToken',
    {},
    el('wst:TokenType', {}, ALG.samlV11),
    el('wst:RequestType', {}, ALG.issue),
    el(
      'wst:Claims',
      { Dialect: ALG.authClaims },
      el(
        'auth:ClaimType',
        { Uri: 'urn:be:smals:expeditor:number' },
        el('auth:Value', {}, input.expeditorNumber),
      ),
    ),
  );
  const token = el(
    'wsse:BinarySecurityToken',
    { EncodingType: ALG.base64Binary, ValueType: ALG.x509v3, 'wsu:Id': 'X509-1' },
    base64(input.certificateDer),
  );
  return sign(
    input.privateKey,
    [token, timestamp('TS-1', input.now, 300)],
    el(
      'wsse:SecurityTokenReference',
      {},
      el('wsse:Reference', { URI: '#X509-1', ValueType: ALG.x509v3 }),
    ),
    'id-1',
    rst,
    ['X509-1', 'TS-1', 'id-1'],
  );
}

export interface PresenceRegistrationRequest {
  /** Europe/Brussels calendar date, today or tomorrow. */
  readonly registrationDate: string;
  readonly inss: string;
  readonly companyId: string;
  readonly workPlaceId: string;
  readonly clientReference?: string;
}

export function registerPresencesBody(items: readonly PresenceRegistrationRequest[]): XmlElement {
  if (items.length < 1 || items.length > 200) throw new Error('One to 200 registrations per call.');
  return el(
    'v1:RegisterPresencesRequest',
    {},
    ...items.map((item) =>
      el(
        'v1:PresenceRegistrationRequest',
        {},
        el('types:RegistrationDate', {}, item.registrationDate),
        el('types:INSS', {}, item.inss),
        el('types:CompanyID', {}, item.companyId),
        el('types:WorkPlaceId', {}, item.workPlaceId),
        ...(item.clientReference === undefined
          ? []
          : [el('types:ClientPresenceRegistrationReference', {}, item.clientReference)]),
      ),
    ),
  );
}

/**
 * Step 2: a registerPresences call with the STS assertion copied verbatim and
 * a holder-of-key signature over the timestamp and the body.
 */
export async function signRegisterPresences(input: {
  readonly privateKey: CryptoKey;
  readonly assertionXml: string;
  readonly assertionId: string;
  readonly now: Date;
  readonly items: readonly PresenceRegistrationRequest[];
}): Promise<SignedEnvelope> {
  return sign(
    input.privateKey,
    [{ kind: 'raw', xml: input.assertionXml }, timestamp('TS-2', input.now, 300)],
    el(
      'wsse:SecurityTokenReference',
      {},
      el('wsse:KeyIdentifier', { ValueType: ALG.samlAssertionId }, input.assertionId),
    ),
    'id-2',
    registerPresencesBody(input.items),
    ['TS-2', 'id-2'],
  );
}
