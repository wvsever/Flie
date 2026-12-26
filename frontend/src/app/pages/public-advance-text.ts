import type { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { formatRate } from '../shared/quotations';
import {
  advanceOf,
  claimSetOffs,
  REVERSE_RATE,
  setOffSteps,
  type AdvanceOutcome,
  type PaidClaim,
  type PublicAdvance,
  type PublicAdvanceFacts,
} from './public-advance-rules';

type Recorded = PublicAdvanceFacts & { readonly advance: PublicAdvance };

export interface AdvanceText {
  readonly outcome: AdvanceOutcome;
  /** The answer in one sentence, then what it follows from. */
  readonly answer: string;
  readonly lines: readonly string[];
}

/** What the Act says about the recorded facts, in words (BC81, ADR 0157). */
export function advanceText(facts: Recorded, i18n: I18n): AdvanceText {
  const t = i18n.t.bind(i18n);
  const euro = (cents: number): string => formatEuro(cents, i18n.locale());
  const outcome = advanceOf(facts);
  const { basisPoints } = outcome;
  const answer = t(`publicAdvance.answer.${outcome.kind}`);
  const lines: string[] = [];
  if (outcome.notDue !== null) lines.push(t(`publicAdvance.notDue.${outcome.notDue}`));
  for (const fact of outcome.missing) lines.push(t(`publicAdvance.missing.${fact}`));
  if (facts.advance.higherAdvance) {
    const { higherBasisPoints } = facts.advance;
    if (outcome.kind === 'higher') {
      lines.push(t('publicAdvance.higher.law'));
      if (outcome.higher === null) lines.push(t('publicAdvance.higher.noValue'));
      else {
        const { limitCents, grantedCents } = outcome.higher;
        if (grantedCents !== null && higherBasisPoints !== null)
          lines.push(
            t('publicAdvance.higher.granted', {
              percentage: formatRate(higherBasisPoints, i18n.locale()),
              amount: euro(grantedCents),
            }),
          );
        lines.push(t('publicAdvance.higher.limit', { amount: euro(limitCents) }));
      }
    }
  } else if (basisPoints !== null) {
    const percentage = formatRate(basisPoints, i18n.locale());
    for (const amount of outcome.amounts) {
      const values = {
        reference: euro(amount.referenceCents),
        amount: euro(amount.amountCents),
        percentage,
      };
      if (outcome.amounts.length === 1) lines.push(t('publicAdvance.amount', values));
      else if (amount.withVat)
        lines.push(t('publicAdvance.amountWithVat', { ...values, rate: `${REVERSE_RATE}%` }));
      else lines.push(t('publicAdvance.amountWithoutVat', values));
      if (amount.capped) lines.push(t('publicAdvance.capped'));
    }
    if (outcome.amounts.length === 0) lines.push(t('publicAdvance.noAmount', { percentage }));
    if (outcome.amounts.length === 2) lines.push(t('publicAdvance.reverse'));
  } else if (outcome.kind === 'documents') lines.push(t('publicAdvance.documentsNone'));
  if (outcome.checkEstimate) lines.push(t('publicAdvance.checkEstimate'));
  return { outcome, answer, lines };
}

/** What to expect for each claim the advance is set off against. */
export function claimSetOffLines(
  facts: Recorded,
  claims: readonly PaidClaim[],
  i18n: I18n,
): readonly string[] {
  const euro = (cents: number): string => formatEuro(cents, i18n.locale());
  return claimSetOffs(facts, claims).map(({ claim, amountCents, takenCents, leftCents }) =>
    i18n.t(
      facts.advance.vat === 'reverse'
        ? 'publicAdvance.claimSetOff.noVat'
        : 'publicAdvance.claimSetOff',
      {
        label: claim.label,
        left: euro(leftCents),
        amount: euro(amountCents),
        taken: euro(takenCents),
      },
    ),
  );
}

/** When half of the advance is taken back, so a lower payment is not chased as unpaid. */
export function setOffLines(facts: Recorded, i18n: I18n): readonly string[] {
  if (facts.advance.ownSetOff) return [i18n.t('publicAdvance.setOff.own')];
  if (facts.advance.higherAdvance) return [i18n.t('publicAdvance.setOff.higher')];
  const steps = setOffSteps(facts);
  if (steps === null) return [i18n.t('publicAdvance.setOff.noValue')];
  const euro = (cents: number): string => formatEuro(cents, i18n.locale());
  return steps.map(({ percent, atCents, reached, halfCents }) =>
    i18n.t(reached ? 'publicAdvance.setOff.reached' : 'publicAdvance.setOff.ahead', {
      percent: `${String(percent)}%`,
      at: euro(atCents),
      half: halfCents === null ? i18n.t('publicAdvance.setOff.half') : euro(halfCents),
    }),
  );
}
