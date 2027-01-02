import type { Worker } from '../api/models';
import type { I18n } from '../i18n/i18n.service';
import { claimDeclareBy, type WageClaim } from './wage-claim-rules';

/** To fill in by hand, or after copying: Flie does not hold it and keeps nothing of it. */
const BLANK = '…………………………';

/**
 * The facts for the declaration about a wage (BC82, ADR 0250; Judicial Code, arts. 1452 to 1454),
 * as paragraphs to print or copy: what Flie knows, and a place for what only the letter and the
 * payroll office know.
 */
export function wageClaimSheet(
  claim: WageClaim,
  facts: {
    readonly company: string;
    readonly today: string;
    readonly name: string;
    readonly worker: Pick<Worker, 'engagements'> | undefined;
    /** Claims of this worker that run too and came before, or the same day. */
    readonly earlier: readonly WageClaim[];
  },
  i18n: I18n,
): string[] {
  const day = (value: string): string => i18n.formatLocalDate(value);
  const { name } = facts;
  const ask = (...labels: readonly string[]): string[] =>
    labels.map((label) => `${label}: ${BLANK}`);
  const contracts = [...(facts.worker?.engagements ?? [])].sort((a, b) =>
    a.startsOn.localeCompare(b.startsOn),
  );
  return [
    i18n.t('holds.doc.title', { name }),
    [
      `${i18n.t('holds.doc.by')}: ${facts.company}`,
      `${i18n.t('holds.receivedOn')}: ${day(claim.receivedOn)}`,
      i18n.t('holds.state.open', { day: day(claimDeclareBy(claim)) }),
      i18n.t('holds.doc.asOf', { day: day(facts.today) }),
      ...ask(i18n.t('holds.claimant'), i18n.t('holds.reference')),
    ].join('\n'),
    [
      i18n.t('wageClaims.doc.contracts'),
      ...(contracts.length === 0
        ? [i18n.t('holds.doc.paidNone')]
        : contracts.map(({ startsOn, endsOn }) =>
            endsOn === null
              ? i18n.t('wageClaims.doc.since', { from: day(startsOn) })
              : i18n.t('wageClaims.doc.between', { from: day(startsOn), to: day(endsOn) }),
          )),
    ].join('\n'),
    [
      i18n.t('wageClaims.doc.payroll'),
      ...ask(
        i18n.t('wageClaims.doc.owed'),
        i18n.t('wageClaims.doc.payDay'),
        i18n.t('wageClaims.doc.held'),
        i18n.t('wageClaims.doc.other'),
      ),
    ].join('\n'),
    i18n.t('wageClaims.doc.nothing'),
    [
      i18n.t('wageClaims.doc.earlier'),
      ...(facts.earlier.length === 0
        ? [i18n.t('wageClaims.doc.earlierNone')]
        : facts.earlier.map(({ receivedOn }) =>
            i18n.t('wageClaims.doc.earlierLine', { day: day(receivedOn), blank: BLANK }),
          )),
    ].join('\n'),
    i18n.t('holds.doc.to', { name }),
    i18n.t('wageClaims.doc.copies'),
  ];
}
