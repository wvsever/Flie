import type { LocalDate } from '../domain/dates';
import type { GroundWorksFields, Installation, Situation } from '../domain/ground-works';
import type { PhotoType } from '../domain/photos';

/** The office's ground-works record of one work order (BC27, ADR 0066). */
export interface GroundWorks extends GroundWorksFields {
  readonly workOrderId: string;
  readonly version: number;
  readonly updatedByName: string;
  readonly updatedAt: string;
}

export interface GroundWorksWrite extends GroundWorksFields {
  readonly workOrderId: string;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}

/**
 * A marked, not yet accepted order in the protected zone of a transport pipeline (ADR 0090): which
 * steps have a day recorded, never the days themselves.
 */
export interface PipelineWorks {
  readonly workOrderId: string;
  readonly title: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** The site's country: the decree is Belgian. */
  readonly country: string;
  readonly plannedOn: LocalDate;
  readonly answered: boolean;
  readonly startConfirmed: boolean;
  readonly findingsSigned: boolean;
}

/** A stored photo of a finding, as the page shows it; the object key stays on the server. */
export interface FindingPhotoRef {
  readonly id: string;
  readonly createdAt: string;
}

/** What a finding is about: a cable or pipe, or material that may hold asbestos (ADR 0096). */
export type FindingSubject = 'ground' | 'asbestos';

/** A cable or pipe found on site, with the names it shows filled in on read. */
export interface GroundFinding {
  readonly id: string;
  readonly workOrderId: string;
  readonly worksiteId: string;
  readonly subject: FindingSubject;
  readonly installation: Installation;
  readonly situation: Situation;
  readonly offsetCm: number | null;
  readonly damaged: boolean;
  readonly note: string | null;
  readonly recordedBy: string;
  readonly recordedByName: string;
  readonly recordedAt: string;
  readonly toldWhom: string | null;
  readonly toldAt: string | null;
  readonly toldByName: string | null;
  readonly version: number;
  readonly photos: readonly FindingPhotoRef[];
}

export interface NewGroundFinding {
  readonly id: string;
  readonly workOrderId: string;
  readonly worksiteId: string;
  readonly subject: FindingSubject;
  readonly installation: Installation;
  readonly situation: Situation;
  readonly offsetCm: number | null;
  readonly damaged: boolean;
  readonly note: string | null;
  readonly recordedBy: string;
  readonly recordedAt: string;
}

/** One row of a finding's history; its id is the client's mutation id. */
export interface GroundFindingChange {
  readonly id: string;
  readonly findingId: string;
  readonly action: 'record' | 'report';
  readonly actorUserId: string;
  readonly toldWhom: string | null;
  readonly toldAt: string | null;
  readonly versionAfter: number;
  readonly occurredAt: string;
}

export interface FindingPhoto {
  readonly id: string;
  readonly findingId: string;
  readonly uploaderUserId: string;
  readonly objectKey: string;
  readonly contentType: PhotoType;
  readonly sizeBytes: number;
  readonly sha256: string;
  readonly state: 'reserved' | 'stored';
  readonly createdAt: string;
}

/** Persistence for ground-works records and findings. Every write has its audit event. */
export interface GroundWorksStore {
  get(workOrderId: string): Promise<GroundWorks | null>;
  /**
   * Inserts (expected version 0) or updates the record when it is still at `expectedVersion`.
   * 'stale' when someone saved first.
   */
  save(record: GroundWorksWrite, expectedVersion: number): Promise<'saved' | 'stale'>;
  /** Marked orders near a transport pipeline planned in the days given, not accepted (ADR 0090). */
  pipelineWorks(from: LocalDate, to: LocalDate): Promise<PipelineWorks[]>;

  getFinding(id: string): Promise<GroundFinding | null>;
  /** A work order's findings on one subject, oldest first, at most 50. */
  listFindings(workOrderId: string, subject: FindingSubject): Promise<GroundFinding[]>;
  countFindings(workOrderId: string): Promise<number>;
  getChange(id: string): Promise<GroundFindingChange | null>;
  /** Inserts the finding with its first change; 'duplicate-id' when the id exists. */
  createFinding(
    finding: NewGroundFinding,
    change: GroundFindingChange,
  ): Promise<'created' | 'duplicate-id'>;
  /** Records whom the office told, when the finding is still at `expectedVersion`. */
  report(
    change: GroundFindingChange,
    expectedVersion: number,
  ): Promise<'updated' | 'stale' | 'duplicate-id'>;

  getPhoto(id: string): Promise<FindingPhoto | null>;
  countPhotos(findingId: string): Promise<number>;
  reservePhoto(photo: FindingPhoto): Promise<'reserved' | 'duplicate-id'>;
  markPhotoStored(id: string, actorUserId: string, at: string): Promise<void>;
  staleReservations(before: string, limit: number): Promise<FindingPhoto[]>;
  deleteReservation(id: string): Promise<void>;
  /** Stored photos of findings whose work order was accepted before the instant, oldest first. */
  expiredPhotos(before: string, limit: number): Promise<FindingPhoto[]>;
  deleteExpiredPhotos(ids: readonly string[], at: string): Promise<void>;
}
