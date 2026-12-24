/**
 * Photos kept encrypted (ADR 0159), for photos that can show something about an alleged offence.
 * `photoId` is bound into the sealed bytes, so they do not open as another photo.
 */
export interface PhotoSealer {
  seal(photoId: string, bytes: Uint8Array): Promise<Uint8Array>;
  /** Null when they were sealed for another photo or with another key, or were altered. */
  open(photoId: string, sealed: Uint8Array): Promise<Uint8Array | null>;
}
