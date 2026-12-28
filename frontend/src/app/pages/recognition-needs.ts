import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { classNeeds, LOWER_NEEDS } from './recognition-rules';

/**
 * What a recognition class asks of a contractor and, on a contract, how to prove it without the
 * recognition (BC31, ADR 0083). Text only: Flie holds none of these figures and judges nobody.
 */
@Component({
  selector: 'flie-recognition-needs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    summary {
      padding-block: 0.25rem;
    }
    ul {
      margin: 0.25rem 0;
      padding-left: 1.25rem;
    }
  `,
  template: `
    <details class="small" data-needs>
      <summary>
        {{ i18n.t('recognitionNeeds.title', { category: category(), class: recognitionClass() }) }}
      </summary>
      @if (lines(); as lines) {
        <ul>
          @for (line of lines; track line) {
            <li>{{ line }}</li>
          }
        </ul>
        <p>{{ i18n.t('recognitionNeeds.general') }}</p>
      } @else {
        <p>{{ i18n.t('recognitionNeeds.lowest') }}</p>
      }
      @if (prove()) {
        <p>{{ i18n.t('recognitionNeeds.prove') }}</p>
      }
      <p class="muted">{{ i18n.t('recognitionNeeds.source') }}</p>
    </details>
  `,
})
export class RecognitionNeeds {
  protected readonly i18n = inject(I18n);
  readonly category = input.required<string>();
  readonly recognitionClass = input.required<number>();
  /** On a contract: also how to show the authority these conditions without the recognition. */
  readonly prove = input(false);

  /** Null for the lowest class, which asks only the general conditions. */
  protected readonly lines = computed((): string[] | null => {
    const category = this.category();
    const needs = classNeeds(category, this.recognitionClass());
    if (needs === null) return null;
    const euro = (cents: number): string => formatEuro(cents, this.i18n.locale());
    const [two = 0, three = 0, four = 0, five = 0] = needs.referenceCents;
    const { workers, managers } = needs;
    const lines = [
      this.i18n.t('recognitionNeeds.equity', { amount: euro(needs.equityCents) }),
      this.i18n.t('recognitionNeeds.turnover', { amount: euro(needs.turnoverCents) }),
      this.i18n.t('recognitionNeeds.references', {
        category,
        two: euro(two),
        three: euro(three),
        four: euro(four),
        five: euro(five),
      }),
      this.i18n.t('recognitionNeeds.staff', { workers, managers }),
    ];
    if (LOWER_NEEDS.includes(category))
      lines.push(this.i18n.t('recognitionNeeds.lower', { category }));
    if (category === 'D23') lines.push(this.i18n.t('recognitionNeeds.lowerEquity'));
    return lines;
  });
}
