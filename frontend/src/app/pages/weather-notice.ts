import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import type { CalendarEntry } from '../shared/calendar';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import type { AbsenceDay } from '../shared/weather-stops';
import type { RestOwed } from '../shared/working-time';
import { readCatchUp, WEEKS_BACK } from './catch-up-ledger';
import { noticeFacts, restOwedBefore, type NoticeFacts } from './weather-notice-rules';

/**
 * What the RVA's monthly bad-weather notice asks and Flie holds, per worker (BC6, ADR 0091
 * amendment of 24 December 2026), for whoever makes the notice. It stores nothing, sends nothing,
 * shows no INSZ and does not say that anyone is or should be on temporary unemployment.
 */
@Component({
  selector: 'flie-weather-notice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (facts().length > 0) {
      <section class="card" aria-labelledby="weather-notice">
        <h2 id="weather-notice">{{ i18n.t('weatherNotice.title') }}</h2>
        <p class="small">{{ i18n.t('weatherNotice.intro') }}</p>
        <ul class="rows">
          @for (one of facts(); track one.day.workerId) {
            <li class="row" [attr.data-weather-notice]="one.day.workerId">
              <div class="row-main">
                <span class="row-title">{{ one.day.workerName }}</span>
                <span>{{
                  i18n.t('weatherNotice.first', {
                    first: i18n.formatLocalDate(one.day.date),
                    due: i18n.formatLocalDate(one.dueBy),
                  })
                }}</span>
                <span class="row-meta">{{
                  i18n.t('weatherNotice.employer', {
                    employer: one.day.employerName ?? i18n.t('weatherNotice.noEmployer'),
                  })
                }}</span>
                <span class="row-meta">{{
                  i18n.t('weatherNotice.place', { place: place(one.day) })
                }}</span>
                <span class="row-meta">{{
                  i18n.t('weatherNotice.weather', {
                    weather: i18n.t(weatherKey(one.day)),
                  })
                }}</span>
                @if (owed(one); as owed) {
                  <strong>{{ i18n.t('weatherNotice.owed', { days: owed }) }}</strong>
                }
              </div>
            </li>
          }
        </ul>
        <p class="small">{{ i18n.t('weatherNotice.missing') }}</p>
        @if (partial()) {
          <p class="small" role="status">{{ i18n.t('weatherNotice.partial') }}</p>
        }
        <p class="small muted">{{ i18n.t('weatherNotice.source') }}</p>
      </section>
    }
  `,
})
export class WeatherNotice implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly absences = input.required<readonly AbsenceDay[]>();

  private readonly addresses = signal<ReadonlyMap<string, string>>(new Map());
  private readonly entries = signal<readonly CalendarEntry[]>([]);
  private readonly rest = signal<readonly RestOwed[]>([]);
  /** Something could not be read, or the days are older than the time the rest is read from. */
  protected readonly partial = signal(false);

  /** Days that are no working day for the notice, as for economic unemployment (leaflet E21). */
  private readonly daysOff = computed<ReadonlyMap<string, string>>(() => {
    const days = new Map<string, string>();
    for (const year of new Set(this.absences().map((day) => Number(day.date.slice(0, 4)))))
      for (const { date, holiday } of [
        ...belgianPublicHolidays(year),
        ...belgianPublicHolidays(year + 1),
      ])
        days.set(date, holiday);
    for (const entry of this.entries()) {
      if (entry.kind !== 'public-holiday' && entry.kind !== 'rest-day') continue;
      for (let day = entry.startsOn; day <= entry.endsOn; day = shiftDays(day, 1))
        days.set(day, entry.name);
    }
    return days;
  });
  protected readonly facts = computed(() => noticeFacts(this.absences(), this.daysOff()));

  ngOnInit(): void {
    const first = this.facts()[0]?.day.date;
    if (first !== undefined) void this.load(first);
  }

  protected place({ worksiteId, siteLabel }: AbsenceDay): string {
    const address = this.addresses().get(worksiteId);
    return address === undefined ? siteLabel : `${siteLabel}, ${address}`;
  }

  protected weatherKey({ weather }: AbsenceDay): `diary.weather.${AbsenceDay['weather']}` {
    return `diary.weather.${weather}`;
  }

  protected owed({ day }: NoticeFacts): string {
    return restOwedBefore(this.rest(), day.workerId, day.date)
      .map((date) => this.i18n.formatLocalDate(date))
      .join(', ');
  }

  private async load(first: string): Promise<void> {
    const today = localToday(this.company.timeZone());
    // The time read goes six weeks back from today; work within six weeks before the day counts.
    if (shiftDays(first, -42) < shiftDays(mondayOf(today), -7 * WEEKS_BACK)) this.partial.set(true);
    const missing = (): void => {
      this.partial.set(true);
    };
    await Promise.all([
      this.api.get<{ worksites: Worksite[] }>('/worksites').then(({ worksites }) => {
        this.addresses.set(new Map(worksites.map((site) => [site.id, site.address])));
      }, missing),
      this.api
        .get<{ entries: CalendarEntry[] }>(`/calendar?from=${first}&to=${shiftDays(first, 45)}`)
        .then(({ entries }) => {
          this.entries.set(entries);
        }, missing),
      readCatchUp(this.api, this.i18n, today).then(({ lines }) => {
        this.rest.set(lines);
      }, missing),
    ]);
  }
}
