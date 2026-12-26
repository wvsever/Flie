/** Which quotations to ask about today, worked out in the browser (BC69, ADR 0134). */
export const LOST_REASONS = [
  'price',
  'timing',
  'other-contractor',
  'postponed',
  'cancelled',
  'no-answer',
  'other',
] as const;
export type LostReason = (typeof LOST_REASONS)[number];

export interface FollowUp {
  readonly revisionId: string;
  readonly quotationId: string;
  readonly projectLabel: string;
  readonly title: string;
  readonly number: number;
  readonly state: 'in-review' | 'rejected';
  readonly sentAt: string;
  readonly decidedAt: string | null;
  readonly grossCents: number;
  readonly validUntil: string | null;
  readonly askAgainOn: string | null;
  readonly lostReason: LostReason | null;
  readonly version: number;
}

/** In the order the page shows them. */
export const GROUPS = ['ask', 'expired', 'waiting', 'lost'] as const;
export type Group = (typeof GROUPS)[number];

/** The last day a price holds still counts; the day to ask again counts from that day on. */
export function groupOf(followUp: FollowUp, today: string): Group {
  if (followUp.state === 'rejected') return 'lost';
  if (followUp.askAgainOn !== null && followUp.askAgainOn <= today) return 'ask';
  if (followUp.validUntil !== null && followUp.validUntil < today) return 'expired';
  return 'waiting';
}

/** How often each reason was given and for how much, including VAT, most frequent first. */
export function reasonCounts(
  followUps: readonly FollowUp[],
): { readonly reason: LostReason | null; readonly count: number; readonly grossCents: number }[] {
  const lost = followUps.filter(({ state }) => state === 'rejected');
  return [...LOST_REASONS, null]
    .map((reason) => {
      const given = lost.filter(({ lostReason }) => lostReason === reason);
      return {
        reason,
        count: given.length,
        grossCents: given.reduce((sum, { grossCents }) => sum + grossCents, 0),
      };
    })
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count);
}
