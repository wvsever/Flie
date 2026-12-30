import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import {
  DECISION_REASONS,
  requestDates,
  requestDetail,
  type AbsenceCategory,
  type AbsenceRequest,
  type DecisionReason,
  type ShiftConflict,
} from '../shared/absences';
import type { CalendarEntry, DayOff } from '../shared/calendar';
import { CompanyProfile } from '../company/company.service';
import { holdFocus } from '../shared/focus';
import {
  continuityNote,
  namedDaysOfRequest,
  readingRanges,
  yearEndNear,
} from '../shared/holiday-days';
import { localToday } from '../shared/today';
import { eatsClosure } from './closure-rules';
import type { LeaveYear } from './leave-rules';

type Decision = 'approve' | 'refuse' | 'cancel';

const DONE: Readonly<Record<Decision, MessageKey>> = {
  approve: 'absenceReview.approved',
  refuse: 'absenceReview.refused',
  cancel: 'absenceReview.cancelledDone',
};

/**
 * Administrators answer time-off requests (E2, ADR 0024). A request that overlaps planned shifts
 * lists them, and approving it removes them in the same server step (amendment of 4 December
 * 2026); an administrator who wants to keep a shift moves it on the plan first.
 */
@Component({
  selector: 'flie-absence-review',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .card {
      container-type: inline-size;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
    }
    .request {
      display: grid;
      gap: 0.5rem;
      padding: 0.75rem 0;
      border-top: 1px solid var(--border);
    }
    .request:first-child {
      border-top: 0;
    }
    .request ul {
      margin: 0;
      padding-left: 1.25rem;
    }
    .decide {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: flex-end;
    }
    .decide .field {
      margin: 0;
      flex: 1 1 12rem;
      min-width: 0;
    }
    .decide select {
      width: 100%;
    }
    /* A wide card: who and when on the left, the decision beside it on the same line. */
    @container (min-width: 44rem) {
      .request {
        grid-template-columns: minmax(0, 1fr) minmax(24rem, 32rem);
        align-items: end;
        column-gap: 1.5rem;
      }
      .request > :not(.row-main, .decide) {
        grid-column: 1 / -1;
      }
      .request > .row-main {
        align-self: center;
      }
      .request > .decide {
        grid-column: 2;
        grid-row: 1;
      }
    }
  `,
  template: `
    <section class="card" aria-labelledby="review-heading">
      <h2 id="review-heading">{{ i18n.t('absenceReview.title') }}</h2>
      @if (notice(); as notice) {
        <p
          id="review-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }

      <h3 class="small">{{ i18n.t('absenceReview.pending') }}</h3>
      <ul class="rows">
        @for (request of pending(); track request.id) {
          <li class="request">
            <div class="row-main">
              <span class="row-title">{{ request.workerName }}</span>
              <span class="row-meta">
                {{ category(request.category) }} · {{ dates(request) }} · {{ detail(request) }}
              </span>
            </div>
            @if (namedText(request); as named) {
              <p class="notice">{{ i18n.t('absenceReview.namedDays', { days: named }) }}</p>
            }
            @if (closureShort()[request.id]; as days) {
              <!-- ADR 0239: a quiet line from the typed leave figures; it holds nothing back. -->
              <p class="small" data-closure>{{ i18n.t('absenceReview.closure', { days }) }}</p>
            }
            @if (planned(request).length > 0) {
              <div class="notice">
                <p>{{ i18n.t('absenceReview.conflicts') }}</p>
                <ul>
                  @for (conflict of planned(request); track conflict.shiftId) {
                    <li>
                      {{ i18n.formatLocalDate(conflict.date) }} {{ conflict.startsAt }}–{{
                        conflict.endsAt
                      }}
                      · {{ conflict.worksiteLabel }}
                    </li>
                  }
                </ul>
              </div>
            }
            @if (published(request).length > 0) {
              <p class="notice">{{ i18n.t('absenceReview.published') }}</p>
            }
            @if (request.category === 'unpaid-leave') {
              <!-- ADR 0024 update of 6 December 2026: wording only; Flie does not know who works part-time. -->
              <p class="muted small">{{ i18n.t('absenceReview.partTimeHint') }}</p>
            }
            @if (request.category === 'compensatory-rest') {
              <!-- ADR 0024 amendment of 5 December 2026: the payroll kind, chosen at approval. -->
              <label class="check small">
                <input
                  type="checkbox"
                  [checked]="catchUp()[request.id] === true"
                  (change)="markCatchUp(request.id, $any($event.target).checked)"
                />
                {{ i18n.t('absenceReview.constructionCatchUp') }}
              </label>
            }
            <div class="decide">
              <div class="field">
                <label class="field-label" [attr.for]="'review-reason-' + request.id">{{
                  i18n.t('absenceReview.refuseReason')
                }}</label>
                <select
                  [id]="'review-reason-' + request.id"
                  (change)="choose(request.id, $any($event.target).value)"
                >
                  <option value="" [selected]="!reasons()[request.id]">
                    {{ i18n.t('absenceReview.noReason') }}
                  </option>
                  @for (reason of decisionReasons; track reason) {
                    <option [value]="reason" [selected]="reasons()[request.id] === reason">
                      {{ reasonLabel(reason) }}
                    </option>
                  }
                </select>
              </div>
              <button
                type="button"
                class="btn btn-primary"
                [disabled]="busy()"
                [attr.aria-label]="
                  i18n.t(
                    planned(request).length > 0
                      ? 'absenceReview.approveRemoveFor'
                      : 'absenceReview.approveFor',
                    { name: request.workerName }
                  )
                "
                (click)="decide(request, 'approve')"
              >
                {{
                  i18n.t(
                    planned(request).length > 0
                      ? 'absenceReview.approveRemove'
                      : 'absenceReview.approve'
                  )
                }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="i18n.t('absenceReview.refuseFor', { name: request.workerName })"
                (click)="decide(request, 'refuse')"
              >
                {{ i18n.t('absenceReview.refuse') }}
              </button>
            </div>
          </li>
        } @empty {
          <li class="muted small">{{ i18n.t('absenceReview.none') }}</li>
        }
      </ul>

      @if (approved().length > 0) {
        <h3 class="small">{{ i18n.t('absenceReview.approvedUpcoming') }}</h3>
        <ul class="rows">
          @for (request of approved(); track request.id) {
            <li class="request">
              <div class="row-main">
                <span class="row-title">{{ request.workerName }}</span>
                <span class="row-meta">
                  {{ category(request.category) }} · {{ dates(request) }} · {{ detail(request) }}
                </span>
              </div>
              @if (namedText(request); as named) {
                <p class="notice">{{ i18n.t('absenceReview.namedDays', { days: named }) }}</p>
              }
              <div class="decide">
                <div class="field">
                  <label class="field-label" [attr.for]="'review-reason-' + request.id">{{
                    i18n.t('absenceReview.cancelReason')
                  }}</label>
                  <select
                    [id]="'review-reason-' + request.id"
                    (change)="choose(request.id, $any($event.target).value)"
                  >
                    <option value="" [selected]="!reasons()[request.id]" disabled>—</option>
                    @for (reason of decisionReasons; track reason) {
                      <option [value]="reason" [selected]="reasons()[request.id] === reason">
                        {{ reasonLabel(reason) }}
                      </option>
                    }
                  </select>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy() || !reasons()[request.id]"
                  [attr.aria-label]="
                    i18n.t('absenceReview.cancelFor', { name: request.workerName })
                  "
                  (click)="decide(request, 'cancel')"
                >
                  {{ i18n.t('absenceReview.cancel') }}
                </button>
              </div>
            </li>
          }
        </ul>
      }

      @if (holidayYear(); as year) {
        <!-- Advice only (ADR 0024, amendment of 5 December 2026): "Flie sees no…", never "has none". -->
        <h3 class="small" id="review-row-heading">
          {{ i18n.t('absenceReview.rowTitle', { year }) }}
        </h3>
        @if (continuity().noWeek.length > 0) {
          <p class="notice">
            {{ i18n.t('absenceReview.noWeek', { year, names: continuity().noWeek.join(', ') }) }}
          </p>
        }
        @if (continuity().noSummer.length > 0) {
          <p class="notice">
            {{
              i18n.t('absenceReview.noSummer', { year, names: continuity().noSummer.join(', ') })
            }}
          </p>
        }
        @if (continuity().noWeek.length === 0 && continuity().noSummer.length === 0) {
          <p class="small">{{ i18n.t('absenceReview.rowAll', { year }) }}</p>
        }
        <p class="muted small">{{ i18n.t('absenceReview.rowHint') }}</p>
        @if (yearEnd()) {
          <p class="notice">{{ i18n.t('absenceReview.yearEnd') }}</p>
        }
      }
    </section>
  `,
})
export class AbsenceReview implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly today = localToday(inject(CompanyProfile).timeZone());
  /** Approving or cancelling changes the plan's absences. */
  readonly changed = output();
  /** The active workers the plan lists; the continuous-holiday note covers them. */
  readonly workers = input<readonly { readonly id: string; readonly displayName: string }[]>([]);
  /** The year the server counted today in, and its approved holidays, past ones included. */
  protected readonly holidayYear = signal<number | null>(null);
  private readonly holidays = signal<readonly AbsenceRequest[]>([]);
  /** The company calendar from the year's start to the last day of a listed request. */
  private readonly daysOff = signal<readonly DayOff[]>([]);
  /** Days of a coming closure a pending holiday would leave uncovered, per request (BC109). */
  protected readonly closureShort = signal<Readonly<Record<string, string>>>({});
  protected readonly continuity = computed(() => {
    const year = this.holidayYear();
    return year === null
      ? { noWeek: [], noSummer: [] }
      : continuityNote(year, this.workers(), this.holidays(), this.daysOff());
  });
  protected readonly yearEnd = computed(() => yearEndNear(this.today));
  protected readonly decisionReasons = DECISION_REASONS;
  protected readonly requests = signal<AbsenceRequest[]>([]);
  protected readonly pending = computed(() =>
    this.requests().filter((request) => request.state === 'pending'),
  );
  protected readonly approved = computed(() =>
    this.requests().filter((request) => request.state === 'approved'),
  );
  protected readonly reasons = signal<Readonly<Record<string, DecisionReason | undefined>>>({});
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const { requests, holidayYear, holidays } = await this.api.get<{
        requests: AbsenceRequest[];
        holidayYear?: number;
        holidays?: AbsenceRequest[];
      }>('/absence-requests');
      this.requests.set(requests);
      this.holidays.set(holidays ?? []);
      this.holidayYear.set(holidayYear ?? null);
      await this.loadCalendar(holidayYear ?? Number(this.today.slice(0, 4)), requests);
      await this.loadClosures(requests);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  /**
   * The company calendar from 1 January of the year to the last day of a listed request, in reads
   * of a year and a bit, for the notes only. A calendar that cannot be read leaves the notes out
   * rather than show a row Flie cannot count.
   */
  private async loadCalendar(year: number, requests: readonly AbsenceRequest[]): Promise<void> {
    const end = requests.reduce(
      (last, r) => (r.lastDate > last ? r.lastDate : last),
      `${year}-12-31`,
    );
    try {
      const reads = await Promise.all(
        readingRanges(`${year}-01-01`, end).map((range) =>
          this.api.get<{ entries: CalendarEntry[] }>(`/calendar?from=${range.from}&to=${range.to}`),
        ),
      );
      const byId = new Map(reads.flatMap((read) => read.entries).map((e) => [e.id, e]));
      this.daysOff.set([...byId.values()]);
    } catch {
      this.daysOff.set([]);
      this.holidayYear.set(null);
    }
  }

  /**
   * Which pending holidays would use days a coming closure needs. Read only when one waits, and
   * left out when a list cannot be read or the company keeps no leave figures.
   */
  private async loadClosures(requests: readonly AbsenceRequest[]): Promise<void> {
    const waiting = requests.filter((r) => r.state === 'pending' && r.category === 'holiday');
    const years = new Set(waiting.flatMap((r) => r.days.map(({ date }) => date.slice(0, 4))));
    const short = new Map<string, number>();
    try {
      for (const year of years) {
        const read = await this.api.get<LeaveYear>(`/leave-allowances?year=${year}`);
        if (!read.enabled) break;
        const { entries } = await this.api.get<{ entries: CalendarEntry[] }>(
          `/calendar?from=${year}-01-01&to=${year}-12-31`,
        );
        for (const request of waiting)
          short.set(
            request.id,
            (short.get(request.id) ?? 0) + eatsClosure(read, entries, request, this.today),
          );
      }
    } catch {
      short.clear();
    }
    const format = new Intl.NumberFormat(this.i18n.locale());
    this.closureShort.set(
      Object.fromEntries(
        [...short]
          .filter(([, halves]) => halves > 0)
          .map(([id, halves]) => [id, format.format(halves / 2)]),
      ),
    );
  }

  /** The public holidays and collective rest days inside a holiday request, or null. */
  protected namedText(request: AbsenceRequest): string | null {
    const named = namedDaysOfRequest(request, this.daysOff());
    return named.length === 0
      ? null
      : named
          .map((day) =>
            this.i18n.t(`absence.namedDay.${day.kind}`, {
              date: this.i18n.formatLocalDate(day.date),
              name: day.name,
            }),
          )
          .join('; ');
  }

  protected planned(request: AbsenceRequest): ShiftConflict[] {
    return (request.conflicts ?? []).filter((conflict) => conflict.kind === 'planned');
  }

  protected published(request: AbsenceRequest): ShiftConflict[] {
    return (request.conflicts ?? []).filter((conflict) => conflict.kind === 'published');
  }

  /** Compensatory-rest requests the administrator marks as construction catch-up rest. */
  protected readonly catchUp = signal<Readonly<Record<string, boolean>>>({});

  protected markCatchUp(id: string, checked: boolean): void {
    this.catchUp.set({ ...this.catchUp(), [id]: checked });
  }

  protected choose(id: string, value: string): void {
    const reason = DECISION_REASONS.find((known) => known === value);
    this.reasons.set({ ...this.reasons(), [id]: reason });
  }

  protected category(value: AbsenceCategory): string {
    return this.i18n.t(`absence.category.${value}`);
  }

  protected reasonLabel(value: DecisionReason): string {
    return this.i18n.t(`absence.reason.${value}`);
  }

  protected dates(request: AbsenceRequest): string {
    return requestDates(this.i18n, request);
  }

  protected detail(request: AbsenceRequest): string {
    return requestDetail(this.i18n, request);
  }

  protected async decide(request: AbsenceRequest, action: Decision): Promise<void> {
    const reason = action === 'approve' ? undefined : this.reasons()[request.id];
    // Approving removes the draft shifts the administrator saw listed, in the same server step.
    const removeShifts =
      action === 'approve' ? this.planned(request).map((conflict) => conflict.shiftId) : [];
    const constructionCatchUp =
      action === 'approve' &&
      request.category === 'compensatory-rest' &&
      this.catchUp()[request.id] === true;
    const restore = holdFocus(() => document.getElementById('review-notice'));
    this.busy.set(true);
    try {
      await this.api.send('POST', `/absence-requests/${request.id}/actions`, {
        action,
        mutationId: crypto.randomUUID(),
        version: request.version,
        ...(reason === undefined ? {} : { reason }),
        ...(removeShifts.length > 0 ? { removeShifts } : {}),
        ...(constructionCatchUp ? { constructionCatchUp } : {}),
      });
      this.notice.set({
        text: this.i18n.t(removeShifts.length > 0 ? 'absenceReview.approvedRemoved' : DONE[action]),
        error: false,
      });
      if (action !== 'refuse') this.changed.emit();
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
