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
import type { MessageKey } from '../i18n/messages';
import { belgianPublicHolidays } from '../shared/belgian-holidays';
import { downloadText } from '../shared/download';
import { oneDayCalendar } from '../shared/ical-file';
import { localToday } from '../shared/today';
import type { CompanyChoices } from './company-choices';
import { SICK_PAY_CASES, refundDeadline, type SickPayCase } from './sick-pay-refund-rules';

const CHECKS = ['joined', 'contributions', 'unaltered', 'extensions', 'confirmed'] as const;

/**
 * The last day to send a sick worker's certificate for PC 124's refund (BC50, ADR 0123), for
 * administrators from the Plan page. Everything typed stays on this page and is gone when it is
 * left. The list per worker is a separate page and company choice (ADR 0141); this page links to
 * it once it is on, and otherwise only reads the company's own choices.
 */
@Component({
  selector: 'flie-sick-pay-refund',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/plan">← {{ i18n.t('economic.back') }}</a>
        </p>
        <h1>{{ i18n.t('sickPay.title') }}</h1>
        <p class="muted">{{ i18n.t('sickPay.intro') }}</p>
        <p class="small" data-not-kept>{{ i18n.t('sickPay.notKept') }}</p>
      </header>

      @if (choices()?.sickPaySize === '20-or-more') {
        <p class="notice" role="note" data-size="20-or-more">{{ i18n.t('sickPay.tooLarge') }}</p>
      } @else if (choices() !== null && !choices()?.sickPaySize) {
        <p class="notice" role="note" data-size="unknown">{{ i18n.t('sickPay.sizeUnknown') }}</p>
      }
      @if (choices()?.sickPayList) {
        <p>
          <a routerLink="/plan/sick-pay-list" data-list>{{ i18n.t('sickList.title') }}</a>
        </p>
      }
      <p class="small">
        <a routerLink="/settings/choices">{{ i18n.t('sickPay.settings') }}</a>
      </p>

      @if (choices()?.sickPaySize !== '20-or-more') {
        <section class="card" aria-labelledby="sick-pay-absence">
          <h2 id="sick-pay-absence">{{ i18n.t('sickPay.absence') }}</h2>
          <div class="field">
            <label class="field-label" for="sick-pay-first">{{ i18n.t('sickPay.first') }}</label>
            <input
              id="sick-pay-first"
              type="date"
              autocomplete="off"
              [value]="first()"
              (input)="first.set($any($event.target).value)"
            />
          </div>
          <fieldset class="chooser">
            <legend>{{ i18n.t('sickPay.case') }}</legend>
            @for (option of cases; track option) {
              <label class="choice">
                <input
                  type="radio"
                  name="sick-pay-case"
                  [value]="option"
                  [checked]="kind() === option"
                  (change)="kind.set(option)"
                />
                <span>{{ i18n.t(caseKey(option)) }}</span>
              </label>
            }
          </fieldset>
        </section>

        @if (result(); as r) {
          <section class="card" aria-labelledby="sick-pay-when" aria-live="polite">
            <h2 id="sick-pay-when">{{ i18n.t('sickPay.when') }}</h2>
            <p data-safe>
              <strong>{{ i18n.t('sickPay.safe', { date: long(r.safe) }) }}</strong>
            </p>
            <p data-latest>{{ i18n.t('sickPay.latest', { date: long(r.latest) }) }}</p>
            @if (r.passed) {
              <p class="small" data-passed>{{ i18n.t('sickPay.passed', { days: r.passed }) }}</p>
            }
            <p class="muted small">
              {{ i18n.t(kind() === 'specialist' ? 'sickPay.whyMonth' : 'sickPay.whyDays') }}
            </p>
            @if (kind() === 'one-day') {
              <p class="small">{{ i18n.t('sickPay.oneDayNote') }}</p>
            }
            @if (sizeBefore()) {
              <p class="notice small" role="note" data-size-before>
                {{ i18n.t('sickPay.sizeBefore', { date: long(choices()?.sickPaySizeOn ?? '') }) }}
              </p>
            }
            @if (r.over) {
              <p class="notice notice-error" role="note" data-over>
                {{ i18n.t(r.over === 'safe' ? 'sickPay.safeOver' : 'sickPay.latestOver') }}
              </p>
            }
            <p>
              <button type="button" class="btn btn-secondary" (click)="calendar(r.safe)">
                {{ i18n.t('sickPay.calendar') }}
              </button>
            </p>
            <p class="muted small">{{ i18n.t('sickPay.calendarNote') }}</p>
          </section>

          @if (kind() === 'one-day') {
            <section class="card" aria-labelledby="sick-pay-notice">
              <h2 id="sick-pay-notice">{{ i18n.t('sickPay.noticeTitle') }}</h2>
              <p class="small">{{ i18n.t('sickPay.noticeIntro') }}</p>
              <div class="field">
                <label class="field-label" for="sick-pay-name">{{ i18n.t('sickPay.name') }}</label>
                <input
                  id="sick-pay-name"
                  autocomplete="off"
                  [attr.maxlength]="80"
                  [value]="name()"
                  (input)="name.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="sick-pay-time">{{ i18n.t('sickPay.time') }}</label>
                <select id="sick-pay-time" (change)="time.set($any($event.target).value)">
                  <option value="first">{{ i18n.t('sickPay.time.first') }}</option>
                  <option value="second">{{ i18n.t('sickPay.time.second') }}</option>
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="sick-pay-text">{{ i18n.t('sickPay.text') }}</label>
                <textarea id="sick-pay-text" rows="8" readonly [value]="notice()"></textarea>
              </div>
              <button type="button" class="btn btn-secondary" (click)="copy()">
                {{ i18n.t('sickPay.copy') }}
              </button>
              @if (copied(); as key) {
                <p class="small" role="status">{{ i18n.t(key) }}</p>
              }
            </section>
          }
        }

        <section class="card" aria-labelledby="sick-pay-where">
          <h2 id="sick-pay-where">{{ i18n.t('sickPay.where') }}</h2>
          <p data-office>
            @if (choices()?.sickPayOffice; as office) {
              {{ i18n.t('sickPay.office', { office }) }}
            } @else {
              {{ i18n.t('sickPay.officeUnknown') }}
            }
          </p>
          @if (choices()?.sickPayOfficeUrl; as url) {
            <p>
              <a [href]="url" target="_blank" rel="noopener noreferrer">{{
                i18n.t('sickPay.officeLink')
              }}</a>
            </p>
          }
          <p data-sender>{{ i18n.t(senderKey()) }}</p>
          <h3>{{ i18n.t('sickPay.checks') }}</h3>
          <ul class="small">
            @for (check of checks; track check) {
              <li>{{ i18n.t(checkKey(check)) }}</li>
            }
          </ul>
          <p class="small" data-june>{{ i18n.t('sickPay.june') }}</p>
        </section>
      }
      <p class="muted small">{{ i18n.t('sickPay.source') }}</p>
    </div>
  `,
})
export class SickPayRefund implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly cases = SICK_PAY_CASES;
  protected readonly checks = CHECKS;
  /** Null while not read, or offline: the dates do not need it. */
  protected readonly choices = signal<CompanyChoices | null>(null);
  protected readonly first = signal('');
  protected readonly kind = signal<SickPayCase>('certificate');
  protected readonly name = signal('');
  protected readonly time = signal<'first' | 'second'>('first');
  protected readonly copied = signal<MessageKey | null>(null);

  protected readonly result = computed(() => {
    const first = this.first();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(first)) return null;
    const year = Number(first.slice(0, 4));
    const holidays = new Map(
      [year, year + 1]
        .flatMap((y) => belgianPublicHolidays(y))
        .map(({ holiday, date }) => [date, this.i18n.t(`calendar.holiday.${holiday}`)]),
    );
    const { safe, latest, passed } = refundDeadline(first, this.kind(), holidays);
    const today = localToday(this.company.timeZone());
    return {
      safe,
      latest,
      passed: passed
        .map((day) =>
          day.name === '' ? this.long(day.date) : `${this.long(day.date)} (${day.name})`,
        )
        .join(', '),
      over: today > latest ? 'latest' : today > safe ? 'safe' : null,
    };
  });

  /** The class that counts is the one on the first day of the illness (art. 1, § 2, 2°). */
  protected readonly sizeBefore = computed(() => {
    const on = this.choices()?.sickPaySizeOn ?? null;
    return on !== null && this.first() !== '' && this.first() < on;
  });

  protected readonly notice = computed(() =>
    this.i18n.t('sickPay.noticeText', {
      company: this.company.name(),
      name: this.name().trim() || '…',
      date: this.first() === '' ? '…' : this.long(this.first()),
      time: this.i18n.t(this.time() === 'first' ? 'sickPay.time.first' : 'sickPay.time.second'),
    }),
  );

  protected readonly senderKey = computed((): MessageKey => {
    const sender = this.choices()?.sickPaySender ?? null;
    return sender === null
      ? 'sickPay.sender.unknown'
      : sender === 'company'
        ? 'sickPay.sender.company'
        : 'sickPay.sender.secretariat';
  });

  ngOnInit(): void {
    void this.api
      .get<CompanyChoices>('/company-choices')
      .then((choices) => {
        this.choices.set(choices);
      })
      .catch(() => undefined);
  }

  protected caseKey(kind: SickPayCase): MessageKey {
    return `sickPay.case.${kind}`;
  }

  protected checkKey(check: (typeof CHECKS)[number]): MessageKey {
    return `sickPay.check.${check}`;
  }

  protected long(date: string): string {
    if (date === '') return '';
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${date}T12:00:00Z`));
  }

  /** The file names nobody: a calendar is often shared. */
  protected calendar(date: string): void {
    downloadText(
      'flie-reminder.ics',
      'text/calendar',
      oneDayCalendar({
        id: crypto.randomUUID(),
        date,
        summary: this.i18n.t('sickPay.calendarSummary'),
        description: this.i18n.t('sickPay.calendarText'),
        now: new Date(),
      }),
    );
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.notice());
      this.copied.set('sickPay.copied');
    } catch {
      this.copied.set('sickPay.copyFailed');
    }
  }
}
