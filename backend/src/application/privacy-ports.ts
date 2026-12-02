import type { ErasureFacts } from '../domain/erasure';
/** Every record Flie holds about one person, grouped by table. */
export interface PersonalDataExport {
  readonly generatedAt: string;
  readonly subject: { readonly userId: string | null; readonly workerId: string | null };
  readonly sections: Readonly<Record<string, readonly Readonly<Record<string, unknown>>[]>>;
}

export interface PrivacyStore {
  /** The worker linked to a member, or the member linked to a worker. */
  resolve(
    userId: string | null,
    workerId: string | null,
  ): Promise<{ userId: string | null; workerId: string | null } | null>;
  /**
   * Reads every section for the person. Kept compliance evaluations are a section only when the
   * company chose to include them (ADR 0025 third amendment).
   */
  collect(
    userId: string | null,
    workerId: string | null,
    options: { readonly includeComplianceEvidence: boolean },
  ): Promise<PersonalDataExport['sections']>;
  /** Records that an export was made, by whom and about whom. */
  recordExport(
    actorId: string,
    userId: string | null,
    workerId: string | null,
    at: string,
  ): Promise<void>;
}

export interface ErasureSubject {
  readonly userId: string | null;
  readonly workerId: string | null;
  readonly userName: string | null;
  readonly workerName: string | null;
  readonly erased: boolean;
}

export interface ErasureOutcome {
  readonly workerLabel: string | null;
  readonly memberLabel: string | null;
  readonly photosDeleted: number;
}

/** Persistence for erasing one person. */
export interface ErasureStore {
  subject(userId: string | null, workerId: string | null): Promise<ErasureSubject | null>;
  facts(
    userId: string | null,
    workerId: string | null,
    today: string,
    now: string,
  ): Promise<ErasureFacts>;
  /** Photos the member uploaded, all on accepted work orders once nothing blocks erasure. */
  uploadedPhotos(userId: string | null): Promise<{ id: string; objectKey: string }[]>;
  /**
   * In one batch: neutral labels, sign-in identity and personal rows removed, names in
   * approval snapshots replaced, photo rows deleted and the erasure audited without the name.
   */
  erase(subject: ErasureSubject, actorId: string, at: string): Promise<ErasureOutcome>;
}
