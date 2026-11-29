import type { PhotoType } from '../domain/photos';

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
}
