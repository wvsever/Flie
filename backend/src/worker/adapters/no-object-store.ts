import type { ObjectStore, StoredObject } from '../../application/ports';

/**
 * Stands in for R2 when an installation has no bucket, as a free public demo may (ADR 0016).
 * Nothing is ever stored: reads find nothing and deletes have nothing to remove. The Worker
 * refuses photo uploads before they get here; a write that still arrives fails loudly.
 */
export class NoObjectStore implements ObjectStore {
  put(): Promise<void> {
    return Promise.reject(new Error('No object storage is configured for this installation.'));
  }

  get(): Promise<StoredObject | null> {
    return Promise.resolve(null);
  }

  delete(): Promise<void> {
    return Promise.resolve();
  }
}
