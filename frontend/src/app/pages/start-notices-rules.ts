/**
 * The notices before a site starts, in one countdown (BC11, ADR 0032 amendment of 24 December
 * 2026). The server gives the coming first planned day of each site in Belgium with a recorded
 * region, and the permits recorded for it; this works out by when each regional text wants the
 * notice. It decides no applicability: every line names the condition it holds under, and a
 * region or a kind of permit without a term that was read gives nothing.
 */
import type { SiteRegion } from '../api/models';
import { shiftDays } from '../shared/today';
import type { SitePermit, SitePermitKind } from './site-permit-rules';

/** A site's first planned day, still ahead, with its permits (administrators only). */
export interface ComingStart {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly region: SiteRegion;
  /** The first day anyone is or was ever planned there. */
  readonly firstOn: string;
  readonly permits: readonly SitePermit[];
  /** Only while the company records the state of the street and neighbours (BC54, ADR 0127). */
  readonly condition?: { readonly beforeOn: string | null; readonly accessToSend: number };
}

/** The permit's own date a notice is recorded in. */
export type NoticeField = 'gipodEnteredOn' | 'noticePostedOn' | 'startLetterSentOn';

export type NoticeRule =
  'gipod-entered' | 'brussels-notice' | 'brussels-letter' | 'wallonia-notice' | 'wallonia-letter';

export type NoticeState = 'late' | 'due' | 'done';

export interface StartNotice {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly firstOn: string;
  readonly permit: SitePermit;
  readonly rule: NoticeRule;
  readonly field: NoticeField;
  /** The last day the text gives, counted back from the first planned day. */
  readonly dueBy: string;
  readonly doneOn: string | null;
  readonly state: NoticeState;
}

interface Term {
  readonly rule: NoticeRule;
  readonly field: NoticeField;
  readonly region: SiteRegion;
  readonly daysBefore: number;
  readonly applies: (permit: SitePermit) => boolean;
}

/** A planning permit has no kind of its own: the office records it as another kind, by name. */
const otherKind = (permit: SitePermit): boolean => permit.kind === 'other';

/** The kinds whose works close a street or need a signalling permit; the term's own condition. */
const ROAD_WORKS: ReadonlySet<SitePermitKind> = new Set(['road-closure', 'signalling']);

const TERMS: readonly Term[] = [
  {
    // Government decree of 9 December 2016, arts. 3/1 and 3/4: four weeks before the start.
    rule: 'gipod-entered',
    field: 'gipodEnteredOn',
    region: 'flanders',
    daysBefore: 28,
    // Another kind on the road only where the office already recorded something about GIPOD.
    applies: (permit) =>
      ROAD_WORKS.has(permit.kind) ||
      (permit.kind !== 'other' &&
        (permit.gipodReference !== null ||
          permit.gipodRequestedOn !== null ||
          permit.gipodEnteredOn !== null)),
  },
  {
    // Government decree of 8 September 2011, art. 4: eight days before the site opens.
    rule: 'brussels-notice',
    field: 'noticePostedOn',
    region: 'brussels',
    daysBefore: 8,
    applies: otherKind,
  },
  {
    // COBAT, art. 194/2: by registered letter, eight days before the start.
    rule: 'brussels-letter',
    field: 'startLetterSentOn',
    region: 'brussels',
    daysBefore: 8,
    applies: otherKind,
  },
  {
    // CoDT, art. D.IV.71: fifteen days before the start.
    rule: 'wallonia-letter',
    field: 'startLetterSentOn',
    region: 'wallonia',
    daysBefore: 15,
    applies: otherKind,
  },
  {
    // CoDT, art. D.IV.70: before the site opens.
    rule: 'wallonia-notice',
    field: 'noticePostedOn',
    region: 'wallonia',
    daysBefore: 1,
    applies: otherKind,
  },
];

/**
 * The notices of the coming starts: what is still open first, soonest term first, then what is
 * done. A permit that ended before the first planned day does not concern that start.
 */
export function startNotices(starts: readonly ComingStart[], today: string): StartNotice[] {
  return starts
    .flatMap((start) =>
      start.permits
        .filter((permit) => permit.validUntil >= start.firstOn)
        .flatMap((permit) =>
          TERMS.filter((term) => term.region === start.region && term.applies(permit)).map(
            (term): StartNotice => {
              const dueBy = shiftDays(start.firstOn, -term.daysBefore);
              const doneOn = permit[term.field];
              return {
                worksiteId: start.worksiteId,
                worksiteLabel: start.worksiteLabel,
                firstOn: start.firstOn,
                permit,
                rule: term.rule,
                field: term.field,
                dueBy,
                doneOn,
                state: doneOn !== null ? 'done' : dueBy < today ? 'late' : 'due',
              };
            },
          ),
        ),
    )
    .sort(
      (a, b) =>
        Number(a.state === 'done') - Number(b.state === 'done') ||
        a.dueBy.localeCompare(b.dueBy) ||
        a.worksiteLabel.localeCompare(b.worksiteLabel) ||
        a.rule.localeCompare(b.rule),
    );
}

/** A question about a coming start (BC54, ADR 0127): advice, never a reason to hold a shift. */
export interface ConditionQuestion {
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  readonly firstOn: string;
  readonly ask: 'photos' | 'access';
}

/** Coming sites without photos from before the work, or with an access notice not sent yet. */
export function conditionQuestions(starts: readonly ComingStart[]): ConditionQuestion[] {
  return starts.flatMap(({ worksiteId, worksiteLabel, firstOn, condition }) => {
    if (condition === undefined) return [];
    const site = { worksiteId, worksiteLabel, firstOn };
    return [
      ...(condition.beforeOn === null ? [{ ...site, ask: 'photos' as const }] : []),
      ...(condition.accessToSend > 0 ? [{ ...site, ask: 'access' as const }] : []),
    ];
  });
}
