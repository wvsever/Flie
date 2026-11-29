/**
 * Repository and infrastructure ports. Adapters for a specific cloud live in
 * src/worker/adapters and implement these interfaces.
 */

/** Confirms the database is reachable and the schema is migrated. */
export interface DatabaseProbe {
  ping(): Promise<void>;
}

export interface StoredObject {
  readonly key: string;
  readonly size: number;
  readonly contentType: string | undefined;
  readonly body: ReadableStream<Uint8Array>;
}

export interface PutObjectOptions {
  readonly contentType: string;
}

/**
 * Private binary object storage (for example R2 or an S3-compatible store).
 * Objects are never public; access is authorised by the API before any call.
 */
export interface ObjectStore {
  put(
    key: string,
    body: ArrayBuffer | Uint8Array | string,
    options: PutObjectOptions,
  ): Promise<void>;
  get(key: string): Promise<StoredObject | null>;
  delete(key: string): Promise<void>;
}
