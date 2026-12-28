import type { LocalDate } from '../domain/dates';
import type { PhotoType } from '../domain/photos';
import type { SnagState } from '../domain/snags';

/** A stored photo of a snag, as the list shows it; the object key stays on the server. */
export interface SnagPhotoRef {
  readonly id: string;
  readonly createdAt: string;
}

/** A stored snag with the names it shows, filled in on read. */
export interface Snag {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly projectId: string | null;
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  readonly location: string;
  readonly description: string;
  readonly responsibleEmployerId: string | null;
  readonly responsibleName: string | null;
  /** The last day to have it ready; null while none is agreed. */
  readonly fixBy: LocalDate | null;
  readonly state: SnagState;
  readonly version: number;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
  /** When it reached its current state: the last change other than naming who fixes it. */
  readonly stateSince: string;
  readonly updatedAt: string;
  readonly photos: readonly SnagPhotoRef[];
}

/** A snag as the list of all sites shows it: no photos and nobody who recorded it. */
export type OpenSnag = Pick<
  Snag,
  | 'id'
  | 'worksiteId'
  | 'siteLabel'
  | 'location'
  | 'description'
  | 'responsibleEmployerId'
  | 'responsibleName'
  | 'fixBy'
  | 'state'
>;

export interface NewSnag {
  readonly id: string;
  readonly worksiteId: string;
  readonly workOrderId: string | null;
  readonly location: string;
  readonly description: string;
  readonly responsibleEmployerId: string | null;
  readonly fixBy: LocalDate | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
}

/** One row of a snag's history; its id is the client's mutation id. */
export interface SnagChange {
  readonly id: string;
  readonly snagId: string;
  readonly action: 'record' | 'assign' | 'fix' | 'accept' | 'reopen';
  readonly actorUserId: string;
  readonly stateAfter: SnagState;
  readonly responsibleEmployerId: string | null;
  readonly versionAfter: number;
  readonly occurredAt: string;
}

/** Someone who can be named responsible: the company itself or another active employer. */
export interface SnagParty {
  readonly id: string;
  readonly displayName: string;
  readonly ownCompany: boolean;
}

export interface SnagPhoto {
  readonly id: string;
  readonly snagId: string;
  readonly uploaderUserId: string;
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly sha256: string;
  readonly state: 'reserved' | 'stored';
  readonly createdAt: string;
}

/** Persistence for snags. Every change is written with its history row and audit event. */
export interface SnagStore {
  get(id: string): Promise<Snag | null>;
  /** A site's snags, oldest first, at most 500. */
  listForSite(worksiteId: string): Promise<Snag[]>;
  /** The snags on every site of a project, by site and then oldest first, at most 1000. */
  listForProject(projectId: string): Promise<Snag[]>;
  /**
   * What is not accepted yet on active sites, on these sites or on all when null: by site, then
   * the earliest day to be ready first.
   */
  listUnaccepted(worksiteIds: readonly string[] | null, limit: number): Promise<OpenSnag[]>;
  countForSite(worksiteId: string): Promise<number>;
  /** Open snags per site, for these sites; a site without open snags is left out. */
  countOpenForSites(
    worksiteIds: readonly string[],
  ): Promise<{ worksiteId: string; count: number }[]>;
  /** Active employers, the company itself first. */
  parties(): Promise<SnagParty[]>;
  /** The site of a work order, or null when there is none. */
  workOrderSite(workOrderId: string): Promise<string | null>;
  /** Open work orders of a site, for a manager to link a snag to: id and title. */
  openWorkOrders(worksiteId: string): Promise<{ id: string; title: string }[]>;
  getChange(id: string): Promise<SnagChange | null>;
  /** Inserts the snag with its first change; 'duplicate-id' when the id or mutation id exists. */
  create(snag: NewSnag, change: SnagChange): Promise<'created' | 'duplicate-id'>;
  /**
   * Applies a change when the snag is still at `expectedVersion`; 'duplicate-id' when the
   * mutation id was used before.
   */
  update(
    change: SnagChange,
    expectedVersion: number,
    fixBy: LocalDate | null,
  ): Promise<'updated' | 'stale' | 'duplicate-id'>;

  getPhoto(id: string): Promise<SnagPhoto | null>;
  /** Reserved and stored photos of a snag. */
  countPhotos(snagId: string): Promise<number>;
  reservePhoto(photo: SnagPhoto): Promise<'reserved' | 'duplicate-id'>;
  /** Marks a reservation stored, with an audit event. */
  markPhotoStored(id: string, actorUserId: string, at: string): Promise<void>;
  /** Reservations created before the instant, oldest first. */
  staleReservations(before: string, limit: number): Promise<SnagPhoto[]>;
  deleteReservation(id: string): Promise<void>;
  /** Stored photos of accepted snags, stored before the instant, oldest first. */
  expiredPhotos(before: string, limit: number): Promise<SnagPhoto[]>;
  /** Deletes stored photos' records with their audit events (objects go first, by the caller). */
  deleteExpiredPhotos(ids: readonly string[], at: string): Promise<void>;
}
