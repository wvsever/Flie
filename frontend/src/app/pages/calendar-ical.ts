import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import {
  CALENDAR_KINDS,
  MAX_ORIGIN,
  scopeFields,
  type CalendarEntry,
  type CalendarKind,
  type CalendarScope,
} from '../shared/calendar';
import { readIcal, type IcalEvent, type IcalProblem, type IcalReading } from '../shared/ical';
import { CalendarScopeField } from './calendar-scope';

interface Choice {
  readonly event: IcalEvent;
  /** The place in the file: two events may have the same name and days. */
  readonly index: number;
  /** Already in the calendar on the same days with the same name, so not offered again. */
  readonly known: boolean;
}

/**
 * Days off from an iCalendar file (BC12, ADR 0033 amendment of 23 December 2026). Such a file does
 * not say what kind of day off an event is and often holds several years, so the page shows the
 * events of the year on screen and the administrator picks which to add, as which kind.
 */
@Component({
  selector: 'flie-calendar-ical',
  imports: [CalendarScopeField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ul {
      margin: 0.25rem 0 0;
      padding-left: 1.25rem;
    }
    fieldset {
      margin: 0;
      padding: 0;
      border: 0;
      min-width: 0;
    }
    .event {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 44px;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <section class="card" aria-labelledby="calendar-ical">
      <h2 id="calendar-ical">{{ i18n.t('ical.title') }}</h2>
      <p class="muted small">{{ i18n.t('ical.intro') }}</p>
      <form class="form" (submit)="$event.preventDefault(); add()">
        <div class="field">
          <label class="field-label" for="calendar-ical-input">{{ i18n.t('ical.choose') }}</label>
          <input
            id="calendar-ical-input"
            type="file"
            accept=".ics,text/calendar"
            (change)="picked($event)"
          />
        </div>
        @if (reading(); as reading) {
          @if (!reading.calendar) {
            <p class="notice notice-error" role="alert">{{ i18n.t('ical.notCalendar') }}</p>
          } @else {
            <p role="status">
              {{ i18n.t('ical.read', { n: choices().length, year: year() }) }}
              @if (otherYears() > 0) {
                {{ i18n.t('ical.otherYears', { n: otherYears() }) }}
              }
            </p>
            @if (choices().length > 0) {
              <fieldset>
                <legend class="field-label">
                  {{ i18n.t('ical.events', { year: year() }) }}
                </legend>
                @for (choice of choices(); track choice.index) {
                  <label class="event">
                    <input
                      type="checkbox"
                      [checked]="chosen().has(choice.index)"
                      [disabled]="choice.known"
                      (change)="toggle(choice.index, $any($event.target).checked)"
                    />
                    <span>
                      {{ choice.event.name }} · {{ period(choice.event) }}
                      @if (choice.known) {
                        <span class="muted">({{ i18n.t('ical.known') }})</span>
                      }
                    </span>
                  </label>
                }
              </fieldset>
            }
            @if (reading.skipped.length > 0) {
              <div class="notice">
                {{ i18n.t('ical.skipped', { n: reading.skipped.length }) }}
                <ul>
                  @for (event of reading.skipped; track $index) {
                    <li>
                      {{ event.name || i18n.t('ical.noName') }}:
                      {{ i18n.t(problemKey(event.problem)) }}
                    </li>
                  }
                </ul>
              </div>
            }
          }
        }
        <div class="field">
          <label class="field-label" for="calendar-ical-kind">{{ i18n.t('ical.kind') }}</label>
          <select id="calendar-ical-kind" (change)="kind.set($any($event.target).value)">
            @for (option of kinds; track option) {
              <option [value]="option" [selected]="option === kind()">
                {{ i18n.t($any('calendar.kind.' + option)) }}
              </option>
            }
          </select>
        </div>
        <flie-calendar-scope
          fieldId="calendar-ical-scope"
          [sites]="sites()"
          [scope]="scope()"
          (scopeChange)="scope.set($event)"
        />
        <div class="field">
          <label class="field-label" for="calendar-ical-origin">{{
            i18n.t('calendar.origin')
          }}</label>
          <input
            id="calendar-ical-origin"
            [attr.maxlength]="MAX_ORIGIN"
            [value]="origin()"
            (input)="origin.set($any($event.target).value)"
          />
        </div>
        <button
          type="submit"
          class="btn btn-primary"
          [disabled]="busy() || selected().length === 0"
        >
          {{ i18n.t('ical.add', { n: selected().length }) }}
        </button>
      </form>
    </section>
  `,
})
export class CalendarIcal {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  protected readonly kinds = CALENDAR_KINDS;
  protected readonly MAX_ORIGIN = MAX_ORIGIN;

  readonly year = input.required<number>();
  /** Every day off of the year shown, those of one site or region included. */
  readonly entries = input.required<readonly CalendarEntry[]>();
  readonly sites = input.required<readonly Worksite[]>();
  readonly busy = input.required<boolean>();
  readonly added = output<CalendarEntry[]>();

  protected readonly reading = signal<IcalReading | null>(null);
  /** The events left out by hand; every other event of the year is chosen. */
  private readonly unchosen = signal<ReadonlySet<number>>(new Set());
  protected readonly kind = signal<CalendarKind>('public-holiday');
  protected readonly scope = signal<CalendarScope>('');
  protected readonly origin = signal('');

  protected readonly choices = computed((): Choice[] => {
    const year = String(this.year());
    const scope = scopeFields(this.scope());
    return (this.reading()?.events ?? [])
      .map((event, index) => ({ event, index }))
      .filter(({ event }) => event.startsOn.slice(0, 4) <= year && year <= event.endsOn.slice(0, 4))
      .map(({ event, index }) => ({
        event,
        index,
        known: this.entries().some(
          (entry) =>
            entry.name === event.name &&
            entry.startsOn === event.startsOn &&
            entry.endsOn === event.endsOn &&
            entry.worksiteId === ('worksiteId' in scope ? scope.worksiteId : undefined) &&
            entry.region === ('region' in scope ? scope.region : undefined),
        ),
      }));
  });
  protected readonly otherYears = computed(
    () => (this.reading()?.events.length ?? 0) - this.choices().length,
  );
  protected readonly selected = computed(() =>
    this.choices().filter(({ index, known }) => !known && !this.unchosen().has(index)),
  );
  protected readonly chosen = computed(() => new Set(this.selected().map(({ index }) => index)));

  protected problemKey(problem: IcalProblem): MessageKey {
    return problem === 'recurring' ? 'ical.recurring' : `calendar.problem.${problem}`;
  }

  protected period(event: IcalEvent): string {
    const from = this.i18n.formatLocalDate(event.startsOn);
    return event.startsOn === event.endsOn
      ? from
      : this.i18n.t('common.fromTo', { from, to: this.i18n.formatLocalDate(event.endsOn) });
  }

  protected toggle(index: number, on: boolean): void {
    const next = new Set(this.unchosen());
    if (on) next.delete(index);
    else next.add(index);
    this.unchosen.set(next);
  }

  protected async picked(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.unchosen.set(new Set());
    if (file === undefined) {
      this.reading.set(null);
      return;
    }
    const reading = readIcal(await file.text(), this.company.timeZone());
    this.reading.set(reading);
    if (this.origin().trim() === '' && reading.calendarName !== null)
      this.origin.set(reading.calendarName.slice(0, MAX_ORIGIN));
  }

  /** The page sends them and reads the calendar again, after which they show as already there. */
  protected add(): void {
    const origin = this.origin().trim() === '' ? null : this.origin().trim();
    this.added.emit(
      this.selected().map(({ event }) => ({
        id: crypto.randomUUID(),
        kind: this.kind(),
        ...event,
        origin,
        ...scopeFields(this.scope()),
      })),
    );
  }
}
