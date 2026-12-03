import type { LocalDate } from '../domain/dates';

/** A stored read-only project link (BC18 slice 2). The token itself is never stored. */
export interface StoredProjectLink {
  readonly id: string;
  readonly projectId: string;
  readonly label: string;
  readonly expiresOn: LocalDate;
  readonly createdBy: string;
  readonly createdByName: string;
  readonly createdAt: string;
  readonly revokedAt: string | null;
  readonly openCount: number;
  readonly lastOpenedAt: string | null;
}

/** A link found by its token, with what the public view needs about its project. */
export interface LinkWithProject extends StoredProjectLink {
  readonly projectLabel: string;
  readonly projectState: 'active' | 'archived';
}

export interface NewProjectLink {
  readonly id: string;
  readonly projectId: string;
  readonly label: string;
  readonly expiresOn: LocalDate;
  readonly createdAt: string;
}

/** Persistence for project links. Creating and revoking write their audit events in one batch. */
export interface ProjectLinkStore {
  /** A project's links, newest first, at most 200. */
  listForProject(projectId: string): Promise<StoredProjectLink[]>;
  get(id: string): Promise<StoredProjectLink | null>;
  /**
   * Inserts the link only while its project is active. 'duplicate-id' when the id or the token
   * hash exists; 'project-archived' when the project is archived meanwhile.
   */
  create(
    actorId: string,
    link: NewProjectLink,
    tokenHash: string,
  ): Promise<'created' | 'duplicate-id' | 'project-archived'>;
  /** Marks an unrevoked link revoked, with its audit event; false when it was revoked already. */
  revoke(actorId: string, id: string, at: string): Promise<boolean>;
  findByTokenHash(tokenHash: string): Promise<LinkWithProject | null>;
  /** Counts one opening of a link that is still unrevoked. */
  recordOpening(id: string, at: string): Promise<void>;
}
