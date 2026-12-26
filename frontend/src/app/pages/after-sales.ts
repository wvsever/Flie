import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Employer, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { AfterSalesForm } from './after-sales-form';
import {
  inOrder,
  isClosed,
  isLate,
  shortText,
  type AfterSalesFields,
  type AfterSalesFile,
  type AfterSalesList,
} from './after-sales-rules';

/**
 * Complaints and repairs after handover (BC64, ADR 0130), for administrators, while the company
 * keeps them in Flie: what is open and by when, and a form for a new one.
 */
@Component({
  selector: 'flie-after-sales',
  imports: [AfterSalesForm, FormField, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('afterSales.title') }}</h1>
        <p class="muted">{{ i18n.t('afterSales.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (list(); as list) {
        @if (!list.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('afterSales.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else {
          <section class="card" aria-labelledby="after-sales-list">
            <h2 id="after-sales-list">{{ i18n.t('afterSales.list') }}</h2>
            <flie-form-field
              name="show"
              kind="select"
              [label]="i18n.t('afterSales.show')"
              [options]="filters()"
              [value]="filter()"
              (valueChange)="filter.set($event)"
            />
            <ul class="rows">
              @for (file of shown(); track file.id) {
                <li class="row" [class.row-inactive]="closed(file)">
                  <div class="row-main">
                    <a class="row-title" [routerLink]="['/after-sales', file.id]">{{
                      short(file.description)
                    }}</a>
                    <span class="row-meta">
                      {{ details(file) }}
                      @if (late(file)) {
                        <span class="badge" data-status="expired">{{
                          i18n.t('afterSales.late')
                        }}</span>
                      }
                    </span>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('afterSales.none') }}</li>
              }
            </ul>
            <p class="muted small">{{ i18n.t('afterSales.kept', { years: list.years }) }}</p>
          </section>
          <section class="card" aria-labelledby="after-sales-add">
            <h2 id="after-sales-add">{{ i18n.t('afterSales.add') }}</h2>
            <flie-after-sales-form
              [files]="list.files"
              [sites]="sites()"
              [employers]="employers()"
              [today]="today()"
              [busy]="run.busy()"
              (changed)="renew()"
              (saved)="add($event)"
            />
          </section>
        }
      }
    </div>
  `,
})
export class AfterSales implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly form = viewChild(AfterSalesForm);
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly list = signal<AfterSalesList | null>(null);
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly employers = signal<readonly Employer[]>([]);
  protected readonly filter = signal('open');
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly filters = computed((): FieldOption[] =>
    (['open', 'closed', 'all'] as const).map((value) => ({
      value,
      label: this.i18n.t(`afterSales.show.${value}`),
    })),
  );
  protected readonly shown = computed(() =>
    inOrder(this.list()?.files ?? []).filter(
      (file) => this.filter() === 'all' || isClosed(file.state) === (this.filter() === 'closed'),
    ),
  );
  protected readonly short = shortText;
  /** Kept until the file is added or the form edited, so sending it again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run.do(async () => {
      const [{ worksites }, { employers }] = await Promise.all([
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
        this.api.get<{ employers: Employer[] }>('/employers'),
      ]);
      this.sites.set(worksites);
      this.employers.set(employers);
    });
  }

  protected closed(file: AfterSalesFile): boolean {
    return isClosed(file.state);
  }

  protected late(file: AfterSalesFile): boolean {
    return isLate(file, this.today());
  }

  protected details(file: AfterSalesFile): string {
    const { nextBy, nextStep, closedOn } = file;
    return [
      this.i18n.t(`afterSales.state.${file.state}`),
      file.siteLabel ?? file.place ?? '',
      this.i18n.t('afterSales.reported', { date: this.i18n.formatLocalDate(file.reportedOn) }),
      closedOn === null ? (nextStep ?? '') : this.i18n.formatLocalDate(closedOn),
      nextBy === null
        ? ''
        : this.i18n.t('maintenance.by', { date: this.i18n.formatLocalDate(nextBy) }),
      file.repeatOf === null ? '' : this.i18n.t('afterSales.repeat'),
      (file.customerName ?? null) === null
        ? ''
        : this.i18n.t('afterSales.byCustomer', { name: file.customerName ?? '' }),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected renew(): void {
    this.sendId = crypto.randomUUID();
  }

  protected async add(fields: AfterSalesFields): Promise<void> {
    const added = await this.run.do(
      () => this.api.send('POST', '/after-sales', { id: this.sendId, ...fields }),
      'records.saved',
    );
    if (!added) return;
    this.renew();
    this.form()?.reset();
  }

  private async load(): Promise<void> {
    this.list.set(await this.api.get<AfterSalesList>('/after-sales'));
  }
}
