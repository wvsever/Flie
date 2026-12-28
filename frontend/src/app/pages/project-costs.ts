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
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { PageRun, RunMessage } from '../shared/page-run';

const KINDS = ['labour', 'material', 'machine', 'other'] as const;
type Kind = (typeof KINDS)[number];

/** `GET /projects/{id}/costs`. */
export interface ProjectCosts {
  readonly projectLabel: string;
  readonly estimated: readonly {
    readonly kind: Kind;
    readonly lines: number;
    readonly withoutCost: number;
    readonly costCents: number;
    readonly hoursThousandths: number;
  }[];
  readonly invoices: { readonly count: number; readonly netCents: number };
  readonly receipts: { readonly count: number; readonly amountCents: number };
  readonly ordersWithoutInvoice: number;
  /** Hired machines at the project's sites; an older server leaves it out. */
  readonly hired?: readonly {
    readonly id: string;
    readonly name: string;
    readonly identifier: string | null;
    readonly owner: string | null;
    readonly dayCostCents: number | null;
    readonly days: number;
    readonly stillHere: boolean;
  }[];
}

/**
 * The estimate of a job against what was recorded for it (BC10, ADR 0191), for administrators:
 * bought work and goods against the planned cost without labour, and approved hours against the
 * planned hours. Flie knows no wage cost, so the two are never added up. What hired machines cost
 * so far stands apart, because the hire company's invoice may be among the invoices. Nothing is stored.
 */
@Component({
  selector: 'flie-project-costs',
  imports: [RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    dl {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 0.375rem 1rem;
      margin: 0;
    }
    dd {
      margin: 0;
      text-align: end;
      font-variant-numeric: tabular-nums;
    }
    .total {
      font-weight: 600;
    }
  `,
  template: `
    <div class="page">
      <p>
        <a routerLink="/sites">{{ i18n.t('costs.back') }}</a>
      </p>
      <h1>{{ i18n.t('costs.title') }}</h1>
      <flie-run-message [run]="run" />
      @if (page(); as page) {
        <p>{{ page.projectLabel }}</p>
        @if (page.estimated.length === 0) {
          <p class="notice" role="note">{{ i18n.t('costs.noEstimate') }}</p>
        }
        <section class="card" aria-labelledby="costs-bought">
          <h2 id="costs-bought">{{ i18n.t('costs.bought') }}</h2>
          <dl>
            @for (each of bought(); track each.kind) {
              <dt>{{ i18n.t(kindKey(each.kind)) }}</dt>
              <dd>{{ euro(each.costCents) }}</dd>
            }
            <dt class="total">{{ i18n.t('costs.plannedTotal') }}</dt>
            <dd class="total" data-planned>{{ euro(planned()) }}</dd>
            <dt>{{ i18n.t('costs.invoices', { count: page.invoices.count }) }}</dt>
            <dd>{{ euro(page.invoices.netCents) }}</dd>
            <dt>{{ i18n.t('costs.receipts', { count: page.receipts.count }) }}</dt>
            <dd>{{ euro(page.receipts.amountCents) }}</dd>
            <dt class="total">{{ i18n.t('costs.recordedTotal') }}</dt>
            <dd class="total" data-recorded>{{ euro(recorded()) }}</dd>
          </dl>
          @if (bought().length > 0) {
            <p data-difference [class.notice]="recorded() > planned()">
              {{
                i18n.t(recorded() > planned() ? 'costs.over' : 'costs.left', {
                  amount: euro(difference()),
                })
              }}
            </p>
          }
          @if (withoutCost() > 0) {
            <p class="notice small" role="note">
              {{ i18n.t('costs.withoutCost', { count: withoutCost() }) }}
            </p>
          }
          @if (page.ordersWithoutInvoice > 0) {
            <p class="notice small" role="note">
              {{ i18n.t('costs.orders', { count: page.ordersWithoutInvoice }) }}
            </p>
          }
          <p class="small muted">{{ i18n.t('costs.boughtHint') }}</p>
        </section>
        @if (hired().length > 0) {
          <section class="card" aria-labelledby="costs-hired">
            <h2 id="costs-hired">{{ i18n.t('costs.hired') }}</h2>
            <ul class="rows">
              @for (tool of hired(); track tool.id) {
                <li class="row" data-hired>
                  <div class="row-main">
                    <span class="row-title">
                      {{ tool.name
                      }}{{ tool.identifier === null ? '' : ' (' + tool.identifier + ')' }}
                      @if (tool.stillHere) {
                        <span class="badge" data-status="pending">{{
                          i18n.t('costs.hiredStill')
                        }}</span>
                      }
                    </span>
                    @if (tool.owner !== null) {
                      <span class="row-meta">{{ tool.owner }}</span>
                    }
                    <span class="row-meta">{{ hireCost(tool) }}</span>
                  </div>
                </li>
              }
            </ul>
            <p class="total" data-hired-total>
              {{ i18n.t('costs.hiredTotal', { amount: euro(hiredCents()) }) }}
            </p>
            <p class="notice small" role="note">{{ i18n.t('costs.hiredApart') }}</p>
            <p class="small muted">
              {{ i18n.t('costs.hiredHint') }}
              <a routerLink="/tools">{{ i18n.t('tools.title') }}</a>
            </p>
          </section>
        }
        <section class="card" aria-labelledby="costs-hours">
          <h2 id="costs-hours">{{ i18n.t('costs.hours') }}</h2>
          <dl>
            <dt>{{ i18n.t('costs.plannedHours') }}</dt>
            <dd data-planned-hours>{{ clock(plannedMinutes()) }}</dd>
            <dt>{{ i18n.t('costs.approvedHours') }}</dt>
            <dd data-approved-hours>
              {{ hours() === null ? i18n.t('records.unknown') : clock(hours()!.minutes) }}
            </dd>
          </dl>
          @if (hours()?.complete === false) {
            <p class="notice small" role="note">
              {{ i18n.t('costs.hoursPart', { date: i18n.formatLocalDate(hours()!.from ?? '') }) }}
            </p>
          }
          <p class="small muted">{{ i18n.t('costs.hoursHint') }}</p>
        </section>
      }
    </div>
  `,
})
export default class ProjectCostsPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** From the route. */
  readonly id = input.required<string>();
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<ProjectCosts | null>(null);
  protected readonly hours = signal<{
    readonly minutes: number;
    readonly from: string | null;
    readonly complete: boolean;
  } | null>(null);

  /** The estimate without labour, in a fixed order. */
  protected readonly bought = computed(() =>
    KINDS.filter((kind) => kind !== 'labour').flatMap((kind) =>
      (this.page()?.estimated ?? []).filter((each) => each.kind === kind),
    ),
  );
  protected readonly planned = computed(() =>
    this.bought().reduce((sum, { costCents }) => sum + costCents, 0),
  );
  protected readonly withoutCost = computed(() =>
    this.bought().reduce((sum, { withoutCost }) => sum + withoutCost, 0),
  );
  protected readonly recorded = computed(() => {
    const page = this.page();
    return page === null ? 0 : page.invoices.netCents + page.receipts.amountCents;
  });
  protected readonly difference = computed(() => Math.abs(this.planned() - this.recorded()));
  protected readonly hired = computed(() => this.page()?.hired ?? []);
  protected readonly hiredCents = computed(() =>
    this.hired().reduce((sum, { days, dayCostCents }) => sum + days * (dayCostCents ?? 0), 0),
  );
  protected readonly plannedMinutes = computed(() =>
    Math.round(
      ((this.page()?.estimated.find(({ kind }) => kind === 'labour')?.hoursThousandths ?? 0) * 60) /
        1000,
    ),
  );

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
    this.api
      .get<{ minutes: number; from: string | null; complete: boolean }>(
        `/projects/${this.id()}/stop-hours`,
      )
      .then((hours) => {
        this.hours.set(hours);
      })
      .catch(() => undefined);
  }

  protected kindKey(kind: Kind): MessageKey {
    return `costs.planned.${kind}` as MessageKey;
  }

  protected hireCost(tool: {
    readonly days: number;
    readonly dayCostCents: number | null;
  }): string {
    const days = this.i18n.t('costs.hiredDays', { count: tool.days });
    return tool.dayCostCents === null
      ? `${days}, ${this.i18n.t('costs.hiredNoCost')}`
      : `${days} × ${this.euro(tool.dayCostCents)} = ${this.euro(tool.days * tool.dayCostCents)}`;
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected clock(minutes: number): string {
    return `${String(Math.floor(minutes / 60))}:${String(minutes % 60).padStart(2, '0')}`;
  }

  private async load(): Promise<void> {
    this.page.set(await this.api.get<ProjectCosts>(`/projects/${this.id()}/costs`));
  }
}
