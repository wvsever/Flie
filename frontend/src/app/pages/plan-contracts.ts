import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { planContractNotes, type ContractKind, type ContractPeriod } from './contract-kind-rules';

interface ContractList {
  readonly enabled: boolean;
  readonly records: readonly ContractKind[];
  readonly engagements: readonly ContractPeriod[];
}
/** A shift of the draft plan, as far as these notes need it. */
interface NamedShift {
  readonly workerId: string;
  readonly workerName: string;
  readonly date: string;
}

/**
 * Beside the plan (BC121, ADR 0240 amendment), which only administrators open: somebody planned
 * after the last day of a temporary contract, or while that contract is not signed. Nothing shows
 * while the choice is off or there is nothing to say. Advice only: the plan still publishes.
 */
@Component({
  selector: 'flie-plan-contracts',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <section class="card" aria-labelledby="plan-contracts-heading" data-contracts>
        <h2 id="plan-contracts-heading">{{ i18n.t('tempContracts.title') }}</h2>
        <ul class="rows small">
          @for (line of lines(); track line.key) {
            <li class="row" [attr.data-note]="line.kind">
              <span class="row-title">{{ line.text }}</span>
            </li>
          }
        </ul>
        <p class="muted small">
          {{ i18n.t('studentWork.planNote') }}
          <a routerLink="/plan/temporary-contracts">{{ i18n.t('tempContracts.title') }}</a>
        </p>
      </section>
    }
  `,
})
export class PlanContracts implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly shifts = input.required<readonly NamedShift[]>();
  private readonly list = signal<ContractList | null>(null);

  protected readonly lines = computed(() => {
    const [list, shifts] = [this.list(), this.shifts()];
    if (list?.enabled !== true) return [];
    const names = new Map(shifts.map((shift) => [shift.workerId, shift.workerName]));
    return planContractNotes(list.records, list.engagements, shifts).map(
      ({ engagementId, workerId, kind, last, dates }) => ({
        key: `${engagementId} ${kind}`,
        kind,
        text: this.i18n.t(`tempContracts.plan.${kind}`, {
          name: names.get(workerId) ?? '',
          last: last === null ? '' : this.i18n.formatLocalDate(last),
          dates: dates.map((date) => this.i18n.formatLocalDate(date)).join(', '),
        }),
      }),
    );
  });

  ngOnInit(): void {
    this.api
      .get<ContractList>('/contract-kinds')
      .then((list) => {
        this.list.set(list);
      })
      // The plan works without it; Temporary contracts shows the same facts.
      .catch(() => undefined);
  }
}
