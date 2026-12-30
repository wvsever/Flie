import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import type { CustomerPayments } from './customer-payment-rules';
import { OfficePaper } from './office-paper';
import { withheldLines } from './pay-day-rules';

/**
 * One sheet when customers kept back part of an invoice (BC105, ADR 0231): the invoices, the
 * amounts recorded with the customers' payments (BC66), and whom to ask. Read only when asked for.
 */
@Component({
  selector: 'flie-withheld-sheet',
  imports: [RouterLink, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="muted">{{ i18n.t('withheld.hint') }}</p>
    @if (found(); as payments) {
      @if (!payments.enabled) {
        <p class="notice" role="note">
          {{ i18n.t('withheld.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      } @else if (count() === 0) {
        <p>{{ i18n.t('withheld.none') }}</p>
      } @else {
        <flie-office-paper [label]="i18n.t('withheld.title')" [paragraphs]="paragraphs()" />
      }
    } @else {
      <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="load()">
        {{ i18n.t('withheld.show') }}
      </button>
    }
    <p class="small" role="status">{{ failed() ? i18n.t('error.generic') : '' }}</p>
  `,
})
export class WithheldSheet {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly found = signal<CustomerPayments | null>(null);
  protected readonly busy = signal(false);
  protected readonly failed = signal(false);
  private readonly lines = computed(() => withheldLines(this.found() ?? { invoices: [] }));
  protected readonly count = computed(() => this.lines().length);
  protected readonly paragraphs = computed(() => {
    const euro = (cents: number): string => formatEuro(cents, this.i18n.locale());
    return [
      this.i18n.t('withheld.title'),
      this.lines()
        .map(({ number, customer, happenedOn, cents }) =>
          [number, customer, this.i18n.formatLocalDate(happenedOn), euro(cents)].join(' · '),
        )
        .join('\n'),
      this.i18n.t('withheld.total', {
        amount: euro(this.lines().reduce((sum, { cents }) => sum + cents, 0)),
      }),
      ...(this.found()?.truncated === true ? [this.i18n.t('withheld.truncated')] : []),
      this.i18n.t('withheld.askCustomer'),
      this.i18n.t('withheld.askRsz'),
      this.i18n.t('withheld.askOthers'),
      this.i18n.t('withheld.askTax'),
    ];
  });

  protected async load(): Promise<void> {
    this.busy.set(true);
    this.failed.set(false);
    try {
      this.found.set(await this.api.get<CustomerPayments>('/customer-payments'));
    } catch {
      this.failed.set(true);
    } finally {
      this.busy.set(false);
    }
  }
}
