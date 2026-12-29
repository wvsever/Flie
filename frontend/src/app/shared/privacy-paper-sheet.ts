import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';
import { paperHtml, type Paper } from './privacy-papers';

/** A draft privacy paper as it prints, with what the company still fills in marked (ADR 0119). */
@Component({
  selector: 'flie-privacy-paper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with the papers only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .privacy-paper {
      padding: 1rem;
      margin-top: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow-wrap: anywhere;
    }
    /* A note keeps the lines it was typed in. */
    .privacy-paper p {
      white-space: pre-line;
    }
    .privacy-paper mark {
      color: #000;
      background: #ffe58a;
    }
    @media print {
      body.printing-paper * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-paper:has(.privacy-paper)
        :not(:has(.privacy-paper), .privacy-paper, .privacy-paper *) {
        display: none;
      }
      body.printing-paper .privacy-paper,
      body.printing-paper .privacy-paper * {
        visibility: visible;
      }
      body.printing-paper .privacy-paper {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <article
      class="privacy-paper"
      data-testid="privacy-paper"
      aria-labelledby="paper-title"
      [attr.lang]="paper().language"
    >
      <p>
        <strong>{{ paper().draft }}</strong>
      </p>
      <h3 id="paper-title">{{ paper().title }}</h3>
      <p>{{ paper().intro }}</p>
      @for (block of paper().blocks; track block.heading) {
        <h4>{{ block.heading }}</h4>
        @if (block.type === 'lines') {
          @for (line of block.lines; track $index) {
            <p>
              @if (line.todo) {
                <mark>[{{ line.text }}]</mark>
              } @else {
                {{ line.text }}
              }
            </p>
          }
        } @else {
          @for (kind of block.kinds; track kind.name) {
            <h5>{{ kind.name }}</h5>
            <ul>
              @for (row of kind.rows; track row.label) {
                <li>
                  <strong>{{ row.label }}:</strong>&ngsp;
                  @if (row.value.todo) {
                    <mark>[{{ row.value.text }}]</mark>
                  } @else {
                    {{ row.value.text }}
                  }
                </li>
              }
            </ul>
          }
        }
      }
      <p class="small">{{ paper().foot }}</p>
    </article>
  `,
})
export class PrivacyPaperSheet {
  readonly paper = input.required<Paper>();
}

/** Shows only the paper while the browser's print dialog is open. */
export function printPaper(): void {
  document.body.classList.add('printing-paper');
  const done = (): void => {
    document.body.classList.remove('printing-paper');
    window.removeEventListener('afterprint', done);
  };
  window.addEventListener('afterprint', done);
  window.print();
}

/** Gives the paper as a file a word processor opens. */
export function downloadPaper(paper: Paper, name: string): void {
  const url = URL.createObjectURL(
    new Blob([paperHtml(paper)], { type: 'text/html;charset=utf-8' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = `flie-privacy-${name}-${paper.language}.html`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 0);
}
