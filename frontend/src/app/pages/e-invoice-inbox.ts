import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatCompanyNumber } from './chain';

interface InboxDocument {
  readonly reference: string;
  readonly sender: string | null;
  readonly receivedOn: string | null;
}

export interface OpenedDocument {
  readonly reference: string;
  readonly xml: string;
}

const REASONS = ['unauthorized', 'rate-limited', 'unavailable', 'switched-off', 'too-large'];

/**
 * Invoices waiting at the company's Peppol provider (BC38, ADR 0185). Asked for when somebody
 * presses; a document is opened in the form beside it and recorded only when the office saves.
 */
@Component({
  selector: 'flie-e-invoice-inbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="inbox-heading">
      <h2 id="inbox-heading">{{ i18n.t('inbox.title') }}</h2>
      <p class="small muted">{{ i18n.t('inbox.hint') }}</p>
      @if (provider() === 'mock') {
        <p class="small">{{ i18n.t('inbox.mock') }}</p>
      } @else {
        <p class="small" [class.notice]="test()">
          {{ i18n.t(test() ? 'inbox.testNow' : 'eInvoice.send.through', { label: label() }) }}
        </p>
      }
      <p>
        <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="look()">
          {{ i18n.t('inbox.look') }}
        </button>
      </p>
      <div aria-live="polite">
        @if (documents(); as waiting) {
          @if (waiting.length === 0) {
            <p>{{ i18n.t('inbox.none') }}</p>
          }
          @if (truncated()) {
            <p class="small">{{ i18n.t('inbox.more', { count: waiting.length }) }}</p>
          }
        }
        @if (error(); as key) {
          <p class="notice notice-error" role="alert">{{ i18n.t(key) }}</p>
        }
      </div>
      <ul class="rows">
        @for (document of documents() ?? []; track document.reference) {
          <li class="row" data-inbox>
            <span>
              {{ from(document) }}
              <span class="small muted"
                >{{
                  document.receivedOn === null
                    ? i18n.t('inbox.unknownDate')
                    : i18n.formatLocalDate(document.receivedOn)
                }}
                · {{ document.reference }}</span
              >
            </span>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              [attr.aria-label]="i18n.t('inbox.openNamed', { reference: document.reference })"
              (click)="open(document)"
            >
              {{ i18n.t('inbox.open') }}
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              [attr.aria-label]="i18n.t('inbox.asideNamed', { reference: document.reference })"
              (click)="setAside(document)"
            >
              {{ i18n.t('inbox.aside') }}
            </button>
          </li>
        }
      </ul>
    </section>
  `,
})
export class EInvoiceInbox {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly provider = input.required<string>();
  /** What people call the provider, and whether it is its test environment. */
  readonly label = input('');
  readonly test = input(false);
  /** Goes up when an invoice was recorded or removed, so that an open list is asked for again. */
  readonly changed = input(0);
  readonly opened = output<OpenedDocument>();

  /** Null until somebody looked. */
  protected readonly documents = signal<readonly InboxDocument[] | null>(null);
  protected readonly truncated = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<MessageKey | null>(null);

  constructor() {
    effect(() => {
      if (this.changed() > 0 && untracked(this.documents) !== null)
        void untracked(() => this.look());
    });
  }

  protected from(document: InboxDocument): string {
    return document.sender === null
      ? this.i18n.t('inbox.unknownSender')
      : this.i18n.t('inbox.from', { number: formatCompanyNumber(document.sender) });
  }

  protected look(): Promise<void> {
    return this.run(() => this.read());
  }

  protected open(document: InboxDocument): Promise<void> {
    return this.run(async () => {
      const { reference } = document;
      const { xml } = await this.api.get<{ xml: string }>(
        `/e-invoice-inbox/document?reference=${encodeURIComponent(reference)}`,
      );
      this.opened.emit({ reference, xml });
    });
  }

  protected async setAside(document: InboxDocument): Promise<void> {
    const { reference } = document;
    if (!window.confirm(this.i18n.t('inbox.confirm', { reference }))) return;
    await this.run(async () => {
      await this.api.send('POST', '/e-invoice-inbox/set-aside', { reference });
      await this.read();
    });
  }

  private async read(): Promise<void> {
    const { documents, truncated } = await this.api.get<{
      documents: InboxDocument[];
      truncated: boolean;
    }>('/e-invoice-inbox');
    this.documents.set(documents);
    this.truncated.set(truncated);
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? (error.reason ?? '') : '';
      this.error.set(
        REASONS.includes(reason)
          ? (`inbox.error.${reason}` as MessageKey)
          : error instanceof ApiError
            ? error.messageKey()
            : 'error.generic',
      );
    }
    this.busy.set(false);
  }
}
