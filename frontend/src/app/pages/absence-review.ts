import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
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
import { holdFocus } from '../shared/focus';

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
    </section>
  `,
})
export class AbsenceReview implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** Approving or cancelling changes the plan's absences. */
  readonly changed = output();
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
      const { requests } = await this.api.get<{ requests: AbsenceRequest[] }>('/absence-requests');
      this.requests.set(requests);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected planned(request: AbsenceRequest): ShiftConflict[] {
    return (request.conflicts ?? []).filter((conflict) => conflict.kind === 'planned');
  }

  protected published(request: AbsenceRequest): ShiftConflict[] {
    return (request.conflicts ?? []).filter((conflict) => conflict.kind === 'published');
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
    const restore = holdFocus(() => document.getElementById('review-notice'));
    this.busy.set(true);
    try {
      await this.api.send('POST', `/absence-requests/${request.id}/actions`, {
        action,
        mutationId: crypto.randomUUID(),
        version: request.version,
        ...(reason === undefined ? {} : { reason }),
        ...(removeShifts.length > 0 ? { removeShifts } : {}),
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
