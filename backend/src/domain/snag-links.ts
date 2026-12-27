/**
 * Read-only snag links per subcontractor (BC19 second slice, ADR 0040 amendment). An
 * administrator shares, for one site and one employer, a link that shows that employer's snags
 * on that site. The label, expiry and state rules are those of the read-only project link
 * (ADR 0029) and are reused from there; this module holds only what the link may show.
 */
import type { SnagState } from './snags';

/** A snag as the store returns it, with more than the link may show. */
export interface SnagForLink {
  readonly id: string;
  readonly responsibleEmployerId: string | null;
  readonly location: string;
  readonly description: string;
  readonly state: SnagState;
  /** The last day to have it ready. */
  readonly fixBy: string | null;
  readonly recordedAt: string;
  readonly stateSince: string;
  readonly photos: readonly { readonly id: string; readonly createdAt: string }[];
}

/**
 * A snag as the link shows it: where, what is wrong, its state and dates, and its photos. Never
 * who recorded or changed it, the work order, other companies or anything about the site beyond
 * its label.
 */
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

/**
 * The snags assigned to one employer, each copied field by field, so a field added to snags later
 * never reaches a link by accident.
 */
export function snagsForEmployer(snags: readonly SnagForLink[], employerId: string): LinkedSnag[] {
  return snags
    .filter((snag) => snag.responsibleEmployerId === employerId)
    .map((snag) => ({
      id: snag.id,
      location: snag.location,
      description: snag.description,
      state: snag.state,
      fixBy: snag.fixBy,
      recordedAt: snag.recordedAt,
      stateSince: snag.stateSince,
      photos: snag.photos.map((photo) => ({ id: photo.id, createdAt: photo.createdAt })),
    }));
}
