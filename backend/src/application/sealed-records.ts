/**
 * Personal data kept encrypted (ADR 0153). A record's facts are sealed as one JSON text before they
 * reach the database, so an export, a backup or anyone with the database but not the key reads only
 * which record exists, whom or what it belongs to and until when it is kept.
 *
 * `scope` names the table and column and `ownerId` the record's own id. Both are bound into the
 * sealed text, so it does not open after being copied to another record or another column.
 */
export interface RecordSealer {
  seal(scope: string, ownerId: string, value: unknown): Promise<string>;
  /** Undefined when it was sealed for another record or with another key, or was altered. */
  open(scope: string, ownerId: string, sealed: string): Promise<unknown>;
}

/** Files kept the same way, such as a photo that belongs to a sealed record. */
export interface FileSealer {
  sealFile(scope: string, ownerId: string, file: Uint8Array): Promise<Uint8Array>;
  /** Undefined under the same conditions as `RecordSealer.open`. */
  openFile(scope: string, ownerId: string, sealed: Uint8Array): Promise<Uint8Array | undefined>;
}

/** The reason of a 503 when the installation has no key: nothing is stored unencrypted instead. */
export const NO_RECORD_KEY = 'personal-data-key-missing';
/** The reason of a 503 when a stored text does not open, such as after the key was replaced. */
export const RECORD_UNREADABLE = 'personal-data-unreadable';

/** Thrown when a stored text does not open; the server answers 503 `RECORD_UNREADABLE`. */
export class UnreadableRecord extends Error {
  constructor() {
    super(RECORD_UNREADABLE);
    this.name = 'UnreadableRecord';
  }
}

/** Thrown when something must be sealed or opened without a key; answered 503 `NO_RECORD_KEY`. */
export class MissingRecordKey extends Error {
  constructor() {
    super(NO_RECORD_KEY);
    this.name = 'MissingRecordKey';
  }
}

/** Opens a sealed object, or throws `UnreadableRecord`; never a half-read record. */
export async function openRecord<T extends object>(
  sealer: RecordSealer,
  scope: string,
  ownerId: string,
  sealed: string,
): Promise<T> {
  const value = await sealer.open(scope, ownerId, sealed);
  if (typeof value !== 'object' || value === null) throw new UnreadableRecord();
  return value as T;
}
