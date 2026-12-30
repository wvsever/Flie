import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Employer, Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import {
  lastMonth,
  type HoursStatement,
  type HoursStatementAnswer,
} from '../shared/hours-statement';
import { localToday, shiftDays } from '../shared/today';
import { HoursStatementPaper } from './hours-statement-paper';
import { PrintButton } from './print-button';

/** How many statements are read at the same time. */
const AT_ONCE = 4;

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  date: 'hoursStatement.refused.date',
  'too-long': 'hoursStatement.refused.tooLong',
  'other-year': 'hoursStatement.refused.otherYear',
};

/**
 * Statements of hours for a pay period (BC125, ADR 0244): for administrators one worker or the
 * whole crew, one page each; for a worker (route data `own`) only their own. A company choice, off
 * by default. Worked out on this device; nothing is stored.
 */
@Component({
  selector: 'flie-hours-statement',
  imports: [FormField, HoursStatementPaper, PrintButton, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    flie-hours-statement-paper {
      display: block;
    }
    flie-hours-statement-paper + flie-hours-statement-paper {
      margin-top: 2rem;
      break-before: page;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          @if (own) {
            <a routerLink="/">{{ i18n.t('expenseReceipts.back') }}</a>
          } @else {
            <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
          }
        </p>
        <h1>{{ i18n.t(own ? 'hoursStatement.ownTitle' : 'hoursStatement.title') }}</h1>
        <p class="muted">{{ i18n.t(own ? 'hoursStatement.ownIntro' : 'hoursStatement.intro') }}</p>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (enabled() === false) {
        <p class="notice" data-off>
          {{ i18n.t(own ? 'hoursStatement.ownOff' : 'hoursStatement.isOff') }}
          @if (!own) {
            <a routerLink="/settings/choices">{{ i18n.t('hoursStatement.choices') }}</a>
          }
        </p>
      } @else if (enabled()) {
        <section class="card" aria-labelledby="statement-period">
          <h2 id="statement-period">{{ i18n.t('hoursStatement.choose') }}</h2>
          <form class="form" (submit)="$event.preventDefault(); show()">
            <flie-form-field
              name="statement-from"
              kind="date"
              [required]="true"
              [label]="i18n.t('hoursStatement.from')"
              [value]="from()"
              (valueChange)="from.set($event)"
            />
            <flie-form-field
              name="statement-to"
              kind="date"
              [required]="true"
              [label]="i18n.t('hoursStatement.to')"
              [value]="to()"
              (valueChange)="to.set($event)"
            />
            @if (!own) {
              <flie-form-field
                name="statement-worker"
                kind="select"
                [label]="i18n.t('plan.worker')"
                [options]="options()"
                [value]="workerId()"
                (valueChange)="workerId.set($event)"
              />
            }
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('hoursStatement.show') }}
            </button>
          </form>
          <p role="status">
            @if (busy()) {
              {{ i18n.t('common.loading') }}
            }
          </p>
        </section>
        @if (statements(); as all) {
          @if (all.length > 0) {
            <flie-print-button [sheet]="sheet" />
            <article
              class="print-sheet"
              #sheet
              tabindex="0"
              [attr.aria-label]="i18n.t('hoursStatement.paper')"
            >
              @for (one of all; track one.workerId) {
                <flie-hours-statement-paper
                  [statement]="one"
                  [attr.data-statement]="one.workerId"
                />
              }
            </article>
          } @else {
            <p class="muted">{{ i18n.t('hoursStatement.nobody') }}</p>
          }
        }
        <section class="card" aria-labelledby="statement-how">
          <h2 id="statement-how">{{ i18n.t('hoursStatement.howTitle') }}</h2>
          <p class="small">{{ i18n.t('hoursStatement.how') }}</p>
          @if (!own) {
            <p class="small">{{ i18n.t('hoursStatement.who') }}</p>
          }
          <p class="muted small">{{ i18n.t('hoursStatement.source') }}</p>
        </section>
      } @else if (error() === null) {
        <p class="muted">{{ i18n.t('common.loading') }}</p>
      }
    </div>
  `,
})
export class HoursStatementPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly own = inject(ActivatedRoute).snapshot.data['own'] === true;
  private readonly month = lastMonth(localToday(inject(CompanyProfile).timeZone()));
  protected readonly from = signal(this.month.from);
  protected readonly to = signal(this.month.to);
  /** Empty: everybody. */
  protected readonly workerId = signal('');
  protected readonly enabled = signal<boolean | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly busy = signal(false);
  protected readonly statements = signal<readonly HoursStatement[] | null>(null);
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly ownCompanies = signal<ReadonlySet<string>>(new Set());

  /** Workers of the company itself; an agency gives its own people their statement. */
  private readonly mine = computed(() =>
    this.workers().filter(
      (worker) =>
        !worker.erased &&
        worker.engagements.some(({ employerId }) => this.ownCompanies().has(employerId)),
    ),
  );
  protected readonly options = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('hoursStatement.everybody') },
    ...this.mine().map(({ id, displayName }) => ({ value: id, label: displayName })),
  ]);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      if (this.own) {
        const { enabled } = await this.api.get<HoursStatementAnswer>('/me/hours-statement');
        this.enabled.set(enabled);
        return;
      }
      const [choices, workers, employers] = await Promise.all([
        this.api.get<{ hoursStatement?: boolean }>('/company-choices'),
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ employers: Employer[] }>('/employers'),
      ]);
      this.workers.set(workers.workers);
      this.ownCompanies.set(
        new Set(employers.employers.filter(({ ownCompany }) => ownCompany).map(({ id }) => id)),
      );
      this.enabled.set(choices.hoursStatement === true);
    } catch (error: unknown) {
      this.error.set(this.words(error));
    }
  }

  /** Whom to read for: the chosen worker, or everybody employed on a day of the period. */
  private asked(from: string, to: string): string[] {
    const chosen = this.workerId();
    if (chosen !== '') return [chosen];
    return this.mine()
      .filter(({ engagements }) =>
        engagements.some(
          ({ employerId, startsOn, endsOn }) =>
            this.ownCompanies().has(employerId) &&
            startsOn <= to &&
            (endsOn === null || endsOn >= from),
        ),
      )
      .map(({ id }) => id);
  }

  protected async show(): Promise<void> {
    if (this.busy()) return;
    const from = this.from();
    const to = this.to();
    this.error.set(null);
    this.statements.set(null);
    if (from === '' || to < from) {
      this.error.set(this.i18n.t('hoursStatement.refused.date'));
      return;
    }
    if (to > shiftDays(from, 34)) {
      this.error.set(this.i18n.t('hoursStatement.refused.tooLong'));
      return;
    }
    this.busy.set(true);
    const period = `from=${from}&to=${to}`;
    const paths = this.own
      ? [`/me/hours-statement?${period}`]
      : this.asked(from, to).map((id) => `/payroll/hours-statement?workerId=${id}&${period}`);
    try {
      const found: HoursStatement[] = [];
      for (let start = 0; start < paths.length; start += AT_ONCE)
        for (const { statement } of await Promise.all(
          paths
            .slice(start, start + AT_ONCE)
            .map((path) => this.api.get<HoursStatementAnswer>(path)),
        ))
          if (statement !== null) found.push(statement);
      this.statements.set(found);
    } catch (error: unknown) {
      this.error.set(this.words(error));
    } finally {
      this.busy.set(false);
    }
  }

  private words(error: unknown): string {
    if (!(error instanceof ApiError)) return this.i18n.t('error.generic');
    const reason = REFUSALS[error.reason ?? ''];
    return this.i18n.t(reason ?? error.messageKey());
  }
}
