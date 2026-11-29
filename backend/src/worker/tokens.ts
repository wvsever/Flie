import type { Random, TokenHasher } from '../application/identity-ports';

function base64url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Random values from the platform CSPRNG (Web Crypto). */
export const webRandom: Random = {
  token: () => base64url(crypto.getRandomValues(new Uint8Array(32))),
  uuid: () => crypto.randomUUID(),
};

/** SHA-256 of a high-entropy random token, hex-encoded, via Web Crypto. */
export const sha256Hex: TokenHasher = async (token) => {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
};

/** SHA-256 of a byte string, hex-encoded, via Web Crypto. */
export async function sha256OfBytes(bytes: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
