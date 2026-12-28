import {
  ChangeDetectionStrategy,
  Component,
  computed,
  type ElementRef,
  inject,
  input,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { PRINT_AREA_STYLES, printArea } from '../shared/print-area';
import { formatWorked, type DiarySummary } from '../shared/site-diary';

/**
 * One day of the site diary on paper (BC7, ADR 0051), for a customer or an architect who asks for
 * it. People and hours stand per company, never by name; the note is printed as it was written.
 * The browser makes the paper: nothing is stored or sent.
 */
@Component({
  selector: 'flie-site-diary-print',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: [
    PRINT_AREA_STYLES,
    `
      .print-area .diary-note {
        white-space: pre-line;
        overflow-wrap: anywhere;
      }
    `,
  ],
  template: `
    <section class="card" [attr.aria-label]="i18n.t('diary.print')">
      <p id="diary-print-hint" class="small muted">
        {{ i18n.t(unsaved() ? 'diary.printUnsaved' : 'diary.printHint') }}
      </p>
      <button
        type="button"
        class="btn btn-secondary"
        aria-describedby="diary-print-hint"
        [disabled]="unsaved()"
        (click)="print()"
      >
        {{ i18n.t('diary.print') }}
      </button>
    </section>
    <div class="print-area" #paper>
      <h1>{{ i18n.t('diary.title') }}</h1>
      <p>{{ company.name() }}</p>
      <p>
        <strong>{{ siteLabel() }}, {{ i18n.formatLocalDate(date()) }}</strong>
      </p>
      <h2>{{ i18n.t('diary.entryTitle') }}</h2>
      @for (line of about(); track $index) {
        @if (line) {
          <p>{{ line }}</p>
        }
      }
      <p class="diary-note">{{ note() || i18n.t('diary.noNote') }}</p>
      <h2>{{ i18n.t('diary.crewTitle') }}</h2>
      @for (line of crew(); track $index) {
        <p>{{ line }}</p>
      }
      <h2>{{ i18n.t('diary.workTitle') }}</h2>
      <ul>
        @for (line of work(); track $index) {
          <li>{{ line }}</li>
        }
      </ul>
      <p>{{ i18n.t('diary.advice') }}</p>
    </div>
  `,
})
export class SiteDiaryPrint {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly paper = viewChild.required<ElementRef<HTMLElement>>('paper');

  readonly siteLabel = input.required<string>();
  readonly date = input.required<string>();
  /** Something typed is not on the server yet, so the paper would miss it. */
  readonly unsaved = input(false);
  /** The weather and the measures ticked, in words; null when there are none. */
  readonly about = input.required<readonly (string | null)[]>();
  readonly note = input.required<string>();
  readonly summary = input.required<DiarySummary>();
  readonly work = input.required<readonly string[]>();

  protected readonly crew = computed(() => {
    const { crew, byEmployer, totalMs } = this.summary();
    if (crew.length === 0) return [this.i18n.t('diary.noTime')];
    return [
      this.i18n.t('diary.total', { people: crew.length, hours: formatWorked(totalMs) }),
      ...byEmployer.map(
        (group) =>
          `${group.employerName ?? this.i18n.t('diary.noEmployer')}: ${this.i18n.t(
            'diary.employerLine',
            { people: group.people, hours: formatWorked(group.workedMs) },
          )}`,
      ),
    ];
  });

  protected print(): void {
    printArea(this.paper().nativeElement);
  }
}
