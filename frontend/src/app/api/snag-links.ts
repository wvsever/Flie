import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import type { SnagState } from '../shared/snags';
import { Api } from './api';

/** A read-only snag link as the office sees it (BC19 second slice). Never the token. */
export interface SnagLink {
  readonly id: string;
  readonly worksiteId: string;
  readonly employerId: string;
  readonly employerName: string;
  readonly label: string;
  /** The last local date the link works. */
  readonly expiresOn: string;
  readonly state: 'active' | 'expired' | 'revoked';
  readonly createdAt: string;
  readonly createdByName: string;
  readonly revokedAt: string | null;
  readonly openCount: number;
  readonly lastOpenedAt: string | null;
}

/** A company other than ours named on at least one of the site's snags. */
export interface SnagLinkEmployer {
  readonly id: string;
  readonly displayName: string;
  readonly snagCount: number;
}

export interface SiteSnagLinks {
  readonly links: readonly SnagLink[];
  readonly employers: readonly SnagLinkEmployer[];
}

export interface SnagLinkCreated {
  readonly link: SnagLink;
  /** Only in the first answer; a repeated request gets null. */
  readonly token: string | null;
}

/** A snag as the link shows it: no people, no work order, no other company. */
export interface LinkedSnag {
  readonly id: string;
  readonly location: string;
  readonly description: string;
  readonly state: SnagState;
  /** The last day to have it ready. */
  readonly fixBy: string | null;
  readonly recordedAt: string;
  readonly stateSince: string;
  readonly photos: readonly { readonly id: string; readonly createdAt: string }[];
}

/** What anyone holding a working snag link sees. */
export interface SnagLinkView {
  readonly companyName: string;
  readonly siteLabel: string;
  readonly employerName: string;
  readonly snags: readonly LinkedSnag[];
}

/**
 * Read-only snag links per subcontractor (BC19 second slice, ADR 0040 amendment). Administrators
 * list, make and revoke them; anyone holding one reads its snags with the token in the body.
 * Loaded only with the site page and the link's own page, never with the first download.
 */
@Injectable({ providedIn: 'root' })
export class SnagLinkApi {
  private readonly api = inject(Api);
  private readonly http = inject(HttpClient);

  siteLinks(siteId: string): Promise<SiteSnagLinks> {
    return this.api.get<SiteSnagLinks>(`/worksites/${encodeURIComponent(siteId)}/snag-links`);
  }

  create(
    siteId: string,
    input: { id: string; employerId: string; label: string; expiresOn: string },
  ): Promise<SnagLinkCreated> {
    return this.api.send<SnagLinkCreated>(
      'POST',
      `/worksites/${encodeURIComponent(siteId)}/snag-links`,
      input,
    );
  }

  revoke(linkId: string): Promise<SnagLink> {
    return this.api.send<SnagLink>('POST', `/snag-links/${encodeURIComponent(linkId)}/revoke`, {});
  }

  /** Public: the token goes in the body, never in a URL. */
  view(token: string): Promise<SnagLinkView> {
    return this.api.send<SnagLinkView>('POST', '/snag-link/view', { token });
  }

  /** Public: one photo of a snag the link shows; the token goes in the body, as for the view. */
  photo(token: string, photoId: string): Promise<Blob> {
    return firstValueFrom(
      this.http.post(
        `/api/v1/snag-link/photos/${encodeURIComponent(photoId)}`,
        { token },
        { responseType: 'blob' },
      ),
    );
  }
}
