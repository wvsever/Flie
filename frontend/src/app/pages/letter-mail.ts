import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  untracked,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

export type LetterKind =
  | 'street-invitation'
  | 'after-sales'
  | 'payment-reminder'
  | 'quotation-question'
  | 'contract-renewal'
  | 'late-claim'
  | 'access-notice'
  | 'purchase-order'
  | 'snag-list'
  | 'company-snags'
  | 'quotation'
  | 'carrier-reservation'
  | 'invoice-contest'
  | 'service-due'
  | 'contract-term';

interface SentLetter {
  readonly id: string;
  readonly recipient: string;
  readonly copyTo: string | null;
  readonly subject: string;
  readonly text: string;
  readonly state: 'unconfirmed' | 'sent' | 'failed';
  readonly failure: 'unauthorized' | 'rejected' | 'rate-limited' | 'unavailable' | null;
  readonly createdAt: string;
}
interface LetterMails {
  readonly enabled: boolean;
  readonly from: string | null;
  readonly suggested: string | null;
  readonly mails: readonly SentLetter[];
}

/** Refusals worded here, by reason or by field; anything else gets the general message. */
const REFUSALS = [
  'recipient',
  'copyTo',
  'switched-off',
  'mail-not-configured',
  'site-archived',
  'order-closed',
  'no-snags',
  'no-carrier',
  'not-contested',
  'appliance-ended',
  'no-term',
  'not-waiting',
  'not-renewing',
  'no-claim',
  'disputed',
  'nothing-open',
  'too-many-records',
  'too-many-mails',
  'other-day',
  'other-provider',
];
/** The dotted places a printed letter leaves for a pen; the server refuses them too. */
const OPEN_PLACE = /…{2,}|\.{5,}/;

/**
 * Sends one letter by e-mail from the company's address (ADR 0190), for administrators, while the
 * company choice is on. The office picks the address, may change the text and confirms; nothing
 * goes out by itself, and nothing is called sent before the provider said so.
 */
@Component({
  selector: 'flie-letter-mail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (state(); as known) {
      @if (known.enabled) {
        <section [attr.aria-label]="i18n.t(label())" data-letter-mail>
          @if (known.from === null) {
            <p class="muted small">{{ i18n.t('letterMail.notConfigured') }}</p>
          } @else if (!canSend()) {
            @if (known.mails.length === 0) {
              <p class="muted small">{{ i18n.t('letterMail.none') }}</p>
            }
          } @else if (!writing()) {
            <button type="button" class="btn btn-secondary" (click)="write()">
              {{ i18n.t(label()) }}
            </button>
          } @else {
            <h4>{{ i18n.t(label()) }}</h4>
            <p class="muted small">{{ i18n.t('letterMail.from', { address: known.from }) }}</p>
            <form class="form" (submit)="ask($event)">
              <div class="field">
                <label class="field-label" [attr.for]="prefix() + '-to'">{{
                  i18n.t('letterMail.to')
                }}</label>
                <input
                  [id]="prefix() + '-to'"
                  type="email"
                  required
                  maxlength="254"
                  autocomplete="off"
                  [value]="recipient()"
                  (input)="change(recipient, $any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" [attr.for]="prefix() + '-copy'">{{
                  i18n.t('letterMail.copy')
                }}</label>
                <input
                  [id]="prefix() + '-copy'"
                  type="email"
                  maxlength="254"
                  autocomplete="off"
                  [attr.aria-describedby]="prefix() + '-copy-hint'"
                  [value]="copyTo()"
                  (input)="change(copyTo, $any($event.target).value)"
                />
                <span [id]="prefix() + '-copy-hint'" class="muted small">{{
                  i18n.t('letterMail.copyHint')
                }}</span>
              </div>
              <div class="field">
                <label class="field-label" [attr.for]="prefix() + '-subject'">{{
                  i18n.t('letterMail.subject')
                }}</label>
                <input
                  [id]="prefix() + '-subject'"
                  required
                  maxlength="200"
                  autocomplete="off"
                  [value]="subject()"
                  (input)="change(subject, $any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" [attr.for]="prefix() + '-text'">{{
                  i18n.t('letterMail.text')
                }}</label>
                <textarea
                  [id]="prefix() + '-text'"
                  rows="14"
                  required
                  maxlength="10000"
                  [attr.aria-describedby]="openPlaces() ? prefix() + '-open' : null"
                  [value]="text()"
                  (input)="change(text, $any($event.target).value)"
                ></textarea>
                @if (openPlaces()) {
                  <span [id]="prefix() + '-open'" class="small">{{
                    i18n.t('letterMail.openPlaces')
                  }}</span>
                }
              </div>
              @if (confirming()) {
                <p>{{ question() }}</p>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="busy()"
                    (click)="send()"
                  >
                    {{ i18n.t('letterMail.yes') }}
                  </button>
                  <button type="button" class="btn btn-secondary" (click)="confirming.set(false)">
                    {{ i18n.t('letterMail.back') }}
                  </button>
                </div>
              } @else {
                <div class="row-actions">
                  <button
                    type="submit"
                    class="btn btn-primary"
                    [disabled]="busy() || openPlaces() || recipient().trim() === ''"
                  >
                    {{ i18n.t('letterMail.send') }}
                  </button>
                  <button type="button" class="btn btn-secondary" (click)="writing.set(false)">
                    {{ i18n.t('letterMail.close') }}
                  </button>
                </div>
              }
            </form>
          }
          @if (known.mails.length > 0) {
            <h4>{{ i18n.t('letterMail.earlier') }}</h4>
            <ul class="rows">
              @for (mail of known.mails; track mail.id) {
                <li class="row" data-letter>
                  <div class="row-main">
                    <span>{{ i18n.t(stateKey(mail)) }}</span>
                    <span class="row-meta">{{ meta(mail) }}</span>
                    <details>
                      <summary>{{ mail.subject }}</summary>
                      <p class="letter-sent">{{ mail.text }}</p>
                    </details>
                  </div>
                  <div class="row-actions">
                    @if (mail.state === 'unconfirmed') {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        (click)="retry(mail)"
                      >
                        {{ i18n.t('letterMail.retry') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('letterMail.removeNamed', { mail: meta(mail) })"
                      (click)="remove(mail)"
                    >
                      {{ i18n.t('letterMail.remove') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
          }
        </section>
      } @else if (whenOff(); as key) {
        <p class="muted small">{{ i18n.t(key) }}</p>
      }
    }
    @if (message(); as message) {
      <p
        class="notice"
        [class.notice-error]="message.error"
        [attr.role]="message.error ? 'alert' : 'status'"
      >
        {{ i18n.t(message.key) }}
      </p>
    }
  `,
  styles: `
    .letter-sent {
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
  `,
})
export class LetterMail {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly kind = input.required<LetterKind>();
  /** The site, complaint, invoice, quotation version, contract, notice, order, company, delivery or supplier’s invoice the letter is about. */
  readonly subjectId = input.required<string>();
  /** The company the snag list of a site goes to; no other letter has one. */
  readonly companyId = input<string | null>(null);
  /** The other invoices a payment reminder names; the server records it on each of them. */
  readonly alsoInvoiceIds = input<readonly string[]>([]);
  /** Keeps field ids apart when a letter about one invoice is open on the same page. */
  protected readonly prefix = computed(() =>
    this.alsoInvoiceIds().length === 0 ? this.kind() : `${this.kind()}-all`,
  );
  /** Names the button and the part; two letters about one record can stand on one page. */
  readonly label = input<MessageKey>('letterMail.title');
  /** The subject and the text to start from; the office may change both. */
  readonly title = input.required<string>();
  readonly paragraphs = input.required<readonly string[]>();
  /** The day the text was made; the server refuses a letter of another day. */
  readonly writtenOn = input.required<string>();
  /** False when the record is finished: earlier letters can still be read and removed. */
  readonly canSend = input(true);
  /** What to say while the company did not choose letters by e-mail; nothing when left out. */
  readonly whenOff = input<MessageKey | null>(null);
  /** A letter went out, so what the page knows about the record may have changed. */
  readonly sent = output();

  protected readonly state = signal<LetterMails | null>(null);
  protected readonly writing = signal(false);
  protected readonly confirming = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ key: MessageKey; error: boolean } | null>(null);
  protected readonly recipient = signal('');
  protected readonly copyTo = signal('');
  protected readonly subject = linkedSignal(() => this.title());
  protected readonly text = linkedSignal(() => this.paragraphs().join('\n\n'));
  protected readonly openPlaces = computed(() => OPEN_PLACE.test(this.text()));
  /** Names every address the letter goes to. */
  protected readonly question = computed(() => {
    const address = this.recipient().trim();
    const copy = this.copyTo().trim();
    return copy === ''
      ? this.i18n.t('letterMail.confirm', { address })
      : this.i18n.t('letterMail.confirmCopy', { address, copy });
  });
  /** Kept until an answer came, so that a repeat after a lost connection is the same request. */
  private pending: { readonly id: string; readonly content: string } | null = null;

  constructor() {
    effect(() => {
      const kind = this.kind();
      const subjectId = this.subjectId();
      this.companyId();
      untracked(() => {
        this.state.set(null);
        this.message.set(null);
        this.writing.set(false);
        void this.load(kind, subjectId);
      });
    });
    // Another letter than the one the office is confirming needs a new question.
    effect(() => {
      this.title();
      this.paragraphs();
      untracked(() => {
        this.confirming.set(false);
      });
    });
  }

  private async load(kind: LetterKind, subjectId: string): Promise<void> {
    const companyId = this.companyId();
    const current = (): boolean =>
      this.kind() === kind && this.subjectId() === subjectId && this.companyId() === companyId;
    const company = companyId === null ? '' : `&companyId=${companyId}`;
    try {
      const state = await this.api.get<LetterMails>(
        `/letter-mails?kind=${kind}&subjectId=${subjectId}${company}`,
      );
      if (current()) this.state.set(state);
    } catch {
      if (current()) this.message.set({ key: 'letterMail.error.unread', error: true });
    }
  }

  protected write(): void {
    this.message.set(null);
    this.confirming.set(false);
    this.recipient.set(this.state()?.suggested ?? '');
    this.copyTo.set('');
    this.subject.set(this.title());
    this.text.set(this.paragraphs().join('\n\n'));
    this.writing.set(true);
  }

  protected change(field: { set(value: string): void }, value: string): void {
    this.confirming.set(false);
    field.set(value);
  }

  protected ask(event: Event): void {
    event.preventDefault();
    this.message.set(null);
    this.confirming.set(true);
  }

  protected stateKey(mail: SentLetter): MessageKey {
    return mail.state === 'failed'
      ? `letterMail.failed.${mail.failure ?? 'rejected'}`
      : `letterMail.state.${mail.state}`;
  }
  protected meta(mail: SentLetter): string {
    const to =
      mail.copyTo === null
        ? mail.recipient
        : this.i18n.t('letterMail.toCopy', { address: mail.recipient, copy: mail.copyTo });
    return `${to} · ${this.i18n.formatDate(mail.createdAt, this.company.timeZone(), 'short')}`;
  }

  protected async send(): Promise<void> {
    const fields = {
      kind: this.kind(),
      subjectId: this.subjectId(),
      ...(this.companyId() === null ? {} : { companyId: this.companyId() }),
      ...(this.alsoInvoiceIds().length === 0 ? {} : { alsoInvoiceIds: this.alsoInvoiceIds() }),
      recipient: this.recipient().trim(),
      copyTo: this.copyTo().trim() || null,
      subject: this.subject(),
      text: this.text(),
      writtenOn: this.writtenOn(),
    };
    const content = JSON.stringify(fields);
    if (this.pending?.content !== content) this.pending = { id: crypto.randomUUID(), content };
    const { id } = this.pending;
    await this.run(async () => {
      const { mail } = await this.api.send<{ mail: SentLetter }>('POST', '/letter-mails', {
        id,
        ...fields,
      });
      this.pending = null;
      this.confirming.set(false);
      return this.after(mail);
    });
  }

  protected async retry(mail: SentLetter): Promise<void> {
    await this.run(async () =>
      this.after(await this.api.send<SentLetter>('POST', `/letter-mails/${mail.id}/retry`, {})),
    );
  }

  protected async remove(mail: SentLetter): Promise<void> {
    if (!window.confirm(this.i18n.t('letterMail.confirmRemove', { mail: this.meta(mail) }))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/letter-mails/${mail.id}`);
      return { key: 'letterMail.removed', error: false };
    });
  }

  /** What the page says about a letter that was just offered to the provider. */
  private after(mail: SentLetter): { key: MessageKey; error: boolean } {
    if (mail.state === 'sent') {
      this.writing.set(false);
      this.sent.emit();
    }
    // It may be on its way, so the form closes and only the same letter is offered again.
    if (mail.state === 'unconfirmed') this.writing.set(false);
    return { key: this.stateKey(mail), error: mail.state !== 'sent' };
  }

  private async run(action: () => Promise<{ key: MessageKey; error: boolean }>): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      this.message.set(await action());
    } catch (error: unknown) {
      const words = error instanceof ApiError ? [error.reason ?? '', error.field ?? ''] : [];
      const known = words.find((word) => REFUSALS.includes(word));
      this.message.set({
        key:
          known === undefined
            ? 'letterMail.error.general'
            : (`letterMail.error.${known}` as MessageKey),
        error: true,
      });
    }
    await this.load(this.kind(), this.subjectId());
    this.busy.set(false);
  }
}
