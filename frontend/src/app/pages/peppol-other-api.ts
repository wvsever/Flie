import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

export type OtherApi = Readonly<Record<string, string>>;

interface Setting {
  readonly name: string;
  /** The answers to choose from; free text without them. */
  readonly options?: readonly string[];
  readonly lines?: true;
  readonly when?: (api: OtherApi) => boolean;
}

const has = (name: string) => (api: OtherApi) => (api[name] ?? '') !== '';

const PARTS: readonly { readonly title: MessageKey; readonly settings: readonly Setting[] }[] = [
  {
    title: 'peppol.api.address',
    settings: [
      { name: 'baseUrl' },
      { name: 'auth', options: ['bearer', 'headers', 'basic', 'oauth'] },
      { name: 'headerName', when: (api) => api['auth'] === 'headers' },
      { name: 'secondHeaderName', when: (api) => api['auth'] === 'headers' },
      { name: 'tokenUrl', when: (api) => api['auth'] === 'oauth' },
      { name: 'scope', when: (api) => api['auth'] === 'oauth' },
      { name: 'headers', lines: true },
    ],
  },
  {
    title: 'peppol.api.send',
    settings: [
      { name: 'sendPath' },
      { name: 'creditNotePath' },
      { name: 'body', options: ['xml', 'json', 'json-base64', 'multipart'] },
      { name: 'bodyField', when: (api) => api['body'] !== 'xml' },
      { name: 'bodyExtra', lines: true, when: (api) => api['body'] !== 'xml' },
      { name: 'referenceField' },
      { name: 'idempotencyHeader' },
    ],
  },
  {
    title: 'peppol.api.follow',
    settings: [
      { name: 'statusPath' },
      { name: 'statusField', when: has('statusPath') },
      { name: 'deliveredWords', when: has('statusPath') },
      { name: 'refusedWords', when: has('statusPath') },
    ],
  },
  {
    title: 'peppol.api.receive',
    settings: [
      { name: 'inboxPath' },
      { name: 'inboxList', when: has('inboxPath') },
      { name: 'inboxReference', when: has('inboxPath') },
      { name: 'inboxSender', when: has('inboxPath') },
      { name: 'inboxDate', when: has('inboxPath') },
      { name: 'documentPath', when: has('inboxPath') },
      {
        name: 'documentIn',
        options: ['body', 'field', 'base64', 'link'],
        when: has('inboxPath'),
      },
      {
        name: 'documentField',
        when: (api) => has('inboxPath')(api) && api['documentIn'] !== 'body',
      },
      { name: 'donePath', when: has('inboxPath') },
      {
        name: 'doneMethod',
        options: ['POST', 'PUT', 'PATCH'],
        when: (api) => has('inboxPath')(api) && has('donePath')(api),
      },
    ],
  },
];

/** What an empty description starts with. */
export const NEW_API: OtherApi = {
  auth: 'bearer',
  body: 'xml',
  documentIn: 'body',
  doneMethod: 'POST',
};

/** The interface of a provider Flie does not know, as its documentation describes it (ADR 0205). */
@Component({
  selector: 'flie-peppol-other-api',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0 0 1rem;
      min-width: 0;
      display: grid;
      gap: 0.75rem;
    }
    legend {
      padding: 0.75rem 0;
      font-size: 1.125rem;
      font-weight: 700;
    }
    textarea {
      width: 100%;
    }
  `,
  template: `
    <p class="muted small">{{ i18n.t('peppol.api.placeholders') }}</p>
    @for (part of parts; track part.title) {
      <fieldset>
        <legend>{{ i18n.t(part.title) }}</legend>
        @for (setting of part.settings; track setting.name) {
          @if (setting.when === undefined || setting.when(api())) {
            <div class="field">
              <label class="field-label" [for]="'peppol-api-' + setting.name">{{
                i18n.t(label(setting.name))
              }}</label>
              @if (setting.options; as options) {
                <select
                  [id]="'peppol-api-' + setting.name"
                  (change)="set(setting.name, $any($event.target).value)"
                >
                  @for (option of options; track option) {
                    <option [value]="option" [selected]="option === api()[setting.name]">
                      {{ optionText(setting.name, option) }}
                    </option>
                  }
                </select>
              } @else if (setting.lines) {
                <textarea
                  [id]="'peppol-api-' + setting.name"
                  rows="3"
                  maxlength="2000"
                  spellcheck="false"
                  [value]="api()[setting.name] ?? ''"
                  (input)="set(setting.name, $any($event.target).value)"
                ></textarea>
              } @else {
                <input
                  [id]="'peppol-api-' + setting.name"
                  maxlength="500"
                  autocomplete="off"
                  spellcheck="false"
                  [value]="api()[setting.name] ?? ''"
                  (input)="set(setting.name, $any($event.target).value)"
                />
              }
            </div>
          }
        }
      </fieldset>
    }
  `,
})
export class PeppolOtherApi {
  protected readonly i18n = inject(I18n);
  readonly api = input.required<OtherApi>();
  readonly changed = output<OtherApi>();
  protected readonly parts = PARTS;

  protected label(name: string): MessageKey {
    return `peppol.api.${name}` as MessageKey;
  }

  protected optionText(name: string, option: string): string {
    return name === 'doneMethod'
      ? option
      : this.i18n.t(`peppol.api.${name}.${option}` as MessageKey);
  }

  protected set(name: string, value: string): void {
    this.changed.emit({ ...this.api(), [name]: value });
  }
}
