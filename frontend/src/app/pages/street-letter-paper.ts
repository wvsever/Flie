import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import type { SiteRegion } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FormField, type FieldOption } from '../shared/form-field';
import { PrintPaper } from '../shared/print-paper';
import {
  LETTER_LANGUAGES,
  letterText,
  type LetterLanguage,
  type NeighbourLetter,
} from './street-rules';

/** The letter to the neighbours to print, in Dutch or French (BC103, ADR 0245). */
@Component({
  selector: 'flie-street-letter-paper',
  imports: [FormField, PrintPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex: 1 1 100%;
      min-width: 0;
    }
  `,
  template: `
    <details>
      <summary>{{ i18n.t('street.showLetter') }}</summary>
      <flie-form-field
        [name]="'letter-language-' + letter().id"
        kind="select"
        [label]="i18n.t('street.language')"
        [options]="options()"
        [value]="language()"
        (valueChange)="language.set($any($event))"
      />
      <flie-print-paper />
      <article
        class="paper-doc"
        [attr.lang]="language()"
        [attr.aria-label]="i18n.t('street.showLetter')"
      >
        <p>
          <strong>{{ company.name() }}</strong>
        </p>
        <h3>{{ text().subject }}</h3>
        <p>{{ text().greeting }}</p>
        @for (line of text().lines; track $index) {
          <p class="paper-lines">{{ line }}</p>
        }
        <p>{{ text().closing }}</p>
        <p>{{ company.name() }}</p>
      </article>
    </details>
  `,
})
export class StreetLetterPaper {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly letter = input.required<NeighbourLetter>();
  readonly address = input.required<string>();
  readonly region = input.required<SiteRegion | null>();
  protected readonly language = linkedSignal<LetterLanguage>(() =>
    this.region() === 'wallonia' ? 'fr' : 'nl',
  );
  protected readonly text = computed(() =>
    letterText(this.language(), this.letter(), this.address()),
  );
  protected readonly options = computed((): FieldOption[] =>
    LETTER_LANGUAGES.map((value) => ({ value, label: this.i18n.t(`street.language.${value}`) })),
  );
}
