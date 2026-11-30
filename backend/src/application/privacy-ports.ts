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
  /** Reads every section for the person. */
  collect(userId: string | null, workerId: string | null): Promise<PersonalDataExport['sections']>;
  /** Records that an export was made, by whom and about whom. */
  recordExport(
    actorId: string,
    userId: string | null,
    workerId: string | null,
    at: string,
  ): Promise<void>;
}
