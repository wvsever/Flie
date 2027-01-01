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
import { I18n } from '../i18n/i18n.service';
import type { Warranty } from './acceptance-rules';
import { isLate, type AfterSalesFile } from './after-sales-rules';
import { nextDay, visitAdvice, type MaintenanceContract } from './contract-rules';
import { heldTasks, type HeldAmount } from './held-rules';
import { shiftDays } from '../shared/today';

export interface HandoverReminders {
  readonly today: string;
  readonly ending: {
    readonly guarantees: readonly Pick<Warranty, 'projectId' | 'projectLabel' | 'endsOn'>[];
    readonly warranties: readonly Warranty[];
  };
  readonly finalAcceptances: readonly {
    readonly projectId: string;
    readonly projectLabel: string;
    readonly provisionalOn: string;
  }[];
  readonly afterSales: readonly Pick<AfterSalesFile, 'id' | 'state' | 'reportedOn' | 'nextBy'>[];
  readonly held: readonly HeldAmount[];
  readonly contracts: readonly MaintenanceContract[];
  readonly energyDeclarations: readonly {
    readonly projectId: string;
    readonly projectLabel: string;
    readonly lastOn: string;
  }[];
  readonly roofPremiums: readonly {
    readonly projectId: string;
    readonly projectLabel: string;
    readonly step: 'activate' | 'notify' | 'ask';
    readonly lastOn: string;
  }[];
}
/** Days ahead a maintenance contract is named. */
const CONTRACT_DAYS = 45;

/**
 * The Overview's lines about work that was handed over (BC64, BC65, BC68, BC76, BC101 and BC111), for
 * administrators. Shown only when there is something to say; a failure leaves them out.
 */
@Component({
  selector: 'flie-handover-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-handover-reminder>
        <p>{{ i18n.t('handoverReminder.title') }}</p>
        <ul>
          @for (line of lines(); track line.key) {
            <li>
              <a [routerLink]="line.link">{{ line.text }}</a>
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class HandoverReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly found = signal<HandoverReminders | null>(null);
  protected readonly lines = computed(() => {
    const found = this.found();
    if (found === null) return [];
    const { today, ending, afterSales, held, contracts, energyDeclarations, roofPremiums } = found;
    const { finalAcceptances } = found;
    const date = (day: string): string => this.i18n.formatLocalDate(day);
    const late = afterSales.filter((file) => isLate(file, today)).length;
    const money = held.filter((amount) => heldTasks(amount, today).length > 0).length;
    return [
      ...(afterSales.length === 0
        ? []
        : [
            {
              key: 'after-sales',
              link: '/after-sales',
              text: this.i18n.t(
                late === 0 ? 'handoverReminder.afterSales' : 'handoverReminder.afterSalesLate',
                { count: afterSales.length, late },
              ),
            },
          ]),
      ...ending.guarantees.map(({ projectId, projectLabel, endsOn }) => ({
        key: `guarantee ${projectId}`,
        link: `/projects/${projectId}/acceptance`,
        text: this.i18n.t('handoverReminder.guarantee', {
          project: projectLabel,
          date: date(endsOn),
        }),
      })),
      ...ending.warranties.map(({ id, projectId, projectLabel, label, endsOn }) => ({
        key: `warranty ${id}`,
        link: `/projects/${projectId}/acceptance`,
        text: this.i18n.t('handoverReminder.warranty', {
          project: projectLabel,
          name: label,
          date: date(endsOn),
        }),
      })),
      ...finalAcceptances.map(({ projectId, projectLabel, provisionalOn }) => ({
        key: `final ${projectId}`,
        link: `/projects/${projectId}/acceptance`,
        text: this.i18n.t('handoverReminder.final', {
          project: projectLabel,
          date: date(provisionalOn),
        }),
      })),
      ...energyDeclarations.map(({ projectId, projectLabel, lastOn }) => ({
        key: `energy ${projectId}`,
        link: `/projects/${projectId}/energy-declaration`,
        text: this.i18n.t(
          lastOn < today ? 'handoverReminder.energyLate' : 'handoverReminder.energy',
          { project: projectLabel, date: date(lastOn) },
        ),
      })),
      ...roofPremiums.map(({ projectId, projectLabel, step, lastOn }) => ({
        key: `roof ${projectId}`,
        link: `/projects/${projectId}/roof-premium`,
        text: this.i18n.t(`handoverReminder.roof.${step}${lastOn < today ? 'Late' : ''}`, {
          project: projectLabel,
          date: date(lastOn),
        }),
      })),
      ...(money === 0
        ? []
        : [
            {
              key: 'held',
              link: '/held-amounts',
              text: this.i18n.t('handoverReminder.held', { count: money }),
            },
          ]),
      ...contracts.flatMap((contract) => {
        // One that does not renew is here for its visits only.
        const next = contract.renewalMonths === null ? null : nextDay(contract, today);
        return next === null || next.on > shiftDays(today, CONTRACT_DAYS)
          ? []
          : [
              {
                key: `contract ${contract.id}`,
                link: '/maintenance/contracts',
                text: `${contract.siteLabel}: ${this.i18n.t(`contracts.next.${next.kind}`, {
                  date: date(next.on),
                })}`,
              },
            ];
      }),
      ...contracts.flatMap((contract) => {
        const visit = visitAdvice(contract, today);
        return visit?.kind !== 'due' || visit.on > shiftDays(today, CONTRACT_DAYS)
          ? []
          : [
              {
                key: `visit ${contract.id}`,
                link: '/maintenance/contracts',
                text: `${contract.siteLabel}: ${this.i18n.t('contracts.next.visit', {
                  date: date(visit.on),
                })}`,
              },
            ];
      }),
    ];
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.found.set(await this.api.get<HandoverReminders>('/handover-reminders'));
    } catch {
      this.found.set(null);
    }
  }
}
