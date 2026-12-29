import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { localToday } from '../shared/today';
import { formatRate, quantityWithUnit } from '../shared/quantity-text';
import type { RevisionView } from '../shared/quotations';
import { printsInsurance, type ContractRecord } from './contract-check-rules';
import { LetterMail } from './letter-mail';
import type { HeldPrice } from './quotation-holds';

/** What the server takes; a longer quotation is never cut, because lines would go missing. */
const LETTER_MAX = 10_000;

/** The quotation as text, with what the customer copy shows: never a cost or a margin. */
export function quotationLetter(
  i18n: I18n,
  revision: RevisionView,
  about: {
    readonly project: string | null;
    readonly validUntil: string | null;
    readonly contract: ContractRecord | null;
    readonly company: string;
  },
): readonly string[] {
  const euro = (cents: number): string => formatEuro(cents, i18n.locale());
  const { netCents, taxCents, grossCents } = revision.computed;
  const insurance =
    about.contract !== null && printsInsurance(about.contract) ? about.contract.insurance : null;
  return [
    i18n.t('followUps.doc.greeting'),
    i18n.t('quotes.mailOpening', { title: revision.title }),
    ...(about.project === null ? [] : [about.project]),
    revision.lines
      .map((line) =>
        i18n.t('quotes.mailLine', {
          description: line.description,
          quantity: quantityWithUnit(i18n, line.quantityThousandths, line.unit),
          price: euro(line.unitPriceCents),
          amount: euro(line.netCents),
          tax: `${line.taxLabel} (${formatRate(line.taxRateBasisPoints, i18n.locale())})`,
        }),
      )
      .join('\n'),
    [
      `${i18n.t('quotes.net')}: ${euro(netCents)}`,
      `${i18n.t('quotes.taxTotal')}: ${euro(taxCents)}`,
      `${i18n.t('quotes.gross')}: ${euro(grossCents)}`,
    ].join('\n'),
    ...(about.validUntil === null
      ? []
      : [i18n.t('followUps.doc.holds', { day: i18n.formatLocalDate(about.validUntil) })]),
    ...(insurance === null
      ? []
      : [
          i18n.t('contract.copy.insurance', {
            insurer: insurance.insurerName,
            number: insurance.insurerNumber,
            policy: insurance.policyNumber,
          }),
        ]),
    i18n.t('quotes.mailQuestions'),
    `${i18n.t('purchases.mailClosing')}\n${about.company}`,
  ];
}

/**
 * E-mails a sent version of a quotation to the customer (BC69, ADR 0190). Nothing is read from
 * the server before the office asks for it.
 */
@Component({
  selector: 'flie-quotation-mail',
  imports: [LetterMail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      margin-top: 0.75rem;
    }
  `,
  template: `
    @if (known()) {
      <button
        type="button"
        class="btn btn-secondary"
        [attr.aria-expanded]="open()"
        (click)="toggle()"
      >
        {{ i18n.t('quotes.mail') }}
      </button>
      @if (open()) {
        <p class="small muted">{{ i18n.t('quotes.mailHint') }}</p>
        @if (stop(); as key) {
          <p class="notice" data-mail-stop>{{ i18n.t(key) }}</p>
        }
        <flie-letter-mail
          kind="quotation"
          whenOff="quotes.mailOff"
          [subjectId]="revision().id"
          [title]="i18n.t('followUps.mailSubject', { title: revision().title })"
          [paragraphs]="paragraphs()"
          [writtenOn]="writtenOn()"
          [canSend]="revision().state === 'in-review' && stop() === null"
        />
      }
    }
  `,
})
export class QuotationMail {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  readonly revision = input.required<RevisionView>();
  readonly project = input.required<string | null>();
  readonly held = input.required<HeldPrice | null>();
  readonly contract = input.required<ContractRecord | null>();

  protected readonly open = signal(false);
  /** The day the price holds must be that of this version, and the contract answers must be read. */
  protected readonly known = computed(
    () => this.held()?.revisionId === this.revision().id && this.contract() !== null,
  );
  /** Set when the letter is opened, so that a page left open overnight asks for a new one. */
  protected readonly writtenOn = signal('');
  protected readonly paragraphs = computed(() =>
    quotationLetter(this.i18n, this.revision(), {
      project: this.project(),
      validUntil: this.held()?.validUntil ?? null,
      contract: this.contract(),
      company: this.company.name(),
    }),
  );
  /** Why a version that still waits cannot go by e-mail as it stands. */
  protected readonly stop = computed(() => {
    if (this.revision().state !== 'in-review') return null;
    const until = this.held()?.validUntil ?? null;
    if (until !== null && until < this.writtenOn()) return 'quotes.mailExpired' as const;
    return this.paragraphs().join('\n\n').length > LETTER_MAX
      ? ('quotes.mailTooLong' as const)
      : null;
  });

  protected toggle(): void {
    this.writtenOn.set(localToday(this.company.timeZone()));
    this.open.update((open) => !open);
  }
}
