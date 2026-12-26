import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FormField } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { PrintPaper } from '../shared/print-paper';
import { localToday } from '../shared/today';
import { cubicMetres } from './cubic-metres';
import {
  capacityUnknown,
  mayNeedReturn,
  yearVolume,
  type PumpingJob,
  type PumpingYearPage,
} from './site-log-rules';

/**
 * Pumped groundwater of a calendar year, per site and where it went (BC88, ADR 0152), for the
 * office: what may need a return before 15 March of the next year and who checked it. Flie works
 * out no levy and files nothing.
 */
@Component({
  selector: 'flie-pumping-year',
  imports: [FormField, PrintPaper, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('sites.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('pumping.yearTitle') }}</h1>
        <p class="muted">{{ i18n.t('pumping.yearHint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      <section class="card" aria-labelledby="pumping-year">
        <h2 id="pumping-year">{{ year() }}</h2>
        <flie-form-field
          name="year"
          kind="number"
          [label]="i18n.t('pumping.year')"
          [min]="2000"
          [max]="2199"
          [value]="'' + year()"
          (valueChange)="choose($event)"
        />
        @if (page(); as page) {
          @if (!page.enabled) {
            <p data-off>
              {{ i18n.t('siteCondition.off') }}
              <a routerLink="/settings/choices">{{ i18n.t('siteCondition.openSettings') }}</a>
            </p>
          } @else {
            <flie-print-paper />
            <article class="paper-doc" [attr.aria-label]="i18n.t('pumping.yearTitle')">
              <h3>{{ i18n.t('pumping.yearTitle') }} {{ page.year }} · {{ company.name() }}</h3>
              <ul class="rows">
                @for (row of rows(); track row.job.id) {
                  <li class="row" data-year-job>
                    <div class="row-main">
                      <span class="row-title"
                        >{{ row.job.siteLabel }} · {{ row.job.label }}: {{ row.volume }} m³</span
                      >
                      <span class="row-meta">{{ row.route }}</span>
                      @for (note of row.notes; track note) {
                        <span class="small" data-note>{{ note }}</span>
                      }
                    </div>
                  </li>
                } @empty {
                  <li class="muted">{{ i18n.t('pumping.yearNone') }}</li>
                }
              </ul>
            </article>
            @for (row of returns(); track row.id) {
              <p>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run.busy()"
                  (click)="checked(row)"
                >
                  {{ i18n.t('pumping.markChecked', { site: row.siteLabel ?? '', job: row.label }) }}
                </button>
              </p>
            }
          }
        }
        <p class="muted small">{{ i18n.t('pumping.law') }}</p>
      </section>
    </div>
  `,
})
export default class PumpingYear implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly today = localToday(this.company.timeZone());
  /** Until the return is due, the year that ended is the one to look at. */
  protected readonly year = signal(
    Number(this.today.slice(0, 4)) - (this.today.slice(5) < '03-15' ? 1 : 0),
  );
  protected readonly page = signal<PumpingYearPage | null>(null);
  protected readonly run = new PageRun(this.i18n, async () => {
    this.page.set(await this.api.get<PumpingYearPage>(`/pumping-years?year=${this.year()}`));
  });

  protected readonly rows = computed(() => {
    const page = this.page();
    if (page === null) return [];
    return page.jobs.map((job) => {
      const { litres, yearEndMissing, lower, single } = yearVolume(
        page.readings.filter(({ jobId }) => jobId === job.id),
        page.year,
      );
      return {
        job,
        volume: cubicMetres(litres, this.i18n.locale()),
        route: this.i18n.t(job.route === null ? 'records.unknown' : `pumping.route.${job.route}`),
        notes: [
          ...(yearEndMissing ? [this.i18n.t('pumping.yearEndMissing')] : []),
          ...(lower ? [this.i18n.t('pumping.lower')] : []),
          ...(single ? [this.i18n.t('pumping.single')] : []),
          ...(capacityUnknown(job) ? [this.i18n.t('pumping.capacityUnknown')] : []),
          ...(mayNeedReturn(job)
            ? [
                this.i18n.t(
                  (job.returnCheckedYear ?? 0) >= page.year
                    ? 'pumping.returnChecked'
                    : 'pumping.returnBefore',
                  { date: this.i18n.formatLocalDate(`${page.year + 1}-03-15`) },
                ),
              ]
            : []),
        ],
      };
    });
  });
  protected readonly returns = computed(() => {
    const page = this.page();
    return (page?.jobs ?? []).filter(
      (job) => mayNeedReturn(job) && (job.returnCheckedYear ?? 0) < (page?.year ?? 0),
    );
  });

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  protected choose(value: string): void {
    const year = Number(value);
    if (!Number.isInteger(year) || year < 2000 || year > 2199) return;
    this.year.set(year);
    void this.run.do(() => Promise.resolve());
  }

  protected checked(job: PumpingJob): void {
    void this.run.do(
      () =>
        this.api.send('PUT', `/pumping-jobs/${job.id}`, {
          ...job,
          returnCheckedYear: this.year(),
        }),
      'records.saved',
    );
  }
}
