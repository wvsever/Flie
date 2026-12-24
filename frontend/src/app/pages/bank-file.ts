import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import { amountText, parseAmountCents } from '../shared/quotations';
import { readTable, type BankTable } from './bank-csv';
import { BankCsvColumns } from './bank-csv-columns';
import {
  BANK_FILE_MAX_BYTES,
  decodeBankFile,
  matchesFor,
  partIds,
  readBankFile,
  recordedParts,
  type BankFileProblem,
  type BankPayment,
  type Match,
} from './bank-file-rules';
import {
  askableCents,
  openCents,
  type CollectedInvoice,
  type CustomerPayments,
} from './customer-payment-rules';

interface ReadPayment {
  readonly payment: BankPayment;
  readonly ids: readonly string[];
}
interface Choice {
  readonly invoiceId?: string;
  readonly amount?: string;
}

/**
 * Finds the invoice of each payment in a bank's statement file (BC66, ADR 0178), for administrators.
 * The file is read on the device and is gone when the page closes. Flie proposes an invoice; only a
 * payment the office confirms is stored, as its day and amount.
 */
@Component({
  selector: 'flie-bank-file',
  imports: [BankCsvColumns, FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
    .row-main {
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('bankFile.title') }}</h1>
        <p class="muted">{{ i18n.t('bankFile.hint') }}</p>
        <p>
          <a routerLink="/invoices/payments">{{ i18n.t('customerPayments.title') }}</a>
        </p>
      </header>
      @if (listed(); as listed) {
        @if (!listed.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('customerPayments.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <section class="card">
            <div class="field">
              <label class="field-label" for="bank-file">{{ i18n.t('bankFile.choose') }}</label>
              <input
                id="bank-file"
                type="file"
                aria-describedby="bank-file-hint"
                [disabled]="busy()"
                (change)="open($any($event.target))"
              />
              <span id="bank-file-hint" class="muted small">{{
                i18n.t('bankFile.chooseHint')
              }}</span>
            </div>
            <p class="notice small" role="note">{{ i18n.t('bankFile.private') }}</p>
          </section>
        }
      }
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (table(); as table) {
        <flie-bank-csv-columns [table]="table" (confirmed)="take($event)" />
      }
      @if (read(); as read) {
        <section class="card" aria-labelledby="bank-payments">
          <h2 id="bank-payments">{{ i18n.t('bankFile.payments') }}</h2>
          <p>{{ i18n.t('bankFile.found', { count: read.length, done: done() }) }}</p>
          @if (skipped() > 0) {
            <p class="muted small">{{ i18n.t('bankFile.skipped', { count: skipped() }) }}</p>
          }
          @if (listed()?.truncated) {
            <p class="notice small" role="note">{{ i18n.t('customerPayments.truncated') }}</p>
          }
          <ul class="rows">
            @for (row of rows(); track row.key) {
              <li class="row" [class.row-inactive]="row.leftCents <= 0" data-payment>
                <div class="row-main">
                  <span class="row-title">{{ row.title }}</span>
                  <span class="row-meta">{{ row.text }}</span>
                  @for (part of row.parts; track $index) {
                    <span class="small" data-recorded>{{ part }}</span>
                  }
                  @if (row.typedOn; as number) {
                    <span class="small">{{ i18n.t('bankFile.typed', { number }) }}</span>
                  }
                  @if (row.leftCents > 0 && row.nextId !== null) {
                    <form class="form" (submit)="record($event, row.key)">
                      <flie-form-field
                        [name]="'invoice-' + row.index"
                        kind="select"
                        [label]="i18n.t('bankFile.invoice')"
                        [options]="row.options"
                        [hint]="row.why"
                        [value]="row.invoiceId"
                        (valueChange)="choose(row.key, { invoiceId: $event })"
                      />
                      @if (row.invoiceId !== '') {
                        <flie-form-field
                          [name]="'amount-' + row.index"
                          mode="decimal"
                          [label]="i18n.t('bankFile.amount')"
                          [hint]="row.rest"
                          [required]="true"
                          [max]="16"
                          [value]="row.amount"
                          (valueChange)="
                            choose(row.key, { invoiceId: row.invoiceId, amount: $event })
                          "
                        />
                        <button
                          type="submit"
                          class="btn btn-primary"
                          [disabled]="busy() || row.amountCents === null"
                          [attr.aria-label]="i18n.t('bankFile.recordNamed', { payment: row.title })"
                        >
                          {{ i18n.t('bankFile.record') }}
                        </button>
                      }
                    </form>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('bankFile.none') }}</li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export class BankFilePage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);

  /** Null until the server answered. */
  protected readonly listed = signal<CustomerPayments | null>(null);
  protected readonly read = signal<readonly ReadPayment[] | null>(null);
  /** A CSV file whose columns the office has not confirmed yet. */
  protected readonly table = signal<BankTable | null>(null);
  protected readonly skipped = signal(0);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** What the office picked or typed instead of the proposal, by payment. */
  private readonly choices = signal<Readonly<Record<string, Choice>>>({});

  private readonly openInvoices = computed(() =>
    (this.listed()?.invoices ?? []).filter((invoice) => openCents(invoice) > 0),
  );
  protected readonly rows = computed(() => {
    const invoices = this.listed()?.invoices ?? [];
    return (this.read() ?? []).map(({ payment, ids }, index) => {
      const known = recordedParts(payment, ids, invoices);
      const matches =
        known.leftCents > 0 ? matchesFor({ ...payment, cents: known.leftCents }, invoices) : [];
      const choice = this.choices()[payment.key];
      const invoiceId = choice?.invoiceId ?? this.proposal(matches);
      const invoice = this.openInvoices().find(({ id }) => id === invoiceId);
      const amount =
        choice?.amount ??
        (invoice === undefined
          ? ''
          : amountText(Math.min(known.leftCents, askableCents(invoice) || openCents(invoice))));
      const cents = parseAmountCents(amount);
      const amountCents = cents !== null && cents > 0 && cents <= known.leftCents ? cents : null;
      const match = matches.find((one) => one.invoice.id === invoice?.id);
      return {
        ...known,
        key: payment.key,
        index,
        title: [
          this.i18n.formatLocalDate(payment.day),
          this.euro(payment.cents),
          payment.payer || this.i18n.t('bankFile.noName'),
        ].join(' · '),
        text: payment.text || this.i18n.t('bankFile.noText'),
        parts: known.parts.map(({ number, cents: part }) =>
          this.i18n.t('bankFile.recorded', { amount: this.euro(part), number }),
        ),
        options: this.options(matches),
        invoiceId: invoice?.id ?? '',
        why: match === undefined ? '' : this.i18n.t(`bankFile.match.${match.reason}`),
        amount,
        amountCents,
        rest: this.i18n.t('bankFile.rest', { amount: this.euro(known.leftCents) }),
      };
    });
  });
  protected readonly done = computed(
    () => this.rows().filter(({ leftCents }) => leftCents <= 0).length,
  );

  ngOnInit(): void {
    void this.load().catch(() => {
      this.say('customerPayments.failed', true);
    });
  }

  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  private say(key: MessageKey, error: boolean): void {
    this.message.set({ text: this.i18n.t(key), error });
  }
  private async load(): Promise<void> {
    this.listed.set(await this.api.get<CustomerPayments>('/customer-payments'));
  }

  /** Only a match that hardly can be chance is filled in; for the rest the office picks. */
  private proposal(matches: readonly Match[]): string {
    const [best, second] = matches;
    if (best === undefined || (best.reason !== 'number' && best.reason !== 'amount-and-name'))
      return '';
    return best.reason === 'amount-and-name' && second?.reason === best.reason
      ? ''
      : best.invoice.id;
  }

  private options(matches: readonly Match[]): FieldOption[] {
    const first = matches.map(({ invoice }) => invoice);
    const option = (invoice: CollectedInvoice): FieldOption => ({
      value: invoice.id,
      label: this.i18n.t('bankFile.option', {
        number: invoice.number,
        name: invoice.billToName,
        amount: this.euro(openCents(invoice)),
      }),
    });
    return [
      { value: '', label: this.i18n.t('bankFile.pick') },
      ...first.map(option),
      ...this.openInvoices()
        .filter((invoice) => !first.includes(invoice))
        .map(option),
    ];
  }

  protected choose(key: string, choice: Choice): void {
    this.choices.update((all) => ({ ...all, [key]: choice }));
  }

  protected async open(input: HTMLInputElement): Promise<void> {
    const file = input.files?.[0];
    if (file === undefined) return;
    this.busy.set(true);
    this.message.set(null);
    this.read.set(null);
    this.table.set(null);
    this.choices.set({});
    try {
      const content =
        file.size > BANK_FILE_MAX_BYTES ? null : decodeBankFile(await file.arrayBuffer());
      const result =
        content === null ? { problem: 'too-large' as BankFileProblem } : readBankFile(content);
      if ('problem' in result) {
        const table =
          content !== null && result.problem === 'not-a-statement' && !/^\s*</.test(content)
            ? readTable(content)
            : null;
        if (table !== null) {
          this.table.set(table);
          return;
        }
        this.say(`bankFile.problem.${result.problem}`, true);
        return;
      }
      await this.take(result);
    } catch {
      this.say('bankFile.problem.damaged', true);
    } finally {
      // The same file can be chosen again.
      input.value = '';
      this.busy.set(false);
    }
  }

  /** The payments of the file, each with the ids its parts are recorded under. */
  protected async take(file: {
    readonly payments: readonly BankPayment[];
    readonly skipped: number;
  }): Promise<void> {
    const read = await Promise.all(
      file.payments.map(async (payment) => ({ payment, ids: await partIds(payment) })),
    );
    this.table.set(null);
    this.skipped.set(file.skipped);
    this.read.set(read);
  }

  protected async record(event: Event, key: string): Promise<void> {
    event.preventDefault();
    const row = this.rows().find((one) => one.key === key);
    const payment = this.read()?.find((one) => one.payment.key === key)?.payment;
    if (row === undefined || payment === undefined || row.nextId === null || this.busy()) return;
    if (row.invoiceId === '' || row.amountCents === null) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      await this.api.send('POST', `/invoices/${row.invoiceId}/payment-entries`, {
        id: row.nextId,
        kind: 'payment',
        happenedOn: payment.day,
        amountCents: row.amountCents,
        channel: null,
      });
      this.choices.update((all) =>
        Object.fromEntries(Object.entries(all).filter(([each]) => each !== key)),
      );
      this.say('customerPayments.saved', false);
    } catch (error: unknown) {
      this.say(this.refusal(error), true);
    }
    try {
      await this.load();
    } catch {
      this.say('customerPayments.failed', true);
    }
    this.busy.set(false);
  }

  private refusal(error: unknown): MessageKey {
    const reason = error instanceof ApiError ? error.reason : null;
    switch (reason) {
      case 'switched-off':
      case 'too-many-records':
      case 'not-after-today':
      case 'before-invoice':
        return `customerPayments.error.${reason}`;
      // Somebody recorded this payment meanwhile, on another invoice or for another amount.
      case 'mutation-reused':
        return 'bankFile.reused';
      default:
        return 'customerPayments.failed';
    }
  }
}
