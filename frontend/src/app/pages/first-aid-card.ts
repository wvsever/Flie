import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import type { FirstAidCardContent } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';

/**
 * The company's first-aid card on Today (BC44, ADR 0065 amendment of 23 December 2026): who gives
 * first aid and how to reach them, where the first-aid box is, the prevention advisers' contacts
 * and where the work rules can be read, as the administrator typed them. It comes with the day,
 * so the phone keeps it offline. Read-only; a line nobody filled in is left out.
 */
@Component({
  selector: 'flie-first-aid-card',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      dl {
        margin: 0;
      }
      dt {
        font-weight: 600;
      }
      dd {
        margin: 0 0 0.5rem;
        overflow-wrap: anywhere;
        white-space: pre-line;
      }
    `,
  ],
  template: `
    <section class="card" aria-labelledby="first-aid-heading">
      <div class="card-head">
        <span class="card-icon"><flie-icon name="duties" /></span>
        <h2 id="first-aid-heading">{{ i18n.t('firstAid.title') }}</h2>
      </div>
      <dl>
        @for (line of lines(); track line.label) {
          <dt>{{ i18n.t(line.label) }}</dt>
          <dd>{{ line.text }}</dd>
        }
      </dl>
    </section>
  `,
})
export class FirstAidCard {
  protected readonly i18n = inject(I18n);
  readonly card = input.required<FirstAidCardContent>();
  protected readonly lines = computed(() => {
    const card = this.card();
    const lines: { label: MessageKey; text: string }[] = [
      { label: 'firstAid.people', text: card.people.join(', ') },
      { label: 'firstAid.reach', text: card.reach },
      { label: 'firstAid.boxPlace', text: card.boxPlace },
      { label: 'firstAid.prevention', text: card.prevention },
      { label: 'firstAid.workRulesPlace', text: card.workRulesPlace },
    ];
    return lines.filter((line) => line.text !== '');
  });
}
