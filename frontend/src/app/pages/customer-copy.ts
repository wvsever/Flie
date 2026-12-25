import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Material, Signature, WorkOrder } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { CompanyProfile } from '../company/company.service';
import { totals } from './materials';
import { GRID_HEIGHT, GRID_WIDTH, strokePath } from './signatures';

/**
 * The customer's copy of a signed work order (E1, ADR 0027 amendment), made in the browser from
 * what the server already returned. **Print or save as PDF** opens the browser's own dialog; while
 * printing, only the copy is shown. Nothing is stored or sent.
 */
@Component({
  selector: 'flie-customer-copy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .customer-copy {
      display: grid;
      gap: 0.375rem;
      padding: 0.75rem;
      margin-top: 0.5rem;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .customer-copy h3,
    .customer-copy p,
    .customer-copy ul {
      margin: 0;
    }
    .customer-copy svg {
      width: 100%;
      max-width: 24rem;
      aspect-ratio: 5 / 2;
    }
    .customer-copy .digest {
      overflow-wrap: anywhere;
      font-family: monospace;
    }
    @media print {
      body.printing-copy * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-copy:has(.customer-copy)
        :not(:has(.customer-copy), .customer-copy, .customer-copy *) {
        display: none;
      }
      body.printing-copy .customer-copy,
      body.printing-copy .customer-copy * {
        visibility: visible;
      }
      body.printing-copy .customer-copy {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
      body.printing-copy .customer-copy .no-print {
        display: none;
      }
    }
  `,
  template: `
    <article class="customer-copy" [attr.aria-label]="i18n.t('copy.title')">
      <h3>{{ company.name() }} · {{ i18n.t('copy.title') }}</h3>
      <p>
        <strong>{{ order().title }}</strong> · {{ order().worksiteLabel }}
      </p>
      @if (order().description) {
        <p>{{ order().description }}</p>
      }
      @if (order().completionNote; as note) {
        <p>{{ i18n.t('signature.note', { note }) }}</p>
      }
      @if (used().length > 0) {
        <ul>
          @for (m of used(); track m.item + m.unit) {
            <li>{{ amount(m.quantityThousandths, m.unit) }} · {{ m.item }}</li>
          }
        </ul>
      }
      <p>
        <strong>{{ i18n.t('signature.purpose') }}</strong>
      </p>
      <p>
        {{
          i18n.t('copy.signed', {
            name: signature().signerName,
            time: when(),
          })
        }}
      </p>
      @if (signature().strokes !== '') {
        <svg
          [attr.viewBox]="viewBox"
          role="img"
          [attr.aria-label]="i18n.t('signature.drawingOf', { name: signature().signerName })"
        >
          <path
            [attr.d]="path()"
            fill="none"
            stroke="currentColor"
            stroke-width="4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      }
      <p class="small">
        {{ i18n.t('copy.version', { version: signature().orderVersion }) }}
      </p>
      <p class="small digest">{{ i18n.t('copy.digest', { digest: signature().digest }) }}</p>
      <p class="small">{{ i18n.t('copy.noLegal') }}</p>
      <div class="row-actions no-print">
        <button type="button" class="btn btn-primary" (click)="print()">
          {{ i18n.t('copy.print') }}
        </button>
        <a class="btn btn-secondary" [href]="mailto()">{{ i18n.t('copy.mailFromPhone') }}</a>
        @if (canShare) {
          <button type="button" class="btn btn-secondary" (click)="shareImage()">
            {{ i18n.t('copy.shareImage') }}
          </button>
        }
        @if (serverMail() && signature().signerEmail) {
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="busy()"
            (click)="emailFromCompany()"
          >
            {{ i18n.t('copy.mailFromCompany') }}
          </button>
        }
      </div>
      @if (signature().signerEmail; as address) {
        <p class="small no-print">{{ i18n.t('copy.address', { address }) }}</p>
      }
      @for (sent of signature().emails; track sent.id) {
        <p class="small no-print">
          {{
            i18n.t(sent.state === 'sent' ? 'copy.sent' : 'copy.failed', {
              address: sent.recipient,
              time: at(sent.requestedAt),
            })
          }}
          @if (sent.error; as error) {
            {{ i18n.t(failureKey(error)) }}
          }
        </p>
      }
      @if (message(); as m) {
        <p
          class="small no-print"
          [class.notice]="m.error"
          [class.notice-error]="m.error"
          role="status"
        >
          {{ m.text }}
        </p>
      }
    </article>
  `,
})
export class CustomerCopy {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly order = input.required<WorkOrder>();
  readonly signature = input.required<Signature>();
  readonly materials = input.required<readonly Material[]>();
  /** Whether the installation can e-mail the copy from the company's address. */
  readonly serverMail = input(false);
  /** After a send from the server, so the list of sends is read again. */
  readonly emailed = output();
  private readonly api = inject(Api);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** The phone can share a file, such as the copy as a picture. */
  protected readonly canShare = typeof navigator.canShare === 'function';
  protected readonly viewBox = `0 0 ${String(GRID_WIDTH)} ${String(GRID_HEIGHT)}`;

  protected used(): ReturnType<typeof totals> {
    return totals(this.materials());
  }

  protected path(): string {
    return strokePath(this.signature().strokes);
  }

  protected when(): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(this.signature().signedAt));
  }

  protected amount(thousandths: number, unit: string): string {
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 });
    return `${number.format(thousandths / 1000)} ${this.i18n.t(`materials.unit.${unit}` as MessageKey)}`;
  }

  protected at(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected failureKey(error: string): MessageKey {
    return `copy.error.${error}` as MessageKey;
  }

  /** The copy as plain text, for an e-mail or a share. */
  private summary(): string {
    const order = this.order();
    const signature = this.signature();
    return [
      `${order.title} · ${order.worksiteLabel}`,
      ...(order.description === '' ? [] : [order.description]),
      ...(order.completionNote === null
        ? []
        : [this.i18n.t('signature.note', { note: order.completionNote })]),
      ...this.used().map((m) => `- ${this.amount(m.quantityThousandths, m.unit)} · ${m.item}`),
      '',
      this.i18n.t('signature.purpose'),
      this.i18n.t('copy.signed', { name: signature.signerName, time: this.when() }),
      this.i18n.t('copy.version', { version: signature.orderVersion }),
      this.i18n.t('copy.digest', { digest: signature.digest }),
      '',
      this.i18n.t('copy.noLegal'),
      this.company.name(),
    ].join('\n');
  }

  private subject(): string {
    return `${this.company.name()}: ${this.i18n.t('copy.title')} · ${this.order().title}`;
  }

  /** Opens the phone's mail app with the customer's address, a subject and the copy as text. */
  protected mailto(): string {
    const to = encodeURIComponent(this.signature().signerEmail ?? '');
    return `mailto:${to}?subject=${encodeURIComponent(this.subject())}&body=${encodeURIComponent(this.summary())}`;
  }

  /** The copy as a picture through the phone's share sheet. */
  protected async shareImage(): Promise<void> {
    const blob = await this.picture();
    if (blob === null) return;
    const file = new File([blob], 'signed-work-order.png', { type: 'image/png' });
    const data = { files: [file], title: this.subject(), text: this.summary() };
    if (!navigator.canShare(data)) {
      this.message.set({ text: this.i18n.t('copy.noShare'), error: true });
      return;
    }
    try {
      await navigator.share(data);
    } catch {
      // Cancelled by the person: nothing to say.
    }
  }

  /** Draws the copy's text and the signature on a white picture. */
  private picture(): Promise<Blob | null> {
    const width = 1000;
    const lines = [this.subject(), '', ...this.summary().split('\n')];
    const lineHeight = 30;
    const drawing = this.signature().strokes !== '';
    const height = 40 + lines.length * lineHeight + (drawing ? GRID_HEIGHT + 20 : 0);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (context === null) return Promise.resolve(null);
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#000';
    context.font = '22px sans-serif';
    lines.forEach((line, index) => {
      context.fillText(line.slice(0, 90), 30, 40 + index * lineHeight);
    });
    if (drawing) {
      context.translate(0, 40 + lines.length * lineHeight);
      context.strokeStyle = '#000';
      context.lineWidth = 4;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.stroke(new Path2D(this.path()));
    }
    return new Promise((resolve) => {
      canvas.toBlob(resolve, 'image/png');
    });
  }

  /** Sends the copy from the company's address, through the installation's mail provider. */
  protected async emailFromCompany(): Promise<void> {
    this.busy.set(true);
    try {
      const answer = await this.api.send<{ email: { state: string; recipient: string } }>(
        'POST',
        `/work-orders/${this.order().id}/signatures/${this.signature().id}/emails`,
        { id: crypto.randomUUID(), language: this.i18n.language() },
      );
      this.message.set({
        text: this.i18n.t(answer.email.state === 'sent' ? 'copy.sentNow' : 'copy.failedNow', {
          address: answer.email.recipient,
        }),
        error: answer.email.state !== 'sent',
      });
      this.emailed.emit();
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }

  /** Shows only the copy while the browser's print dialog is open. */
  protected print(): void {
    document.body.classList.add('printing-copy');
    const done = (): void => {
      document.body.classList.remove('printing-copy');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
