/**
 * The periods of a public works contract in words (BC25, ADR 0082), shared by the office's view
 * and the supervisor's, which has the days and no amounts.
 */
import type { I18n } from '../i18n/i18n.service';
import {
  acceptancePeriods,
  claimPeriods,
  type PaymentTerm,
  type PublicClaim,
  type PublicContract,
} from './public-contract-rules';

export type ClaimDays = Omit<PublicClaim, 'id' | 'projectId' | 'amountCents' | 'version'>;
export type AcceptanceDays = Pick<
  PublicContract,
  'completedOn' | 'provisionalOn' | 'finalOn' | 'warrantyMonths'
>;

export function acceptanceLines(contract: AcceptanceDays, i18n: I18n): string[] {
  const day = (date: string): string => i18n.formatLocalDate(date);
  const { provisionalBy, warrantyEnds, finalFrom } = acceptancePeriods(contract);
  const lines: string[] = [];
  if (provisionalBy !== null)
    lines.push(i18n.t('publicContract.provisionalBy', { day: day(provisionalBy) }));
  if (contract.provisionalOn !== null)
    lines.push(i18n.t('publicContract.provisional', { day: day(contract.provisionalOn) }));
  if (warrantyEnds !== null && finalFrom !== null && contract.finalOn === null)
    lines.push(
      i18n.t('publicContract.warrantyEnds', { day: day(warrantyEnds), from: day(finalFrom) }),
    );
  if (contract.finalOn !== null)
    lines.push(i18n.t('publicContract.final', { day: day(contract.finalOn) }));
  return lines;
}

export function claimLines(
  claim: ClaimDays,
  term: PaymentTerm,
  today: string,
  i18n: I18n,
  /** False when the estimate or the buyer says that the decree's art. 69 does not apply. */
  decree = true,
): { readonly lines: readonly string[]; readonly late: boolean } {
  const day = (date: string): string => i18n.formatLocalDate(date);
  const periods = claimPeriods(claim, term, today);
  const lines = [i18n.t('publicContract.received', { day: day(claim.receivedOn) })];
  if (periods.checkBy !== null && claim.paidOn === null)
    lines.push(i18n.t('publicContract.checkBy', { day: day(periods.checkBy) }));
  if (claim.invoiceOn !== null)
    lines.push(i18n.t('publicContract.invoiced', { day: day(claim.invoiceOn) }));
  else if (periods.invoiceDue !== null && claim.paidOn === null)
    lines.push(i18n.t('publicContract.invoiceDue', { day: day(periods.invoiceDue) }));
  else if (claim.paidOn === null) lines.push(i18n.t('publicContract.waitingRecord'));
  if (periods.invoiceLateDays > 0)
    lines.push(i18n.t('publicContract.invoiceLate', { count: periods.invoiceLateDays }));
  if (claim.paidOn !== null) lines.push(i18n.t('publicContract.paid', { day: day(claim.paidOn) }));
  lines.push(
    i18n.t(periods.suspended ? 'publicContract.payBySuspended' : 'publicContract.payBy', {
      day: day(periods.payBy),
    }),
  );
  const late = periods.lateDays > 0;
  if (late)
    lines.push(
      i18n.t(decree ? 'publicContract.lateBy' : 'publicContract.lateCount', {
        count: periods.lateDays,
      }),
    );
  return { lines, late };
}
