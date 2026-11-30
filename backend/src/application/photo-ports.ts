import type { PhotoPolicy, PhotoType } from '../domain/photos';

export interface Photo {
  /** The client's id for the upload, so a retry finds it. */
  readonly id: string;
  readonly workOrderId: string;
  readonly uploaderUserId: string;
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly sha256: string;
  readonly state: 'reserved' | 'stored';
  readonly createdAt: string;
  readonly storedAt: string | null;
}

/** Photo records; the bytes live in the object store. */
export interface PhotoStore {
  get(id: string): Promise<Photo | null>;
  /** Stored photos of an order, oldest first. */
  listStored(workOrderId: string): Promise<Photo[]>;
  /** Reserved and stored photos of an order. */
  count(workOrderId: string): Promise<number>;
  /** Inserts a reservation; 'duplicate-id' when the id exists. */
  reserve(photo: Photo): Promise<'reserved' | 'duplicate-id'>;
  /** Marks a reservation stored, with an audit event. */
  markStored(id: string, actorUserId: string, at: string): Promise<void>;
  /** Reservations created before the instant, oldest first. */
  staleReservations(before: string, limit: number): Promise<Photo[]>;
  /** Deletes a reservation that was never stored. */
  deleteReservation(id: string): Promise<void>;
  /** Bytes and count of all photos, reserved ones included, since they will be stored. */
  usage(): Promise<{ bytes: number; count: number }>;
  /** Stored photos created before the instant whose work order is accepted, oldest first. */
  expired(before: string, limit: number): Promise<Photo[]>;
  /** Deletes stored photos' records, each with an audit event, in one call (the objects are deleted first by the caller). */
  deleteExpired(ids: readonly string[], at: string): Promise<void>;
  /** The saved policy, or null for the defaults. */
  getPolicy(): Promise<PhotoPolicy | null>;
  /** Saves when the stored version is still `expectedVersion` (0 for none yet). */
  savePolicy(
    policy: PhotoPolicy,
    expectedVersion: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
}
