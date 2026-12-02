import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18n, isLanguage } from '../i18n/i18n.service';
import { LANGUAGES, LANGUAGE_NAMES } from '../i18n/messages';

let nextId = 0;

@Component({
  selector: 'flie-language-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="field">
      <label class="field-label" [class.visually-hidden]="hideLabel()" [for]="id">{{
        i18n.t('language.label')
      }}</label>
      <select [id]="id" (change)="choose($event)">
        @for (language of languages; track language) {
          <option [value]="language" [lang]="language" [selected]="language === i18n.language()">
            {{ names[language] }}
          </option>
        }
      </select>
    </div>
  `,
})
export class LanguagePicker {
  protected readonly i18n = inject(I18n);
  /** Keep the name for screen readers only, where an icon beside the control says it. */
  readonly hideLabel = input(false);
  protected readonly languages = LANGUAGES;
  protected readonly names = LANGUAGE_NAMES;
  protected readonly id = `language-${String(nextId++)}`;

  protected choose(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (isLanguage(value)) this.i18n.choose(value);
  }
}
