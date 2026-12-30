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
import type { InvoiceOverview } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { downloadText } from '../shared/download';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday, shiftDays } from '../shared/today';
import { BankruptcyWarning } from './bankruptcy-warning';
import { ClaimWarning } from './claim-warning';
import { readIban } from './e-invoice-rules';
import { paymentAdvice, type PaymentAdvice } from './payment-advice-rules';
import { bankText, paymentFileXml, transferProblems, type Transfer } from './payment-file-rules';
import { INVOICE_FILE_MAX_BYTES, readInvoiceFile } from './supplier-invoice-file';
import {
  groupOf,
  payNowCents,
  type FiledInvoice,
  type PayableDocument,
  type ToPay,
} from './supplier-to-pay-rules';
import type { WithholdingListing } from './withholding-check-rules';
import { HeldBackNote } from './held-back-note';
import { OpenCreditNote } from './open-credit-note';
import { ReceiptMatchNote } from './receipt-match';

/** What the office typed for one ticked invoice; the account number is per supplier. */
interface Typed {
  readonly amount: string;
  readonly message: string;
}
/** As many as the server remembers in one file. */
const LINES_MAX = 200;

/**
 * A payment file for the bank (BC70, ADR 0179), for administrators: they tick supplier invoices and
 * type or read the account numbers, which live on this page only. Flie sends nothing and does not
 * say that a payment may be made; the server remembers which invoices went into a file.
 */
@Component({
  selector: 'flie-payment-file',
  imports: [
    HeldBackNote,
    OpenCreditNote,
    ReceiptMatchNote,
    BankruptcyWarning,
    ClaimWarning,
    FormField,
    RouterLink,
  ],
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
        <h1>{{ i18n.t('paymentFile.title') }}</h1>
        <p class="muted">{{ i18n.t('paymentFile.hint') }}</p>
        <p>
          <a routerLink="/withholding-checks/supplier-invoices/to-pay">{{
            i18n.t('toPay.title')
          }}</a>
        </p>
      </header>
      <p class="notice small" role="note">{{ i18n.t('paymentFile.never') }}</p>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      <!-- Only once the company's own details are here: they would replace what somebody typed. -->
      @if (listed() !== null && checks() !== null) {
        <section class="card" aria-labelledby="payment-from">
          <h2 id="payment-from">{{ i18n.t('paymentFile.from') }}</h2>
          <flie-form-field
            name="payer-name"
            [label]="i18n.t('paymentFile.payerName')"
            [required]="true"
            [max]="70"
            [value]="payerName()"
            (valueChange)="change(payerName, $event)"
          />
          <flie-form-field
            name="payer-iban"
            [label]="i18n.t('paymentFile.payerIban')"
            [hint]="payerIban() !== '' && !payerRight() ? i18n.t('paymentFile.problem.iban') : ''"
            [required]="true"
            [max]="42"
            [value]="payerIban()"
            (valueChange)="change(payerIban, $event)"
          />
          <flie-form-field
            name="pay-on"
            kind="date"
            [label]="i18n.t('paymentFile.payOn')"
            [required]="true"
            [min]="today()"
            [max]="lastDay()"
            [value]="payOn()"
            (valueChange)="change(payOn, $event)"
          />
        </section>
        <section class="card" aria-labelledby="payment-invoices">
          <h2 id="payment-invoices">{{ i18n.t('paymentFile.invoices') }}</h2>
          <div class="field">
            <label class="field-label" for="payment-invoice-files">{{
              i18n.t('paymentFile.read')
            }}</label>
            <input
              id="payment-invoice-files"
              type="file"
              multiple
              accept=".xml,application/xml,text/xml"
              aria-describedby="payment-invoice-files-hint"
              (change)="readFiles($any($event.target))"
            />
            <span id="payment-invoice-files-hint" class="muted small">{{
              i18n.t('paymentFile.readHint')
            }}</span>
          </div>
          <p class="notice small" role="note">{{ i18n.t('paymentFile.fraud') }}</p>
          <ul class="rows">
            @for (row of rows(); track row.item.id) {
              <li class="row" [attr.data-invoice]="row.item.number">
                <div class="row-main">
                  <label class="row-title">
                    <input
                      type="checkbox"
                      [checked]="row.ticked"
                      (change)="tick(row.item, $any($event.target).checked)"
                    />
                    {{ row.item.supplierName }} · {{ row.item.number }}
                  </label>
                  <span class="row-meta">{{ row.meta }}</span>
                  @for (line of row.advice; track line) {
                    <span class="small">{{ line }}</span>
                  }
                  <flie-held-back-note [invoice]="row.item" />
                  <flie-open-credit-note [invoice]="row.item" [all]="listed()" />
                  <flie-receipt-match [invoiceId]="row.item.id" [matches]="listed()?.receipts" />
                  @for (one of row.filed; track one.fileId) {
                    <span class="small" data-filed>
                      <strong>{{ filedText(one) }}</strong>
                      <button
                        type="button"
                        class="link-button"
                        [disabled]="busy()"
                        [attr.aria-label]="i18n.t('paymentFile.forget') + ': ' + filedText(one)"
                        (click)="forget(one)"
                      >
                        {{ i18n.t('paymentFile.forget') }}
                      </button>
                    </span>
                  }
                  @if (row.ticked) {
                    <flie-bankruptcy-warning
                      side="pay"
                      [companyNumber]="row.item.companyNumber"
                      [name]="row.item.supplierName"
                    />
                    <flie-claim-warning [companyNumber]="row.item.companyNumber" />
                    <flie-form-field
                      [name]="'iban-' + row.item.id"
                      [label]="i18n.t('paymentFile.iban')"
                      [required]="true"
                      [max]="42"
                      [value]="row.transfer.iban"
                      (valueChange)="setIban(row.item, $event)"
                    />
                    <flie-form-field
                      [name]="'amount-' + row.item.id"
                      mode="decimal"
                      [label]="i18n.t('paymentFile.amount')"
                      [hint]="row.withhold ? i18n.t('paymentFile.withhold') : ''"
                      [required]="true"
                      [max]="16"
                      [value]="row.amount"
                      (valueChange)="setTyped(row.item, { amount: $event })"
                    />
                    <flie-form-field
                      [name]="'message-' + row.item.id"
                      [label]="i18n.t('paymentFile.message')"
                      [hint]="i18n.t('paymentFile.messageHint')"
                      [required]="true"
                      [max]="140"
                      [value]="row.transfer.message"
                      (valueChange)="setTyped(row.item, { message: $event })"
                    />
                    @for (problem of row.problems; track problem) {
                      <span class="small" data-problem>{{ problem }}</span>
                    }
                  }
                </div>
                <strong>{{ euro(row.item.openCents) }}</strong>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('paymentFile.none') }}</li>
            }
          </ul>
          <p>
            <strong>{{
              i18n.t('paymentFile.total', { count: ticked().length, amount: euro(totalCents()) })
            }}</strong>
          </p>
          <button
            type="button"
            class="btn btn-primary"
            [disabled]="busy() || !complete()"
            (click)="make()"
          >
            {{ i18n.t('paymentFile.make') }}
          </button>
          <p class="muted small">{{ i18n.t('paymentFile.after') }}</p>
        </section>
      }
    </div>
  `,
})
export class PaymentFilePage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  /** Null until the server answered. */
  protected readonly listed = signal<ToPay | null>(null);
  protected readonly checks = signal<WithholdingListing | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** A bank takes a day at most a year ahead. */
  protected readonly lastDay = computed(() => shiftDays(this.today(), 365));
  protected readonly payerName = signal('');
  protected readonly payerIban = signal('');
  protected readonly payOn = signal('');
  /** By invoice; a ticked one has an entry. */
  private readonly typed = signal<Readonly<Record<string, Typed>>>({});
  /** Account numbers by company number: typed or read, only on this page. */
  private readonly ibans = signal<Readonly<Record<string, string>>>({});
  /** References read from invoice files, by invoice. */
  private readonly references = signal<Readonly<Record<string, string>>>({});
  /** Kept until a file is made or something in it changes. */
  private fileId: string = crypto.randomUUID();

  protected readonly payerRight = computed(() => readIban(this.payerIban()) !== null);
  protected readonly rows = computed(() => {
    const listed = this.listed();
    const typed = this.typed();
    return (listed?.documents ?? [])
      .filter((item) => item.kind === 'invoice' && item.openCents > 0)
      .sort((a, b) => (a.dueOn ?? '9999').localeCompare(b.dueOn ?? '9999'))
      .map((item) => {
        const own = typed[item.id];
        const advice = this.adviceKinds(item);
        const transfer: Transfer = {
          invoiceId: item.id,
          invoiceNumber: item.number,
          name: item.supplierName,
          iban: this.ibans()[item.companyNumber] ?? '',
          amountCents: parseAmountCents(own?.amount ?? '') ?? 0,
          message: own?.message ?? '',
        };
        return {
          item,
          ticked: own !== undefined,
          transfer,
          amount: own?.amount ?? '',
          withhold: advice.includes('obligation'),
          problems: transferProblems(transfer, item.openCents).map((problem) =>
            this.i18n.t(`paymentFile.problem.${problem}`),
          ),
          filed: (listed?.filed ?? []).filter(({ invoiceId }) => invoiceId === item.id),
          meta: this.meta(item),
          advice: this.adviceTexts(item),
        };
      });
  });
  protected readonly ticked = computed(() => this.rows().filter((row) => row.ticked));
  protected readonly totalCents = computed(() =>
    this.ticked().reduce((sum, { transfer }) => sum + transfer.amountCents, 0),
  );
  protected readonly complete = computed(
    () =>
      this.payerRight() &&
      bankText(this.payerName(), 70) !== '' &&
      this.payOn() >= this.today() &&
      this.payOn() <= this.lastDay() &&
      this.ticked().length > 0 &&
      this.ticked().length <= LINES_MAX &&
      this.ticked().every(({ problems }) => problems.length === 0),
  );

  ngOnInit(): void {
    void this.start();
  }

  private async start(): Promise<void> {
    this.busy.set(true);
    try {
      const [checks, { settings }] = await Promise.all([
        this.api.get<WithholdingListing>('/withholding-checks'),
        this.api.get<InvoiceOverview>('/invoices'),
        this.load(),
      ]);
      this.checks.set(checks);
      this.payerName.set(settings?.sellerName ?? this.company.name());
      this.payerIban.set(readIban(settings?.sellerBankAccount ?? null) ?? '');
      this.payOn.set(this.today());
    } catch {
      this.say('toPay.failed', true);
    } finally {
      this.busy.set(false);
    }
  }
  private async load(): Promise<void> {
    this.listed.set(await this.api.get<ToPay>('/supplier-invoices-to-pay'));
  }
  private say(key: MessageKey, error: boolean, params: Record<string, string | number> = {}): void {
    this.message.set({ text: this.i18n.t(key, params), error });
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  private meta(item: PayableDocument): string {
    const due =
      item.dueOn === null
        ? this.i18n.t('toPay.group.no-day')
        : this.i18n.t('supplierInvoices.due', { day: this.i18n.formatLocalDate(item.dueOn) });
    return groupOf(item, this.today()) === 'overdue'
      ? `${due} · ${this.i18n.t('toPay.group.overdue')}`
      : due;
  }

  private advice(item: PayableDocument): (PaymentAdvice & { readonly days: number }) | null {
    const checks = this.checks();
    const known =
      checks !== null &&
      [...checks.counterparties, ...checks.checks].some(
        ({ companyNumber }) => companyNumber === item.companyNumber,
      );
    return !known
      ? null
      : {
          days: checks.staleAfterDays,
          ...paymentAdvice(
            checks.checks,
            item.companyNumber,
            this.today(),
            checks.staleAfterDays,
            this.company.timeZone(),
          ),
        };
  }
  private adviceKinds(item: PayableDocument): string[] {
    return (this.advice(item)?.lines ?? []).map(({ kind }) => kind);
  }
  /** The same advice as on the list of invoices to pay. */
  private adviceTexts(item: PayableDocument): string[] {
    const advice = this.advice(item);
    return [
      ...(item.approval === 'open' ? [this.i18n.t('toPay.notApproved')] : []),
      ...(advice === null
        ? [this.i18n.t('supplierInvoices.notKnown')]
        : advice.lines.map(({ kind }) =>
            this.i18n.t(kind === 'obligation' ? 'toPay.obligation' : `paymentAdvice.line.${kind}`, {
              days: advice.days,
              count: advice.laterCount,
            }),
          )),
    ];
  }

  protected filedText(one: FiledInvoice): string {
    return this.i18n.t('paymentFile.filed', {
      day: this.i18n.formatLocalDate(one.payOn),
      amount: this.euro(one.amountCents),
    });
  }

  protected change(field: { set(value: string): void }, value: string): void {
    this.fileId = crypto.randomUUID();
    field.set(value);
  }
  protected tick(item: PayableDocument, on: boolean): void {
    this.fileId = crypto.randomUUID();
    this.typed.update((all) => {
      const rest = Object.fromEntries(Object.entries(all).filter(([id]) => id !== item.id));
      return on
        ? {
            ...rest,
            [item.id]: {
              // With a duty to withhold the supplier gets less; the office types how much.
              amount: this.adviceKinds(item).includes('obligation')
                ? ''
                : amountText(payNowCents(item) ?? 0),
              message: this.references()[item.id] ?? item.number,
            },
          }
        : rest;
    });
  }
  protected setTyped(item: PayableDocument, change: Partial<Typed>): void {
    this.fileId = crypto.randomUUID();
    this.typed.update((all) => {
      const own = all[item.id];
      return own === undefined ? all : { ...all, [item.id]: { ...own, ...change } };
    });
  }
  protected setIban({ companyNumber }: PayableDocument, value: string): void {
    this.fileId = crypto.randomUUID();
    this.ibans.update((all) => ({ ...all, [companyNumber]: value }));
  }

  /** Takes the account number and reference from the suppliers' own files; nothing is stored. */
  protected async readFiles(input: HTMLInputElement): Promise<void> {
    const files = [...(input.files ?? [])];
    let found = 0;
    for (const file of files) {
      const read = file.size > INVOICE_FILE_MAX_BYTES ? null : readInvoiceFile(await file.text());
      if (read === null || 'problem' in read) continue;
      const { companyNumber, number, iban, paymentReference } = read.file;
      const row = this.rows().find(
        ({ item }) => item.companyNumber === companyNumber && item.number === number,
      );
      if (row === undefined || iban === null) continue;
      found += 1;
      this.setIban(row.item, iban);
      if (paymentReference !== '') {
        this.references.update((all) => ({ ...all, [row.item.id]: paymentReference }));
        this.setTyped(row.item, { message: paymentReference });
      }
    }
    input.value = '';
    if (files.length > 0)
      this.say('paymentFile.readDone', found < files.length, { found, count: files.length });
  }

  protected async make(): Promise<void> {
    const rows = this.ticked();
    if (!this.complete() || this.busy()) return;
    const twice = rows.filter(({ filed }) => filed.length > 0).map(({ item }) => item.number);
    if (
      twice.length > 0 &&
      !window.confirm(this.i18n.t('paymentFile.confirmTwice', { numbers: twice.join(', ') }))
    )
      return;
    const file = {
      id: this.fileId,
      payerName: this.payerName(),
      payerIban: this.payerIban(),
      payOn: this.payOn(),
    };
    this.busy.set(true);
    this.message.set(null);
    try {
      const xml = paymentFileXml(
        file,
        rows.map(({ transfer }) => transfer),
        new Date().toISOString(),
      );
      // Remembered first: a file nobody knows of could be made twice.
      await this.api.send('POST', '/supplier-payment-files', {
        id: file.id,
        payOn: file.payOn,
        lines: rows.map(({ transfer: { invoiceId, amountCents } }) => ({ invoiceId, amountCents })),
      });
      downloadText(`flie-payments-${file.payOn}.xml`, 'application/xml', xml);
      this.fileId = crypto.randomUUID();
      this.typed.set({});
      this.say('paymentFile.made', false, { count: rows.length });
    } catch (error: unknown) {
      this.say(
        error instanceof ApiError && error.reason === 'over-invoice'
          ? 'toPay.error.over-invoice'
          : 'paymentFile.failed',
        true,
      );
    }
    await this.reload();
    this.busy.set(false);
  }

  protected async forget(one: FiledInvoice): Promise<void> {
    if (!window.confirm(this.i18n.t('paymentFile.confirmForget'))) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      await this.api.send('DELETE', `/supplier-payment-files/${one.fileId}`);
      this.say('paymentFile.forgotten', false);
    } catch {
      this.say('toPay.failed', true);
    }
    await this.reload();
    this.busy.set(false);
  }

  private async reload(): Promise<void> {
    try {
      await this.load();
    } catch {
      this.say('toPay.failed', true);
    }
  }
}
