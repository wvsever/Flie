import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import type { InvoiceMatch } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { amountText } from '../shared/quotations';
import { TextField } from '../shared/text-field';
import {
  alsoContestable,
  differencesOf,
  disputedCents,
  otherCents,
  type ContestedInvoice,
  type InvoiceAnswerView,
  type OtherInvoice,
} from './invoice-contest-rules';
import type { PayableDocument } from './supplier-to-pay-rules';

/**
 * Other open invoices of the same supplier that go into one letter (BC124, ADR 0226). Each keeps
 * an answer and an amount of its own; the page around this one saves them.
 */
@Component({
  selector: 'flie-invoice-contest-others',
  imports: [TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details (toggle)="opened($event)">
      <summary>{{ i18n.t('contest.others') }}</summary>
      <p class="muted small">{{ i18n.t('contest.othersHint') }}</p>
      @if (problem(); as problem) {
        <p class="notice notice-error" role="alert">{{ i18n.t(problem) }}</p>
      }
      @for (item of rows(); track item.id) {
        <label class="choice">
          <input
            type="checkbox"
            [checked]="item.other !== undefined"
            [disabled]="busy()"
            (change)="toggle(item.id, $event)"
          />
          <span>{{ item.text }}</span>
        </label>
        @if (item.other; as other) {
          <flie-text-field
            [fieldId]="'contest-amount-' + item.id"
            [label]="i18n.t('contest.amountOf', { number: other.invoice.number })"
            [required]="true"
            [value]="other.amount"
            (valueChange)="setAmount(item.id, $event)"
          />
          @if (other.amount !== '' && cents(other) === null) {
            <p class="notice notice-error small" role="alert">{{ i18n.t('contest.amountHint') }}</p>
          }
        }
      } @empty {
        @if (listed() !== null) {
          <p>{{ i18n.t('contest.othersNone') }}</p>
        }
      }
    </details>
  `,
})
export class InvoiceContestOthers {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly invoice = input.required<ContestedInvoice>();
  readonly chosen = input.required<readonly OtherInvoice[]>();
  readonly changed = output<readonly OtherInvoice[]>();

  protected readonly cents = otherCents;
  protected readonly listed = signal<readonly PayableDocument[] | null>(null);
  protected readonly busy = signal(false);
  protected readonly problem = signal<MessageKey | null>(null);
  protected readonly rows = computed(() =>
    (this.listed() ?? []).map((one) => ({
      id: one.id,
      other: this.chosen().find(({ invoice }) => invoice.id === one.id),
      text: [
        one.number,
        this.i18n.formatLocalDate(one.issuedOn),
        formatEuro(one.netCents + one.vatCents, this.i18n.locale()),
      ].join(' · '),
    })),
  );

  protected opened(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open || this.listed() !== null) return;
    void this.run(async () => {
      const { documents } = await this.api.get<{ documents: readonly PayableDocument[] }>(
        '/supplier-invoices-to-pay',
      );
      this.listed.set(alsoContestable(documents, this.invoice()));
    });
  }

  protected toggle(id: string, event: Event): void {
    const box = event.target as HTMLInputElement;
    if (!box.checked) {
      this.changed.emit(this.chosen().filter(({ invoice }) => invoice.id !== id));
      return;
    }
    void this.run(async () => {
      try {
        const [{ invoice, answer }, match] = await Promise.all([
          this.api.get<InvoiceAnswerView>(`/supplier-invoices/${id}/answer`),
          this.api.get<InvoiceMatch>(`/supplier-invoices/${id}/order`),
        ]);
        // A letter that went out is proof: another one does not take its place here.
        if (answer?.answer === 'contested' && answer.answeredOn !== null) {
          box.checked = false;
          this.problem.set('contest.othersSent');
          return;
        }
        const cents = answer?.disputedCents ?? disputedCents(differencesOf(match), invoice);
        this.changed.emit([
          ...this.chosen(),
          {
            invoice,
            match,
            version: answer?.version ?? 0,
            amount: cents === null ? '' : amountText(cents),
            saved: null,
          },
        ]);
      } catch (error: unknown) {
        box.checked = false;
        throw error;
      }
    });
  }

  protected setAmount(id: string, amount: string): void {
    this.changed.emit(
      this.chosen().map((other) => (other.invoice.id === id ? { ...other, amount } : other)),
    );
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.problem.set(null);
    try {
      await action();
    } catch {
      this.problem.set('error.generic');
    } finally {
      this.busy.set(false);
    }
  }
}
