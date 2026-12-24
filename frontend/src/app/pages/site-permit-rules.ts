/**
 * Municipal and road-authority permits per site (BC16, ADR 0036), worked out in the browser:
 * which permits end soon for the Overview's reminder, and which planned shifts fall after the
 * end of a permit recorded for their site with no later permit of the same kind covering them.
 * Flie decides no permit duty: a site with no permit recorded, or a kind never recorded for it,
 * gives nothing here. The server keeps the records; it works out none of this.
 */
import type { SiteRegion } from '../api/models';
import { shiftDays } from '../shared/today';

export const SITE_PERMIT_KINDS = [
  'container',
  'scaffold',
  'crane',
  'parking-ban',
  'road-closure',
  // A signalling authorisation for works on the public road (ADR 0036 update of 6 December 2026).
  'signalling',
  'other',
] as const;
export type SitePermitKind = (typeof SITE_PERMIT_KINDS)[number];

/** A permit as `GET /site-permits` returns it. */
export interface SitePermit {
  readonly id: string;
  readonly worksiteId: string;
  readonly kind: SitePermitKind;
  readonly label: string | null;
  readonly authority: string | null;
  readonly reference: string | null;
  readonly validFrom: string;
  readonly validUntil: string;
  readonly conditions: string | null;
  /** The office's own dates (ADR 0036 amendment of 5 December 2026); Flie counts no term. */
  readonly noticePostedOn: string | null;
  readonly startLetterSentOn: string | null;
  readonly mustStartBy: string | null;
  /** What the office typed about GIPOD, for a Flemish site (ADR 0036, 23 December 2026). */
  readonly gipodReference: string | null;
  readonly gipodRequestedOn: string | null;
  readonly gipodEnteredOn: string | null;
  /** Whether the permit itself is stored as a PDF (ADR 0167). */
  readonly hasFile: boolean;
  readonly version: number;
}

/** A permit as the crew reads it on Today (`GET /me/site-permits`). */
export type CrewSitePermit = Pick<
  SitePermit,
  'id' | 'worksiteId' | 'kind' | 'label' | 'reference' | 'validFrom' | 'validUntil' | 'conditions'
> & {
  /** The site's recorded region; absent from a copy this phone kept before it was sent. */
  readonly region?: SiteRegion | null;
};

export interface SitePermitAnswer {
  readonly permits: readonly SitePermit[];
  readonly reminderDays: number;
  /** The company's choice to show the signal person's checklist; only when asked for one site. */
  readonly signalChecklist?: boolean;
}

/** The largest permit file the server takes. */
export const PERMIT_FILE_MAX_BYTES = 5 * 1024 * 1024;

export type PermitState = 'not-yet' | 'valid' | 'ending' | 'ended';

/** Where a permit stands on `today`: ending means its last day is within `reminderDays`. */
export function permitState(permit: SitePermit, today: string, reminderDays: number): PermitState {
  if (permit.validUntil < today) return 'ended';
  if (permit.validFrom > today) return 'not-yet';
  return permit.validUntil <= shiftDays(today, reminderDays) ? 'ending' : 'valid';
}

/**
 * Permits whose last day is today or within `reminderDays`, soonest first, leaving out those a
 * later permit of the same kind on the same site already continues.
 */
export function endingSoon(
  permits: readonly SitePermit[],
  today: string,
  reminderDays: number,
): SitePermit[] {
  const horizon = shiftDays(today, reminderDays);
  return permits
    .filter((permit) => permit.validUntil >= today && permit.validUntil <= horizon)
    .filter((permit) => {
      const next = shiftDays(permit.validUntil, 1);
      return !permits.some(
        (other) =>
          other.id !== permit.id &&
          other.worksiteId === permit.worksiteId &&
          sameKind(other, permit) &&
          other.validFrom <= next &&
          other.validUntil >= next,
      );
    })
    .sort((a, b) => a.validUntil.localeCompare(b.validUntil) || a.id.localeCompare(b.id));
}

/** Two permits are of the same kind when the kind, and for another kind its name, match. */
export function sameKind(a: SitePermit, b: SitePermit): boolean {
  return kindKey(a) === kindKey(b);
}

const kindKey = (permit: SitePermit): string =>
  permit.kind === 'other'
    ? `other:${(permit.label ?? '').trim().toLocaleLowerCase()}`
    : permit.kind;

/** A planned shift as `GET /plan` returns it: only what the check reads. */
export interface PermitShift {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly date: string;
}

/** Shifts on one site after a permit of one kind ended, with no later one covering them. */
export interface PermitGap {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly kind: SitePermitKind;
  readonly label: string | null;
  /** The last day of the latest permit of that kind that ended before the shifts. */
  readonly endedOn: string;
  /** The days with shifts planned, in order. */
  readonly dates: readonly string[];
}

/**
 * For each planned day on a site, each kind of permit recorded for that site that ended before
 * the day and has no permit of the same kind valid on it. A shift before a kind's first permit
 * starts, or on a site with no permit, is not a gap: Flie does not know a permit is needed.
 */
export function permitGaps(
  permits: readonly SitePermit[],
  shifts: readonly PermitShift[],
): PermitGap[] {
  const days = new Map<string, { label: string; dates: Set<string> }>();
  for (const shift of shifts) {
    const site = days.get(shift.worksiteId) ?? { label: shift.worksiteLabel, dates: new Set() };
    site.dates.add(shift.date);
    days.set(shift.worksiteId, site);
  }
  const gaps = new Map<string, { gap: Omit<PermitGap, 'dates'>; dates: string[] }>();
  for (const [worksiteId, site] of days) {
    const own = permits.filter((permit) => permit.worksiteId === worksiteId);
    const kinds = new Map<string, SitePermit[]>();
    for (const permit of own)
      kinds.set(kindKey(permit), [...(kinds.get(kindKey(permit)) ?? []), permit]);
    for (const [key, group] of kinds) {
      for (const date of [...site.dates].sort()) {
        if (group.some((permit) => permit.validFrom <= date && permit.validUntil >= date)) continue;
        const ended = group.filter((permit) => permit.validUntil < date);
        if (ended.length === 0) continue;
        const latest = ended.reduce((a, b) => (b.validUntil > a.validUntil ? b : a));
        const id = `${worksiteId}|${key}|${latest.validUntil}`;
        const entry = gaps.get(id) ?? {
          gap: {
            worksiteId,
            worksiteLabel: site.label,
            kind: latest.kind,
            label: latest.label,
            endedOn: latest.validUntil,
          },
          dates: [],
        };
        entry.dates.push(date);
        gaps.set(id, entry);
      }
    }
  }
  return [...gaps.values()]
    .map(({ gap, dates }) => ({ ...gap, dates }))
    .sort(
      (a, b) =>
        (a.dates[0] ?? '').localeCompare(b.dates[0] ?? '') ||
        a.worksiteLabel.localeCompare(b.worksiteLabel),
    );
}

/** The day the federal, Brussels, Flemish and Walloon road codes of 2024–2025 enter into force. */
export const ROAD_CODES_IN_FORCE = '2027-06-01';

export type SignallingNote =
  'flanders-brussels-until' | 'flanders-from' | 'brussels-from' | 'wallonia' | 'wallonia-from';

/**
 * The notes shown with a signalling authorisation (ADR 0036 update of 6 December 2026): which
 * rule the regional texts give for the permit's days, before 1 June 2027, from then, or both.
 * The site's recorded region picks the lines; with no region recorded, every region's line is
 * shown as text. Advice only: Flie decides no region, counts no term and blocks nothing.
 */
export function signallingNotes(
  permit: Pick<SitePermit, 'kind' | 'validFrom' | 'validUntil'>,
  region: SiteRegion | null,
): SignallingNote[] {
  if (permit.kind !== 'signalling') return [];
  const before = permit.validFrom < ROAD_CODES_IN_FORCE;
  const after = permit.validUntil >= ROAD_CODES_IN_FORCE;
  const regions: readonly SiteRegion[] =
    region === null ? ['flanders', 'brussels', 'wallonia'] : [region];
  const notes: SignallingNote[] = [];
  const add = (note: SignallingNote): void => {
    if (!notes.includes(note)) notes.push(note);
  };
  for (const place of regions) {
    if (place === 'wallonia') {
      add('wallonia');
      if (after) add('wallonia-from');
      continue;
    }
    if (before) add('flanders-brussels-until');
    if (after) add(place === 'flanders' ? 'flanders-from' : 'brussels-from');
  }
  return notes;
}

/** Whether the GIPOD fields are asked for: a permit on the road of a site in Flanders. */
export function asksGipod(kind: SitePermitKind, region: SiteRegion | null): boolean {
  return region === 'flanders' && kind !== 'other';
}

export type CrewSignNote = 'signs' | 'container';

/**
 * What the crew reads about the signs beside a parking ban, a road closure or a container (ADR
 * 0036 amendment of 23 December 2026): the Road Code, art. 78, and the ministerial decree of
 * 7 May 1999, for sites recorded in Flanders or Brussels until 31 May 2027. Elsewhere, from
 * 1 June 2027 and with no region recorded, nothing.
 */
export function crewSignNotes(
  permit: Pick<CrewSitePermit, 'kind' | 'region'>,
  today: string,
): CrewSignNote[] {
  if (today >= ROAD_CODES_IN_FORCE) return [];
  if (permit.region !== 'flanders' && permit.region !== 'brussels') return [];
  if (permit.kind === 'container') return ['signs', 'container'];
  return permit.kind === 'parking-ban' || permit.kind === 'road-closure' ? ['signs'] : [];
}
