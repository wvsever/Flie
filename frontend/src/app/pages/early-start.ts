import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { PrintPaper } from '../shared/print-paper';
import {
  settlement,
  withdrawalApplies,
  withdrawalEnd,
  type ContractRecord,
  type NoAmount,
  type WithdrawalDoubt,
} from './contract-check-rules';

/** Left open on paper, to write by hand. */
const BLANK = '…………………………';

/**
 * The papers for work ordered at a customer's home (BC79, ADR 0145), from the saved contract checks:
 * the customer's request to start within the 14 days, and, after a withdrawal, what to pay back
 * and what the work done is worth. Flie judges no withdrawal and pays nothing.
 */
@Component({
  selector: 'flie-early-start',
  imports: [PrintPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (applies()) {
      <section class="card" aria-labelledby="early-heading" data-early-start>
        <h2 id="early-heading">{{ i18n.t('early.title') }}</h2>
        @if (settled(); as settled) {
          <flie-print-paper />
          <article class="paper-doc" [attr.aria-label]="i18n.t('early.sheet.title')">
            <h3>{{ i18n.t('early.sheet.title') }}</h3>
            <p>{{ seller().name }} · {{ subject() }}</p>
            <p>{{ i18n.t('early.sheet.withdrawn', { date: withdrawnOn() }) }}</p>
            <p data-refund>
              {{
                i18n.t(refundKey(settled.doubt), { due: i18n.formatLocalDate(settled.refundBy) })
              }}
            </p>
            <p>{{ i18n.t('early.sheet.price', { price: euro(priceCents()) }) }}</p>
            <p data-amount>
              @if (settled.amountCents !== null) {
                {{
                  i18n.t('early.sheet.amount', {
                    percent: record().checks.donePercent ?? 0,
                    amount: euro(settled.amountCents),
                  })
                }}
              } @else {
                {{ i18n.t(withoutKey(settled.without ?? 'share')) }}
              }
            </p>
            <p class="small">{{ i18n.t('early.sheet.note') }}</p>
          </article>
        } @else {
          <p class="muted small">{{ i18n.t('early.hint') }}</p>
          <button
            type="button"
            class="btn btn-secondary"
            [attr.aria-expanded]="open()"
            (click)="open.set(!open())"
          >
            {{ i18n.t('early.request') }}
          </button>
          @if (open()) {
            <flie-print-paper />
            <article class="paper-doc" [attr.aria-label]="i18n.t('early.paper.title')">
              <h3>{{ i18n.t('early.paper.title') }}</h3>
              <p class="paper-lines">{{ sellerLines() }}</p>
              <p>{{ i18n.t('early.paper.contract', { subject: subject(), date: signedOn() }) }}</p>
              <p>{{ i18n.t('early.paper.ask') }}</p>
              <p>{{ i18n.t('early.paper.done') }}</p>
              <p>{{ i18n.t('early.paper.share') }}</p>
              <p>{{ i18n.t('early.paper.right', { until: until() }) }}</p>
              <p class="paper-sign">{{ i18n.t('early.paper.sign') }}</p>
              <p>{{ blank }}</p>
            </article>
          }
        }
        <p class="muted small">{{ i18n.t('early.source') }}</p>
      </section>
    }
  `,
})
export class EarlyStartCard {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  /** What is saved, never what is being typed. */
  readonly record = input.required<ContractRecord>();
  /** The shown version's total including tax. */
  readonly priceCents = input.required<number>();
  readonly subject = input.required<string>();
  protected readonly blank = BLANK;
  protected readonly open = signal(false);

  protected readonly applies = computed(() => withdrawalApplies(this.record().checks));
  protected readonly settled = computed(() => settlement(this.record().checks, this.priceCents()));
  protected readonly seller = computed(() => ({
    name: this.record().seller?.name || this.company.name(),
    address: this.record().seller?.address ?? '',
  }));
  protected readonly sellerLines = computed(() =>
    [this.seller().name, this.seller().address].filter((line) => line !== '').join('\n'),
  );
  protected readonly signedOn = computed(() => this.day(this.record().checks.signedOn));
  protected readonly withdrawnOn = computed(() => this.day(this.record().checks.withdrawnOn));
  protected readonly until = computed(() => {
    const { signedOn, withdrawalInfoOn } = this.record().checks;
    return signedOn === null
      ? BLANK
      : this.i18n.formatLocalDate(withdrawalEnd({ signedOn, withdrawalInfoOn }).date);
  });

  private day(value: string | null): string {
    return value === null ? BLANK : this.i18n.formatLocalDate(value);
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected refundKey(
    doubt: WithdrawalDoubt | null,
  ): 'early.sheet.refund' | `early.sheet.doubt.${WithdrawalDoubt}` {
    return doubt === null ? 'early.sheet.refund' : `early.sheet.doubt.${doubt}`;
  }

  protected withoutKey(why: NoAmount): `early.sheet.without.${NoAmount}` {
    return `early.sheet.without.${why}`;
  }
}
