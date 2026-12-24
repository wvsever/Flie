import type { RecordSealer } from '../../application/sealed-records';
import type { Env } from '../env';
import { fromBase64, toBase64Url } from './official-id-cipher';

const encoder = new TextEncoder();
const decoder = new TextDecoder();
/** Derives a key of its own from the secret, so no key seals two kinds of data. */
const PURPOSE = 'flie/personal-records/v1';

/**
 * Personal records at rest (ADR 0153): AES-256-GCM through Web Crypto with a fresh 96-bit IV per
 * text. The key is derived with HKDF-SHA-256 from the Worker secret OFFICIAL_ID_KEY, 32 random
 * bytes in base64, which also seals national numbers (ADR 0019). Stored form:
 * `v1.<iv>.<ciphertext>`, base64url.
 */
export class RecordCipher implements RecordSealer {
  private constructor(private readonly key: CryptoKey) {}

  /** The cipher for the configured secret, or null when it is missing or not a 256-bit key. */
  static async fromSecret(secret: string | undefined): Promise<RecordCipher | null> {
    const raw = secret === undefined ? null : fromBase64(secret.trim());
    if (raw?.length !== 32) return null;
    const master = await crypto.subtle.importKey('raw', raw, 'HKDF', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      {
        name: 'HKDF',
        hash: 'SHA-256',
        salt: new Uint8Array(),
        info: encoder.encode(PURPOSE),
      },
      master,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt'],
    );
    return new RecordCipher(key);
  }

  async seal(scope: string, ownerId: string, value: unknown): Promise<string> {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const sealed = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: bound(scope, ownerId) },
      this.key,
      encoder.encode(JSON.stringify(value)),
    );
    return `v1.${toBase64Url(iv)}.${toBase64Url(new Uint8Array(sealed))}`;
  }

  async open(scope: string, ownerId: string, stored: string): Promise<unknown> {
    const [version, iv, sealed, more] = stored.split('.');
    if (version !== 'v1' || iv === undefined || sealed === undefined || more !== undefined)
      return undefined;
    const ivBytes = fromBase64(iv);
    const sealedBytes = fromBase64(sealed);
    if (ivBytes?.length !== 12 || sealedBytes === null) return undefined;
    try {
      const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: ivBytes, additionalData: bound(scope, ownerId) },
        this.key,
        sealedBytes,
      );
      return JSON.parse(decoder.decode(plain));
    } catch {
      return undefined;
    }
  }
}

const bound = (scope: string, ownerId: string): Uint8Array =>
  encoder.encode(JSON.stringify([scope, ownerId]));

/** The installation's sealer, or null without a key: then nothing may be stored or read. */
export const recordSealer = (env: Pick<Env, 'OFFICIAL_ID_KEY'>): Promise<RecordSealer | null> =>
  RecordCipher.fromSecret(env.OFFICIAL_ID_KEY);
