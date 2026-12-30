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
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import {
  hoursLabel,
  weekdayName,
  workRulesOn,
  type DayWindow,
  type WorkRulesFramework,
  type WorkRulesHours,
} from '../shared/work-rules';
import { WorkRulesSuggestion } from './work-rules-suggestion';
import type { SuggestedFramework } from './work-rules-suggestion-rules';

const WEEKDAYS = [1, 2, 3, 4, 5, 6, 7] as const;
const MAX_REFERENCE = 160;

/**
 * The hours the company's work rules state, from a date, for administrators (BC41, ADR 0063):
 * the days, a daily window, minimum and maximum daily hours, and normal and maximum weekly hours
 * (Work Rules Act, art. 6, § 1, 1°, as replaced by the Act of 18 May 2026). One optional form; the
 * Plan page checks planned shifts against it and the normal week words the working-time notes.
 * Flie judges no work rules, drafts or files no change and decides no derogation.
 */
@Component({
  selector: 'flie-work-rules-hours',
  imports: [RouterLink, WorkRulesSuggestion],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    summary {
      padding: 0.5rem 0;
    }
    fieldset {
      border: 0;
      margin: 0;
      padding: 0;
    }
    .days {
      display: flex;
      flex-wrap: wrap;
      gap: 0 1rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('workRules.back') }}</a>
        </p>
        <h1>{{ i18n.t('workRules.title') }}</h1>
        <p class="muted">{{ i18n.t('workRules.intro') }}</p>
        <p class="small">
          <a routerLink="/settings/work-rules-text">{{ i18n.t('workRulesText.title') }}</a>
        </p>
      </header>
      @if (notice(); as notice) {
        <p
          id="work-rules-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <section class="card" [attr.aria-label]="i18n.t('workRules.todayTitle')">
        <h2>{{ i18n.t('workRules.todayTitle') }}</h2>
        <p data-today>{{ today() }}</p>
      </section>
      <section class="card" [attr.aria-label]="i18n.t('workRules.listTitle')">
        <h2>{{ i18n.t('workRules.listTitle') }}</h2>
        <ul class="rows">
          @for (value of values(); track value.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ summary(value.hours) }}</span>
                <span class="row-meta"
                  >{{ i18n.t('workRules.since', { from: i18n.formatLocalDate(value.startsOn) }) }}
                  @if (value.reference !== null) {
                    · {{ value.reference }}
                  }
                </span>
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('workRules.removeOne', { from: i18n.formatLocalDate(value.startsOn) })
                  "
                  (click)="remove(value)"
                >
                  {{ i18n.t('workRules.remove') }}
                </button>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('workRules.none') }}</li>
          }
        </ul>
      </section>
      <flie-work-rules-suggestion (taken)="useSuggestion($event)" />
      <section class="card" [attr.aria-label]="i18n.t('workRules.addTitle')">
        <h2>{{ i18n.t('workRules.addTitle') }}</h2>
        <p class="muted small">{{ i18n.t('workRules.fixedHint') }}</p>
        <form class="form" (submit)="$event.preventDefault(); add()">
          <div class="field">
            <label class="field-label" for="work-rules-from">{{ i18n.t('workRules.from') }}</label>
            <input
              id="work-rules-from"
              type="date"
              required
              [value]="startsOn()"
              (input)="startsOn.set($any($event.target).value)"
            />
          </div>
          <fieldset class="field">
            <legend class="field-label">{{ i18n.t('workRules.days') }}</legend>
            <div class="days">
              @for (day of weekdays; track day) {
                <label class="choice">
                  <input
                    type="checkbox"
                    [checked]="days().includes(day)"
                    (change)="toggle(day, $any($event.target).checked)"
                  />
                  <span>{{ dayName(day) }}</span>
                </label>
              }
            </div>
          </fieldset>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="work-rules-start">{{
                i18n.t('workRules.windowStart')
              }}</label>
              <input
                id="work-rules-start"
                type="time"
                required
                [value]="windowStart()"
                (input)="windowStart.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="work-rules-end">{{
                i18n.t('workRules.windowEnd')
              }}</label>
              <input
                id="work-rules-end"
                type="time"
                required
                [value]="windowEnd()"
                (input)="windowEnd.set($any($event.target).value)"
              />
            </div>
          </div>
          <details [open]="otherHours()" (toggle)="otherHours.set($any($event.target).open)">
            <summary>{{ i18n.t('workRules.otherDays') }}</summary>
            <p class="muted small">{{ i18n.t('workRules.otherDaysHint') }}</p>
            @for (day of days(); track day) {
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" [for]="'work-rules-start-' + day">{{
                    i18n.t('workRules.dayStart', { day: dayName(day) })
                  }}</label>
                  <input
                    [id]="'work-rules-start-' + day"
                    type="time"
                    [value]="dayTexts()[day]?.start ?? ''"
                    (input)="setDay(day, 'start', $any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" [for]="'work-rules-end-' + day">{{
                    i18n.t('workRules.dayEnd', { day: dayName(day) })
                  }}</label>
                  <input
                    [id]="'work-rules-end-' + day"
                    type="time"
                    [value]="dayTexts()[day]?.end ?? ''"
                    (input)="setDay(day, 'end', $any($event.target).value)"
                  />
                </div>
              </div>
            }
          </details>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="work-rules-min-day">{{
                i18n.t('workRules.minDailyLabel')
              }}</label>
              <input
                id="work-rules-min-day"
                type="number"
                inputmode="decimal"
                min="0.25"
                max="24"
                step="0.25"
                [value]="minDaily()"
                (input)="minDaily.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="work-rules-max-day">{{
                i18n.t('workRules.maxDailyLabel')
              }}</label>
              <input
                id="work-rules-max-day"
                type="number"
                inputmode="decimal"
                min="0.25"
                max="24"
                step="0.25"
                [value]="maxDaily()"
                (input)="maxDaily.set($any($event.target).value)"
              />
            </div>
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="work-rules-normal-week">{{
                i18n.t('workRules.normalWeeklyLabel')
              }}</label>
              <input
                id="work-rules-normal-week"
                type="number"
                inputmode="decimal"
                min="0.25"
                max="168"
                step="0.25"
                aria-describedby="work-rules-normal-week-hint"
                [value]="normalWeekly()"
                (input)="normalWeekly.set($any($event.target).value)"
              />
              <span id="work-rules-normal-week-hint" class="muted small">{{
                i18n.t('workRules.normalWeeklyHint')
              }}</span>
            </div>
            <div class="field grow">
              <label class="field-label" for="work-rules-max-week">{{
                i18n.t('workRules.maxWeeklyLabel')
              }}</label>
              <input
                id="work-rules-max-week"
                type="number"
                inputmode="decimal"
                min="0.25"
                max="168"
                step="0.25"
                [value]="maxWeekly()"
                (input)="maxWeekly.set($any($event.target).value)"
              />
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="work-rules-reference">{{
              i18n.t('workRules.reference')
            }}</label>
            <input
              id="work-rules-reference"
              autocomplete="off"
              [attr.maxlength]="maxReference"
              [value]="reference()"
              (input)="reference.set($any($event.target).value)"
            />
          </div>
          <div class="row-actions">
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('workRules.add') }}
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              aria-describedby="work-rules-clear-hint"
              (click)="clear()"
            >
              {{ i18n.t('workRules.clear') }}
            </button>
          </div>
          <p id="work-rules-clear-hint" class="muted small">{{ i18n.t('workRules.clearHint') }}</p>
        </form>
      </section>
      <p class="muted small">{{ i18n.t('workRules.source') }}</p>
    </div>
  `,
})
export class WorkRulesHoursPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly weekdays = WEEKDAYS;
  protected readonly maxReference = MAX_REFERENCE;
  protected readonly values = signal<WorkRulesHours[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly startsOn = signal('');
  protected readonly days = signal<readonly number[]>([1, 2, 3, 4, 5]);
  protected readonly windowStart = signal('');
  protected readonly windowEnd = signal('');
  protected readonly otherHours = signal(false);
  protected readonly dayTexts = signal<Readonly<Record<number, { start: string; end: string }>>>(
    {},
  );
  protected readonly minDaily = signal('');
  protected readonly maxDaily = signal('');
  protected readonly normalWeekly = signal('');
  protected readonly maxWeekly = signal('');
  protected readonly reference = signal('');

  protected readonly today = computed(() => {
    const value = workRulesOn(this.values(), localToday(this.company.timeZone()));
    if (value === null) return this.i18n.t('workRules.todayNone');
    const from = this.i18n.formatLocalDate(value.startsOn);
    if (value.hours === null) return this.i18n.t('workRules.todayCleared', { from });
    return `${this.summary(value.hours)} (${this.i18n.t('workRules.since', { from })})`;
  });

  ngOnInit(): void {
    this.startsOn.set(localToday(this.company.timeZone()));
    void this.load();
  }

  protected dayName(day: number): string {
    return weekdayName(this.i18n.locale(), day);
  }

  protected toggle(day: number, on: boolean): void {
    const rest = this.days().filter((d) => d !== day);
    this.days.set(on ? [...rest, day].sort((a, b) => a - b) : rest);
  }

  protected setDay(day: number, part: 'start' | 'end', text: string): void {
    this.dayTexts.update((texts) => ({
      ...texts,
      [day]: { ...(texts[day] ?? { start: '', end: '' }), [part]: text },
    }));
  }

  /** The days with hours of their own; one empty time takes the general one. Null: end not after start. */
  private dayWindows(): DayWindow[] | null {
    const windows: DayWindow[] = [];
    for (const day of this.days()) {
      const { start, end } = this.dayTexts()[day] ?? { start: '', end: '' };
      const windowStart = start === '' ? this.windowStart() : start;
      const windowEnd = end === '' ? this.windowEnd() : end;
      if (windowStart === this.windowStart() && windowEnd === this.windowEnd()) continue;
      if (windowEnd <= windowStart) return null;
      windows.push({ day, windowStart, windowEnd });
    }
    return windows;
  }

  /** Into the form only; the plan does not say what a normal week is, so that field stays. */
  protected useSuggestion(found: SuggestedFramework): void {
    this.days.set(found.days.map(({ day }) => day));
    this.windowStart.set(found.windowStart);
    this.windowEnd.set(found.windowEnd);
    this.dayTexts.set({});
    this.minDaily.set(String(found.minDailyMinutes / 60));
    this.maxDaily.set(String(found.maxDailyMinutes / 60));
    this.maxWeekly.set(String(found.maxWeeklyMinutes / 60));
    this.notice.set({ text: this.i18n.t('workRules.suggest.taken'), error: false });
  }

  /** "Monday, Tuesday … · 06:00–19:00 · at most 9 h a day · …" */
  protected summary(hours: WorkRulesFramework | null): string {
    if (hours === null) return this.i18n.t('workRules.notStated');
    const parts = [
      hours.days.map((day) => this.dayName(day)).join(', '),
      `${hours.windowStart}–${hours.windowEnd}`,
      ...(hours.dayWindows ?? []).map(
        (own) => `${this.dayName(own.day)} ${own.windowStart}–${own.windowEnd}`,
      ),
    ];
    const add = (key: MessageKey, minutes: number | null): void => {
      if (minutes !== null) parts.push(this.i18n.t(key, { hours: hoursLabel(minutes) }));
    };
    add('workRules.minDaily', hours.minDailyMinutes);
    add('workRules.maxDaily', hours.maxDailyMinutes);
    add('workRules.normalWeekly', hours.normalWeeklyMinutes);
    add('workRules.maxWeekly', hours.maxWeeklyMinutes);
    return parts.join(' · ');
  }

  private minutes(text: string): number | null {
    const trimmed = text.trim().replace(',', '.');
    if (trimmed === '') return null;
    const hours = Number(trimmed);
    return Number.isFinite(hours) ? Math.round(hours * 60) : Number.NaN;
  }

  protected async add(): Promise<void> {
    if (this.days().length === 0) {
      this.notice.set({ text: this.i18n.t('workRules.noDays'), error: true });
      return;
    }
    const dayWindows = this.dayWindows();
    const startsOn = this.startsOn();
    const reference = this.reference().trim();
    const [minDailyMinutes, maxDailyMinutes, normalWeeklyMinutes, maxWeeklyMinutes] = [
      this.minDaily(),
      this.maxDaily(),
      this.normalWeekly(),
      this.maxWeekly(),
    ].map((text) => this.minutes(text));
    // A number the field could not read is said here; sent, it would read as "none stated".
    if (
      dayWindows === null ||
      [minDailyMinutes, maxDailyMinutes, normalWeeklyMinutes, maxWeeklyMinutes].some(Number.isNaN)
    ) {
      this.notice.set({ text: this.i18n.t('workRules.invalid'), error: true });
      return;
    }
    const body = {
      id: crypto.randomUUID(),
      startsOn,
      hours: {
        days: this.days(),
        windowStart: this.windowStart(),
        windowEnd: this.windowEnd(),
        dayWindows,
        minDailyMinutes,
        maxDailyMinutes,
        normalWeeklyMinutes,
        maxWeeklyMinutes,
      },
      reference: reference === '' ? null : reference,
    };
    await this.run(async () => {
      await this.api.send('POST', '/working-time/work-rules', body);
      this.reference.set('');
      return this.i18n.t('workRules.added', { from: this.i18n.formatLocalDate(startsOn) });
    });
  }

  /** Records that, from the chosen date, no hours are stated: the plan's notes stop there. */
  protected async clear(): Promise<void> {
    const startsOn = this.startsOn();
    await this.run(async () => {
      await this.api.send('POST', '/working-time/work-rules', {
        id: crypto.randomUUID(),
        startsOn,
        hours: null,
        reference: null,
      });
      return this.i18n.t('workRules.cleared', { from: this.i18n.formatLocalDate(startsOn) });
    });
  }

  protected async remove(value: WorkRulesHours): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/working-time/work-rules/${value.id}`);
      return this.i18n.t('workRules.removed', {
        from: this.i18n.formatLocalDate(value.startsOn),
      });
    });
  }

  private async load(): Promise<void> {
    try {
      const { workRules } = await this.api.get<{ workRules: WorkRulesHours[] }>(
        '/working-time/work-rules',
      );
      this.values.set(workRules);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('work-rules-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: await action(), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) {
      if (error.reason === 'date-taken') key = 'workRules.dateTaken';
      else if (error.status === 422) key = 'workRules.invalid';
      else key = error.messageKey();
    }
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
