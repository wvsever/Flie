import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';

/**
 * Prints one sheet of the page on its own through the browser's dialog (ADR 0137). The page draws
 * the sheet itself, an element with the class `print-sheet`.
 */
@Component({
  selector: 'flie-print-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .print-sheet {
      margin: 1rem 0;
      padding: 1rem;
      border: 1px solid var(--border);
      overflow-x: auto;
    }
    .print-sheet table {
      width: 100%;
      border-collapse: collapse;
    }
    .print-sheet th,
    .print-sheet td {
      padding: 0.25rem 0.5rem 0.25rem 0;
      text-align: left;
      vertical-align: top;
      border-bottom: 1px solid var(--border);
    }
    @media print {
      body.printing-sheet * {
        visibility: hidden;
      }
      /* What is neither around nor in the sheet takes no room, so no empty page follows. */
      body.printing-sheet
        :not(:has(.print-sheet.printing), .print-sheet.printing, .print-sheet.printing *) {
        display: none;
      }
      body.printing-sheet .print-sheet.printing,
      body.printing-sheet .print-sheet.printing * {
        visibility: visible;
      }
      body.printing-sheet .print-sheet.printing {
        position: absolute;
        inset: 0 0 auto 0;
        margin: 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <button type="button" class="btn btn-secondary" (click)="print()">
      {{ i18n.t('office.print') }}
    </button>
  `,
})
export class PrintButton {
  protected readonly i18n = inject(I18n);
  readonly sheet = input.required<HTMLElement>();

  protected print(): void {
    const sheet = this.sheet();
    document.body.classList.add('printing-sheet');
    sheet.classList.add('printing');
    const done = (): void => {
      document.body.classList.remove('printing-sheet');
      sheet.classList.remove('printing');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
