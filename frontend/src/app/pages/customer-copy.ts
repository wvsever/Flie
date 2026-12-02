import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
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
      </div>
    </article>
  `,
})
export class CustomerCopy {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly order = input.required<WorkOrder>();
  readonly signature = input.required<Signature>();
  readonly materials = input.required<readonly Material[]>();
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
