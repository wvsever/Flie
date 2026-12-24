import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { afterPaint, holdFocus } from '../shared/focus';
import { hoursAndMinutes } from '../shared/payroll';
import { localToday } from '../shared/today';
import { formatCompanyNumber } from './chain';
import {
  employerOf,
  hourMonths,
  liabilityPeriod,
  placesOf,
  type WageNotice,
  type ChainCompany,
  type WageNoticeAnswer,
} from './wage-notice-rules';

const FIELDS = [
  { name: 'companyName', type: 'text', required: true, length: 120 },
  { name: 'companyNumber', type: 'text', required: false, length: 16 },
  { name: 'receivedOn', type: 'date', required: true, length: null },
  { name: 'liabilityFrom', type: 'date', required: false, length: null },
  { name: 'liabilityUntil', type: 'date', required: false, length: null },
  { name: 'reference', type: 'text', required: false, length: 40 },
  { name: 'postedOn', type: 'date', required: false, length: null },
] as const;
type FieldName = (typeof FIELDS)[number]['name'];

interface HourLine {
  readonly workerId: string;
  readonly workerName: string;
  readonly siteLabel: string | null;
  readonly minutes: number;
}

/**
 * The social inspection's notices about unpaid wages of a company further down a chain (BC46, ADR
 * 0098), for administrators: when joint liability can start, the projects involved, the copy to put
 * up and the hours recorded on the company's sites. Flie pays nothing and decides no liability.
 */
@Component({
  selector: 'flie-wage-notices',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    form {
      display: grid;
      gap: 0.75rem;
      max-width: 32rem;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
    article {
      margin-top: 1rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('wageNotices.title') }}</h1>
        <p class="muted">{{ i18n.t('wageNotices.intro') }}</p>
        <p>
          <a routerLink="/dossier">{{ i18n.t('dossier.title') }}</a>
        </p>
      </header>
      @if (notice(); as notice) {
        <p
          class="notice"
          tabindex="-1"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (answer()) {
        @if (editing(); as editing) {
          <form class="card" (submit)="$event.preventDefault(); save(editing.notice)">
            @for (field of fields; track field.name) {
              <label>
                <span>{{ i18n.t(fieldKey(field.name)) }}</span>
                <input
                  [type]="field.type"
                  [name]="field.name"
                  [required]="field.required"
                  [attr.maxlength]="field.length"
                  [attr.list]="field.name === 'companyName' ? 'wage-notice-companies' : null"
                  [attr.max]="
                    field.name === 'receivedOn' || field.name === 'postedOn' ? today() : null
                  "
                  [value]="values()[field.name] ?? ''"
                  (input)="set(field.name, $any($event.target).value)"
                />
              </label>
            }
            <datalist id="wage-notice-companies">
              @for (name of names(); track name) {
                <option [value]="name"></option>
              }
            </datalist>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('common.save') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="this.editing.set(null)">
                {{ i18n.t('common.cancel') }}
              </button>
            </div>
          </form>
        } @else {
          <button type="button" class="btn btn-primary" (click)="start(null)">
            {{ i18n.t('wageNotices.add') }}
          </button>
        }
        @for (item of items(); track item.notice.id) {
          <article class="card" [attr.aria-label]="item.notice.companyName">
            <h2>{{ item.notice.companyName }}</h2>
            @if (item.notice.companyNumber; as number) {
              <p class="muted small">{{ format(number) }}</p>
            }
            <ul>
              @for (line of item.lines; track line) {
                <li>{{ line }}</li>
              }
            </ul>
            <h3>{{ i18n.t('wageNotices.projects') }}</h3>
            <ul>
              @for (place of item.places; track $index) {
                <li>
                  {{ place.projectLabel }}
                  @if (place.direct) {
                    · {{ i18n.t('wageNotices.direct') }}
                  }
                </li>
              } @empty {
                <li>{{ i18n.t('wageNotices.noProjects') }}</li>
              }
            </ul>
            <h3>{{ i18n.t('wageNotices.hours') }}</h3>
            @if (item.employer; as employer) {
              <p class="small">{{ i18n.t('wageNotices.hoursHint') }}</p>
              <label>
                <span>{{ i18n.t('wageNotices.month') }}</span>
                <select
                  name="month"
                  (change)="showHours(item.notice.id, employer.id, $any($event.target).value)"
                >
                  <option value="">{{ i18n.t('wageNotices.chooseMonth') }}</option>
                  @for (month of item.months; track month) {
                    <option [value]="month">{{ monthName(month) }}</option>
                  }
                </select>
              </label>
              @if (hours(); as shown) {
                @if (shown.noticeId === item.notice.id) {
                  <ul role="status">
                    @for (line of shown.lines; track $index) {
                      <li>
                        {{ line.workerName }} ·
                        {{ line.siteLabel ?? i18n.t('wageNotices.noSite') }} ·
                        {{ time(line.minutes) }}
                      </li>
                    } @empty {
                      <li>{{ i18n.t('wageNotices.noHours') }}</li>
                    }
                  </ul>
                }
              }
            } @else {
              <p class="small">{{ i18n.t('wageNotices.noEmployer') }}</p>
            }
            <div class="row-actions">
              <button
                type="button"
                class="btn btn-secondary"
                [attr.aria-label]="i18n.t('publicContract.change') + ': ' + item.notice.companyName"
                (click)="start(item.notice)"
              >
                {{ i18n.t('publicContract.change') }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="i18n.t('publicContract.remove') + ': ' + item.notice.companyName"
                (click)="remove(item.notice)"
              >
                {{ i18n.t('publicContract.remove') }}
              </button>
            </div>
          </article>
        } @empty {
          <p>{{ i18n.t('wageNotices.none') }}</p>
        }
        <p class="muted small">{{ i18n.t('wageNotices.named') }}</p>
        <p class="muted small">{{ i18n.t('wageNotices.source') }}</p>
      }
    </div>
  `,
})
export class WageNotices implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly fields = FIELDS;
  protected readonly format = formatCompanyNumber;
  protected readonly time = hoursAndMinutes;
  protected readonly answer = signal<WageNoticeAnswer | null>(null);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  /** The notice on the form; null in it for a new one. */
  protected readonly editing = signal<{ readonly notice: WageNotice | null } | null>(null);
  protected readonly values = signal<Partial<Record<FieldName, string>>>({});
  protected readonly today = signal('');
  protected readonly hours = signal<{
    readonly noticeId: string;
    readonly lines: readonly HourLine[];
  } | null>(null);
  /** The latest question about hours, so a slow earlier answer is not shown for another month. */
  private asked = 0;

  /** Companies already on record, to choose from while typing. */
  private readonly known = computed(() => {
    const { companies, employers } = this.answer() ?? { companies: [], employers: [] };
    return [...companies, ...employers];
  });
  protected readonly names = computed(() =>
    [...new Set(this.known().map(({ name }) => name))].sort((a, b) => a.localeCompare(b)),
  );

  protected readonly items = computed(() => {
    const answer = this.answer();
    if (answer === null) return [];
    return answer.notices.map((notice) => {
      const places = placesOf(notice, answer.companies);
      return {
        notice,
        lines: this.lines(notice, places),
        places,
        employer: employerOf(notice, answer.employers),
        months: hourMonths(notice.receivedOn, this.today()),
      };
    });
  });

  ngOnInit(): void {
    void this.load();
  }

  /**
   * A company hired directly follows arts. 35/6/1 to 35/6/4, without 14 working days or one year; one
   * further down follows art. 35/3. In no recorded chain, Flie cannot tell, so it shows both.
   */
  private lines(notice: WageNotice, places: readonly ChainCompany[]): string[] {
    const direct = places.length === 0 || places.some((place) => place.direct);
    const further = places.length === 0 || places.some((place) => !place.direct);
    const t = this.i18n.t.bind(this.i18n);
    const day = (date: string): string => this.i18n.formatLocalDate(date);
    const { earliest, latest, longestUntil } = liabilityPeriod(notice.receivedOn);
    const from = notice.liabilityFrom;
    const lines = [
      notice.reference === null
        ? t('wageNotices.received', { day: day(notice.receivedOn) })
        : t('wageNotices.receivedReference', {
            day: day(notice.receivedOn),
            reference: notice.reference,
          }),
    ];
    if (from !== null) lines.push(t('wageNotices.from', { day: day(from) }));
    if (further && (from === null || from < earliest))
      lines.push(t('wageNotices.starts', { earliest: day(earliest), latest: day(latest) }));
    if (notice.liabilityUntil !== null)
      lines.push(t('wageNotices.until', { day: day(notice.liabilityUntil) }));
    else if (further) lines.push(t('wageNotices.longest', { day: day(longestUntil) }));
    if (direct) lines.push(t('wageNotices.directRule'));
    const begins = from ?? earliest;
    lines.push(
      direct
        ? t('wageNotices.adviserDirect')
        : this.today() < begins
          ? t('wageNotices.adviserBefore', { day: day(begins) })
          : t('wageNotices.adviserNow'),
      t('wageNotices.demand'),
      notice.postedOn === null
        ? t('wageNotices.toPost')
        : t('wageNotices.posted', { day: day(notice.postedOn) }),
    );
    return lines;
  }

  protected fieldKey(name: FieldName): MessageKey {
    return `wageNotices.field.${name}`;
  }

  protected monthName(month: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${month}-01T00:00:00Z`));
  }

  protected set(name: FieldName, value: string): void {
    const number =
      name === 'companyName'
        ? this.known().find((one) => one.name === value && one.companyNumber !== null)
            ?.companyNumber
        : undefined;
    this.values.update((values) => ({
      ...values,
      [name]: value,
      // A chosen company brings its number along.
      ...(number == null ? {} : { companyNumber: formatCompanyNumber(number) }),
    }));
  }

  protected start(notice: WageNotice | null): void {
    this.notice.set(null);
    this.values.set(
      notice === null
        ? {}
        : Object.fromEntries(FIELDS.map(({ name }) => [name, notice[name] ?? ''])),
    );
    this.editing.set({ notice });
    afterPaint(() => this.find('form input')?.focus());
  }

  protected async save(notice: WageNotice | null): Promise<void> {
    const values = this.values();
    const saved = await this.run(async () => {
      await this.api.send('PUT', `/wage-notices/${notice?.id ?? crypto.randomUUID()}`, {
        version: notice?.version ?? 0,
        ...Object.fromEntries(
          FIELDS.map(({ name }) => [name, (values[name] ?? '').trim() || null]),
        ),
      });
      return this.i18n.t('publicContract.saved');
    });
    if (saved) this.editing.set(null);
  }

  protected async remove(notice: WageNotice): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/wage-notices/${notice.id}`);
      return this.i18n.t('wageNotices.removed');
    });
  }

  protected async showHours(noticeId: string, employerId: string, month: string): Promise<void> {
    const asked = ++this.asked;
    this.hours.set(null);
    if (month === '') return;
    try {
      const { hours } = await this.api.get<{ hours: HourLine[] }>(
        `/wage-notices/hours?employerId=${employerId}&month=${month}`,
      );
      if (asked === this.asked) this.hours.set({ noticeId, lines: hours });
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<boolean> {
    const restore = holdFocus(() => this.find('.notice'));
    this.busy.set(true);
    let done = false;
    try {
      this.notice.set({ text: await action(), error: false });
      done = true;
    } catch (error: unknown) {
      this.fail(error);
    }
    // After a refusal too: another administrator may have changed it.
    await this.load();
    this.busy.set(false);
    restore();
    return done;
  }

  private find(selector: string): HTMLElement | null {
    return this.host.nativeElement.querySelector<HTMLElement>(selector);
  }

  private async load(): Promise<void> {
    try {
      const answer = await this.api.get<WageNoticeAnswer>('/wage-notices');
      this.today.set(localToday(this.company.timeZone()));
      this.answer.set(answer);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError)
      key =
        error.reason === 'company-number'
          ? 'chain.refused.company-number'
          : error.reason === 'order'
            ? 'wageNotices.badOrder'
            : error.reason === 'future'
              ? 'chain.refused.future'
              : error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
