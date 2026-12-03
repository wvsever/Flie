import type { LocalDate } from '../domain/dates';

/** A stored read-only snag link (BC19 second slice). The token itself is never stored. */
export interface StoredSnagLink {
  readonly id: string;
  readonly worksiteId: string;
  readonly employerId: string;
  readonly employerName: string;
  readonly label: string;
  readonly expiresOn: LocalDate;
  readonly createdBy: string;
  readonly createdByName: string;
  readonly createdAt: string;
  readonly revokedAt: string | null;
  readonly openCount: number;
  readonly lastOpenedAt: string | null;
}

/** A link found by its token, with what the public view needs about its site. */
export interface SnagLinkWithSite extends StoredSnagLink {
  readonly siteLabel: string;
  readonly siteState: 'active' | 'archived';
}

export interface NewSnagLink {
  readonly id: string;
  readonly worksiteId: string;
  readonly employerId: string;
  readonly label: string;
  readonly expiresOn: LocalDate;
  readonly createdAt: string;
}

/** A company other than the installation's own with snags on a site: who a link can be for. */
export interface SnagLinkEmployer {
  readonly id: string;
  readonly displayName: string;
  readonly snagCount: number;
}

/** Persistence for snag links. Creating and revoking write their audit events in one batch. */
export interface SnagLinkStore {
  /** A site's links, newest first, at most 200. */
  listForSite(worksiteId: string): Promise<StoredSnagLink[]>;
  /** Employers other than the company itself that are named on at least one of the site's snags. */
  employersWithSnags(worksiteId: string): Promise<SnagLinkEmployer[]>;
  get(id: string): Promise<StoredSnagLink | null>;
  /**
   * Inserts the link only while its site is active. 'duplicate-id' when the id or the token hash
   * exists; 'site-archived' when the site is archived meanwhile.
   */
  create(
    actorId: string,
    link: NewSnagLink,
    tokenHash: string,
  ): Promise<'created' | 'duplicate-id' | 'site-archived'>;
  /** Marks an unrevoked link revoked, with its audit event; false when it was revoked already. */
  revoke(actorId: string, id: string, at: string): Promise<boolean>;
  findByTokenHash(tokenHash: string): Promise<SnagLinkWithSite | null>;
  /** Counts one opening of a link that is still unrevoked. */
  recordOpening(id: string, at: string): Promise<void>;
}
