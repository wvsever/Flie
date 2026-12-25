import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import type { ChainParty } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { REQUEST_LANGUAGES, type RequestLanguage } from './chain-request-text';
import { WAGE_SITE, WAGE_STATEMENT } from './wage-statement-text';

/** What an administrator recorded; clearing the day clears where the statement is kept. */
export interface WageStatementChange {
  readonly party: ChainParty;
  readonly wageStatementSignedOn: string | null;
  readonly wageStatementReference: string | null;
}

/**
 * The statement on wages due with each company hired directly (BC36, ADR 0031 amendment of
 * 24 December 2026): who has signed one, a text to print, and where the signed one is kept. Flie
 * does not decide whether the works fall under the rule, and knows of no unpaid wage.
 */
@Component({
  selector: 'flie-chain-wages',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    /* Two summaries stand below each other here, so each needs room for a finger. */
    flie-chain-liability > details > summary,
    flie-chain-wages > details > summary {
      padding-block: 0.25rem;
    }
    .wage-statement {
      padding: 0.75rem;
      margin-top: 0.5rem;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .wage-statement .signature {
      margin-top: 3rem;
    }
    @media print {
      body.printing-wages * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-wages:has(.wage-statement)
        :not(:has(.wage-statement), .wage-statement, .wage-statement *) {
        display: none;
      }
      body.printing-wages .wage-statement,
      body.printing-wages .wage-statement * {
        visibility: visible;
      }
      body.printing-wages .wage-statement {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    @if (hired().length > 0) {
      <details class="small">
        <summary>
          {{ i18n.t('chainWages.title', { count: missing(), total: hired().length }) }}
        </summary>
        <p>{{ i18n.t('chainWages.intro') }}</p>
        <ul>
          @for (party of hired(); track party.id) {
            <li>
              <strong>{{ party.name }}</strong>: {{ recorded(party) }}
              @if (editing() === party.id + ':' + party.version) {
                <form (submit)="save($event, party)">
                  <label>
                    <span>{{ i18n.t('chainWages.signedOn') }}</span>
                    <input
                      type="date"
                      name="wageStatementSignedOn"
                      [max]="today"
                      [value]="day()"
                      (input)="day.set($any($event.target).value)"
                    />
                  </label>
                  <label>
                    <span>{{ i18n.t('chainWages.reference') }}</span>
                    <input
                      name="wageStatementReference"
                      maxlength="40"
                      [value]="reference()"
                      (input)="reference.set($any($event.target).value)"
                    />
                  </label>
                  <div class="row-actions">
                    <button type="submit" class="btn btn-primary" [disabled]="busy()">
                      {{ i18n.t('chain.save') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="editing.set(null)">
                      {{ i18n.t('chain.cancel') }}
                    </button>
                  </div>
                </form>
              } @else {
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('chainWages.recordFor', { name: party.name })"
                    (click)="edit(party)"
                  >
                    {{ i18n.t('chainWages.record') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-expanded]="shown() === party.id"
                    [attr.aria-label]="i18n.t('chainWages.openFor', { name: party.name })"
                    (click)="shown.set(shown() === party.id ? null : party.id)"
                  >
                    {{ i18n.t('chainWages.open') }}
                  </button>
                </div>
              }
              @if (shown() === party.id) {
                <label>
                  <span>{{ i18n.t('chain.request.language') }}</span>
                  <select name="wageLanguage" (change)="setLanguage($any($event.target).value)">
                    @for (choice of languages; track choice) {
                      <option [value]="choice" [selected]="choice === language()">
                        {{ i18n.t(languageLabel(choice)) }}
                      </option>
                    }
                  </select>
                </label>
                <article
                  class="wage-statement"
                  [attr.lang]="language()"
                  [attr.aria-label]="text().title"
                >
                  <h3>{{ text().title }}</h3>
                  <p>{{ text().project }}: {{ project() }}</p>
                  <p>{{ text().between(company.name(), party.name) }}</p>
                  <ol>
                    <li>{{ text().informs(company.name(), party.name) }} {{ site }}</li>
                    <li>{{ text().confirms(party.name) }}</li>
                  </ol>
                  <p class="signature">{{ text().signature }} {{ company.name() }}:</p>
                  <p class="signature">{{ text().signature }} {{ party.name }}:</p>
                  <p>{{ text().source }}</p>
                </article>
                <button type="button" class="btn btn-secondary" (click)="print()">
                  {{ i18n.t('chain.request.print') }}
                </button>
              }
            </li>
          }
        </ul>
        <p>{{ i18n.t('chainWages.limit') }}</p>
        <p>{{ i18n.t('chainWages.illegal') }}</p>
        <p class="muted">{{ i18n.t('chainWages.source') }}</p>
      </details>
    }
  `,
})
export class ChainWages {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  protected readonly site = WAGE_SITE;
  protected readonly languages = REQUEST_LANGUAGES;
  protected readonly today = localToday('Europe/Brussels');
  readonly parties = input.required<readonly ChainParty[]>();
  readonly project = input.required<string>();
  readonly busy = input(false);
  readonly changed = output<WageStatementChange>();

  /** The companies the own company hired itself: the rule reaches no further down. */
  protected readonly hired = computed(() => {
    const own = this.parties().find((party) => party.ownCompany);
    return own === undefined ? [] : this.parties().filter((party) => party.parentId === own.id);
  });
  protected readonly missing = computed(
    () => this.hired().filter((party) => !party.wageStatementSignedOn).length,
  );

  /** The company and version being changed: once a save gives it a new one, the form closes. */
  protected readonly editing = signal<string | null>(null);
  protected readonly day = signal('');
  protected readonly reference = signal('');
  protected readonly shown = signal<string | null>(null);
  private readonly chosen = signal<RequestLanguage | null>(null);
  protected readonly language = computed(() => this.chosen() ?? this.i18n.language());
  protected readonly text = computed(() => WAGE_STATEMENT[this.language()]);

  protected recorded(party: ChainParty): string {
    if (!party.wageStatementSignedOn) return this.i18n.t('chainWages.none');
    const date = this.i18n.formatLocalDate(party.wageStatementSignedOn);
    return party.wageStatementReference
      ? this.i18n.t('chainWages.signedKept', { date, reference: party.wageStatementReference })
      : this.i18n.t('chainWages.signed', { date });
  }

  protected languageLabel(language: RequestLanguage): MessageKey {
    return `chain.request.${language}`;
  }

  protected setLanguage(value: string): void {
    this.chosen.set(REQUEST_LANGUAGES.find((language) => language === value) ?? null);
  }

  protected edit(party: ChainParty): void {
    this.day.set(party.wageStatementSignedOn ?? '');
    this.reference.set(party.wageStatementReference ?? '');
    this.editing.set(`${party.id}:${String(party.version)}`);
  }

  protected save(event: Event, party: ChainParty): void {
    event.preventDefault();
    const day = this.day();
    this.changed.emit({
      party,
      wageStatementSignedOn: day === '' ? null : day,
      wageStatementReference: day === '' ? null : this.reference().trim() || null,
    });
  }

  /** Shows only the statement while the browser's print dialog is open. */
  protected print(): void {
    document.body.classList.add('printing-wages');
    const done = (): void => {
      document.body.classList.remove('printing-wages');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
