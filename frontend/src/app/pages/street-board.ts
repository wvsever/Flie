import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import type { InvoiceOverview } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FormField, type FieldOption } from '../shared/form-field';
import { PrintPaper } from '../shared/print-paper';
import {
  boardRule,
  boardText,
  LETTER_LANGUAGES,
  type LetterLanguage,
  type NeighbourLetter,
  type Place,
} from './street-rules';

/**
 * The letter's facts as a text for the board at the site (BC103, ADR 0245), for administrators. It
 * names no person: everybody who passes reads it. What is typed here is not stored.
 */
@Component({
  selector: 'flie-street-board',
  imports: [FormField, PrintPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex: 1 1 100%;
      min-width: 0;
    }
    article {
      font-size: 1.25rem;
    }
    h3 {
      font-size: 2rem;
    }
  `,
  template: `
    <details (toggle)="opened($event)">
      <summary>{{ i18n.t('street.showBoard') }}</summary>
      <p class="small" data-board-rule>{{ i18n.t(rule()) }}</p>
      <flie-form-field
        [name]="'board-language-' + letter().id"
        kind="select"
        [label]="i18n.t('street.boardLanguage')"
        [options]="options()"
        [value]="language()"
        (valueChange)="language.set($any($event))"
      />
      <flie-form-field
        [name]="'board-address-' + letter().id"
        [label]="i18n.t('street.boardAddress')"
        [hint]="i18n.t('street.boardNotKept')"
        [max]="300"
        [value]="address()"
        (valueChange)="address.set($event)"
      />
      <flie-form-field
        [name]="'board-client-' + letter().id"
        [label]="i18n.t('street.boardClient')"
        [hint]="i18n.t('street.boardNotKept')"
        [max]="120"
        [value]="client()"
        (valueChange)="client.set($event)"
      />
      <flie-print-paper />
      <article
        class="paper-doc"
        [attr.lang]="language()"
        [attr.aria-label]="i18n.t('street.showBoard')"
      >
        <h3>{{ text().title }}</h3>
        @for (line of text().lines; track $index) {
          <p class="paper-lines">{{ line }}</p>
        }
        <div class="paper-box">
          <p>{{ text().by }}</p>
          @if (address().trim(); as line) {
            <p class="paper-lines">{{ line }}</p>
          }
          <p>{{ text().phone }}</p>
        </div>
      </article>
    </details>
  `,
})
export class StreetBoard {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly letter = input.required<NeighbourLetter>();
  readonly place = input.required<Place>();
  protected readonly language = linkedSignal<LetterLanguage>(() =>
    this.place().region === 'wallonia' ? 'fr' : 'nl',
  );
  protected readonly address = signal('');
  protected readonly client = signal('');
  private asked = false;

  protected readonly rule = computed(() => `street.board.${boardRule(this.place())}` as const);
  protected readonly text = computed(() =>
    boardText(this.language(), this.letter(), this.company.name(), this.client().trim()),
  );
  protected readonly options = computed((): FieldOption[] =>
    LETTER_LANGUAGES.map((value) => ({ value, label: this.i18n.t(`street.language.${value}`) })),
  );

  /** The company's address as on its invoices; without an answer the office types it. */
  protected opened(event: Event): void {
    if (this.asked || !(event.target as HTMLDetailsElement).open) return;
    this.asked = true;
    void this.api.get<InvoiceOverview>('/invoices').then(
      ({ settings }) => {
        this.address.update((typed) => typed || (settings?.sellerAddress ?? ''));
      },
      () => undefined,
    );
  }
}
