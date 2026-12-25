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
import {
  REQUEST_LANGUAGES,
  REQUEST_TEXT,
  type RequestLanguage,
  type RequestText,
} from './chain-request-text';

const FIELDS = [
  'statementReceivedOn',
  'evidenceAskedOn',
  'evidenceCompleteOn',
  'evidenceReportedOn',
] as const;
type StatementField = (typeof FIELDS)[number];
/** The days to save; a day left out keeps its value. */
export type StatementDays = Partial<Record<StatementField, string | null>>;

/**
 * A company hired directly on a project with a site in Flanders (BC36 with BC4, ADR 0031 amendment
 * of 23 December 2026): the days its written statement and documents were received, and a letter to
 * ask for them. Days only: no document, worker or nationality is kept. Flie does not decide
 * whether the documents are needed, sends nothing and blocks nothing.
 */
@Component({
  selector: 'flie-chain-statement',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .chain-request {
      padding: 0.75rem;
      margin-top: 0.5rem;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .chain-request .signature {
      margin-top: 3rem;
    }
    @media print {
      body.printing-request * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-request:has(.chain-request)
        :not(:has(.chain-request), .chain-request, .chain-request *) {
        display: none;
      }
      body.printing-request .chain-request,
      body.printing-request .chain-request * {
        visibility: visible;
      }
      body.printing-request .chain-request {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <span [attr.data-testid]="'chain-statement-' + party().id">{{ summary() }}</span>
    @if (editing()) {
      <form (submit)="save($event)">
        @for (field of fields; track field) {
          <label>
            <span>{{ i18n.t(label(field)) }}</span>
            <input
              type="date"
              [name]="field"
              [max]="today"
              [value]="draft()[field] ?? ''"
              (input)="set(field, $any($event.target).value)"
            />
          </label>
        }
        <div class="row-actions">
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('chain.save') }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="cancel()">
            {{ i18n.t('chain.cancel') }}
          </button>
        </div>
      </form>
    } @else {
      <div class="row-actions">
        @for (field of next(); track field) {
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="busy()"
            [attr.aria-label]="i18n.t('chain.statement.todayFor', named(field))"
            (click)="recordToday(field)"
          >
            {{ i18n.t('chain.statement.today', named(field)) }}
          </button>
        }
        <button
          type="button"
          class="btn btn-secondary"
          [attr.aria-label]="i18n.t('chain.statement.editFor', { name: party().name })"
          (click)="edit()"
        >
          {{ i18n.t('chain.statement.edit') }}
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          [attr.aria-expanded]="asking()"
          [attr.aria-label]="i18n.t('chain.request.openFor', { name: party().name })"
          (click)="asking.set(!asking())"
        >
          {{ i18n.t('chain.request.open') }}
        </button>
      </div>
    }
    @if (asking()) {
      <label>
        <span>{{ i18n.t('chain.request.language') }}</span>
        <select name="requestLanguage" (change)="setLanguage($any($event.target).value)">
          @for (choice of languages; track choice) {
            <option [value]="choice" [selected]="choice === language()">
              {{ i18n.t(languageLabel(choice)) }}
            </option>
          }
        </select>
      </label>
      <label class="check">
        <input
          type="checkbox"
          name="requestDocuments"
          [checked]="documents()"
          (change)="documents.set($any($event.target).checked)"
        />
        {{ i18n.t('chain.request.documents') }}
      </label>
      <p class="small muted">{{ i18n.t('chain.request.hint') }}</p>
      <article class="chain-request" [attr.lang]="language()" [attr.aria-label]="text().title">
        <h3>{{ text().title }}</h3>
        <p>
          {{ text().from }}: {{ company.name() }}<br />
          {{ text().to }}: {{ party().name }}<br />
          {{ text().project }}: {{ project() }}<br />
          {{ text().sites }}: {{ sites().join(', ') }}
          @if (start(); as day) {
            <br />{{ text().start }}: {{ day }}
          }
        </p>
        <p>{{ text().statementAsk }}</p>
        <blockquote>{{ text().statement }}</blockquote>
        <p class="signature">{{ text().signature }}:</p>
        @if (documents()) {
          <p>{{ text().documentsAsk }}</p>
          <p>{{ text().posted }}</p>
          <ul>
            @for (item of text().postedItems; track item) {
              <li>{{ item }}</li>
            }
          </ul>
          <p>{{ text().authorised }}</p>
          <ul>
            @for (item of text().authorisedItems; track item) {
              <li>{{ item }}</li>
            }
          </ul>
          <p>{{ text().documentsNote }}</p>
        }
        <p class="small">{{ text().source }}</p>
      </article>
      <button type="button" class="btn btn-secondary" (click)="print()">
        {{ i18n.t('chain.request.print') }}
      </button>
    }
  `,
})
export class ChainStatement {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  protected readonly fields = FIELDS;
  protected readonly languages = REQUEST_LANGUAGES;
  protected readonly today = localToday('Europe/Brussels');
  readonly party = input.required<ChainParty>();
  /** The project's name and its sites recorded as in Flanders, for the letter. */
  readonly project = input.required<string>();
  readonly sites = input.required<readonly string[]>();
  readonly busy = input(false);
  readonly changed = output<StatementDays>();

  /** The version being changed: once a save gives the company a new one, the form closes. */
  private readonly editingVersion = signal<number | null>(null);
  protected readonly editing = computed(() => this.editingVersion() === this.party().version);
  protected readonly draft = signal<StatementDays>({});
  protected readonly asking = signal(false);
  protected readonly documents = signal(true);
  private readonly chosen = signal<RequestLanguage | null>(null);
  protected readonly language = computed(() => this.chosen() ?? this.i18n.language());
  protected readonly text = computed<RequestText>(() => REQUEST_TEXT[this.language()]);
  protected readonly start = computed(() => {
    const day = this.party().startsOn;
    return day === null
      ? null
      : new Intl.DateTimeFormat(`${this.language()}-BE`, {
          dateStyle: 'long',
          timeZone: 'UTC',
        }).format(new Date(`${day}T00:00:00Z`));
  });

  /** What can be recorded next with one tap: a report only while asked documents are missing. */
  protected readonly next = computed<StatementField[]>(() => {
    const party = this.party();
    const next: StatementField[] = [];
    if (!party.statementReceivedOn) next.push('statementReceivedOn');
    if (!party.evidenceCompleteOn) {
      if (!party.evidenceAskedOn) next.push('evidenceAskedOn');
      else {
        next.push('evidenceCompleteOn');
        if (!party.evidenceReportedOn) next.push('evidenceReportedOn');
      }
    }
    return next;
  });

  protected readonly summary = computed(() => {
    const recorded = FIELDS.flatMap((field) => {
      const day = this.party()[field];
      return day ? [`${this.i18n.t(this.label(field))} ${this.i18n.formatLocalDate(day)}`] : [];
    });
    return recorded.length === 0
      ? this.i18n.t('chain.statement.none')
      : `${this.i18n.t('chain.statement.title')}: ${recorded.join(' · ')}`;
  });

  protected label(field: StatementField): MessageKey {
    return `chain.statement.${field}`;
  }

  protected languageLabel(language: RequestLanguage): MessageKey {
    return `chain.request.${language}`;
  }

  protected named(field: StatementField): { step: string; name: string } {
    return { step: this.i18n.t(this.label(field)), name: this.party().name };
  }

  protected recordToday(field: StatementField): void {
    this.changed.emit({ [field]: this.today });
  }

  protected edit(): void {
    const party = this.party();
    this.draft.set(Object.fromEntries(FIELDS.map((field) => [field, party[field] ?? null])));
    this.editingVersion.set(party.version);
  }

  protected cancel(): void {
    this.editingVersion.set(null);
  }

  protected set(field: StatementField, day: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: day === '' ? null : day }));
  }

  protected save(event: Event): void {
    event.preventDefault();
    this.changed.emit(this.draft());
  }

  protected setLanguage(value: string): void {
    this.chosen.set(REQUEST_LANGUAGES.find((language) => language === value) ?? null);
  }

  /** Shows only the letter while the browser's print dialog is open. */
  protected print(): void {
    document.body.classList.add('printing-request');
    const done = (): void => {
      document.body.classList.remove('printing-request');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
