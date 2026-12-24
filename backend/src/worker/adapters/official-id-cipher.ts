/**
 * Encryption at rest for national numbers (ADR 0019): AES-256-GCM through Web Crypto, with a
 * fresh 96-bit IV per value and the owner's id as additional authenticated data, so a value
 * copied to another record does not decrypt. The key is the Worker secret OFFICIAL_ID_KEY,
 * 32 random bytes in base64. Stored form: `v1.<iv>.<ciphertext>`, base64url.
 */
const encoder = new TextEncoder();
const decoder = new TextDecoder();

export function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

export function fromBase64(value: string): Uint8Array<ArrayBuffer> | null {
  try {
    const binary = atob(value.replaceAll('-', '+').replaceAll('_', '/'));
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
  } catch {
    return null;
  }
}

export class OfficialIdCipher {
  private constructor(private readonly key: CryptoKey) {}

  /** The cipher for the configured secret, or null when it is missing or not a 256-bit key. */
  static async fromSecret(secret: string | undefined): Promise<OfficialIdCipher | null> {
    if (secret === undefined) return null;
    const raw = fromBase64(secret.trim());
    if (raw?.length !== 32) return null;
    const key = await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, [
      'encrypt',
      'decrypt',
    ]);
    return new OfficialIdCipher(key);
  }

  async encrypt(plain: string, ownerId: string): Promise<string> {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const sealed = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: encoder.encode(ownerId) },
      this.key,
      encoder.encode(plain),
    );
    return `v1.${toBase64Url(iv)}.${toBase64Url(new Uint8Array(sealed))}`;
  }

  /** The plain value, or null when it was sealed for another owner, altered or for another key. */
  async decrypt(stored: string, ownerId: string): Promise<string | null> {
    const [version, iv, sealed] = stored.split('.');
    if (version !== 'v1' || iv === undefined || sealed === undefined) return null;
    const ivBytes = fromBase64(iv);
    const sealedBytes = fromBase64(sealed);
    if (ivBytes?.length !== 12 || sealedBytes === null) return null;
    try {
      const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: ivBytes, additionalData: encoder.encode(ownerId) },
        this.key,
        sealedBytes,
      );
      return decoder.decode(plain);
    } catch {
      return null;
    }
  }
}
