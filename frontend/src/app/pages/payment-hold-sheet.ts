import type { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { formatCompanyNumber } from './chain';
import { declareBy, type Owed, type PaidSince, type PaymentHold } from './payment-hold-rules';

export interface SheetFacts {
  readonly company: string;
  readonly today: string;
  readonly owed: Owed;
  readonly paid: readonly PaidSince[];
  readonly earlier: readonly PaymentHold[];
  /** Whether the server left invoices or payments out. */
  readonly cut: boolean;
}

/** The facts for the declaration (Judicial Code, art. 1452), as paragraphs to print. */
export function holdSheet(hold: PaymentHold, facts: SheetFacts, i18n: I18n): string[] {
  const day = (value: string): string => i18n.formatLocalDate(value);
  const euro = (cents: number): string => formatEuro(cents, i18n.locale());
  const by = declareBy(hold);
  const lines = (...parts: readonly string[]): string => parts.join('\n');
  return [
    i18n.t('holds.doc.title', { name: hold.partyName }),
    lines(
      `${i18n.t('holds.doc.by')}: ${facts.company}`,
      `${i18n.t('holds.companyNumber')}: ${formatCompanyNumber(hold.companyNumber)}`,
      `${i18n.t('holds.claimant')}: ${hold.claimant}`,
      ...(hold.reference === null ? [] : [`${i18n.t('holds.reference')}: ${hold.reference}`]),
      `${i18n.t('holds.receivedOn')}: ${day(hold.receivedOn)}`,
      ...(hold.amountCents === null
        ? []
        : [`${i18n.t('holds.amount')}: ${euro(hold.amountCents)}`]),
      by === null ? i18n.t('holds.state.no-day') : i18n.t('holds.state.open', { day: day(by) }),
      i18n.t('holds.doc.asOf', { day: day(facts.today) }),
    ),
    facts.owed.documents.length === 0
      ? i18n.t('holds.doc.nothing')
      : lines(
          i18n.t('holds.doc.owed'),
          ...facts.owed.documents.map((document) => {
            const text = i18n.t(
              document.kind === 'invoice' ? 'holds.doc.invoice' : 'holds.doc.credit',
              {
                number: document.number,
                issued: day(document.issuedOn),
                amount: euro(document.openCents),
                due: document.dueOn === null ? i18n.t('holds.doc.noDue') : day(document.dueOn),
              },
            );
            return document.approval === 'open'
              ? `${text} (${i18n.t('holds.doc.notApproved')})`
              : text;
          }),
          i18n.t('holds.doc.total', { amount: euro(facts.owed.cents) }),
        ),
    lines(
      i18n.t('holds.doc.paid'),
      ...(facts.paid.length === 0
        ? [i18n.t('holds.doc.paidNone')]
        : facts.paid.map(({ paidOn, amountCents }) =>
            i18n.t('holds.doc.paidLine', { day: day(paidOn), amount: euro(amountCents) }),
          )),
    ),
    ...(facts.earlier.length === 0
      ? []
      : [
          lines(
            i18n.t('holds.doc.earlier'),
            ...facts.earlier.map(({ claimant, receivedOn, reference }) =>
              i18n.t('holds.doc.earlierLine', {
                claimant,
                day: day(receivedOn),
                reference: reference ?? i18n.t('holds.doc.noReference'),
              }),
            ),
          ),
        ]),
    ...(facts.cut ? [i18n.t('holds.doc.cut')] : []),
    i18n.t('holds.doc.check'),
    i18n.t('holds.doc.to', { name: hold.partyName }),
  ];
}
