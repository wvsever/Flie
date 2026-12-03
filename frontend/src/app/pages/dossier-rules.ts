/**
 * Reading the dossier on the page (BC4, ADR 0031): whether a document is valid today, ends soon
 * or has ended, and which questions to put to the adviser. Nothing here says a document is
 * required; the register does not record that yet. The server keeps the documents and checks
 * them; this only reads them.
 */
import type { DossierDocument, DossierKind, Engagement, PostingStatus } from '../api/models';
import { shiftDays } from '../shared/today';

export type Validity = 'valid' | 'ending' | 'ended' | 'future';
/** Days before the last day in which a document counts as ending. */
export const ENDING_DAYS = 30;

export const WORKER_KINDS: readonly DossierKind[] = [
  'limosa',
  'a1',
  'work-permit',
  'qualification',
];
export const EMPLOYER_KINDS: readonly DossierKind[] = [
  'liability-insurance',
  'accident-insurance',
  'other',
];
export const POSTING_STATUSES: readonly PostingStatus[] = [
  'unknown',
  'domestic',
  'posted',
  'exempt',
];
/** Where an A1 certificate can come from: the EU, EEA, Switzerland and the United Kingdom. */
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
  document: Pick<DossierDocument, 'validFrom' | 'validUntil'>,
  today: string,
): Validity {
  if (document.validFrom > today) return 'future';
  if (document.validUntil === null) return 'valid';
  if (document.validUntil < today) return 'ended';
  return document.validUntil <= shiftDays(today, ENDING_DAYS) ? 'ending' : 'valid';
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

/**
 * For a worker posted to Belgium, the kinds with no document valid today among the Limosa
 * declaration and the A1 certificate: a question for the adviser, not a breach.
 */
export function adviserQuestions(
  posting: PostingStatus,
  documents: readonly Pick<DossierDocument, 'kind' | 'validFrom' | 'validUntil'>[],
  today: string,
): DossierKind[] {
  if (posting !== 'posted') return [];
  const held = (kind: DossierKind): boolean =>
    documents.some((document) => {
      if (document.kind !== kind) return false;
      const state = validity(document, today);
      return state === 'valid' || state === 'ending';
    });
  return (['limosa', 'a1'] as const).filter((kind) => !held(kind));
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
