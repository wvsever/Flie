import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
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
  proposalOf,
  readBankFile,
  recordedParts,
  type BankFileProblem,
  type BankInvoice,
  type BankPayment,
  type Direction,
  type Match,
} from './bank-file-rules';
import { afterJudgment } from './bankruptcy-rules';
import type { BankruptParties } from './bankruptcy-warning';

interface ReadPayment {
  readonly payment: BankPayment;
  readonly ids: readonly string[];
}
interface Choice {
  readonly invoiceId?: string;
  readonly amount?: string;
}
/** What the office confirms: this much of a payment is for this invoice. */
export interface BankPart {
  /** The same for the same part in every reading of the file. */
  readonly id: string;
  readonly invoiceId: string;
  readonly day: string;
  readonly amountCents: number;
}

export interface BankParty {
  readonly companyNumber: string | null;
  readonly name: string;
}

/**
 * A bank's statement file beside the open invoices (BC66 and BC70, ADR 0178). The file is read on
 * the device and is gone when the page closes. Flie proposes an invoice; the page that holds this
 * list stores a part the office confirms, as its day and amount.
 */
@Component({
  selector: 'flie-bank-file-list',
  imports: [BankCsvColumns, FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: contents;
    }
    li.row {
      align-items: flex-start;
    }
    .row-main {
      overflow-wrap: anywhere;
    }
  `,
  template: `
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
        <span id="bank-file-hint" class="muted small">{{ i18n.t('bankFile.chooseHint') }}</span>
      </div>
      <p class="notice small" role="note">{{ i18n.t('bankFile.private') }}</p>
    </section>
    @if (message(); as message) {
      <p
        class="notice"
        [class.notice-error]="message.error"
        [attr.role]="message.error ? 'alert' : 'status'"
      >
        {{ message.text }}
      </p>
    }
    @if (bankrupt() === 'failed') {
      <p class="notice small" role="note">{{ i18n.t('bankruptcy.warningFailedAll') }}</p>
    }
    @if (table(); as table) {
      <flie-bank-csv-columns [table]="table" [direction]="direction()" (confirmed)="take($event)" />
    }
    @if (read(); as read) {
      <section class="card" aria-labelledby="bank-payments">
        <h2 id="bank-payments">{{ i18n.t(own('payments')) }}</h2>
        <p>{{ i18n.t('bankFile.found', { count: read.length, done: done() }) }}</p>
        @if (skipped() > 0) {
          <p class="muted small">{{ i18n.t('bankFile.skipped', { count: skipped() }) }}</p>
        }
        @if (truncated(); as text) {
          <p class="notice small" role="note">{{ text }}</p>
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
                      @if (row.note !== '') {
                        <p class="small" data-note>{{ row.note }}</p>
                      }
                      @if (row.bankrupt !== '') {
                        <p class="notice" data-bankruptcy-warning>
                          {{ row.bankrupt }}
                          <a routerLink="/invoices/bankruptcies">{{
                            i18n.t('bankruptcy.title')
                          }}</a>
                        </p>
                      }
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
            <li class="muted">{{ i18n.t(own('none')) }}</li>
          }
        </ul>
      </section>
    }
  `,
})
export class BankFileList {
  readonly direction = input.required<Direction>();
  readonly invoices = input.required<readonly BankInvoice[]>();
  /** What else this payment alone can be for, such as some of a worker's receipts (BC14). */
  readonly alsoFor = input<(payment: BankPayment, leftCents: number) => readonly BankInvoice[]>(
    () => [],
  );
  /** Said when the list of invoices is not complete; empty when it is. */
  readonly truncated = input('');
  /** Stores a part and brings the invoices up to date. Gives what to say. */
  readonly store =
    input.required<(part: BankPart) => Promise<{ key: MessageKey; error: boolean }>>();
  /** What else the office should know before it records this. */
  readonly noteFor = input<(part: Omit<BankPart, 'id'>) => string>(() => '');
  /** Whom an invoice is from or to, to look for an open bankruptcy file (BC77); null for a worker. */
  readonly partyOf = input<(invoiceId: string) => BankParty | null>(() => null);
  /** The open files the page read; null while it reads. */
  readonly bankrupt = input<BankruptParties | null>(null);
  protected readonly i18n = inject(I18n);

  protected readonly read = signal<readonly ReadPayment[] | null>(null);
  /** A CSV file whose columns the office has not confirmed yet. */
  protected readonly table = signal<BankTable | null>(null);
  protected readonly skipped = signal(0);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** What the office picked or typed instead of the proposal, by payment. */
  private readonly choices = signal<Readonly<Record<string, Choice>>>({});

  private readonly openInvoices = computed(() =>
    this.invoices().filter(({ openCents }) => openCents > 0),
  );
  protected readonly rows = computed(() => {
    const invoices = this.invoices();
    return (this.read() ?? []).map(({ payment, ids }, index) => {
      const known = recordedParts(payment, ids, invoices);
      const also = known.leftCents > 0 ? this.alsoFor()(payment, known.leftCents) : [];
      const matches = known.leftCents > 0 ? matchesFor(payment, [...also, ...invoices], known) : [];
      const choice = this.choices()[payment.key];
      const invoiceId = choice?.invoiceId ?? proposalOf(matches);
      const invoice = [...also, ...this.openInvoices()].find(({ id }) => id === invoiceId);
      const match = matches.find((one) => one.invoice.id === invoice?.id);
      const amount =
        choice?.amount ??
        (invoice === undefined
          ? ''
          : amountText(match?.cents ?? Math.min(known.leftCents, invoice.askedCents)));
      const cents = parseAmountCents(amount);
      const amountCents = cents !== null && cents > 0 && cents <= known.leftCents ? cents : null;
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
        note:
          invoice === undefined || amountCents === null
            ? ''
            : this.noteFor()({ invoiceId: invoice.id, day: payment.day, amountCents }),
        bankrupt: invoice === undefined ? '' : this.warning(invoice.id, payment.day),
      };
    });
  });
  protected readonly done = computed(
    () => this.rows().filter(({ leftCents }) => leftCents <= 0).length,
  );

  /** That the money moved while the trustee already managed the company's affairs (ADR 0136). */
  private warning(invoiceId: string, day: string): string {
    const files = this.bankrupt();
    const party = this.partyOf()(invoiceId);
    if (party === null || files === null || files === 'failed') return '';
    const found = afterJudgment(party, day, files);
    return found === null
      ? ''
      : this.i18n.t(`bankruptcy.paid.${this.direction()}`, {
          day: this.i18n.formatLocalDate(found.judgmentOn),
        });
  }

  protected own(name: 'payments' | 'none'): MessageKey {
    return `bankFile.${this.direction()}.${name}`;
  }
  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  private say(key: MessageKey, error: boolean): void {
    this.message.set({ text: this.i18n.t(key), error });
  }

  private options(matches: readonly Match[]): FieldOption[] {
    const first = matches.map(({ invoice }) => invoice);
    const option = (invoice: BankInvoice): FieldOption => ({
      value: invoice.id,
      label: this.i18n.t('bankFile.option', {
        number: invoice.label ?? invoice.number,
        name: invoice.name,
        amount: this.euro(invoice.openCents),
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
        content === null
          ? { problem: 'too-large' as BankFileProblem }
          : readBankFile(content, this.direction());
      if ('problem' in result) {
        const table =
          content !== null && result.problem === 'not-a-statement' && !/^\s*</.test(content)
            ? readTable(content, this.direction())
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
      file.payments.map(async (payment) => ({
        payment,
        ids: await partIds(payment, this.direction()),
      })),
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
    const { key: said, error } = await this.store()({
      id: row.nextId,
      invoiceId: row.invoiceId,
      day: payment.day,
      amountCents: row.amountCents,
    });
    // The choice was about what was left then; a refusal can have changed that as well.
    if (!error)
      this.choices.update((all) =>
        Object.fromEntries(Object.entries(all).filter(([each]) => each !== key)),
      );
    this.say(said, error);
    this.busy.set(false);
  }
}
