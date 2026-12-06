/**
 * Municipal and road-authority permits per site (BC16, ADR 0036), worked out in the browser:
 * which permits end soon for the Overview's reminder, and which planned shifts fall after the
 * end of a permit recorded for their site with no later permit of the same kind covering them.
 * Flie decides no permit duty: a site with no permit recorded, or a kind never recorded for it,
 * gives nothing here. The server keeps the records; it works out none of this.
 */
import { shiftDays } from '../shared/today';

export const SITE_PERMIT_KINDS = [
  'container',
  'scaffold',
  'crane',
  'parking-ban',
  'road-closure',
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
  readonly version: number;
}

/** A permit as the crew reads it on Today (`GET /me/site-permits`). */
export type CrewSitePermit = Pick<
  SitePermit,
  'id' | 'worksiteId' | 'kind' | 'label' | 'reference' | 'validFrom' | 'validUntil' | 'conditions'
>;

export interface SitePermitAnswer {
  readonly permits: readonly SitePermit[];
  readonly reminderDays: number;
}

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
