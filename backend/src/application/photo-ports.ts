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

/**
 * A photo the office shared with a project's customers (BC18 slice 3, ADR 0029), as customers and
 * the read-only link may see it: never the uploader, the work order or its text.
 */
export interface SharedPhoto {
  readonly photoId: string;
  readonly siteLabel: string;
  /** When the photo reached the server: the closest Flie has to when it was taken. */
  readonly uploadedAt: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly objectKey: string;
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
  /**
   * Deletes stored photos' records, each with an audit event and its share row, in one call (the
   * objects are deleted first by the caller).
   */
  deleteExpired(ids: readonly string[], at: string): Promise<void>;
  /** When each stored photo of an order was shared with customers; unshared photos are absent. */
  sharedAt(workOrderId: string): Promise<ReadonlyMap<string, string>>;
  /**
   * Shares a stored photo with a project's customers, with its audit event, in one batch. The
   * row is written only while the photo is stored, its site belongs to the project and the
   * project is active. 'already' when it was shared before; 'refused' when a condition failed.
   */
  share(
    photoId: string,
    projectId: string,
    actorId: string,
    at: string,
  ): Promise<'shared' | 'already' | 'refused'>;
  /** Stops sharing at once, with its audit event; false when the photo was not shared. */
  unshare(photoId: string, actorId: string, at: string): Promise<boolean>;
  /**
   * The project's shared photos, newest first, at most `limit`: stored photos whose site still
   * belongs to the project.
   */
  listShared(projectId: string, limit: number): Promise<SharedPhoto[]>;
  /** One shared photo of the project, under the same conditions as listShared. */
  getShared(projectId: string, photoId: string): Promise<SharedPhoto | null>;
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
