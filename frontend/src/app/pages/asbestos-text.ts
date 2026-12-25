import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';

/** A prepared text the office copies or prints and sends itself (BC48, ADR 0096). */
@Component({
  selector: 'flie-asbestos-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .asbestos-text pre {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      font: inherit;
      margin: 0.5rem 0;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    @media print {
      body.printing-asbestos * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-asbestos:has(.asbestos-text.printing pre)
        :not(
          :has(.asbestos-text.printing pre),
          .asbestos-text.printing pre,
          .asbestos-text.printing pre *
        ) {
        display: none;
      }
      body.printing-asbestos .asbestos-text.printing pre {
        visibility: visible;
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <details class="asbestos-text" [class.printing]="printing()">
      <summary>{{ label() }}</summary>
      <pre>{{ text() }}</pre>
      <p>
        <button type="button" class="btn btn-secondary" (click)="copy()">
          {{ i18n.t('asbestos.copy') }}
        </button>
        <button type="button" class="btn btn-secondary" (click)="print()">
          {{ i18n.t('asbestos.print') }}
        </button>
      </p>
      <p class="small" role="status">{{ status() }}</p>
    </details>
  `,
})
export class AsbestosText {
  protected readonly i18n = inject(I18n);
  readonly label = input.required<string>();
  readonly text = input.required<string>();
  protected readonly status = signal('');
  protected readonly printing = signal(false);

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.text());
      this.status.set(this.i18n.t('asbestos.copied'));
    } catch {
      // The clipboard can be blocked; the text itself can still be selected.
      this.status.set(this.i18n.t('asbestos.copyFailed'));
    }
  }

  protected print(): void {
    this.printing.set(true);
    document.body.classList.add('printing-asbestos');
    const done = (): void => {
      document.body.classList.remove('printing-asbestos');
      this.printing.set(false);
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    requestAnimationFrame(() => {
      window.print();
    });
  }
}
