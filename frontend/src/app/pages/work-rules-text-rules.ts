/**
 * Keeping the work rules up to date (BC108, ADR 0236): what they must hold (Act of 8 April 1965,
 * art. 6, § 1), the steps of a change in a company without a works council (arts. 12, 14 and 15)
 * and the sites without a copy. Pure functions; Flie does not read the rules themselves.
 */
import { shiftDays } from '../shared/today';

/** `since`: asked from that day, or its wording changed that day. */
export interface RulesItem {
  readonly key: string;
  readonly law: string;
  readonly since?: string;
  readonly changed?: string;
  /** The content is only for some companies, such as those with a council. */
  readonly optional?: true;
}
/** In the order of art. 6, § 1. */
export const RULES_ITEMS = [
  { key: 'hours', law: '1°', changed: '2026-06-01' },
  { key: 'part-time', law: '1°', changed: '2022-11-20', optional: true },
  { key: 'measuring', law: '2°' },
  { key: 'pay', law: '3°' },
  { key: 'ending', law: '4°, a)', changed: '2022-11-10' },
  { key: 'urgent', law: '4°, b)' },
  { key: 'supervisors', law: '5°' },
  { key: 'penalties', law: '6°', optional: true },
  { key: 'appeal', law: '7°', optional: true },
  { key: 'first-aider', law: '8°' },
  { key: 'first-aid-box', law: '9°' },
  { key: 'holidays', law: '10°, a)' },
  { key: 'closure', law: '10°, b)', optional: true },
  { key: 'sick-holiday', law: '10°, c)', since: '2024-01-01' },
  { key: 'council', law: '11°', optional: true },
  { key: 'committee', law: '12°', optional: true },
  { key: 'delegation', law: '13°', optional: true },
  { key: 'doctors', law: '14°', optional: true },
  { key: 'inspection', law: '15°' },
  { key: 'agreements', law: '16°', changed: '2022-11-10' },
  { key: 'archive', law: '17°', optional: true },
  { key: 'training', law: '18°', since: '2022-11-10' },
  { key: 'social-security', law: '19°', since: '2022-11-10' },
  { key: 'sick-contact', law: '20°', since: '2026-01-01' },
] as const satisfies readonly RulesItem[];
export type RulesItemKey = (typeof RULES_ITEMS)[number]['key'];
/** Lines of the same register that are not contents. */
export const COUNCIL = 'works-council';
export const REVIEW = 'review';

export type RulesAnswer = 'yes' | 'no' | 'not-needed';
/** A line of `GET /work-rules-items`. */
export interface TickedItem {
  readonly id: string;
  readonly version: number;
  readonly item: string;
  readonly answer: RulesAnswer;
  readonly checkedOn: string;
}
/** A line of `GET /work-rules-changes`. */
export interface RulesChange {
  readonly id: string;
  readonly version: number;
  readonly name: string;
  readonly procedure: 'posting' | 'exempt';
  readonly postedOn: string | null;
  readonly remarks: 'yes' | 'no' | null;
  readonly startsOn: string | null;
  readonly sentOn: string | null;
  readonly handedOn: string | null;
}
/** A line of `GET /work-rules-copies`. */
export interface SiteCopy {
  readonly id: string;
  readonly version: number;
  readonly worksiteId: string;
  readonly placedOn: string;
}

/** The last day of the fifteen on which remarks can be written, counted from the posting. */
export const remarksUntil = (postedOn: string): string => shiftDays(postedOn, 14);

/**
 * The day a change takes effect: the typed one, else the fifteenth day after the posting. Null
 * after a remark, until conciliation gives a day.
 */
export function effectiveOn(
  change: Pick<RulesChange, 'postedOn' | 'remarks' | 'startsOn'>,
): string | null {
  if (change.startsOn !== null) return change.startsOn;
  return change.postedOn === null || change.remarks === 'yes'
    ? null
    : shiftDays(change.postedOn, 15);
}
/** The last day to send the copy: within eight days after the change takes effect. */
export const copyBy = (effective: string): string => shiftDays(effective, 8);

/** The day the latest text in force took effect; null while no change is known. */
export function latestInForce(changes: readonly RulesChange[], today: string): string | null {
  return (
    changes
      .flatMap((change) => effectiveOn(change) ?? [])
      .filter((day) => day <= today)
      .sort()
      .at(-1) ?? null
  );
}

export interface SiteState<S> {
  readonly site: S;
  readonly copy: SiteCopy | null;
  /** `old`: placed before the latest text took effect. */
  readonly state: 'missing' | 'old' | 'there';
}
export function siteStates<S extends { readonly id: string }>(
  sites: readonly S[],
  copies: readonly SiteCopy[],
  inForce: string | null,
): SiteState<S>[] {
  return sites.map((site) => {
    const copy = copies.find(({ worksiteId }) => worksiteId === site.id) ?? null;
    if (copy === null) return { site, copy, state: 'missing' };
    return { site, copy, state: inForce !== null && copy.placedOn < inForce ? 'old' : 'there' };
  });
}

/** Whether somebody looked at the whole text in the year up to today. */
export const reviewDue = (checkedOn: string, today: string): boolean =>
  `${String(Number(checkedOn.slice(0, 4)) + 1)}${checkedOn.slice(4)}` <= today;
