import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Worker, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { localToday, mondayOf, shiftDays } from '../shared/today';

interface PlanShift {
  readonly id: string;
  readonly workerId: string;
  readonly workerName: string;
  readonly worksiteLabel: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly note: string;
}
interface PlanAbsence {
  readonly id: string;
  readonly workerName: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly reason: string;
}
interface Plan {
  readonly shifts: PlanShift[];
  readonly absences: PlanAbsence[];
  readonly latestRevision: { readonly number: number; readonly publishedAt: string } | null;
  readonly unpublished: boolean;
}

/** Administrators plan shifts per worker and site, then publish a revision workers see. */
@Component({
  selector: 'flie-plan',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .week-nav {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      flex-wrap: wrap;
    }
    .day h3 {
      margin: 1rem 0 0.25rem;
      font-size: 1rem;
    }
    .publish {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
    }
  `,
  template: `
    <div class="page page-split">
      <header class="page-header">
        <h1>{{ i18n.t('plan.title') }}</h1>
        <p class="muted">{{ i18n.t('plan.intro') }}</p>
      </header>

      @if (notice(); as notice) {
        @if (notice.at === 'top') {
          <p
            id="plan-notice-top"
            tabindex="-1"
            class="notice"
            [class.notice-error]="notice.error"
            [attr.role]="notice.error ? 'alert' : 'status'"
          >
            {{ notice.text }}
          </p>
        }
      }

      <div class="col col-main">
        <section class="card" aria-labelledby="publish-heading">
          <h2 id="publish-heading">{{ i18n.t('plan.publishTitle') }}</h2>
          <div class="publish">
            <p>
              @if (plan()?.latestRevision; as revision) {
                {{
                  i18n.t('plan.published', {
                    n: revision.number,
                    time: i18n.formatDate(revision.publishedAt, company.timeZone(), 'short'),
                  })
                }}
              } @else {
                {{ i18n.t('plan.neverPublished') }}
              }
              @if (plan()?.unpublished) {
                <span class="badge" data-status="pending">{{ i18n.t('plan.unpublished') }}</span>
              }
            </p>
            <button
              type="button"
              class="btn btn-primary"
              [disabled]="busy() || !plan()?.unpublished"
              (click)="publish()"
            >
              {{ i18n.t('plan.publish') }}
            </button>
          </div>
        </section>

        <section class="card" aria-labelledby="week-heading">
          <h2 id="week-heading">
            {{ i18n.t('plan.week', { date: i18n.formatLocalDate(week()) }) }}
          </h2>
          <div class="week-nav">
            <button type="button" class="btn btn-secondary" (click)="move(-7)">
              {{ i18n.t('plan.previous') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="move(7)">
              {{ i18n.t('plan.next') }}
            </button>
          </div>
          @for (day of days(); track day) {
            <div class="day">
              <h3>{{ i18n.formatDate(day + 'T12:00:00Z', 'UTC') }}</h3>
              <ul class="rows">
                @for (shift of shiftsOn(day); track shift.id) {
                  <li class="row">
                    <div class="row-main">
                      <span class="row-title">{{ shift.workerName }}</span>
                      <span class="row-meta"
                        >{{ shift.startsAt }}–{{ shift.endsAt }} · {{ shift.worksiteLabel }}</span
                      >
                    </div>
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        (click)="removeShift(shift.id)"
                        [attr.aria-label]="
                          i18n.t('plan.removeShift', {
                            name: shift.workerName,
                            time: shift.startsAt,
                          })
                        "
                      >
                        {{ i18n.t('plan.remove') }}
                      </button>
                    </div>
                  </li>
                }
                @for (absence of absencesOn(day); track absence.id) {
                  <li class="row">
                    <div class="row-main">
                      <span class="row-title">{{ absence.workerName }}</span>
                      <span class="row-meta">
                        <span class="badge" data-status="draft">{{ i18n.t('plan.absent') }}</span>
                        {{ absence.startsAt }}–{{ absence.endsAt }} {{ absence.reason }}
                      </span>
                    </div>
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        (click)="removeAbsence(absence.id)"
                        [attr.aria-label]="
                          i18n.t('plan.removeAbsence', {
                            name: absence.workerName,
                            time: absence.startsAt,
                          })
                        "
                      >
                        {{ i18n.t('plan.remove') }}
                      </button>
                    </div>
                  </li>
                }
                @if (shiftsOn(day).length === 0 && absencesOn(day).length === 0) {
                  <li class="muted small">{{ i18n.t('plan.nothing') }}</li>
                }
              </ul>
            </div>
          }
        </section>
      </div>

      <div class="col col-side col-sticky">
        <section class="card" aria-labelledby="add-heading">
          <h2 id="add-heading">{{ i18n.t('plan.add') }}</h2>
          <form class="form" (submit)="$event.preventDefault(); add()">
            <div class="field">
              <label class="field-label" for="plan-kind">{{ i18n.t('plan.kind') }}</label>
              <select id="plan-kind" (change)="kind.set($any($event.target).value)">
                <option value="shift" [selected]="kind() === 'shift'">
                  {{ i18n.t('plan.kindShift') }}
                </option>
                <option value="absence" [selected]="kind() === 'absence'">
                  {{ i18n.t('plan.kindAbsence') }}
                </option>
              </select>
            </div>
            <div class="field">
              <label class="field-label" for="plan-worker">{{ i18n.t('plan.worker') }}</label>
              <select id="plan-worker" required (change)="workerId.set($any($event.target).value)">
                <option value="" [selected]="workerId() === ''" disabled>—</option>
                @for (worker of workers(); track worker.id) {
                  <option [value]="worker.id" [selected]="worker.id === workerId()">
                    {{ worker.displayName }}
                  </option>
                }
              </select>
            </div>
            @if (kind() === 'shift') {
              <div class="field">
                <label class="field-label" for="plan-site">{{ i18n.t('plan.site') }}</label>
                <select id="plan-site" required (change)="siteId.set($any($event.target).value)">
                  <option value="" [selected]="siteId() === ''" disabled>—</option>
                  @for (site of sites(); track site.id) {
                    <option [value]="site.id" [selected]="site.id === siteId()">
                      {{ site.label }}
                    </option>
                  }
                </select>
              </div>
            }
            <div class="form-row">
              <div class="field">
                <label class="field-label" for="plan-date">{{ i18n.t('plan.date') }}</label>
                <input
                  id="plan-date"
                  type="date"
                  required
                  [value]="date()"
                  (input)="date.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="plan-start">{{ i18n.t('plan.from') }}</label>
                <input
                  id="plan-start"
                  type="time"
                  required
                  [value]="startsAt()"
                  (input)="startsAt.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="plan-end">{{ i18n.t('plan.until') }}</label>
                <input
                  id="plan-end"
                  type="time"
                  required
                  [value]="endsAt()"
                  (input)="endsAt.set($any($event.target).value)"
                />
              </div>
            </div>
            @if (kind() === 'absence') {
              <div class="field">
                <label class="field-label" for="plan-reason">{{ i18n.t('plan.reason') }}</label>
                <input
                  id="plan-reason"
                  maxlength="200"
                  [value]="reason()"
                  (input)="reason.set($any($event.target).value)"
                />
              </div>
            }
            <button type="submit" class="btn btn-primary" [disabled]="busy() || !canAdd()">
              {{ i18n.t('plan.addButton') }}
            </button>
          </form>
          <!-- Feedback where the person is looking: the form is at the bottom of a long page. -->
          @if (notice(); as notice) {
            @if (notice.at === 'form') {
              <p
                id="plan-notice-form"
                tabindex="-1"
                class="notice"
                [class.notice-error]="notice.error"
                [attr.role]="notice.error ? 'alert' : 'status'"
              >
                {{ notice.text }}
              </p>
            }
          }
        </section>
      </div>
    </div>
  `,
})
export class PlanPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly week = signal(mondayOf(localToday(this.company.timeZone())));
  protected readonly days = computed(() =>
    [0, 1, 2, 3, 4, 5, 6].map((n) => shiftDays(this.week(), n)),
  );
  protected readonly plan = signal<Plan | null>(null);
  protected readonly workers = signal<Worker[]>([]);
  protected readonly sites = signal<Worksite[]>([]);
  protected readonly notice = signal<{
    text: string;
    error: boolean;
    at: 'top' | 'form';
  } | null>(null);
  protected readonly busy = signal(false);
  protected readonly kind = signal<'shift' | 'absence'>('shift');
  protected readonly workerId = signal('');
  protected readonly siteId = signal('');
  protected readonly date = signal(localToday(this.company.timeZone()));
  protected readonly startsAt = signal('07:00');
  protected readonly endsAt = signal('15:30');
  protected readonly reason = signal('');
  protected readonly canAdd = computed(
    () =>
      this.workerId() !== '' &&
      this.date() !== '' &&
      this.startsAt() < this.endsAt() &&
      (this.kind() === 'absence' || this.siteId() !== ''),
  );

  ngOnInit(): void {
    void this.load();
    void this.api.get<{ workers: Worker[] }>('/workers').then(({ workers }) => {
      this.workers.set(workers.filter((worker) => worker.active));
    });
    void this.api.get<{ worksites: Worksite[] }>('/worksites').then(({ worksites }) => {
      this.sites.set(worksites.filter((site) => site.state === 'active'));
    });
  }

  protected shiftsOn(day: string): PlanShift[] {
    return (this.plan()?.shifts ?? []).filter((shift) => shift.date === day);
  }

  protected absencesOn(day: string): PlanAbsence[] {
    return (this.plan()?.absences ?? []).filter((absence) => absence.date === day);
  }

  protected move(days: number): void {
    this.week.set(shiftDays(this.week(), days));
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.plan.set(
        await this.api.get<Plan>(`/plan?from=${this.week()}&to=${shiftDays(this.week(), 6)}`),
      );
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async add(): Promise<void> {
    const shift = this.kind() === 'shift';
    await this.run(
      () =>
        this.api.send('POST', shift ? '/plan/shifts' : '/plan/absences', {
          id: crypto.randomUUID(),
          workerId: this.workerId(),
          date: this.date(),
          startsAt: this.startsAt(),
          endsAt: this.endsAt(),
          ...(shift ? { worksiteId: this.siteId() } : { reason: this.reason().trim() }),
        }),
      shift ? 'plan.shiftAdded' : 'plan.absenceAdded',
    );
  }

  protected async removeShift(id: string): Promise<void> {
    await this.run(() => this.api.send('DELETE', `/plan/shifts/${id}`), 'plan.removed');
  }

  protected async removeAbsence(id: string): Promise<void> {
    await this.run(() => this.api.send('DELETE', `/plan/absences/${id}`), 'plan.removed');
  }

  protected async publish(): Promise<void> {
    const basedOn = this.plan()?.latestRevision?.number ?? null;
    await this.run(
      () => this.api.send('POST', '/plan/publish', { mutationId: crypto.randomUUID(), basedOn }),
      'plan.publishedNow',
    );
  }

  private async run(
    action: () => Promise<unknown>,
    done: 'plan.shiftAdded' | 'plan.absenceAdded' | 'plan.removed' | 'plan.publishedNow',
  ): Promise<void> {
    const at = done === 'plan.shiftAdded' || done === 'plan.absenceAdded' ? 'form' : 'top';
    const restore = holdFocus(() => document.getElementById(`plan-notice-${at}`));
    this.busy.set(true);
    try {
      await action();
      this.notice.set({ text: this.i18n.t(done), error: false, at });
    } catch (error: unknown) {
      this.fail(error, at);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown, at: 'top' | 'form' = 'top'): void {
    this.notice.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
      at,
    });
  }
}
