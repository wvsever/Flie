import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { ChainParty, Employer, Worker, Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import {
  lendingQuestions,
  projectsToRead,
  type LendingQuestion,
  type LendingShift,
} from './lending-rules';

/**
 * On the Plan page (BC26, ADR 0047): "Is this worker lent to another company?" for an own
 * employee planned on a site whose project has a recorded chain without the own company in it.
 * Worked out in the browser from the plan, the engagements, the employers and the chains; shown
 * only when there is such a shift. It never blocks the plan or publishing, and stores, decides
 * and files nothing (Act of 24 July 1987, art. 32).
 */
@Component({
  selector: 'flie-plan-lending',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .items {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.75rem;
    }
    .item {
      border-left: 4px solid var(--warn);
      padding: 0.25rem 0 0.25rem 0.75rem;
    }
    .item p {
      margin: 0;
    }
  `,
  template: `
    @if (questions().length > 0) {
      <section class="card" aria-labelledby="plan-lending-heading">
        <h2 id="plan-lending-heading">{{ i18n.t('planLending.title') }}</h2>
        <ul class="items">
          @for (question of questions(); track question.key) {
            <li class="item">
              <p>
                <strong>{{ i18n.t('planLending.question', { name: question.workerName }) }}</strong>
              </p>
              <p class="small">{{ text(question) }}</p>
            </li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('planLending.hint') }}</p>
        <p class="small">
          <a routerLink="/sites">{{ i18n.t('planLending.openChain') }}</a>
        </p>
      </section>
    }
  `,
})
export class PlanLending {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The week's planned shifts, as the Plan page shows them. */
  readonly shifts = input.required<readonly LendingShift[]>();
  readonly workers = input.required<readonly Worker[]>();
  readonly sites = input.required<readonly Worksite[]>();

  private readonly employers = signal<readonly Employer[]>([]);
  /** Each project's chain, read once per page; a chain that failed to read stays unknown. */
  private readonly chains = signal<ReadonlyMap<string, readonly ChainParty[]>>(new Map());
  private readonly asked = new Set<string>();
  protected readonly questions = computed(() =>
    lendingQuestions(this.shifts(), this.workers(), this.employers(), this.sites(), this.chains()),
  );

  constructor() {
    void this.api
      .get<{ employers: Employer[] }>('/employers')
      .then(({ employers }) => {
        this.employers.set(employers);
      })
      .catch(() => {
        // Unknown: the plan works without it, and no question is shown.
      });
    effect(() => {
      const projects = projectsToRead(
        this.shifts(),
        this.workers(),
        this.employers(),
        this.sites(),
      );
      for (const projectId of projects) void this.readChain(projectId);
    });
  }

  private async readChain(projectId: string): Promise<void> {
    if (this.asked.has(projectId)) return;
    this.asked.add(projectId);
    try {
      const { parties } = await this.api.get<{ parties: ChainParty[] }>(
        `/projects/${projectId}/chain`,
      );
      this.chains.update((chains) => new Map([...chains, [projectId, parties]]));
    } catch {
      // Unknown: no question is shown for this project.
    }
  }

  protected text(question: LendingQuestion): string {
    const date = (day: string): string => this.i18n.formatLocalDate(day);
    return question.days === 1
      ? this.i18n.t('planLending.item', {
          site: question.worksiteLabel,
          date: date(question.from),
        })
      : this.i18n.t('planLending.itemDays', {
          site: question.worksiteLabel,
          days: question.days,
          from: date(question.from),
          to: date(question.to),
        });
  }
}
