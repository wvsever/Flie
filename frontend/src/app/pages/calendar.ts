import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CalendarReplacements, type ReplacementToAdd } from './calendar-replacements';
import { CalendarIcal } from './calendar-ical';
import { CalendarScopeField } from './calendar-scope';
import { Api, ApiError } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { AgreementLinks } from './agreement-links';
import { I18n } from '../i18n/i18n.service';
import {
  CALENDAR_KINDS,
  ENTRIES_PER_REQUEST,
  MAX_ENTRY_DAYS,
  MAX_NAME,
  MAX_ORIGIN,
  entryDays,
  readCalendarFile,
  scopeFields,
  type CalendarEntry,
  type CalendarKind,
  type CalendarList,
  type CalendarScope,
  type FileReading,
} from '../shared/calendar';
import { belgianPublicHolidays, type PublicHoliday } from '../shared/belgian-holidays';
import { holdFocus } from '../shared/focus';
import {
  DECREE_REST_DAYS,
  missingAgreementRestDays,
  missingDecreeRestDays,
  missingRegimeRestDays,
} from '../shared/replacement-days';
import { localToday } from '../shared/today';

type RestDaySource = 'decree' | 'agreement';
/** The year whose rest days come from other texts than those of 2027 and 2028. */
const EARLIER_TEXTS = 2026;

/**
 * The company's days off for planning (BC12, ADR 0033), for administrators. Flie ships no dates:
 * each year's public holidays, collective rest days and building holiday come from the company,
 * typed here or read from a file in the browser, each with where its dates come from.
 */
@Component({
  selector: 'flie-calendar',
  imports: [RouterLink, CalendarIcal, CalendarReplacements, CalendarScopeField, AgreementLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .year-head {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
      justify-content: space-between;
    }
    .year-head h2 {
      margin: 0;
    }
    .year-head .btn {
      min-height: 44px;
    }
    .origin {
      overflow-wrap: anywhere;
    }
    .suggestion {
      display: grid;
      gap: 0.5rem;
      justify-items: start;
      margin-top: 0.75rem;
    }
    .problems {
      margin: 0.25rem 0 0;
      padding-left: 1.25rem;
    }
    pre.format {
      margin: 0.25rem 0 0;
      padding: 0.5rem;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      border-radius: 6px;
      background: var(--surface-2);
      font-size: 0.8125rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/plan">← {{ i18n.t('calendar.back') }}</a>
        </p>
        <h1>{{ i18n.t('calendar.title') }}</h1>
        <p class="muted">{{ i18n.t('calendar.intro') }}</p>
        <p class="small">
          <a routerLink="/plan/closure-days">{{ i18n.t('closureDays.title') }}</a>
        </p>
      </header>

      @if (notice(); as notice) {
        <p
          id="calendar-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }

      <section class="card" aria-labelledby="calendar-year">
        <div class="year-head">
          <h2 id="calendar-year">{{ i18n.t('calendar.year', { year: year() }) }}</h2>
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" (click)="moveYear(-1)">
              ← {{ year() - 1 }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="moveYear(1)">
              {{ year() + 1 }} →
            </button>
          </div>
        </div>
        <ul class="rows">
          @for (entry of entries(); track entry.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">
                  {{ entry.name }}
                  <span class="badge" [attr.data-kind]="entry.kind">{{
                    kindLabel(entry.kind)
                  }}</span>
                </span>
                <span class="row-meta">{{ period(entry) }}</span>
                @if (entry.origin !== null) {
                  <span class="row-meta origin">{{
                    i18n.t('calendar.originShown', { origin: entry.origin })
                  }}</span>
                }
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('calendar.removeOne', { name: entry.name, period: period(entry) })
                  "
                  (click)="remove(entry)"
                >
                  {{ i18n.t('calendar.remove') }}
                </button>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('calendar.none', { year: year() }) }}</li>
          }
        </ul>
        @if (siteEntries().length > 0) {
          <h3>{{ i18n.t('calendar.siteEntries') }}</h3>
          <p class="small muted">{{ i18n.t('calendar.siteEntriesHint') }}</p>
          <ul class="rows" data-site-entries>
            @for (entry of siteEntries(); track entry.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ entry.name }}
                    <span class="badge" [attr.data-kind]="entry.kind">{{
                      kindLabel(entry.kind)
                    }}</span>
                  </span>
                  <span class="row-meta">{{ scopeLabel(entry) }} · {{ period(entry) }}</span>
                  @if (entry.origin !== null) {
                    <span class="row-meta origin">{{
                      i18n.t('calendar.originShown', { origin: entry.origin })
                    }}</span>
                  }
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('calendar.removeOneFor', {
                        name: entry.name,
                        scope: scopeLabel(entry),
                        period: period(entry),
                      })
                    "
                    (click)="remove(entry)"
                  >
                    {{ i18n.t('calendar.remove') }}
                  </button>
                </div>
              </li>
            }
          </ul>
        }
        @if (missingHolidays().length > 0) {
          <div class="suggestion">
            <p class="small">
              {{
                i18n.t('calendar.holidaysOffer', {
                  year: year(),
                  names: holidayNames(missingHolidays()),
                })
              }}
            </p>
            <p class="small muted">{{ i18n.t('calendar.holidaysSourceHint') }}</p>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              (click)="addHolidays()"
            >
              {{ i18n.t('calendar.holidaysAdd', { n: missingHolidays().length, year: year() }) }}
            </button>
          </div>
        }
        @for (offer of restDayOffers(); track offer.source) {
          <div class="suggestion" [attr.data-rest-days]="offer.source">
            <p class="small">
              {{
                i18n.t(restKey(offer.source, 'offer'), {
                  year: year(),
                  dates: restDayDates(offer.dates),
                })
              }}
            </p>
            <p class="small muted">{{ i18n.t(restKey(offer.source, 'hint')) }}</p>
            @if (offer.source === 'agreement') {
              <flie-agreement-links [numbers]="agreementNumbers()" />
            }
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="busy()"
              (click)="addRestDays(offer.source, offer.dates)"
            >
              {{ i18n.t(restKey(offer.source, 'add'), { n: offer.dates.length, year: year() }) }}
            </button>
          </div>
        }
        @if (regimeOffers().length > 0) {
          <div class="suggestion" data-rest-days="regime">
            <p class="small">
              {{
                i18n.t('calendar.restDays.regime.hint', {
                  year: year(),
                  before: year() - 1,
                  articles: year() === EARLIER_TEXTS ? '2, 2/1, 2/2' : '3, 4, 5',
                })
              }}
            </p>
            <p class="small muted">{{ i18n.t('calendar.restDays.regime.one') }}</p>
            <flie-agreement-links [numbers]="agreementNumbers()" />
            @for (offer of regimeOffers(); track offer.regime) {
              <button
                type="button"
                class="btn btn-secondary"
                [attr.data-regime]="offer.regime"
                [disabled]="busy()"
                (click)="addRestDays('agreement', offer.dates)"
              >
                {{
                  i18n.t('calendar.restDays.regime.add', {
                    regime: offer.regime,
                    dates: restDayDates(offer.dates),
                  })
                }}
              </button>
            }
          </div>
        }
        @if (hasRestDayTexts()) {
          <p class="small muted" data-rest-days="work">{{ i18n.t('calendar.restDays.work') }}</p>
        }
      </section>

      <flie-calendar-replacements
        [year]="year()"
        [entries]="entries()"
        [busy]="busy()"
        (added)="addReplacement($event)"
      />

      <section class="card" aria-labelledby="calendar-add">
        <h2 id="calendar-add">{{ i18n.t('calendar.add') }}</h2>
        <form class="form" (submit)="$event.preventDefault(); addOne()">
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="calendar-kind">{{ i18n.t('calendar.kind') }}</label>
              <select id="calendar-kind" (change)="kind.set($any($event.target).value)">
                @for (option of kinds; track option) {
                  <option [value]="option" [selected]="option === kind()">
                    {{ kindLabel(option) }}
                  </option>
                }
              </select>
            </div>
            <div class="field grow">
              <label class="field-label" for="calendar-name">{{ i18n.t('calendar.name') }}</label>
              <input
                id="calendar-name"
                required
                [attr.maxlength]="MAX_NAME"
                [value]="name()"
                (input)="name.set($any($event.target).value)"
              />
            </div>
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="calendar-from">{{ i18n.t('calendar.from') }}</label>
              <input
                id="calendar-from"
                type="date"
                required
                [value]="startsOn()"
                (input)="startsOn.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="calendar-until">{{ i18n.t('calendar.until') }}</label>
              <input
                id="calendar-until"
                type="date"
                aria-describedby="calendar-until-hint"
                [value]="endsOn()"
                (input)="endsOn.set($any($event.target).value)"
              />
              <span id="calendar-until-hint" class="muted small">{{
                i18n.t('calendar.untilHint', { days: MAX_ENTRY_DAYS })
              }}</span>
            </div>
          </div>
          <flie-calendar-scope
            fieldId="calendar-scope"
            [sites]="sites()"
            [scope]="scope()"
            (scopeChange)="scope.set($event)"
          />
          <div class="field">
            <label class="field-label" for="calendar-origin">{{ i18n.t('calendar.origin') }}</label>
            <input
              id="calendar-origin"
              [attr.maxlength]="MAX_ORIGIN"
              aria-describedby="calendar-origin-hint"
              [value]="origin()"
              (input)="origin.set($any($event.target).value)"
            />
            <span id="calendar-origin-hint" class="muted small">{{
              i18n.t('calendar.originHint')
            }}</span>
          </div>
          @if (oneProblem(); as problem) {
            <p class="notice notice-error" role="alert">{{ i18n.t(problem) }}</p>
          }
          <button type="submit" class="btn btn-primary" [disabled]="busy() || !canAddOne()">
            {{ i18n.t('calendar.addButton') }}
          </button>
        </form>
      </section>

      <section class="card" aria-labelledby="calendar-file">
        <h2 id="calendar-file">{{ i18n.t('calendar.file') }}</h2>
        <p class="muted small">{{ i18n.t('calendar.fileIntro') }}</p>
        <pre class="format" [attr.aria-label]="i18n.t('calendar.fileExample')">{{ example }}</pre>
        <form class="form" (submit)="$event.preventDefault(); addFile()">
          <div class="field">
            <label class="field-label" for="calendar-file-input">{{
              i18n.t('calendar.fileChoose')
            }}</label>
            <input
              id="calendar-file-input"
              type="file"
              accept=".csv,text/csv,text/plain"
              (change)="picked($event)"
            />
          </div>
          @if (reading(); as reading) {
            @if (!reading.header) {
              <p class="notice notice-error" role="alert">{{ i18n.t('calendar.fileNoHeader') }}</p>
            } @else {
              <p role="status">
                {{ i18n.t('calendar.fileReady', { n: reading.entries.length }) }}
              </p>
              @if (reading.problems.length > 0) {
                <div class="notice notice-error" role="alert">
                  {{ i18n.t('calendar.fileProblems', { n: reading.problems.length }) }}
                  <ul class="problems">
                    @for (problem of reading.problems; track problem.line) {
                      <li>
                        {{
                          i18n.t('calendar.fileLine', {
                            line: problem.line,
                            problem: i18n.t(problemKey(problem.problem)),
                          })
                        }}
                      </li>
                    }
                  </ul>
                </div>
              }
            }
          }
          <flie-calendar-scope
            fieldId="calendar-file-scope"
            [sites]="sites()"
            [scope]="fileScope()"
            (scopeChange)="fileScope.set($event)"
          />
          <div class="field">
            <label class="field-label" for="calendar-file-origin">{{
              i18n.t('calendar.origin')
            }}</label>
            <input
              id="calendar-file-origin"
              [attr.maxlength]="MAX_ORIGIN"
              aria-describedby="calendar-file-origin-hint"
              [value]="fileOrigin()"
              (input)="fileOrigin.set($any($event.target).value)"
            />
            <span id="calendar-file-origin-hint" class="muted small">{{
              i18n.t('calendar.fileOriginHint')
            }}</span>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="busy() || !canAddFile()">
            {{ i18n.t('calendar.fileAdd', { n: reading()?.entries?.length ?? 0 }) }}
          </button>
        </form>
      </section>

      <flie-calendar-ical
        [year]="year()"
        [entries]="allEntries()"
        [sites]="sites()"
        [busy]="busy()"
        (added)="addIcal($event)"
      />
    </div>
  `,
})
export class CalendarPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly kinds = CALENDAR_KINDS;
  protected readonly MAX_NAME = MAX_NAME;
  protected readonly MAX_ORIGIN = MAX_ORIGIN;
  protected readonly MAX_ENTRY_DAYS = MAX_ENTRY_DAYS;
  /** Invented rows that show the format; not dates of any real calendar. */
  protected readonly example =
    'start;end;kind;name\n2031-05-02;;rest-day;Rest day\n2031-07-14;2031-08-01;building-holiday;Summer closure';

  protected readonly year = signal(Number(localToday(this.company.timeZone()).slice(0, 4)));
  /** The whole company's days off; the suggestions below read only these. */
  protected readonly entries = signal<CalendarEntry[]>([]);
  /** Days off of one site or of a region's sites (ADR 0033 amendment of 23 December 2026). */
  protected readonly siteEntries = signal<CalendarEntry[]>([]);
  protected readonly allEntries = computed(() => [...this.entries(), ...this.siteEntries()]);
  private readonly allSites = signal<readonly Worksite[]>([]);
  protected readonly sites = computed(() =>
    this.allSites().filter((site) => site.state === 'active'),
  );
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);

  protected readonly kind = signal<CalendarKind>('public-holiday');
  protected readonly name = signal('');
  protected readonly startsOn = signal('');
  protected readonly endsOn = signal('');
  protected readonly origin = signal('');
  protected readonly scope = signal<CalendarScope>('');
  protected readonly oneProblem = computed((): MessageKey | null => {
    const [from, until] = [this.startsOn(), this.endsOn()];
    if (from === '' || until === '') return null;
    if (until < from) return 'calendar.problem.end-before-start';
    return entryDays({ startsOn: from, endsOn: until }) > MAX_ENTRY_DAYS
      ? 'calendar.problem.too-long'
      : null;
  });
  protected readonly canAddOne = computed(
    () => this.name().trim() !== '' && this.startsOn() !== '' && this.oneProblem() === null,
  );

  protected readonly reading = signal<FileReading | null>(null);
  protected readonly fileOrigin = signal('');
  protected readonly fileScope = signal<CalendarScope>('');
  protected readonly canAddFile = computed(() => {
    const reading = this.reading();
    return (
      reading !== null &&
      reading.header &&
      reading.problems.length === 0 &&
      reading.entries.length > 0
    );
  });

  /** Belgium's public holidays of the year shown that no public-holiday entry covers yet. */
  protected readonly missingHolidays = computed(() =>
    belgianPublicHolidays(this.year()).filter(
      ({ date }) =>
        !this.entries().some(
          (entry) =>
            entry.kind === 'public-holiday' && entry.startsOn <= date && date <= entry.endsOn,
        ),
    ),
  );

  /**
   * PC 124 rest days of the year shown that no rest-day entry covers: those of the royal decree,
   * then those of the collective agreement, a day both lists contain offered once.
   */
  protected readonly restDayOffers = computed(() =>
    (
      [
        { source: 'decree', dates: missingDecreeRestDays(this.year(), this.entries()) },
        { source: 'agreement', dates: missingAgreementRestDays(this.year(), this.entries()) },
      ] as const
    ).filter((offer) => offer.dates.length > 0),
  );

  /** The agreement's two days that depend on the regime: the administrator picks one regime. */
  protected readonly regimeOffers = computed(() =>
    missingRegimeRestDays(this.year(), this.entries()),
  );
  /** Whether Flie holds the sector's rest days of the year shown, entered already or not. */
  protected readonly hasRestDayTexts = computed(() => this.year() in DECREE_REST_DAYS);
  protected readonly agreementNumbers = computed(() =>
    this.year() === EARLIER_TEXTS ? ['172954', '196413'] : ['200903'],
  );
  protected readonly EARLIER_TEXTS = EARLIER_TEXTS;

  ngOnInit(): void {
    void this.load();
    // Without the sites a day off can still be added for the company or a region.
    this.api.get<{ worksites: Worksite[] }>('/worksites').then(
      ({ worksites }) => {
        this.allSites.set(worksites);
      },
      () => undefined,
    );
  }

  protected holidayName(holiday: PublicHoliday): string {
    return this.i18n.t(`calendar.holiday.${holiday}`);
  }

  protected holidayNames(list: readonly { holiday: PublicHoliday }[]): string {
    return list.map(({ holiday }) => this.holidayName(holiday)).join(', ');
  }

  /** One tap: the missing public holidays of the year shown, with their legal source. */
  protected async addHolidays(): Promise<void> {
    const origin = this.i18n.t('calendar.holidaysSource');
    const entries = this.missingHolidays().map(({ holiday, date }) => ({
      id: crypto.randomUUID(),
      kind: 'public-holiday' as const,
      name: this.holidayName(holiday),
      startsOn: date,
      endsOn: date,
      origin,
    }));
    if (entries.length === 0) return;
    await this.run(async () => {
      await this.api.send('POST', '/calendar/entries', { entries });
      return this.i18n.t('calendar.holidaysAdded', { n: entries.length });
    });
  }

  protected restDayDates(dates: readonly string[]): string {
    return dates.map((date) => this.i18n.formatLocalDate(date)).join(', ');
  }

  protected restKey(
    source: RestDaySource,
    part: 'offer' | 'hint' | 'add' | 'source' | 'name',
  ): MessageKey {
    if (this.year() === EARLIER_TEXTS) {
      if (part === 'hint' || part === 'source') return `calendar.restDays.${source}.${part}2026`;
      if (part === 'name' && source === 'agreement') return 'calendar.restDays.agreement.name2026';
    }
    return `calendar.restDays.${source}.${part}`;
  }

  /** One tap: the offered rest days of the year shown, with the text they come from. */
  protected async addRestDays(source: RestDaySource, dates: readonly string[]): Promise<void> {
    const origin = this.i18n.t(this.restKey(source, 'source'));
    const name = this.i18n.t(this.restKey(source, 'name'));
    const entries = dates.map((date) => ({
      id: crypto.randomUUID(),
      kind: 'rest-day' as const,
      name,
      startsOn: date,
      endsOn: date,
      origin,
    }));
    if (entries.length === 0) return;
    await this.run(async () => {
      await this.api.send('POST', '/calendar/entries', { entries });
      return this.i18n.t('calendar.restDaysAdded', { n: entries.length });
    });
  }

  /** One tap per holiday: the replacement day the administrator chose, as a public holiday. */
  protected async addReplacement({ entry, holidayName }: ReplacementToAdd): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', '/calendar/entries', { entries: [entry] });
      return this.i18n.t('replacement.added', {
        name: holidayName,
        date: this.i18n.formatLocalDate(entry.startsOn),
      });
    });
  }

  /** The site or region a day off is for. */
  protected scopeLabel(entry: CalendarEntry): string {
    if (entry.region !== undefined)
      return this.i18n.t('calendar.scope.region', {
        region: this.i18n.t(`region.${entry.region}`),
      });
    return (
      this.allSites().find((site) => site.id === entry.worksiteId)?.label ??
      this.i18n.t('calendar.scope.oneSite')
    );
  }

  protected kindLabel(kind: CalendarKind): string {
    return this.i18n.t(`calendar.kind.${kind}`);
  }

  protected problemKey(problem: string): MessageKey {
    return `calendar.problem.${problem}` as MessageKey;
  }

  protected period(entry: CalendarEntry): string {
    const from = this.i18n.formatLocalDate(entry.startsOn);
    return entry.startsOn === entry.endsOn
      ? from
      : this.i18n.t('common.fromTo', { from, to: this.i18n.formatLocalDate(entry.endsOn) });
  }

  protected moveYear(by: number): void {
    this.year.set(this.year() + by);
    void this.load();
  }

  private async load(): Promise<void> {
    const year = this.year();
    try {
      const { entries, siteEntries } = await this.api.get<CalendarList>(
        `/calendar?from=${String(year)}-01-01&to=${String(year)}-12-31`,
      );
      if (year !== this.year()) return;
      this.entries.set(entries);
      this.siteEntries.set(siteEntries ?? []);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async picked(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file === undefined) {
      this.reading.set(null);
      return;
    }
    this.reading.set(readCalendarFile(await file.text()));
  }

  protected async addOne(): Promise<void> {
    const startsOn = this.startsOn();
    const entry = {
      id: crypto.randomUUID(),
      kind: this.kind(),
      name: this.name().trim(),
      startsOn,
      endsOn: this.endsOn() === '' ? startsOn : this.endsOn(),
      origin: this.origin().trim() === '' ? null : this.origin().trim(),
      ...scopeFields(this.scope()),
    };
    await this.run(async () => {
      await this.api.send('POST', '/calendar/entries', { entries: [entry] });
      this.name.set('');
      this.startsOn.set('');
      this.endsOn.set('');
      this.showYearOf(startsOn);
      return this.i18n.t('calendar.added');
    });
  }

  /**
   * Sends every entry of the file. Ids are chosen once, so sending again after a lost answer
   * replays the parts already stored instead of adding them twice.
   */
  protected async addFile(): Promise<void> {
    const reading = this.reading();
    if (reading === null) return;
    const origin = this.fileOrigin().trim() === '' ? null : this.fileOrigin().trim();
    const scope = scopeFields(this.fileScope());
    const entries = reading.entries.map((entry) => ({
      id: crypto.randomUUID(),
      ...entry,
      origin,
      ...scope,
    }));
    await this.run(async () => {
      await this.sendInParts(entries);
      this.reading.set(null);
      const input = document.getElementById('calendar-file-input');
      if (input instanceof HTMLInputElement) input.value = '';
      const first = [...entries].sort((a, b) => a.startsOn.localeCompare(b.startsOn))[0];
      if (first !== undefined) this.showYearOf(first.startsOn);
      return this.i18n.t('calendar.fileAdded', { n: entries.length });
    });
  }

  /** The chosen events of an iCalendar file; the year on screen stays, for the file's next kind. */
  protected async addIcal(entries: readonly CalendarEntry[]): Promise<void> {
    await this.run(async () => {
      await this.sendInParts(entries);
      return this.i18n.t('calendar.fileAdded', { n: entries.length });
    });
  }

  private async sendInParts(entries: readonly CalendarEntry[]): Promise<void> {
    for (let i = 0; i < entries.length; i += ENTRIES_PER_REQUEST)
      await this.api.send('POST', '/calendar/entries', {
        entries: entries.slice(i, i + ENTRIES_PER_REQUEST),
      });
  }

  protected async remove(entry: CalendarEntry): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/calendar/entries/${entry.id}`);
      return this.i18n.t('calendar.removed', { name: entry.name });
    });
  }

  private showYearOf(date: string): void {
    this.year.set(Number(date.slice(0, 4)));
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('calendar-notice'));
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
    this.notice.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }
}
