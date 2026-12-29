import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { downloadText } from '../shared/download';
import type { WorkerCategories } from '../shared/joint-committee';
import {
  byHours,
  correctionDay,
  FIRST_QUARTER,
  mealCsv,
  mealRows,
  monthsOf,
  quarterToCorrect,
  type HoursMethod,
  type MealLists,
  type MealNoteKind,
  type MealRow,
  type WorkedDays,
} from '../shared/meal-days';
import { localToday } from '../shared/today';
import { quarterOf, shiftQuarter } from './contract-quarters';
import type { StudentList } from './team-learners';

const NOTES: Readonly<Record<MealNoteKind, MessageKey>> = {
  student: 'mealDays.note.student',
  flexi: 'mealDays.note.flexi',
  'other-staff': 'mealDays.note.otherStaff',
  'unknown-staff': 'mealDays.note.unknownStaff',
};

/**
 * The days that give a meal voucher, per worker and quarter (BC35, ADR 0118 amendment), for
 * administrators, linked from the payroll export. Counted on this device from the approved weeks;
 * nothing is stored, and Flie orders no voucher and gives no amount.
 */
@Component({
  selector: 'flie-meal-days',
  imports: [RouterLink],
  styleUrls: ['../shared/week-nav.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        </p>
        <h1>{{ i18n.t('mealDays.title') }}</h1>
        <p class="muted">{{ i18n.t('mealDays.intro') }}</p>
      </header>
      <nav class="week-nav" [attr.aria-label]="i18n.t('mealDays.quarter')">
        <button type="button" class="btn btn-secondary" (click)="move(-1)">
          ← {{ i18n.t('mealDays.previous') }}
        </button>
        <p class="week-label" aria-live="polite">{{ quarterName() }}</p>
        <button type="button" class="btn btn-secondary" [disabled]="isCurrent()" (click)="move(1)">
          {{ i18n.t('mealDays.next') }} →
        </button>
      </nav>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      <section class="card" aria-labelledby="meal-days-heading">
        <h2 id="meal-days-heading">{{ i18n.t('mealDays.list') }}</h2>
        @if (early()) {
          <p class="notice small" data-early>{{ i18n.t('mealDays.early') }}</p>
        } @else {
          <p class="small" data-correction>
            {{ i18n.t('mealDays.correction', { date: i18n.formatLocalDate(correction()) }) }}
          </p>
        }
        @if (result(); as result) {
          <ul class="rows">
            @for (row of result.rows; track row.workerId) {
              <li class="row" [attr.data-worker]="row.workerId">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ i18n.t('mealDays.days', { days: row.days }) }}</span>
                  <span class="small">{{ perMonth(row) }}</span>
                  @if (hoursMethod(); as method) {
                    <span class="small" data-by-hours>{{
                      i18n.t('mealDays.byHours', { count: vouchers(row, method) })
                    }}</span>
                  }
                  @if (row.waiting > 0) {
                    <span class="small" data-waiting>{{
                      i18n.t('mealDays.waiting', { days: row.waiting })
                    }}</span>
                  }
                  @for (note of row.notes; track note.kind) {
                    <span class="small" [attr.data-note]="note.kind">{{
                      i18n.t(notes[note.kind], { days: note.days })
                    }}</span>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('mealDays.empty') }}</li>
            }
          </ul>
          @if (result.unknown.length > 0) {
            <p class="notice small" data-unknown>
              {{ i18n.t('mealDays.unknown', { names: result.unknown.join(', ') }) }}
            </p>
          }
          @if (result.rows.length > 0) {
            <button type="button" class="btn btn-secondary" (click)="download()">
              {{ i18n.t('mealDays.download') }}
            </button>
          }
        } @else if (error() === null) {
          <p class="muted">{{ i18n.t('common.loading') }}</p>
        }
      </section>
      <section class="card" aria-labelledby="meal-hours-heading">
        <h2 id="meal-hours-heading">{{ i18n.t('mealDays.hoursTitle') }}</h2>
        <p class="small" id="meal-hours-hint">{{ i18n.t('mealDays.hoursHint') }}</p>
        <div class="form">
          <div class="field">
            <label class="field-label" for="meal-daily">{{ i18n.t('mealDays.dailyHours') }}</label>
            <input
              id="meal-daily"
              type="number"
              inputmode="decimal"
              min="1"
              max="12"
              step="any"
              aria-describedby="meal-hours-hint"
              (input)="dailyHours.set($any($event.target).valueAsNumber)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="meal-maximum">{{
              i18n.t('mealDays.maximumDays')
            }}</label>
            <input
              id="meal-maximum"
              type="number"
              inputmode="numeric"
              min="1"
              max="92"
              step="1"
              aria-describedby="meal-hours-hint"
              (input)="maximumDays.set($any($event.target).valueAsNumber)"
            />
          </div>
        </div>
      </section>
      <section class="card" aria-labelledby="meal-limits-heading">
        <h2 id="meal-limits-heading">{{ i18n.t('mealDays.limitsTitle') }}</h2>
        <p class="small">{{ i18n.t('mealDays.limits') }}</p>
        <p class="small">
          <a routerLink="/settings/agreements/allowances">{{ i18n.t('mealDays.amounts') }}</a>
        </p>
        <p class="muted small">{{ i18n.t('mealDays.source') }}</p>
      </section>
    </div>
  `,
})
export class MealDays implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly today = localToday(inject(CompanyProfile).timeZone());
  private readonly current = quarterOf(this.today);
  protected readonly notes = NOTES;
  /** In the month in which last quarter's number is put right, the page opens on that quarter. */
  protected readonly quarter = signal(quarterToCorrect(this.today) ?? this.current);
  protected readonly error = signal<string | null>(null);
  protected readonly dailyHours = signal(Number.NaN);
  protected readonly maximumDays = signal(Number.NaN);
  private readonly read = signal<readonly WorkedDays[] | null>(null);
  private readonly lists = signal<MealLists>({ students: null, flexi: null, categories: null });

  protected readonly isCurrent = computed(() => this.quarter() === this.current);
  protected readonly early = computed(() => this.quarter() < FIRST_QUARTER);
  protected readonly correction = computed(() => correctionDay(this.quarter()));
  protected readonly quarterName = computed(() =>
    this.i18n.t('mealDays.quarterName', {
      number: this.quarter().slice(6),
      year: this.quarter().slice(0, 4),
    }),
  );
  protected readonly result = computed(() => {
    const read = this.read();
    return read === null ? null : mealRows(this.quarter(), read, this.lists());
  });
  /** Null until both figures are possible ones. */
  protected readonly hoursMethod = computed((): HoursMethod | null => {
    const dailyHours = this.dailyHours();
    const maximumDays = this.maximumDays();
    const possible =
      dailyHours >= 1 &&
      dailyHours <= 12 &&
      Number.isInteger(maximumDays) &&
      maximumDays >= 1 &&
      maximumDays <= 92;
    return possible ? { dailyHours, maximumDays } : null;
  });

  ngOnInit(): void {
    void this.show(this.quarter());
  }

  protected move(steps: number): void {
    void this.show(shiftQuarter(this.quarter(), steps));
  }

  protected perMonth(row: MealRow): string {
    const name = new Intl.DateTimeFormat(this.i18n.locale(), { month: 'long', timeZone: 'UTC' });
    return monthsOf(this.quarter())
      .map((month, index) =>
        this.i18n.t('mealDays.month', {
          month: name.format(new Date(`${month}-01T00:00:00Z`)),
          days: row.months[index] ?? 0,
        }),
      )
      .join(' · ');
  }

  protected vouchers(row: MealRow, method: HoursMethod): number {
    return byHours(row.minutes, method);
  }

  protected download(): void {
    const quarter = this.quarter();
    const rows = this.result()?.rows ?? [];
    downloadText(
      `flie-meal-days-${quarter}.csv`,
      'text/csv',
      mealCsv(quarter, rows, this.hoursMethod()),
    );
  }

  private listsRead: Promise<void> | null = null;
  /** Before the first quarter shows, so a note never appears afterwards. */
  private readLists(): Promise<void> {
    const get = <T>(path: string): Promise<T | null> => this.api.get<T>(path).catch(() => null);
    this.listsRead ??= Promise.all([
      get<StudentList>('/student-contracts'),
      get<StudentList>('/flexi-jobs'),
      get<WorkerCategories>('/worker-categories'),
    ]).then(([students, flexi, categories]) => {
      this.lists.set({ students, flexi, categories });
    });
    return this.listsRead;
  }

  /** Shows a quarter; an answer for a quarter that is no longer chosen is dropped. */
  private async show(quarter: string): Promise<void> {
    this.quarter.set(quarter);
    this.read.set(null);
    this.error.set(null);
    try {
      const [read] = await Promise.all([
        Promise.all(
          monthsOf(quarter).map((month) =>
            this.api.get<WorkedDays>(`/payroll/worked-days?month=${month}`),
          ),
        ),
        this.readLists(),
      ]);
      if (this.quarter() === quarter) this.read.set(read);
    } catch (error: unknown) {
      if (this.quarter() === quarter)
        this.error.set(
          this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        );
    }
  }
}
