import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worker } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { FormField, type FieldOption } from '../shared/form-field';
import type { PageRun } from '../shared/page-run';
import { visitAdvice, type MaintenanceContract } from './contract-rules';

/**
 * The visits of a maintenance contract (BC76, ADR 0181): which ones were planned from here, when the
 * next one falls, and a form that puts a visit in the draft plan. Workers see it once the office
 * publishes the plan; a visit is moved or removed on the Plan page.
 */
@Component({
  selector: 'flie-maintenance-contract-visits',
  imports: [FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3>{{ i18n.t('contracts.visits') }}</h3>
    @if (advice(); as advice) {
      <p data-next-visit>{{ advice }}</p>
    }
    <ul class="rows" data-visits>
      @for (visit of contract().visits; track visit.shiftId) {
        <li class="row">
          <div class="row-main">
            <span class="row-title">{{ i18n.formatLocalDate(visit.date) }}</span>
            <span class="row-meta">
              {{ visit.startsAt }}–{{ visit.endsAt }} · {{ visit.workerName }}
            </span>
          </div>
        </li>
      } @empty {
        <li class="muted small">{{ i18n.t('contracts.visits.none') }}</li>
      }
    </ul>
    @if (contract().endedOn === null) {
      @if (workers() === null) {
        <p>
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="run().busy()"
            (click)="prepare()"
          >
            {{ i18n.t('contracts.visits.plan') }}
          </button>
        </p>
      } @else {
        <form class="form" data-visit-form (submit)="$event.preventDefault(); plan()">
          <flie-form-field
            [name]="'visit-worker' + contract().id"
            kind="select"
            [label]="i18n.t('plan.worker')"
            [hint]="i18n.t('contracts.visits.crewHint')"
            [required]="true"
            [options]="workerOptions()"
            [value]="workerId()"
            (valueChange)="workerId.set($event); renew()"
          />
          <flie-form-field
            [name]="'visit-date' + contract().id"
            kind="date"
            [label]="i18n.t('plan.date')"
            [required]="true"
            [min]="today()"
            [value]="date()"
            (valueChange)="date.set($event); renew()"
          />
          <flie-form-field
            [name]="'visit-from' + contract().id"
            kind="time"
            [label]="i18n.t('plan.from')"
            [required]="true"
            [value]="from()"
            (valueChange)="from.set($event); renew()"
          />
          <flie-form-field
            [name]="'visit-until' + contract().id"
            kind="time"
            [label]="i18n.t('plan.until')"
            [required]="true"
            [value]="until()"
            (valueChange)="until.set($event); renew()"
          />
          <p class="small">
            <a [routerLink]="['/sites', contract().worksiteId]">{{ contract().siteLabel }}</a>
          </p>
          <button type="submit" class="btn btn-primary" [disabled]="run().busy() || !ready()">
            {{ i18n.t('contracts.visits.add') }}
          </button>
        </form>
      }
    }
    <p class="muted small">
      {{ i18n.t('contracts.visits.hint') }}
      <a routerLink="/plan">{{ i18n.t('plan.title') }}</a>
    </p>
  `,
})
export class MaintenanceContractVisits {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly contract = input.required<MaintenanceContract>();
  readonly today = input.required<string>();
  readonly run = input.required<PageRun>();

  /** Null until somebody wants to plan a visit here. */
  protected readonly workers = signal<readonly Worker[] | null>(null);
  protected readonly workerId = signal('');
  protected readonly date = signal('');
  protected readonly from = signal('08:00');
  protected readonly until = signal('10:00');
  /** Kept until the visit is planned or the form edited, so sending it again plans it once. */
  private sendId: string = crypto.randomUUID();

  protected readonly workerOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...(this.workers() ?? [])
      .filter((worker) => worker.active && !worker.erased)
      .map((worker) => ({ value: worker.id, label: worker.displayName }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  ]);
  protected readonly ready = computed(
    () => this.workerId() !== '' && this.date() !== '' && this.from() < this.until(),
  );
  protected readonly advice = computed(() => {
    const advice = visitAdvice(this.contract(), this.today());
    if (advice === null) return null;
    const months = this.contract().visitMonths ?? 0;
    return 'on' in advice
      ? this.i18n.t(advice.kind === 'planned' ? 'contracts.visits.next' : 'contracts.visits.due', {
          months,
          date: this.i18n.formatLocalDate(advice.on),
        })
      : this.i18n.t('contracts.visits.unknown', { months });
  });

  protected renew(): void {
    this.sendId = crypto.randomUUID();
  }

  protected prepare(): void {
    const advice = visitAdvice(this.contract(), this.today());
    if (advice?.kind === 'due') this.date.set(advice.on < this.today() ? '' : advice.on);
    void this.run().do(async () => {
      this.workers.set((await this.api.get<{ workers: Worker[] }>('/workers')).workers);
    });
  }

  protected async plan(): Promise<void> {
    if (!this.ready()) return;
    const planned = await this.run().do(
      () =>
        this.api.send('POST', `/maintenance-contracts/${this.contract().id}/visits`, {
          id: this.sendId,
          workerId: this.workerId(),
          date: this.date(),
          startsAt: this.from(),
          endsAt: this.until(),
        }),
      'contracts.visits.planned',
    );
    if (!planned) return;
    this.renew();
    this.workers.set(null);
    this.workerId.set('');
    this.date.set('');
  }
}
