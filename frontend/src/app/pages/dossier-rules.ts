/**
 * Reading the dossier on the page (BC4, ADR 0031): whether a document is valid today, ends soon
 * or has ended, and which questions to put to the adviser. Nothing here says a document is
 * required; the register does not record that yet. The server keeps the documents and checks
 * them; this only reads them.
 */
import type { DossierDocument, DossierKind, Engagement, PostingStatus } from '../api/models';
import { shiftDays } from '../shared/today';
import { addMonths } from './economic-unemployment-rules';

export type Validity = 'valid' | 'ending' | 'ended' | 'future';
/** Days before the last day in which a document counts as ending. */
export const ENDING_DAYS = 30;
/**
 * The same for a work permit. Its renewal is asked at the latest two months before the last day
 * (Flemish Government decree of 7 December 2018; Walloon decree of 16 May 2019, art. 45), so the
 * office needs longer to collect the papers.
 */
export const PERMIT_ENDING_DAYS = 120;

export const WORKER_KINDS: readonly DossierKind[] = [
  'limosa',
  'a1',
  'work-permit',
  'qualification',
];
export const EMPLOYER_KINDS: readonly DossierKind[] = [
  'liability-insurance',
  'accident-insurance',
  'ten-year-insurance',
  'recognition',
  'other',
];
/**
 * The company documents with their own words for the name and the reference, and a line on when
 * they matter (BC36): the insurer and policy of a ten-year insurance (Act of 31 May 2017, art.
 * 12), and the category, class and register number of a recognition (royal decree of 14 January
 * 2013, art. 78/1). Their name is optional.
 */
export const OWN_WORDS = ['ten-year-insurance', 'recognition'] as const;
export type OwnWordsKind = (typeof OWN_WORDS)[number];

export function ownWords(kind: DossierKind): OwnWordsKind | null {
  return OWN_WORDS.find((known) => known === kind) ?? null;
}

export const POSTING_STATUSES: readonly PostingStatus[] = [
  'unknown',
  'domestic',
  'posted',
  'exempt',
];
/**
 * Where an A1 certificate can come from: the EU, EEA, Switzerland and the United Kingdom, as the
 * server lists them. The EEA, Swiss and United Kingdom entries are not verified in the saved texts
 * (rule check, 6 December 2026); the list only offers choices and decides nothing.
 */
export const A1_COUNTRIES = [
  'AT',
  'BE',
  'BG',
  'CH',
  'CY',
  'CZ',
  'DE',
  'DK',
  'EE',
  'ES',
  'FI',
  'FR',
  'GB',
  'GR',
  'HR',
  'HU',
  'IE',
  'IS',
  'IT',
  'LI',
  'LT',
  'LU',
  'LV',
  'MT',
  'NL',
  'NO',
  'PL',
  'PT',
  'RO',
  'SE',
  'SI',
  'SK',
] as const;

export function validity(
  document: Pick<DossierDocument, 'validFrom' | 'validUntil'> & { readonly kind?: DossierKind },
  today: string,
): Validity {
  if (document.validFrom > today) return 'future';
  if (document.validUntil === null) return 'valid';
  if (document.validUntil < today) return 'ended';
  const days = document.kind === 'work-permit' ? PERMIT_ENDING_DAYS : ENDING_DAYS;
  return document.validUntil <= shiftDays(today, days) ? 'ending' : 'valid';
}

/** For a work permit that ends, the day two months before its last day. Null for other kinds. */
export function renewPermitBy(
  document: Pick<DossierDocument, 'kind' | 'validUntil'>,
): string | null {
  return document.kind === 'work-permit' && document.validUntil !== null
    ? addMonths(document.validUntil, -2)
    : null;
}

/** At most 24 months in one Limosa declaration (RSZ page `limosa-client-report-before-you-start`, not law). */
export const LIMOSA_MONTHS = 24;

/**
 * The latest last day a Limosa declaration can have, when the recorded one is later or missing
 * (ADR 0032, note of 6 December 2026). Null for other kinds and for a period that fits.
 */
export function limosaAtMostUntil(
  document: Pick<DossierDocument, 'kind' | 'validFrom' | 'validUntil'>,
): string | null {
  if (document.kind !== 'limosa') return null;
  const last = shiftDays(addMonths(document.validFrom, LIMOSA_MONTHS), -1);
  return document.validUntil === null || document.validUntil > last ? last : null;
}

/** The engagement that covers today, if any. */
export function currentEngagement<E extends Pick<Engagement, 'startsOn' | 'endsOn'>>(
  engagements: readonly E[],
  today: string,
): E | null {
  return (
    engagements.find(
      (engagement) =>
        engagement.startsOn <= today && (engagement.endsOn === null || engagement.endsOn >= today),
    ) ?? null
  );
}

/** How far ahead an engagement that has not started yet is listed (ADR 0031 amendment). */
export const UPCOMING_DAYS = 30;

/**
 * The engagement the dossier lists for a worker: the one covering today or, failing that, the
 * first one starting within the next 30 days, so a Limosa declaration, an A1 certificate or a
 * safety qualification can be recorded before work starts (ADR 0031 amendment of 4 December
 * 2026). `startsLater` is true for the second.
 */
export function dossierEngagement<E extends Pick<Engagement, 'startsOn' | 'endsOn'>>(
  engagements: readonly E[],
  today: string,
): { readonly engagement: E; readonly startsLater: boolean } | null {
  const current = currentEngagement(engagements, today);
  if (current !== null) return { engagement: current, startsLater: false };
  const horizon = shiftDays(today, UPCOMING_DAYS);
  const next = engagements
    .filter((engagement) => engagement.startsOn > today && engagement.startsOn <= horizon)
    .sort((a, b) => a.startsOn.localeCompare(b.startsOn))[0];
  return next === undefined ? null : { engagement: next, startsLater: true };
}

/**
 * For a worker posted to Belgium, the kinds with no document valid today among the Limosa
 * declaration and the A1 certificate: a question for the adviser, not a breach. A day the company
 * saw the Limosa receipt answers the Limosa question too (ADR 0031 amendment of 23 December 2026),
 * unless a recorded Limosa declaration has ended since: the worker then needs a new one.
 */
export function adviserQuestions(
  posting: PostingStatus,
  documents: readonly Pick<DossierDocument, 'kind' | 'validFrom' | 'validUntil'>[],
  today: string,
  limosaSeenOn: string | null = null,
): DossierKind[] {
  if (posting !== 'posted') return [];
  const held = (kind: DossierKind): boolean =>
    documents.some((document) => {
      if (document.kind !== kind) return false;
      const state = validity(document, today);
      return state === 'valid' || state === 'ending';
    });
  const seen =
    limosaSeenOn !== null &&
    !documents.some(
      (document) =>
        document.kind === 'limosa' &&
        document.validUntil !== null &&
        document.validUntil >= limosaSeenOn &&
        document.validUntil < today,
    );
  return (['limosa', 'a1'] as const).filter((kind) => !held(kind) && !(kind === 'limosa' && seen));
}

/** Days before the thirteenth month in which the dossier names it, so a notice can still go out. */
export const LONG_POSTING_DAYS = 90;

export interface LongPosting {
  /** The last day of the twelfth month: the reasoned notice goes out before it ends. */
  readonly noticeUntil: string;
  /** The first day of the thirteenth month. */
  readonly after12: string;
  /** The first day of the nineteenth month, after a notice in time. */
  readonly after18: string;
}

/**
 * When more Belgian terms start to apply to a posted worker (Act of 5 March 2002, art. 5, § 2):
 * after twelve months, or eighteen after a reasoned notice in time. Counted from the engagement's
 * start; Flie does not know an earlier posting or a replaced colleague's months, which add up.
 * Null until 90 days before, and when the engagement ends in time.
 */
export function longPosting(
  engagement: Pick<Engagement, 'startsOn' | 'endsOn' | 'postingStatus'>,
  today: string,
): LongPosting | null {
  if (engagement.postingStatus !== 'posted') return null;
  const after12 = addMonths(engagement.startsOn, 12);
  if (engagement.endsOn !== null && engagement.endsOn < after12) return null;
  if (today < shiftDays(after12, -LONG_POSTING_DAYS)) return null;
  return {
    noticeUntil: shiftDays(after12, -1),
    after12,
    after18: addMonths(engagement.startsOn, 18),
  };
}

/** Documents ending within the window, and those that have ended, for the reminder. */
export function reminderCounts(
  documents: readonly DossierDocument[],
  today: string,
): { readonly ending: number; readonly ended: number } {
  let ending = 0;
  let ended = 0;
  for (const document of documents) {
    const state = validity(document, today);
    if (state === 'ending') ending += 1;
    if (state === 'ended') ended += 1;
  }
  return { ending, ended };
}
