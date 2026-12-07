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
import type { Project } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { holdFocus } from '../shared/focus';
import {
  budgetOf,
  formatRate,
  latestOf,
  parseRateBasisPoints,
  type QuotationSummary,
  type TaxCode,
} from '../shared/quotations';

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
 * Itemised quotations, for administrators (B1, ADR 0058): each project's quotations with the
 * latest version and the project budget from the accepted versions, a form to start one, and
 * the company's own tax codes. The server checks every change; this page arranges and adds up.
 */
@Component({
  selector: 'flie-quotations',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('quotes.title') }}</h1>
        <p class="muted">{{ i18n.t('quotes.intro') }}</p>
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
      @for (group of groups(); track group.project.id) {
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
        @if (loaded()) {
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
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('quotes.start') }}
          </button>
        </form>
      </section>
      <section class="card" [attr.aria-label]="i18n.t('quotes.taxTitle')">
        <h2>{{ i18n.t('quotes.taxTitle') }}</h2>
        <p class="muted small">{{ i18n.t('quotes.taxIntro') }}</p>
        <ul class="rows">
          @for (code of taxCodes(); track code.id) {
            <li class="row" [attr.data-tax-code]="code.label">
              <div class="row-main">
                <span class="row-title">{{ code.label }} · {{ rate(code.rateBasisPoints) }}</span>
                @if (code.archived) {
                  <span class="row-meta">{{ i18n.t('quotes.taxArchived') }}</span>
                }
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t(code.archived ? 'quotes.taxRestoreOne' : 'quotes.taxArchiveOne', {
                      name: code.label,
                    })
                  "
                  (click)="archive(code)"
                >
                  {{ i18n.t(code.archived ? 'quotes.taxRestore' : 'quotes.taxArchive') }}
                </button>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('quotes.taxNone') }}</li>
          }
        </ul>
        <form class="form" (submit)="$event.preventDefault(); addTaxCode()">
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="tax-label">{{ i18n.t('quotes.taxLabel') }}</label>
              <input
                id="tax-label"
                maxlength="40"
                required
                autocomplete="off"
                [value]="taxLabel()"
                (input)="taxLabel.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="tax-rate">{{ i18n.t('quotes.taxRate') }}</label>
              <input
                id="tax-rate"
                inputmode="decimal"
                maxlength="7"
                required
                autocomplete="off"
                aria-describedby="tax-rate-hint"
                [value]="taxRate()"
                (input)="taxRate.set($any($event.target).value)"
              />
              <span id="tax-rate-hint" class="muted small">{{ i18n.t('quotes.taxRateHint') }}</span>
            </div>
          </div>
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('quotes.taxAdd') }}
          </button>
        </form>
      </section>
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
  protected readonly taxLabel = signal('');
  protected readonly taxRate = signal('');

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

  ngOnInit(): void {
    void this.load();
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected rate(basisPoints: number): string {
    return formatRate(basisPoints, this.i18n.locale());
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

  protected async addTaxCode(): Promise<void> {
    const rateBasisPoints = parseRateBasisPoints(this.taxRate());
    const label = this.taxLabel().trim();
    if (label === '' || rateBasisPoints === null) {
      this.notice.set({ text: this.i18n.t('quotes.taxInvalid'), error: true });
      return;
    }
    await this.run(async () => {
      await this.api.send('POST', '/tax-codes', {
        id: crypto.randomUUID(),
        label,
        rateBasisPoints,
      });
      this.taxLabel.set('');
      this.taxRate.set('');
      return this.i18n.t('quotes.taxAdded', { name: label });
    });
  }

  protected async archive(code: TaxCode): Promise<void> {
    await this.run(async () => {
      await this.api.send('PATCH', `/tax-codes/${code.id}`, {
        version: code.version,
        archived: !code.archived,
      });
      return this.i18n.t(code.archived ? 'quotes.taxRestored' : 'quotes.taxArchivedDone', {
        name: code.label,
      });
    });
  }

  private async load(): Promise<void> {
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

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('quotes-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: await action(), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) key = error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
