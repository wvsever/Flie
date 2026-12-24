import type { PhotoSealer } from '../../application/sealed-photos';
import type { Env } from '../env';
import { fromBase64 } from './official-id-cipher';

const encoder = new TextEncoder();
/** A key of its own, so none seals two kinds of data. */
const PURPOSE = 'flie/personal-photos/v1';
const VERSION = 1;
const IV_BYTES = 12;

/**
 * Photos at rest (ADR 0159): AES-256-GCM through Web Crypto with a fresh 96-bit IV per photo. The
 * key is derived with HKDF-SHA-256 from the Worker secret OFFICIAL_ID_KEY, as for records (ADR
 * 0153). Stored form: one version byte, the IV, then the ciphertext with its tag.
 */
class PhotoCipher implements PhotoSealer {
  constructor(private readonly key: CryptoKey) {}

  async seal(photoId: string, bytes: Uint8Array): Promise<Uint8Array> {
    const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
    const sealed = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: encoder.encode(photoId) },
      this.key,
      bytes,
    );
    const stored = new Uint8Array(1 + IV_BYTES + sealed.byteLength);
    stored[0] = VERSION;
    stored.set(iv, 1);
    stored.set(new Uint8Array(sealed), 1 + IV_BYTES);
    return stored;
  }

  async open(photoId: string, sealed: Uint8Array): Promise<Uint8Array | null> {
    if (sealed[0] !== VERSION) return null;
    try {
      const plain = await crypto.subtle.decrypt(
        {
          name: 'AES-GCM',
          iv: sealed.subarray(1, 1 + IV_BYTES),
          additionalData: encoder.encode(photoId),
        },
        this.key,
        sealed.subarray(1 + IV_BYTES),
      );
      return new Uint8Array(plain);
    } catch {
      return null;
    }
  }
}

/** The installation's photo sealer, or null without a 256-bit key: then no photo is stored. */
export async function photoSealer(env: Pick<Env, 'OFFICIAL_ID_KEY'>): Promise<PhotoSealer | null> {
  const raw = env.OFFICIAL_ID_KEY === undefined ? null : fromBase64(env.OFFICIAL_ID_KEY.trim());
  if (raw?.length !== 32) return null;
  const master = await crypto.subtle.importKey('raw', raw, 'HKDF', false, ['deriveKey']);
  const info = encoder.encode(PURPOSE);
  return new PhotoCipher(
    await crypto.subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(), info },
      master,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt'],
    ),
  );
}
