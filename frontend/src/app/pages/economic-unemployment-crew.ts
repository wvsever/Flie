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
import type { Assignment, Worksite } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { pc124FitOn, type WorkerCategories } from '../shared/joint-committee';

type LeftOutReason = 'not-on-site' | 'worker-inactive' | 'overlapping-shift' | 'worker-absent';

interface CrewAnswer {
  readonly planned: readonly { readonly workerId: string; readonly days: number }[];
  readonly alreadyPlanned: readonly string[];
  readonly leftOut: readonly {
    readonly workerId: string;
    readonly reason: LeftOutReason;
    readonly dates: readonly string[];
  }[];
}

interface CrewMember {
  readonly id: string;
  readonly name: string;
  /** The chosen days on which they are on the site and not planned as economic yet. */
  readonly days: number;
  /** The company records them as other than a PC 124 manual worker. */
  readonly other: boolean;
  readonly ticked: boolean;
}

/** As the server: at most this many workers times days in one request. */
const MAX_WORKER_DAYS = 2000;

const REASON: Readonly<Record<LeftOutReason, MessageKey>> = {
  'not-on-site': 'econDays.crew.reason.not-on-site',
  'worker-inactive': 'econDays.crew.reason.worker-inactive',
  'overlapping-shift': 'econDays.crew.reason.overlapping-shift',
  'worker-absent': 'econDays.crew.reason.worker-absent',
};

/**
 * Days of "no work, economic reasons" for a site's crew, or some of it, in one action (BC42, ADR
 * 0064 amendment of 23 December 2026). The crew comes from the site's assignments; supervisors
 * see only their own sites. Everyone on the crew is ticked except those the company records as
 * other than PC 124 manual workers and the site's supervisors. The server checks each worker,
 * plans all of a worker's days or none, and names who is left out.
 */
@Component({
  selector: 'flie-economic-unemployment-crew',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="field">
      <label class="field-label" for="econ-crew-site">{{ i18n.t('econDays.site') }}</label>
      <select
        id="econ-crew-site"
        [value]="siteId()"
        (change)="chooseSite($any($event.target).value)"
      >
        <option value="">{{ i18n.t('econDays.chooseSite') }}</option>
        @for (site of sites(); track site.id) {
          <option [value]="site.id">{{ site.label }}</option>
        }
      </select>
    </div>
    @if (loaded()) {
      <fieldset class="chooser">
        <legend>{{ i18n.t('econDays.crew.legend') }}</legend>
        @for (member of crew(); track member.id) {
          <label class="choice">
            <input
              type="checkbox"
              [checked]="member.ticked"
              [disabled]="member.days === 0"
              (change)="toggle(member.id, !member.ticked)"
            />
            <span>{{ memberLine(member) }}</span>
          </label>
        } @empty {
          <p class="muted">{{ i18n.t('econDays.crew.none') }}</p>
        }
      </fieldset>
    }
    <p class="small muted">{{ i18n.t('econDays.crew.rule') }}</p>
    <button
      type="button"
      class="btn btn-primary"
      [disabled]="busy() || chosen().length === 0 || tooMany()"
      (click)="plan()"
    >
      {{ i18n.t('econDays.crew.mark', { count: chosen().length }) }}
    </button>
    @if (tooMany()) {
      <p class="small">{{ i18n.t('econDays.crew.tooMany', { count: maxWorkerDays }) }}</p>
    }
    @if (error(); as text) {
      <p class="notice notice-error" role="alert">{{ text }}</p>
    }
    <div role="status" data-testid="econ-crew-result">
      @if (answer(); as result) {
        <p class="notice">{{ resultLine(result) }}</p>
        @if (result.leftOut.length > 0) {
          <p>{{ i18n.t('econDays.crew.leftOut') }}</p>
          <ul>
            @for (worker of result.leftOut; track worker.workerId) {
              <li>{{ leftOutLine(worker) }}</li>
            }
          </ul>
        }
      }
    </div>
  `,
})
export class EconomicUnemploymentCrew implements OnInit {
  /** The chosen days, without days off. */
  readonly dates = input.required<readonly string[]>();
  /** The economic days already planned. */
  readonly planned =
    input.required<readonly { readonly workerId: string; readonly date: string }[]>();
  readonly categories = input.required<WorkerCategories | null>();
  /** Something may have been planned: the counts need a new read. */
  readonly changed = output();

  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly maxWorkerDays = MAX_WORKER_DAYS;

  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly siteId = signal('');
  protected readonly loaded = signal(false);
  private readonly assignments = signal<readonly Assignment[]>([]);
  /** Only what the user changed; anyone else follows the default. */
  private readonly ticks = signal<ReadonlyMap<string, boolean>>(new Map());
  private readonly names = signal<ReadonlyMap<string, string>>(new Map());
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly answer = signal<CrewAnswer | null>(null);

  protected readonly crew = computed<CrewMember[]>(() => {
    const dates = this.dates();
    const first = dates[0];
    const last = dates.at(-1);
    if (first === undefined || last === undefined) return [];
    const planned = new Set(this.planned().map((day) => `${day.workerId} ${day.date}`));
    const members = new Map<string, CrewMember>();
    for (const { workerId, workerName } of this.assignments()) {
      if (members.has(workerId)) continue;
      const own = this.assignments().filter((a) => a.workerId === workerId);
      const present = own.filter(
        (a) => a.startsOn <= last && (a.endsOn === null || a.endsOn >= first),
      );
      if (present.length === 0) continue;
      const other = pc124FitOn(this.categories(), workerId, first) === 'no';
      const days = dates.filter(
        (date) =>
          !planned.has(`${workerId} ${date}`) &&
          own.some((a) => a.startsOn <= date && (a.endsOn === null || a.endsOn >= date)),
      ).length;
      const byDefault = !other && present.some((a) => a.siteRole === 'crew');
      members.set(workerId, {
        id: workerId,
        name: workerName,
        days,
        other,
        ticked: days > 0 && (this.ticks().get(workerId) ?? byDefault),
      });
    }
    return [...members.values()].sort((a, b) => a.name.localeCompare(b.name));
  });
  protected readonly chosen = computed(() => this.crew().filter((member) => member.ticked));
  protected readonly tooMany = computed(
    () => this.chosen().length * this.dates().length > MAX_WORKER_DAYS,
  );

  ngOnInit(): void {
    void this.api
      .get<{ worksites: Worksite[] }>('/worksites')
      .then(({ worksites }) => {
        this.sites.set(worksites.filter((site) => site.state === 'active'));
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected async chooseSite(id: string): Promise<void> {
    this.siteId.set(id);
    this.loaded.set(false);
    this.assignments.set([]);
    this.ticks.set(new Map());
    this.answer.set(null);
    this.error.set(null);
    if (id === '') return;
    try {
      const { assignments } = await this.api.get<{ assignments: Assignment[] }>(
        `/worksites/${id}/assignments`,
      );
      // Another site was chosen while this one was loading.
      if (this.siteId() !== id) return;
      this.assignments.set(assignments);
      this.names.set(new Map(assignments.map((a) => [a.workerId, a.workerName])));
      this.loaded.set(true);
    } catch (error: unknown) {
      if (this.siteId() === id) this.fail(error);
    }
  }

  protected toggle(id: string, ticked: boolean): void {
    this.ticks.update((ticks) => new Map(ticks).set(id, ticked));
  }

  protected async plan(): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    this.answer.set(null);
    try {
      this.answer.set(
        await this.api.send<CrewAnswer>('POST', '/economic-unemployment/crew-days', {
          worksiteId: this.siteId(),
          workerIds: this.chosen().map((member) => member.id),
          dates: this.dates(),
        }),
      );
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    // Also after a failure: a lost answer may hide days that were planned.
    this.changed.emit();
  }

  protected memberLine(member: CrewMember): string {
    const line = this.i18n.t('econDays.crew.member', { name: member.name, count: member.days });
    return member.other ? `${line} ${this.i18n.t('econDays.crew.other')}` : line;
  }

  protected resultLine(answer: CrewAnswer): string {
    const line = this.i18n.t('econDays.crew.planned', {
      days: answer.planned.reduce((sum, worker) => sum + worker.days, 0),
      workers: answer.planned.length,
    });
    return answer.alreadyPlanned.length === 0
      ? line
      : `${line} ${this.i18n.t('econDays.crew.already', { count: answer.alreadyPlanned.length })}`;
  }

  protected leftOutLine(worker: CrewAnswer['leftOut'][number]): string {
    const name = this.names().get(worker.workerId) ?? '—';
    const dates = worker.dates.map((date) => this.i18n.formatLocalDate(date)).join('; ');
    return `${name}: ${this.i18n.t(REASON[worker.reason])}${dates === '' ? '' : ` (${dates})`}`;
  }

  private fail(error: unknown): void {
    this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
  }
}
