import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  ViewEncapsulation,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { PublicHoliday } from '../shared/belgian-holidays';
import { afterPaint, holdFocus } from '../shared/focus';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import type { WorkRulesHours } from '../shared/work-rules';
import type { Arrangement } from '../shared/working-time';
import {
  localNow,
  noticeState,
  regimeSuggestions,
  REGIME,
  siteDays,
  type NoticeDay,
  type NoticeState,
  type PlanCalendar,
  type SiteDay,
  type WeekendDayKind,
  type WeekendNotice,
  type WeekendShift,
} from '../shared/weekend-work';
import { dayTitle, stateText } from './weekend-work-text';

/** Days of the plan shown: the last two weeks and the next four. */
const DAYS_BACK = 14;
const DAYS_AHEAD = 28;
/** Letters read further back, for the address used last and the count of the year. */
const LETTERS_BACK = 366;
const MAX_TEXT = 300;

const GROUNDS = ['saturday-hours', 'more-work', 'urgent', 'sunday', 'holiday'] as const;
type Ground = (typeof GROUNDS)[number];
const GROUNDS_FOR: Readonly<Record<WeekendDayKind, readonly Ground[]>> = {
  saturday: ['saturday-hours', 'more-work', 'urgent'],
  sunday: ['sunday'],
  'public-holiday': ['holiday'],
};

/** What the letter on the page says, recorded or about to be. */
interface Letter {
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly notifiedOn: string;
  readonly notifiedTo: string;
  readonly ground: string;
  readonly days: readonly NoticeDay[];
}

interface Line {
  readonly key: string;
  readonly day: SiteDay;
  readonly state: NoticeState;
}

/**
 * Weekend and public-holiday work and its letter to the social inspector (BC22, ADR 0044
 * amendment of 23 December 2026), for administrators. The planned days without a regime in the
 * work rules show when the letter is due; one tap records and prints a letter filled in from the
 * plan, with the address and ground used last. Flie sends nothing and refuses no shift.
 */
@Component({
  selector: 'flie-weekend-work',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .weekend-letter {
      display: grid;
      gap: 0.75rem;
      margin: 0.75rem 0;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow-wrap: anywhere;
    }
    .weekend-letter p,
    .weekend-letter h3 {
      margin: 0;
    }
    .weekend-letter .address {
      white-space: pre-line;
    }
    .weekend-letter .sign {
      margin-top: 2rem;
    }
    @media print {
      body.printing-notice * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-notice:has(.weekend-letter)
        :not(:has(.weekend-letter), .weekend-letter, .weekend-letter *) {
        display: none;
      }
      body.printing-notice .weekend-letter,
      body.printing-notice .weekend-letter * {
        visibility: visible;
      }
      body.printing-notice .weekend-letter {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/plan">← {{ i18n.t('catchUp.back') }}</a>
        </p>
        <h1>{{ i18n.t('weekendWork.title') }}</h1>
        <p class="muted">{{ i18n.t('weekendWork.intro') }}</p>
      </header>
      @if (message(); as message) {
        <p
          id="weekend-message"
          tabindex="-1"
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @for (suggestion of suggestions(); track suggestion.kind) {
        <p class="notice" data-regime-suggestion>
          {{
            i18n.t('weekendWork.suggestion', {
              n: suggestion.letters,
              kind: kindName(suggestion.kind),
            })
          }}
        </p>
      }
      @if (loaded()) {
        <ul class="rows">
          @for (line of lines(); track line.key) {
            <li class="row" [attr.data-notice]="line.state.state">
              <div class="row-main">
                <span class="row-title">{{ title(line.day) }}</span>
                <span class="row-meta">{{ planned(line.day) }}</span>
                <span class="row-meta">{{ text(line.state) }}</span>
                @if (changed(line.state)) {
                  <span class="row-meta">{{ i18n.t('weekendWork.changed') }}</span>
                }
                <div class="row-actions">
                  @if (line.state.state === 'notified') {
                    <button
                      type="button"
                      class="btn btn-secondary btn-small"
                      [attr.aria-label]="i18n.t('weekendWork.printAgain') + ': ' + title(line.day)"
                      (click)="printAgain(line)"
                    >
                      {{ i18n.t('weekendWork.printAgain') }}
                    </button>
                    @if (changed(line.state)) {
                      <button
                        type="button"
                        class="btn btn-secondary btn-small"
                        [attr.aria-label]="i18n.t('weekendWork.write') + ': ' + title(line.day)"
                        (click)="write(line)"
                      >
                        {{ i18n.t('weekendWork.write') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary btn-small"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('weekendWork.remove') + ': ' + title(line.day)"
                      (click)="remove(line)"
                    >
                      {{ i18n.t('weekendWork.remove') }}
                    </button>
                  } @else if (line.state.state !== 'covered') {
                    <button
                      type="button"
                      class="btn btn-primary btn-small"
                      [attr.aria-label]="i18n.t('weekendWork.write') + ': ' + title(line.day)"
                      (click)="write(line)"
                    >
                      {{ i18n.t('weekendWork.write') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary btn-small"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('weekendWork.inRules') + ': ' + title(line.day)"
                      (click)="markInRules(line.day)"
                    >
                      {{ i18n.t('weekendWork.inRules') }}
                    </button>
                  }
                </div>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('weekendWork.none') }}</li>
          }
        </ul>
      }
      @if (letter(); as letter) {
        <section class="card" aria-labelledby="weekend-letter-heading">
          <h2 id="weekend-letter-heading" tabindex="-1">{{ i18n.t('weekendWork.letter') }}</h2>
          @if (!recorded()) {
            <form class="form" (submit)="$event.preventDefault(); record()">
              <div class="field">
                <label class="field-label" for="weekend-to">{{ i18n.t('weekendWork.to') }}</label>
                <textarea
                  id="weekend-to"
                  rows="4"
                  required
                  [attr.maxlength]="MAX_TEXT"
                  aria-describedby="weekend-to-hint"
                  [value]="letter.notifiedTo"
                  (input)="change({ notifiedTo: $any($event.target).value })"
                ></textarea>
                <span id="weekend-to-hint" class="muted small">{{
                  i18n.t('weekendWork.toHint')
                }}</span>
              </div>
              <div class="field">
                <label class="field-label" for="weekend-ground">{{
                  i18n.t('weekendWork.ground')
                }}</label>
                <textarea
                  id="weekend-ground"
                  rows="3"
                  required
                  [attr.maxlength]="MAX_TEXT"
                  aria-describedby="weekend-ground-hint"
                  [value]="letter.ground"
                  (input)="change({ ground: $any($event.target).value })"
                ></textarea>
                <span id="weekend-ground-hint" class="muted small">{{
                  i18n.t('weekendWork.groundHint')
                }}</span>
                @for (ground of grounds(); track ground) {
                  <button
                    type="button"
                    class="btn btn-secondary btn-small"
                    (click)="change({ ground })"
                  >
                    {{ ground }}
                  </button>
                }
              </div>
              <div class="field">
                <label class="field-label" for="weekend-on">{{ i18n.t('weekendWork.on') }}</label>
                <input
                  id="weekend-on"
                  type="date"
                  required
                  [max]="today()"
                  [value]="letter.notifiedOn"
                  (input)="change({ notifiedOn: $any($event.target).value })"
                />
              </div>
              @if (i18n.language() === 'en') {
                <p class="small">{{ i18n.t('weekendWork.language') }}</p>
              }
              <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
                {{ i18n.t('weekendWork.record') }}
              </button>
              <p class="muted small">{{ i18n.t('weekendWork.recordHint') }}</p>
            </form>
          }
          <article class="weekend-letter" [attr.aria-label]="i18n.t('weekendWork.letter')">
            <p>
              <strong>{{ company.name() }}</strong>
            </p>
            <p class="address">{{ letter.notifiedTo }}</p>
            <p>{{ letter.notifiedOn === '' ? '' : longDate(letter.notifiedOn) }}</p>
            <h3>{{ i18n.t('weekendWork.subject') }}</h3>
            <p>{{ i18n.t('weekendWork.body') }}</p>
            <p>{{ siteAddress(letter) }}</p>
            <ul>
              @for (day of letter.days; track day.date) {
                <li>
                  {{
                    i18n.t('weekendWork.letterDay', {
                      date: longDate(day.date),
                      from: day.startsAt,
                      to: day.endsAt,
                      n: day.crew,
                    })
                  }}
                </li>
              }
            </ul>
            <p>{{ i18n.t('weekendWork.letterGround', { ground: letter.ground }) }}</p>
            <p class="sign">{{ i18n.t('weekendWork.sign') }}</p>
          </article>
        </section>
      }
      <p class="small">
        <a routerLink="/settings/working-time">{{ i18n.t('workingTime.arrangementsLink') }}</a>
      </p>
      <p class="muted small">{{ i18n.t('weekendWork.source') }}</p>
    </div>
  `,
})
export class WeekendWorkPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly MAX_TEXT = MAX_TEXT;

  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly loaded = signal(false);
  private readonly plan = signal<(PlanCalendar & { shifts: WeekendShift[] }) | null>(null);
  private readonly sites = signal<ReadonlyMap<string, Worksite>>(new Map());
  private readonly notices = signal<WeekendNotice[]>([]);
  private readonly arrangements = signal<Arrangement[]>([]);
  private readonly workRules = signal<WorkRulesHours[]>([]);
  protected readonly letter = signal<Letter | null>(null);
  /** Whether the letter shown is one already recorded, only printed again. */
  protected readonly recorded = signal(false);
  /** The id of the letter being written, kept when a send fails so it is stored once. */
  private letterId = '';

  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly lines = computed<Line[]>(() => {
    const plan = this.plan();
    if (plan === null) return [];
    const input = {
      notices: this.notices(),
      arrangements: this.arrangements(),
      workRules: this.workRules(),
      now: localNow(this.company.timeZone()),
    };
    return siteDays(
      plan.shifts,
      plan,
      (holiday: PublicHoliday) => this.i18n.t(`calendar.holiday.${holiday}`),
      (id) => this.sites().get(id)?.region ?? null,
    ).map((day) => ({
      key: `${day.date} ${day.worksiteId}`,
      day,
      state: noticeState(day, input),
    }));
  });

  protected readonly suggestions = computed(() =>
    regimeSuggestions(this.notices(), this.arrangements(), this.today()),
  );

  /** Example grounds for the kinds of day in the letter; the office picks or types its own. */
  protected readonly grounds = computed(() => {
    const kinds = new Set((this.letter()?.days ?? []).map((day) => day.kind));
    return GROUNDS.filter((ground) =>
      [...kinds].some((kind) => GROUNDS_FOR[kind].includes(ground)),
    ).map((ground) => this.i18n.t(`weekendWork.ground.${ground}`));
  });

  protected readonly complete = computed(() => {
    const letter = this.letter();
    return (
      letter !== null &&
      letter.notifiedTo.trim() !== '' &&
      letter.ground.trim() !== '' &&
      letter.notifiedOn !== '' &&
      letter.notifiedOn <= this.today()
    );
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    const today = this.today();
    const to = shiftDays(today, DAYS_AHEAD);
    try {
      const [plan, { worksites }, { notices }, { arrangements }, { workRules }] = await Promise.all(
        [
          this.api.get<PlanCalendar & { shifts: WeekendShift[] }>(
            `/plan?from=${shiftDays(today, -DAYS_BACK)}&to=${to}`,
          ),
          this.api.get<{ worksites: Worksite[] }>('/worksites'),
          this.api.get<{ notices: WeekendNotice[] }>(
            `/working-time/weekend-notices?from=${shiftDays(today, -LETTERS_BACK)}&to=${to}`,
          ),
          this.api.get<{ arrangements: Arrangement[] }>('/working-time/arrangements'),
          this.api.get<{ workRules: WorkRulesHours[] }>('/working-time/work-rules'),
        ],
      );
      this.plan.set(plan);
      this.sites.set(new Map(worksites.map((site) => [site.id, site])));
      this.notices.set(notices);
      this.arrangements.set(arrangements);
      this.workRules.set(workRules);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected title(day: SiteDay): string {
    return dayTitle(this.i18n, day);
  }

  protected planned(day: SiteDay): string {
    return this.i18n.t('weekendWork.planned', {
      n: day.crew,
      from: day.startsAt,
      to: day.endsAt,
    });
  }

  protected text(state: NoticeState): string {
    return stateText(this.i18n, state);
  }

  protected changed(state: NoticeState): boolean {
    return state.state === 'notified' && state.changed;
  }

  protected kindName(kind: WeekendDayKind): string {
    return this.i18n.t(`weekendWork.kind.${kind}`);
  }

  protected longDate(date: string): string {
    return this.i18n.formatDate(`${date}T12:00:00Z`, 'UTC');
  }

  protected siteAddress(letter: Letter): string {
    const address = this.sites().get(letter.worksiteId)?.address ?? '';
    return address === '' ? letter.siteLabel : `${letter.siteLabel}, ${address}`;
  }

  protected change(fields: Partial<Letter>): void {
    this.letter.update((letter) => (letter === null ? null : { ...letter, ...fields }));
  }

  /** Fills in a letter for this day and the site's other open days of the same week. */
  protected write(line: Line): void {
    const { worksiteId, siteLabel, date, kind } = line.day;
    const days = this.lines()
      .filter(
        (other) =>
          other.key === line.key ||
          (other.day.worksiteId === worksiteId &&
            mondayOf(other.day.date) === mondayOf(date) &&
            other.state.state !== 'covered' &&
            other.state.state !== 'notified'),
      )
      .map(({ day }) => ({
        date: day.date,
        kind: day.kind,
        startsAt: day.startsAt,
        endsAt: day.endsAt,
        crew: day.crew,
      }));
    // The letters come latest first: the same site's address, or the one used last.
    const letters = this.notices();
    const last = letters.find((notice) => notice.worksiteId === worksiteId) ?? letters[0];
    const same = letters.find((notice) => notice.days.some((day) => day.kind === kind));
    this.letterId = crypto.randomUUID();
    this.recorded.set(false);
    this.letter.set({
      worksiteId,
      siteLabel,
      notifiedOn: this.today(),
      notifiedTo: last?.notifiedTo ?? '',
      ground: same?.ground ?? '',
      days,
    });
    afterPaint(() => document.getElementById('weekend-letter-heading')?.focus());
  }

  /** Records the letter as given, then prints it. */
  protected async record(): Promise<void> {
    const letter = this.letter();
    if (letter === null || !this.complete()) return;
    await this.run(async () => {
      const notice = await this.api.send<WeekendNotice>('POST', '/working-time/weekend-notices', {
        id: this.letterId,
        worksiteId: letter.worksiteId,
        notifiedOn: letter.notifiedOn,
        notifiedTo: letter.notifiedTo.trim(),
        ground: letter.ground.trim(),
        days: letter.days,
      });
      this.show(notice);
      return this.i18n.t('weekendWork.recorded', {
        date: this.i18n.formatLocalDate(notice.notifiedOn),
      });
    });
  }

  protected printAgain(line: Line): void {
    if (line.state.state === 'notified') this.show(line.state.notice);
  }

  private show(notice: WeekendNotice): void {
    this.recorded.set(true);
    this.letter.set(notice);
    afterPaint(() => {
      this.print();
    });
  }

  protected async remove(line: Line): Promise<void> {
    if (line.state.state !== 'notified') return;
    const { id } = line.state.notice;
    await this.run(async () => {
      await this.api.send('DELETE', `/working-time/weekend-notices/${id}`);
      this.letter.set(null);
      return this.i18n.t('weekendWork.removed');
    });
  }

  /** Records that the work rules provide for this kind of day, from this day on. */
  protected async markInRules(day: SiteDay): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', '/working-time/arrangements', {
        id: crypto.randomUUID(),
        kind: REGIME[day.kind],
        workerId: null,
        startsOn: day.date,
        endsOn: null,
        weeklyMinutes: null,
        reference: null,
      });
      return this.i18n.t('weekendWork.inRulesSaved', { kind: this.kindName(day.kind) });
    });
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('weekend-message'));
    this.busy.set(true);
    try {
      this.message.set({ text: await action(), error: false });
      await this.load();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }

  /** Shows only the letter while the browser's print dialog is open. */
  private print(): void {
    document.body.classList.add('printing-notice');
    const done = (): void => {
      document.body.classList.remove('printing-notice');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
