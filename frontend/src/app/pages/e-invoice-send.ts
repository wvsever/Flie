import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { InvoiceSend, InvoiceSends } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

/** Refusals worded here; anything else gets the general message. */
const REFUSALS = ['already-sent', 'switched-off', 'other-provider', 'amounts', 'parties'];

/**
 * Handing the structured file of an issued invoice to the company's Peppol provider (BC38,
 * ADR 0184). It shows only where the installation configured a provider or something was sent
 * before. A send is confirmed first, because it cannot be taken back, and nothing is called sent
 * before the provider said so.
 */
@Component({
  selector: 'flie-e-invoice-send',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (state(); as known) {
      @if (known.provider !== null || known.sends.length > 0) {
        <h3>{{ i18n.t('eInvoice.send.title') }}</h3>
        @if (known.provider === 'mock') {
          <p class="small" data-e-invoice="mock">{{ i18n.t('eInvoice.send.mock') }}</p>
        }
        @if (known.sends.length > 0) {
          <ul class="rows" data-e-invoice="sends">
            @for (send of known.sends; track send.id) {
              <li class="row">
                <span>
                  {{ stateText(send) }}
                  <span class="small muted">{{
                    i18n.formatDate(send.updatedAt, company.timeZone(), 'short')
                  }}</span>
                  @if (send.failure !== null) {
                    <span class="small"> {{ failureText(send) }}</span>
                  }
                </span>
                @if (canFollowUp(send)) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    (click)="followUp(send)"
                  >
                    {{
                      i18n.t(send.state === 'sent' ? 'eInvoice.send.ask' : 'eInvoice.send.retry')
                    }}
                  </button>
                }
                <button type="button" class="btn btn-secondary" (click)="download(send)">
                  {{ i18n.t('eInvoice.send.file') }}
                </button>
              </li>
            }
          </ul>
        }
        @if (known.provider !== null && !out()) {
          @if (confirming()) {
            <p>{{ i18n.t('eInvoice.send.confirm', { number: number(), customer: customer() }) }}</p>
            <div class="actions">
              <button type="button" class="btn" [disabled]="busy()" (click)="send()">
                {{ i18n.t('eInvoice.send.yes') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="confirming.set(false)">
                {{ i18n.t('chain.cancel') }}
              </button>
            </div>
          } @else {
            <p>
              <button
                type="button"
                class="btn"
                [disabled]="busy() || xml() === null"
                (click)="confirming.set(true)"
              >
                {{ i18n.t('eInvoice.send.start') }}
              </button>
            </p>
          }
        }
      }
    }
    @if (error(); as key) {
      <p class="alert" role="alert">{{ i18n.t(key) }}</p>
    }
  `,
})
export class EInvoiceSend {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly invoiceId = input.required<string>();
  readonly number = input.required<string>();
  readonly customer = input.required<string>();
  /** The file as it would go now, or null while something is missing. */
  readonly xml = input.required<string | null>();
  /** Whether this installation has a provider, once known. */
  readonly connected = output<boolean>();

  protected readonly state = signal<InvoiceSends | null>(null);
  protected readonly confirming = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<MessageKey | null>(null);
  /** Kept until an answer came, so that a repeat after a lost connection is the same request. */
  private pending: { readonly id: string; readonly xml: string } | null = null;

  constructor() {
    effect(() => {
      void this.load(this.invoiceId());
    });
  }

  private async load(invoiceId: string): Promise<void> {
    try {
      const state = await this.api.get<InvoiceSends>(`/invoices/${invoiceId}/sends`);
      if (this.invoiceId() !== invoiceId) return;
      this.state.set(state);
      this.connected.emit(state.provider !== null);
    } catch {
      if (this.invoiceId() === invoiceId) this.error.set('eInvoice.send.error.unread');
    }
  }

  /** Whether the invoice is with the provider, or may be: then it does not go a second time. */
  protected out(): boolean {
    return (this.state()?.sends ?? []).some((send) => send.state !== 'refused');
  }

  protected canFollowUp(send: InvoiceSend): boolean {
    return (
      (send.state === 'sent' || send.state === 'unconfirmed') &&
      this.state()?.provider === send.provider
    );
  }

  protected stateText(send: InvoiceSend): string {
    return this.i18n.t(`eInvoice.send.state.${send.state}` as MessageKey);
  }

  protected failureText(send: InvoiceSend): string {
    return this.i18n.t(`eInvoice.send.failure.${send.failure ?? 'unavailable'}` as MessageKey);
  }

  protected async send(): Promise<void> {
    const xml = this.xml();
    if (xml === null) return;
    if (this.pending?.xml !== xml) this.pending = { id: crypto.randomUUID(), xml };
    const body = this.pending;
    await this.run(async () => {
      await this.api.send('POST', `/invoices/${this.invoiceId()}/sends`, body);
      this.pending = null;
      this.confirming.set(false);
    });
  }

  protected async followUp(send: InvoiceSend): Promise<void> {
    await this.run(() => this.api.send('POST', `/invoice-sends/${send.id}/follow-up`, {}));
  }

  private async run(action: () => Promise<unknown>): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? (error.reason ?? '') : '';
      this.error.set(
        REFUSALS.includes(reason)
          ? (`eInvoice.send.error.${reason}` as MessageKey)
          : 'eInvoice.send.error.general',
      );
    }
    await this.load(this.invoiceId());
    this.busy.set(false);
  }

  /** The file as it went, not one made again from what the page knows now. */
  protected async download(send: InvoiceSend): Promise<void> {
    try {
      const { xml } = await this.api.get<{ xml: string }>(`/invoice-sends/${send.id}/file`);
      const url = URL.createObjectURL(new Blob([xml], { type: 'application/xml' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `flie-${this.number()}.xml`;
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      this.error.set('eInvoice.send.error.general');
    }
  }
}
