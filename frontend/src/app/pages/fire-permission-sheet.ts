import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { FirePermissionFields, FirePermissionPage } from './fire-permission-rules';
import { SHEET_LANGUAGES, SHEET_TEXT, type SheetLanguage } from './fire-permission-text';

/**
 * The paper for the customer (BC61, ADR 0121): one page with the contractor's part filled in from
 * what is saved, and empty lines for the customer's information, the validity, the watching time
 * and the signatures. Flie signs, sends and decides nothing.
 */
@Component({
  selector: 'flie-fire-permission-sheet',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .fire-sheet {
      padding: 0.75rem;
      margin-top: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow-wrap: anywhere;
    }
    .fire-sheet h3 {
      font-size: 1rem;
      margin: 0.75rem 0 0.25rem;
    }
    .fire-sheet p {
      margin: 0.25rem 0;
    }
    .fire-sheet .typed {
      white-space: pre-line;
    }
    .fire-sheet .line {
      min-height: 1.75rem;
      border-bottom: 1px solid currentColor;
    }
    .fire-sheet .signatures {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
      gap: 0.75rem;
      margin-top: 0.75rem;
    }
    .fire-sheet .signatures > div {
      min-height: 5rem;
      padding: 0.375rem;
      border: 1px solid currentColor;
    }
    @media print {
      body.printing-fire * {
        visibility: hidden;
      }
      /* What is neither around nor in the paper takes no room, so no empty page follows. */
      body.printing-fire :not(:has(.fire-sheet), .fire-sheet, .fire-sheet *) {
        display: none;
      }
      body.printing-fire .fire-sheet,
      body.printing-fire .fire-sheet * {
        visibility: visible;
      }
      body.printing-fire .fire-sheet {
        position: absolute;
        inset: 0 0 auto 0;
        margin: 0;
        padding: 0;
        border: 0;
        color: #000;
        background: #fff;
        font-size: 10pt;
        line-height: 1.3;
      }
    }
  `,
  template: `
    <div class="form-row">
      <div class="field">
        <label class="field-label" for="fire-language">{{ i18n.t('fire.sheet.language') }}</label>
        <select id="fire-language" (change)="choose($any($event.target).value)">
          @for (each of languages; track each) {
            <option [value]="each" [selected]="each === language()">
              {{ i18n.t(languageKey(each)) }}
            </option>
          }
        </select>
      </div>
      <button type="button" class="btn btn-secondary" (click)="print()">
        {{ i18n.t('fire.sheet.print') }}
      </button>
    </div>
    <article class="fire-sheet" [lang]="language()" data-fire-sheet>
      <h2>{{ fields().fireRisk ? text().fireTitle : text().infoTitle }}</h2>
      @if (page().otherContractors) {
        <p>
          <strong>{{ text().otherContractors }}</strong>
        </p>
      }
      <h3>{{ text().contractorPart }}</h3>
      <p>{{ text().contractor }}: {{ company.name() }}</p>
      <p>
        {{ text().place }}: {{ page().workOrder.worksiteLabel }}, {{ page().workOrder.address }}
      </p>
      <p>{{ text().work }}: {{ page().workOrder.title }}</p>
      <p>{{ text().day }}: {{ day(page().workOrder.plannedOn) }}</p>
      @if (fields().fireRisk) {
        <p>{{ text().kind }}: {{ kinds() }}</p>
      }
      <p>{{ text().risks }}:</p>
      @if (fields().risks; as risks) {
        <p class="typed">{{ risks }}</p>
      } @else {
        <div class="line"></div>
      }
      <p>{{ text().measures }}:</p>
      @if (fields().measures; as measures) {
        <p class="typed">{{ measures }}</p>
      } @else {
        <div class="line"></div>
      }
      <h3>{{ text().customerPart }}</h3>
      @for (item of text().customerItems; track item) {
        <p>{{ item }}:</p>
        <div class="line"></div>
      }
      @if (fields().fireRisk) {
        <h3>{{ text().permission }}</h3>
        <p>{{ text().permissionText }}</p>
        <p>{{ text().extra }}:</p>
        <div class="line"></div>
        <p>
          {{ text().validFrom }} ____ / ____ / ________ {{ text().validUntil }} ____ / ____ /
          ________
        </p>
        <p>{{ text().watch }}: ________</p>
      }
      <div class="signatures">
        @for (who of fields().fireRisk ? text().signFire : text().signInfo; track who) {
          <div>
            <strong>{{ who }}</strong><br />
            <span class="small">{{ text().signature }}</span>
          </div>
        }
      </div>
      <p class="small">{{ text().source }}</p>
    </article>
  `,
})
export class FirePermissionSheet {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly page = input.required<FirePermissionPage>();
  readonly fields = input.required<FirePermissionFields>();
  protected readonly languages = SHEET_LANGUAGES;
  private readonly chosen = signal<SheetLanguage | null>(null);
  protected readonly language = computed(() => this.chosen() ?? this.i18n.language());
  protected readonly text = computed(() => SHEET_TEXT[this.language()]);
  protected readonly kinds = computed(() =>
    this.fields().kinds.length === 0
      ? '______________________'
      : this.fields()
          .kinds.map((kind) => this.text().kinds[kind])
          .join(', '),
  );

  protected languageKey(language: SheetLanguage): MessageKey {
    return `fire.sheet.language.${language}`;
  }

  protected choose(value: string): void {
    this.chosen.set(SHEET_LANGUAGES.find((language) => language === value) ?? null);
  }

  /** The day in the sheet's language, not the screen's. */
  protected day(date: string): string {
    return new Intl.DateTimeFormat(`${this.language()}-BE`, {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${date}T00:00:00Z`));
  }

  /** Shows only the sheet while the browser's print dialog is open. */
  protected print(): void {
    document.body.classList.add('printing-fire');
    const done = (): void => {
      document.body.classList.remove('printing-fire');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
