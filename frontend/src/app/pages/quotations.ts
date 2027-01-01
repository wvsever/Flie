import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Project, TaxCode } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { ListSearch } from '../shared/list-search';
import { budgetOf, latestOf, type QuotationSummary } from '../shared/quotations';
import { matchesSearch } from '../shared/site-search';
import { LiabilityInsuranceCard } from './liability-insurance';
import { TaxCodes } from './tax-codes';

interface ProjectGroup {
  readonly project: Project;
  readonly rows: readonly {
    readonly id: string;
    readonly title: string;
    readonly status: string;
    readonly budget: string | null;
  }[];
  /** The sum of each quotation's accepted version, before tax; null when none is accepted. */
  readonly budgetCents: number | null;
}

/**
 * Itemised quotations, for administrators (B1, ADR 0067): each project's quotations with the
 * latest version and the project budget from the accepted versions, a form to start one, and
 * the company's own tax codes. The server checks every change; this page arranges and adds up.
 */
@Component({
  selector: 'flie-quotations',
  imports: [RouterLink, TaxCodes, LiabilityInsuranceCard, ListSearch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('quotes.title') }}</h1>
        <p class="muted">{{ i18n.t('quotes.intro') }}</p>
        <p>
          <a routerLink="/quotations/follow-up">{{ i18n.t('followUps.title') }}</a>
        </p>
        <p>
          <a routerLink="/quotations/heat-pumps">{{ i18n.t('heatModels.title') }}</a>
        </p>
      </header>
      @if (notice(); as notice) {
        <p
          id="quotes-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <flie-list-search
        fieldId="quotes-search"
        [hint]="i18n.t('quotes.searchHint')"
        [shown]="countRows(shownGroups())"
        [total]="countRows(groups())"
        [query]="query()"
        (queryChange)="query.set($event)"
      />
      @for (group of shownGroups(); track group.project.id) {
        <section class="card" [attr.aria-label]="group.project.label">
          <h2>{{ group.project.label }}</h2>
          <p class="small" data-budget>
            @if (group.budgetCents === null) {
              {{ i18n.t('quotes.noBudget') }}
            } @else {
              {{ i18n.t('quotes.projectBudget', { amount: euro(group.budgetCents) }) }}
            }
          </p>
          <ul class="rows">
            @for (row of group.rows; track row.id) {
              <li class="row">
                <div class="row-main">
                  <a class="row-title" [routerLink]="['/quotations', row.id]">{{ row.title }}</a>
                  <span class="row-meta">{{ row.status }}</span>
                  @if (row.budget !== null) {
                    <span class="row-meta">{{ row.budget }}</span>
                  }
                </div>
              </li>
            }
          </ul>
        </section>
      } @empty {
        @if (loaded() && groups().length === 0) {
          <p class="muted">{{ i18n.t('quotes.none') }}</p>
        }
      }
      <section class="card" [attr.aria-label]="i18n.t('quotes.newTitle')">
        <h2>{{ i18n.t('quotes.newTitle') }}</h2>
        @if (taxCodes().length === 0 && loaded()) {
          <p class="muted small">{{ i18n.t('quotes.needTaxCode') }}</p>
        }
        <form class="form" (submit)="$event.preventDefault(); start()">
          <div class="field">
            <label class="field-label" for="quote-project">{{ i18n.t('quotes.project') }}</label>
            <select id="quote-project" required (change)="projectId.set($any($event.target).value)">
              <option value="" [selected]="projectId() === ''">
                {{ i18n.t('quotes.chooseProject') }}
              </option>
              @for (project of activeProjects(); track project.id) {
                <option [value]="project.id" [selected]="project.id === projectId()">
                  {{ project.label }}
                </option>
              }
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="quote-title">{{ i18n.t('quotes.titleField') }}</label>
            <input
              id="quote-title"
              maxlength="120"
              required
              autocomplete="off"
              [value]="title()"
              (input)="title.set($any($event.target).value)"
            />
          </div>
          @if (groups().length > 0) {
            <div class="field">
              <label class="field-label" for="quote-copy">{{ i18n.t('quotes.copy') }}</label>
              <select
                id="quote-copy"
                aria-describedby="quote-copy-hint"
                (change)="copyFrom($any($event.target).value)"
              >
                <option value="" [selected]="copyFromId() === ''">
                  {{ i18n.t('quotes.copyNone') }}
                </option>
                @for (group of groups(); track group.project.id) {
                  <optgroup [label]="group.project.label">
                    @for (row of group.rows; track row.id) {
                      <option [value]="row.id" [selected]="row.id === copyFromId()">
                        {{ row.title }}
                      </option>
                    }
                  </optgroup>
                }
              </select>
              <span id="quote-copy-hint" class="muted small">{{ i18n.t('quotes.copyHint') }}</span>
            </div>
          }
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('quotes.start') }}
          </button>
        </form>
      </section>
      <flie-tax-codes [codes]="taxCodes()" (changed)="load()" />
      <flie-liability-insurance />
    </div>
  `,
})
export class Quotations implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  protected readonly quotations = signal<QuotationSummary[]>([]);
  protected readonly projects = signal<Project[]>([]);
  protected readonly taxCodes = signal<TaxCode[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly loaded = signal(false);
  protected readonly projectId = signal('');
  protected readonly title = signal('');
  /** The quotation whose lines the new one starts with, or empty. */
  protected readonly copyFromId = signal('');

  protected readonly activeProjects = computed(() =>
    this.projects().filter((project) => project.state === 'active'),
  );

  /** Quotations by project, in project order; a project's budget is its accepted versions. */
  protected readonly groups = computed<ProjectGroup[]>(() =>
    this.projects().flatMap((project) => {
      const own = this.quotations().filter((each) => each.projectId === project.id);
      if (own.length === 0) return [];
      let budgetCents: number | null = null;
      const rows = own.map((quotation) => {
        const latest = latestOf(quotation.revisions);
        const budget = budgetOf(quotation.revisions);
        if (budget?.totals) budgetCents = (budgetCents ?? 0) + budget.totals.netCents;
        return {
          id: quotation.id,
          title: latest?.title ?? '',
          status:
            latest === null
              ? ''
              : this.i18n.t('quotes.versionState', {
                  number: latest.number,
                  state: this.i18n.t(`quotes.state.${latest.state}` as MessageKey),
                }),
          budget:
            budget === null || budget.totals === null
              ? null
              : this.i18n.t('quotes.budgetVersion', {
                  number: budget.number,
                  amount: this.euro(budget.totals.netCents),
                }),
        };
      });
      return [{ project, rows, budgetCents }];
    }),
  );

  protected readonly query = signal('');
  /** The quotations that match the search; a project's budget stays that of all of them. */
  protected readonly shownGroups = computed<ProjectGroup[]>(() =>
    this.groups().flatMap((group) => {
      const rows = group.rows.filter((row) =>
        matchesSearch(this.query(), [group.project.label, row.title, row.status, row.budget]),
      );
      return rows.length === 0 ? [] : [{ ...group, rows }];
    }),
  );

  protected countRows(groups: readonly ProjectGroup[]): number {
    return groups.reduce((sum, { rows }) => sum + rows.length, 0);
  }

  ngOnInit(): void {
    void this.load();
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  /** Fills in the title too, unless one is typed already. */
  protected copyFrom(id: string): void {
    const titleOf = (quotationId: string): string | undefined =>
      this.groups()
        .flatMap(({ rows }) => rows)
        .find((row) => row.id === quotationId)?.title;
    const typed = this.title().trim();
    if (typed === '' || typed === titleOf(this.copyFromId())) this.title.set(titleOf(id) ?? '');
    this.copyFromId.set(id);
  }

  protected async start(): Promise<void> {
    if (this.projectId() === '' || this.title().trim() === '') {
      this.notice.set({ text: this.i18n.t('quotes.startMissing'), error: true });
      return;
    }
    const id = crypto.randomUUID();
    const body = {
      id,
      revisionId: crypto.randomUUID(),
      projectId: this.projectId(),
      title: this.title().trim(),
      ...(this.copyFromId() === '' ? {} : { copyFromId: this.copyFromId() }),
    };
    this.busy.set(true);
    try {
      await this.api.send('POST', '/quotations', body);
      await this.router.navigate(['/quotations', id]);
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  protected async load(): Promise<void> {
    try {
      const [quotations, projects, codes] = await Promise.all([
        this.api.get<{ quotations: QuotationSummary[] }>('/quotations'),
        this.api.get<{ projects: Project[] }>('/projects'),
        this.api.get<{ taxCodes: TaxCode[] }>('/tax-codes'),
      ]);
      this.quotations.set(quotations.quotations);
      this.projects.set(projects.projects);
      this.taxCodes.set(codes.taxCodes);
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.loaded.set(true);
    }
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) key = error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
