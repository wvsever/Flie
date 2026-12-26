import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  ViewEncapsulation,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';

/**
 * The button that prints the paper right after it, an `<article class="paper-doc">`, through the
 * browser's own dialog. Only that one is printed when a page holds several. Nothing on it is
 * stored or sent. (Projecting the paper into this component would add 1.2 kB to the first
 * download.)
 */
@Component({
  selector: 'flie-print-paper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .paper-doc {
      margin-top: 1rem;
      padding: 1rem;
      border: 1px solid var(--border);
      overflow-wrap: anywhere;
    }
    .paper-doc .paper-lines {
      white-space: pre-line;
    }
    .paper-doc .paper-sign {
      margin-bottom: 3rem;
    }
    .paper-doc .paper-box {
      border: 2px solid currentColor;
      padding: 0.75rem;
      font-weight: 700;
    }
    @media print {
      body.printing-paper * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-paper:has(.paper-doc-now)
        :not(:has(.paper-doc-now), .paper-doc-now, .paper-doc-now *) {
        display: none;
      }
      body.printing-paper .paper-doc-now,
      body.printing-paper .paper-doc-now * {
        visibility: visible;
      }
      body.printing-paper .paper-doc-now {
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
      {{ i18n.t('paper.print') }}
    </button>
  `,
})
export class PrintPaper {
  protected readonly i18n = inject(I18n);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected print(): void {
    const paper = this.host.nativeElement.nextElementSibling;
    paper?.classList.add('paper-doc-now');
    document.body.classList.add('printing-paper');
    const done = (): void => {
      document.body.classList.remove('printing-paper');
      paper?.classList.remove('paper-doc-now');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
