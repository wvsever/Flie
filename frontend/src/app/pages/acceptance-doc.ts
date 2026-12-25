import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { ShownAcceptance } from './acceptance-rules';

/** What an acceptance record says (ADR 0194): the same words before signing and afterwards. */
@Component({
  selector: 'flie-acceptance-doc',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .remarks {
      white-space: pre-line;
    }
  `,
  template: `
    <h3>{{ i18n.t(kindKey()) }}</h3>
    <p>
      {{ i18n.t('acceptance.doc.contractor', { name: doc().contractor }) }}<br />
      {{ i18n.t('acceptance.doc.works', { name: doc().project }) }}<br />
      {{ doc().part ?? i18n.t('acceptanceRecords.whole') }}<br />
      {{ i18n.t('acceptanceRecords.day', { date: i18n.formatLocalDate(doc().acceptedOn) }) }}
    </p>
    <p>
      <strong>{{ i18n.t(outcomeKey()) }}</strong>
    </p>
    @if (doc().remarks; as remarks) {
      <p class="remarks">{{ remarks }}</p>
    }
    @if (doc().snags.length > 0) {
      <ul>
        @for (snag of doc().snags; track $index) {
          <li>{{ snag }}</li>
        }
      </ul>
    }
  `,
})
export class AcceptanceDoc {
  protected readonly i18n = inject(I18n);
  readonly doc = input.required<ShownAcceptance>();

  protected kindKey(): MessageKey {
    return `acceptance.doc.${this.doc().kind}`;
  }

  protected outcomeKey(): MessageKey {
    return `acceptanceRecords.says.${this.doc().outcome}`;
  }
}
