import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { InvoiceMatch } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { amountText as quantityText } from '../shared/purchases';
import { amountText } from '../shared/quotations';
import { TextField } from '../shared/text-field';
import { localToday } from '../shared/today';
import { InvoiceContestOthers } from './invoice-contest-others';
import {
  contestedCents,
  differencesOf,
  disputedCents,
  otherCents,
  type ContestedInvoice,
  type InvoiceAnswerView,
  type InvoiceAnswer,
  type OtherInvoice,
} from './invoice-contest-rules';
import { LetterMail } from './letter-mail';
import { OfficePaper } from './office-paper';

/** The server keeps no longer letter. */
const LETTER_MAX = 6000;
/** The last line of a printed letter: a place to sign, whatever its language. */
const SIGN_HERE = /[^\n]*\n…+\s*$/;

/**
 * The letter that contests a supplier's invoice (BC124, ADR 0226), for administrators: drafted from
 * what was ordered, delivered and invoiced, changed and sent by a person, and kept as sent.
 */
@Component({
  selector: 'flie-invoice-contest',
  imports: [InvoiceContestOthers, LetterMail, OfficePaper, RouterLink, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('contest.title') }}</h1>
        <p class="muted">{{ i18n.t('contest.hint') }}</p>
        <p>
          <a routerLink="/withholding-checks/supplier-invoices/answers">{{
            i18n.t('contest.listTitle')
          }}</a>
          ·
          <a [routerLink]="['/withholding-checks/supplier-invoices', id(), 'order']">{{
            i18n.t('invoiceOrder.title')
          }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (view(); as view) {
        <section class="card" aria-labelledby="contest-heading">
          <h2 id="contest-heading">{{ view.invoice.supplierName }}</h2>
          <p class="muted">{{ about() }}</p>
          @if (stateText(); as state) {
            <p class="notice" data-answer>{{ state }}</p>
          }
          <form class="form" (submit)="save($event)">
            <flie-text-field
              fieldId="contest-amount"
              [label]="i18n.t('contest.amount')"
              [hint]="i18n.t('contest.amountHint')"
              [required]="true"
              [value]="amount()"
              (valueChange)="amount.set($event)"
            />
            @if (open() && (view.answer?.answeredOn ?? null) === null) {
              <flie-invoice-contest-others
                [invoice]="view.invoice"
                [chosen]="others()"
                (changed)="others.set($event)"
              />
            }
            <div class="field">
              <label class="field-label" for="contest-letter">{{ i18n.t('contest.letter') }}</label>
              <span id="contest-letter-hint" class="muted small">{{
                i18n.t('contest.letterHint')
              }}</span>
              <textarea
                id="contest-letter"
                rows="16"
                required
                [attr.maxlength]="max"
                aria-describedby="contest-letter-hint"
                [value]="letter()"
                (input)="typed.set($any($event.target).value)"
              ></textarea>
              @if (letter().trim().length > max) {
                <p class="notice notice-error" role="alert">
                  {{ i18n.t('contest.tooLong', { max }) }}
                </p>
              }
              @if (notNamed(); as numbers) {
                <p class="notice notice-error" role="alert">
                  {{ i18n.t('contest.notNamed', { numbers }) }}
                </p>
              }
              @if (typed() !== null) {
                <div>
                  <button
                    type="button"
                    class="btn btn-secondary btn-small"
                    (click)="typed.set(null)"
                  >
                    {{ i18n.t('contest.again') }}
                  </button>
                </div>
              }
            </div>
            <div class="form-row">
              <flie-text-field
                class="grow"
                fieldId="contest-sent"
                type="date"
                [max]="today()"
                [label]="i18n.t('contest.sentOn')"
                [hint]="i18n.t('contest.sentOnHint')"
                [value]="sentOn()"
                (valueChange)="sentOn.set($event)"
              />
              @if (sentOn() !== '') {
                <flie-text-field
                  class="grow"
                  fieldId="contest-solved"
                  type="date"
                  [max]="today()"
                  [label]="i18n.t('contest.solvedOn')"
                  [hint]="i18n.t('contest.solvedOnHint')"
                  [value]="solvedOn()"
                  (valueChange)="solvedOn.set($event)"
                />
              }
            </div>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy() || body() === null">
                {{ i18n.t('common.save') }}
              </button>
              @if (view.answer !== null) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="remove(view.answer)"
                >
                  {{ i18n.t('contest.remove') }}
                </button>
              }
            </div>
          </form>
          <flie-office-paper [label]="i18n.t('contest.letter')" [paragraphs]="[letter()]" />
          @if (mailText(); as text) {
            <flie-letter-mail
              kind="invoice-contest"
              whenOff="letterMail.off"
              [subjectId]="id()"
              [title]="subject()"
              [paragraphs]="text"
              [writtenOn]="today()"
              (sent)="refresh()"
            />
          } @else if (open()) {
            <p class="muted small" data-mail-first>{{ i18n.t('contest.mailFirst') }}</p>
          }
          <p class="small muted">{{ i18n.t('contest.law') }}</p>
        </section>
      }
    </div>
  `,
})
export default class InvoiceContest implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  /** The invoice, from the address. */
  readonly id = input.required<string>();
  protected readonly max = LETTER_MAX;
  protected readonly view = signal<InvoiceAnswerView | null>(null);
  private readonly match = signal<InvoiceMatch | null>(null);
  protected readonly amount = signal('');
  /** The letter as a person changed it; null while Flie still drafts it from the figures. */
  protected readonly typed = signal<string | null>(null);
  /** Other invoices of this supplier in the same letter; each gets this answer too. */
  protected readonly others = signal<readonly OtherInvoice[]>([]);
  protected readonly sentOn = signal('');
  protected readonly solvedOn = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  private readonly total = computed(() => {
    const invoice = this.view()?.invoice;
    return invoice === undefined ? 0 : invoice.netCents + invoice.vatCents;
  });
  private readonly cents = computed(() => {
    const invoice = this.view()?.invoice;
    return invoice === undefined ? null : contestedCents(this.amount(), invoice);
  });
  protected readonly letter = computed(() => this.typed() ?? this.draft());
  /** An invoice the letter does not name is not contested by it. */
  protected readonly notNamed = computed(() =>
    this.others()
      .filter(({ invoice }) => !this.letter().includes(invoice.number))
      .map(({ invoice }) => invoice.number)
      .join(', '),
  );
  protected readonly body = computed(() => {
    const view = this.view();
    const cents = this.cents();
    const letter = this.letter().trim();
    if (view === null || cents === null || letter === '' || letter.length > LETTER_MAX) return null;
    if (this.notNamed() !== '') return null;
    if (this.others().some((other) => otherCents(other) === null)) return null;
    return {
      version: view.answer?.version ?? 0,
      answer: 'contested',
      answeredOn: this.sentOn() || null,
      disputedCents: cents,
      letter,
      solvedOn: this.sentOn() === '' ? null : this.solvedOn() || null,
    };
  });
  /** Nothing is in dispute any more once it was solved or approved; the server refuses then too. */
  protected readonly open = computed(
    () =>
      (this.view()?.answer?.solvedOn ?? null) === null && this.match()?.match?.state !== 'approved',
  );
  /** The letter as it was saved, for an e-mail: the company's name instead of a place to sign. */
  protected readonly mailText = computed((): readonly string[] | null => {
    const answer = this.view()?.answer ?? null;
    if (answer?.letter == null || !this.open()) return null;
    const saved =
      this.letter().trim() === answer.letter &&
      this.cents() === answer.disputedCents &&
      this.sentOn() === (answer.answeredOn ?? '') &&
      this.solvedOn() === '' &&
      this.others().every(
        (other) => other.saved?.letter === answer.letter && other.saved.cents === otherCents(other),
      );
    return saved ? [answer.letter.replace(SIGN_HERE, this.company.name())] : null;
  });
  protected readonly subject = computed(() => {
    const invoice = this.view()?.invoice;
    if (invoice === undefined) return '';
    const others = this.others().length;
    return others === 0
      ? this.named(invoice)
      : this.i18n.t('contest.doc.subjects', { count: others + 1 });
  });
  protected readonly about = computed(() => {
    const invoice = this.view()?.invoice;
    return invoice === undefined
      ? ''
      : [
          `${this.i18n.t('supplierInvoices.kind.invoice')} ${invoice.number}`,
          this.i18n.formatLocalDate(invoice.issuedOn),
          this.i18n.t('toPay.gross', { amount: this.euro(this.total()) }),
        ].join(' · ');
  });
  protected readonly stateText = computed(() => {
    const answer = this.view()?.answer ?? null;
    if (answer === null) return '';
    const day = (value: string | null): string =>
      value === null ? '' : this.i18n.formatLocalDate(value);
    if (answer.answer === 'agreed')
      return this.i18n.t('contest.state.agreed', { day: day(answer.answeredOn) });
    if (this.match()?.match?.state === 'approved') return this.i18n.t('contest.state.approved');
    if (answer.solvedOn !== null)
      return this.i18n.t('contest.state.solved', { day: day(answer.solvedOn) });
    return this.i18n.t(answer.answeredOn === null ? 'contest.state.draft' : 'contest.state.sent', {
      day: day(answer.answeredOn),
      amount: this.euro(answer.disputedCents ?? 0),
    });
  });

  ngOnInit(): void {
    void this.run(async () => {
      const [view, match] = await Promise.all([
        this.api.get<InvoiceAnswerView>(this.path),
        this.api.get<InvoiceMatch>(`/supplier-invoices/${this.id()}/order`),
      ]);
      this.match.set(match);
      this.show(view);
      return null;
    });
  }

  private get path(): string {
    return `/supplier-invoices/${this.id()}/answer`;
  }
  private named({ number, issuedOn, netCents, vatCents }: ContestedInvoice): string {
    return this.i18n.t('contest.doc.subject', {
      number,
      date: this.i18n.formatLocalDate(issuedOn),
      amount: this.euro(netCents + vatCents),
    });
  }
  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  private show(view: InvoiceAnswerView): void {
    this.view.set(view);
    const { answer, invoice } = view;
    const match = this.match();
    const cents =
      answer?.disputedCents ??
      (match === null ? null : disputedCents(differencesOf(match), invoice));
    this.amount.set(cents === null ? '' : amountText(cents));
    this.typed.set(answer?.letter ?? null);
    this.sentOn.set(answer?.answer === 'contested' ? (answer.answeredOn ?? '') : '');
    this.solvedOn.set(answer?.solvedOn ?? '');
  }

  /** From the figures Flie has; a reason it does not know stays open on the paper. */
  private reasons(match: InvoiceMatch | null): string[] {
    const t = this.i18n.t.bind(this.i18n);
    if (match === null) return [];
    const { tooMany, priceCents } = differencesOf(match);
    return [
      ...tooMany.map((line) =>
        t(line.netCents === null ? 'contest.doc.tooMany' : 'contest.doc.tooManyPriced', {
          item: line.item,
          invoiced: quantityText(this.i18n, line.invoicedThousandths, line.unit),
          received: quantityText(this.i18n, line.receivedThousandths, line.unit),
          quantity: quantityText(this.i18n, line.quantityThousandths, line.unit),
          amount: this.euro(line.netCents ?? 0),
        }),
      ),
      ...(priceCents === 0 ? [] : [t('contest.doc.price', { amount: this.euro(priceCents) })]),
    ];
  }

  /** What is in dispute on one invoice, why, and what is not. */
  private dispute(
    { netCents, vatCents }: ContestedInvoice,
    disputed: number | null,
    match: InvoiceMatch | null,
  ): string[] {
    const t = this.i18n.t.bind(this.i18n);
    const rest = disputed === null ? 0 : netCents + vatCents - disputed;
    const reasons = this.reasons(match);
    return [
      [
        t(rest === 0 && disputed !== null ? 'contest.doc.whole' : 'contest.doc.part', {
          amount: disputed === null ? '…………' : this.euro(disputed),
        }),
        ...(reasons.length === 0 ? ['…………………………'] : reasons).map((reason) => `- ${reason}`),
      ].join('\n'),
      ...(rest === 0 ? [] : [t('contest.doc.rest', { amount: this.euro(rest) })]),
    ];
  }

  private readonly draft = computed((): string => {
    const invoice = this.view()?.invoice;
    if (invoice === undefined) return '';
    const t = this.i18n.t.bind(this.i18n);
    const others = this.others();
    return [
      `${this.company.name()}\n${this.i18n.formatLocalDate(this.today())}`,
      t('contest.doc.to', { name: invoice.supplierName }),
      this.subject(),
      ...(others.length === 0 ? [] : [this.named(invoice)]),
      ...this.dispute(invoice, this.cents(), this.match()),
      ...others.flatMap((other) => [
        this.named(other.invoice),
        ...this.dispute(other.invoice, otherCents(other), other.match),
      ]),
      t('contest.doc.ask'),
      `${t('contest.doc.sign')}\n…………………………`,
    ].join('\n\n');
  });

  /** After an e-mail: its day and its words are now the answer, for every invoice it names. */
  protected refresh(): void {
    void this.run(async () => {
      const view = await this.api.get<InvoiceAnswerView>(this.path);
      this.show(view);
      const { answeredOn, letter } = view.answer ?? { answeredOn: null, letter: null };
      if (answeredOn !== null && letter !== null) await this.saveOthers(answeredOn, letter);
      return null;
    });
  }

  /** One after the other, so that a refusal leaves the rest as it was. */
  private async saveOthers(answeredOn: string | null, letter: string): Promise<void> {
    for (const other of this.others()) {
      const cents = otherCents(other);
      if (cents === null) continue;
      const { answer } = await this.api.send<InvoiceAnswerView>(
        'PUT',
        `/supplier-invoices/${other.invoice.id}/answer`,
        {
          version: other.version,
          answer: 'contested',
          answeredOn,
          disputedCents: cents,
          letter,
          solvedOn: null,
        },
      );
      this.others.update((others) =>
        others.map((one) =>
          one.invoice.id === other.invoice.id
            ? { ...one, version: answer?.version ?? one.version, saved: { cents, letter } }
            : one,
        ),
      );
    }
  }

  protected save(event: Event): Promise<void> {
    event.preventDefault();
    const body = this.body();
    if (body === null || this.busy()) return Promise.resolve();
    return this.run(async () => {
      // This invoice last: the page says "saved" only when all of them are.
      await this.saveOthers(body.answeredOn, body.letter);
      this.show(await this.api.send<InvoiceAnswerView>('PUT', this.path, body));
      return body.answeredOn === null ? 'contest.savedDraft' : 'office.saved';
    });
  }

  protected async remove({ version }: InvoiceAnswer): Promise<void> {
    if (!window.confirm(this.i18n.t('contest.confirmRemove'))) return;
    await this.run(async () => {
      this.show(
        await this.api.send<InvoiceAnswerView>('DELETE', `${this.path}?version=${String(version)}`),
      );
      return 'office.removed';
    });
  }

  private async run(action: () => Promise<MessageKey | null>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const done = await action();
      if (done !== null) this.message.set({ text: this.i18n.t(done), error: false });
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? error.reason : null;
      this.message.set({
        text: this.i18n.t(
          reason === 'stale-version' || reason === 'order' || reason === 'not-after-today'
            ? `office.error.${reason}`
            : error instanceof ApiError
              ? error.messageKey()
              : 'error.generic',
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
