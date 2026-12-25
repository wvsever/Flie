import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';

/**
 * A text the office prints or copies: a reminder of an invoice (BC66), a question about a
 * quotation (BC69) or the list for a claim (BC77). Flie sends none of them by itself. Printing uses the
 * browser's own dialog; the text itself is not stored.
 */
@Component({
  selector: 'flie-office-paper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .office-paper {
      margin-top: 1rem;
      padding: 1rem;
      border: 1px solid var(--border);
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
    .office-paper-actions {
      margin-top: 0.75rem;
    }
    @media print {
      body.printing-office * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-office:has(.office-paper)
        :not(:has(.office-paper), .office-paper, .office-paper *) {
        display: none;
      }
      body.printing-office .office-paper,
      body.printing-office .office-paper * {
        visibility: visible;
      }
      body.printing-office .office-paper {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <article class="office-paper" [attr.aria-label]="label()">
      @for (paragraph of paragraphs(); track $index) {
        <p>{{ paragraph }}</p>
      }
    </article>
    <div class="row-actions office-paper-actions">
      <button type="button" class="btn btn-secondary" (click)="print()">
        {{ i18n.t('officePaper.print') }}
      </button>
      <button type="button" class="btn btn-secondary" (click)="copy()">
        {{ i18n.t('officePaper.copy') }}
      </button>
      <span class="small" role="status">
        @if (copied() !== null) {
          {{ i18n.t(copied() ? 'officePaper.copied' : 'officePaper.copyFailed') }}
        }
      </span>
    </div>
  `,
})
export class OfficePaper {
  protected readonly i18n = inject(I18n);
  readonly label = input.required<string>();
  /** Each paragraph may hold line breaks. */
  readonly paragraphs = input.required<readonly string[]>();
  protected readonly copied = signal<boolean | null>(null);

  protected print(): void {
    document.body.classList.add('printing-office');
    window.print();
    document.body.classList.remove('printing-office');
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.paragraphs().join('\n\n'));
      this.copied.set(true);
    } catch {
      this.copied.set(false);
    }
  }
}
