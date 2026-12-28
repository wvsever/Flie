import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { downloadText } from '../shared/download';
import { formatEuro } from '../shared/expense-receipts';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { csvField } from '../shared/trip-csv';

interface ProjectRow {
  readonly projectId: string;
  readonly projectLabel: string;
  readonly quotedCents: number;
  readonly invoicedCents: number;
  readonly estimatedCents: number | null;
  readonly withoutCost: number;
  readonly recordedCents: number;
  readonly hiredMachines: number;
  readonly hiredWithoutCost: number;
  readonly hiredCents: number;
}

/** `GET /project-costs`. */
export interface ProjectCostList {
  readonly projects: readonly ProjectRow[];
  readonly unlinkedInvoices: number;
}

/** How far a project's recorded cost is above its estimate; 0 when it isn't or none is known. */
export const overBy = ({ estimatedCents, recordedCents }: ProjectRow): number =>
  estimatedCents === null ? 0 : Math.max(0, recordedCents - estimatedCents);

/** The hire so far, or null when no machine there has a cost per day. */
export const hireOf = (row: ProjectRow): number | null =>
  row.hiredMachines > row.hiredWithoutCost ? row.hiredCents : null;

const COLUMNS = [
  'project',
  'acceptedExclVat',
  'invoicedExclVat',
  'estimatedExclVatWithoutLabour',
  'linesWithoutCostPrice',
  'recordedCost',
  'aboveEstimate',
  'currency',
  'projectId',
  'hiredMachines',
  'hiredWithoutDayCost',
  'hireSoFarNotInRecordedCost',
];
/**
 * The list as a CSV file. An unknown estimate stays empty, never 0. Amounts are written as numbers,
 * because credit notes can make one negative and a text with a minus would be read as a formula.
 */
export function projectCostCsv(rows: readonly ProjectRow[]): string {
  const lines = rows.map((row) => [
    row.projectLabel,
    row.quotedCents / 100,
    row.invoicedCents / 100,
    row.estimatedCents === null ? '' : row.estimatedCents / 100,
    row.withoutCost,
    row.recordedCents / 100,
    row.estimatedCents === null ? '' : overBy(row) / 100,
    'EUR',
    row.projectId,
    row.hiredMachines,
    row.hiredWithoutCost,
    row.hiredMachines === 0 ? 0 : hireOf(row) === null ? '' : row.hiredCents / 100,
  ]);
  return [COLUMNS, ...lines].map((line) => `${line.map(csvField).join(',')}\r\n`).join('');
}

/**
 * All active projects beside each other (BC10, ADR 0191), for administrators: the accepted price
 * and what is invoiced, the estimate without labour and what is recorded. The projects furthest
 * above their estimate come first. No profit figure, because Flie knows no wage cost.
 */
@Component({
  selector: 'flie-project-cost-list',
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
  `,
  template: `
    <div class="page">
      <p>
        <a routerLink="/sites">{{ i18n.t('costs.back') }}</a>
      </p>
      <h1>{{ i18n.t('costList.title') }}</h1>
      <p class="small muted">{{ i18n.t('costList.hint') }}</p>
      <flie-run-message [run]="run" />
      @if (page(); as page) {
        @if (page.unlinkedInvoices > 0) {
          <p class="notice small" role="note">
            {{ i18n.t('costList.unlinked', { count: page.unlinkedInvoices }) }}
            <a routerLink="/withholding-checks/supplier-invoices">{{
              i18n.t('costList.openInvoices')
            }}</a>
          </p>
        }
        @if (rows().length > 0) {
          <button type="button" class="btn btn-secondary" (click)="download()">
            {{ i18n.t('costList.download') }}
          </button>
        }
        @for (row of rows(); track row.projectId) {
          <section class="card" [attr.aria-labelledby]="'cost-' + row.projectId">
            <h2 [id]="'cost-' + row.projectId">
              <a [routerLink]="['/projects', row.projectId, 'costs']">{{ row.projectLabel }}</a>
            </h2>
            <dl>
              <dt>{{ i18n.t('costList.quoted') }}</dt>
              <dd>{{ euro(row.quotedCents) }}</dd>
              <dt>{{ i18n.t('costList.invoiced') }}</dt>
              <dd>{{ euro(row.invoicedCents) }}</dd>
              <dt>{{ i18n.t('costs.plannedTotal') }}</dt>
              <dd>
                {{
                  row.estimatedCents === null ? i18n.t('records.unknown') : euro(row.estimatedCents)
                }}
              </dd>
              <dt>{{ i18n.t('costs.recordedTotal') }}</dt>
              <dd>{{ euro(row.recordedCents) }}</dd>
              @if (hire(row); as cents) {
                <dt>{{ i18n.t('costList.hired') }}</dt>
                <dd data-hired>{{ euro(cents) }}</dd>
              }
            </dl>
            @if (over(row) > 0) {
              <p class="notice" data-over>
                {{ i18n.t('costs.over', { amount: euro(over(row)) }) }}
              </p>
            }
            @if (row.hiredWithoutCost > 0) {
              <p class="small muted">
                {{ i18n.t('costList.hiredWithoutCost', { count: row.hiredWithoutCost }) }}
              </p>
            }
            @if (row.withoutCost > 0) {
              <p class="small muted">
                {{ i18n.t('costs.withoutCost', { count: row.withoutCost }) }}
              </p>
            }
          </section>
        } @empty {
          <p>{{ i18n.t('costList.none') }}</p>
        }
      }
    </div>
  `,
})
export default class ProjectCostListPage {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<ProjectCostList | null>(null);
  protected readonly over = overBy;
  protected readonly hire = hireOf;
  /** The server sorts by name; a stable sort keeps that order among equals. */
  protected readonly rows = computed(() =>
    [...(this.page()?.projects ?? [])].sort((a, b) => overBy(b) - overBy(a)),
  );

  constructor() {
    void this.run.do(() => Promise.resolve());
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected download(): void {
    const today = localToday(this.company.timeZone());
    downloadText(`flie-project-costs-${today}.csv`, 'text/csv', projectCostCsv(this.rows()));
  }

  private async load(): Promise<void> {
    this.page.set(await this.api.get<ProjectCostList>('/project-costs'));
  }
}
