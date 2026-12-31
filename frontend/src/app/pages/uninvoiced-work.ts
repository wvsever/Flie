import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { localToday } from '../shared/today';

interface WorkLine {
  readonly kind: 'hours' | 'work-orders' | 'material' | 'maintenance' | 'extras' | 'contract';
  readonly count: number;
  readonly minutes: number;
  readonly cents: number;
  readonly onDraft: number;
  readonly shared: number;
  readonly oldest: string | null;
  readonly latest: string | null;
  readonly invoiceBy: string | null;
  readonly dismissed: { readonly through: string | null; readonly reason: string } | null;
}
interface ListedProject {
  readonly id: string;
  readonly label: string;
  readonly archived: boolean;
  readonly lines: readonly WorkLine[];
}
interface UninvoicedList {
  readonly from: string;
  readonly projects: readonly ListedProject[];
  readonly ordersWithoutProject: number;
  readonly orders: readonly {
    readonly id: string;
    readonly supplierName: string;
    readonly reference: string | null;
    readonly worksiteLabel: string;
    readonly projectLabel: string | null;
    readonly lastDeliveredOn: string;
  }[];
  /** Absent from an older server. */
  readonly subcontractors?: readonly {
    readonly employerId: string;
    readonly employerName: string;
    readonly hasNumber: boolean;
    readonly projectLabel: string | null;
    readonly worksiteLabels: readonly string[];
    readonly days: number;
    readonly firstOn: string;
    readonly lastOn: string;
  }[];
}

/**
 * Finished work without an invoice (BC96, ADR 0227), for administrators: per project what no issued
 * invoice bills and the day to invoice by, orders that arrived without a supplier's
 * invoice, and days of subcontractors on site after their last invoice.
 */
@Component({
  selector: 'flie-uninvoiced-work',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('uninvoiced.title') }}</h1>
        <p class="muted">{{ i18n.t('uninvoiced.hint') }}</p>
        <p>
          <a routerLink="/invoices">{{ i18n.t('invoices.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (listed(); as listed) {
        <p class="notice small" role="note">
          {{ i18n.t('uninvoiced.rule') }}
          {{ i18n.t('uninvoiced.from', { day: i18n.formatLocalDate(listed.from) }) }}
        </p>
        @if (listed.ordersWithoutProject > 0) {
          <p class="notice small" role="note" data-without-project>
            {{ i18n.t('uninvoiced.withoutProject', { count: listed.ordersWithoutProject }) }}
          </p>
        }
        @for (project of listed.projects; track project.id) {
          <section
            class="card"
            [attr.aria-labelledby]="'uninvoiced-' + project.id"
            [attr.data-project]="project.label"
          >
            <h2 [id]="'uninvoiced-' + project.id">{{ project.label }}</h2>
            @if (project.archived) {
              <p>
                <span class="badge">{{ i18n.t('uninvoiced.archived') }}</span>
              </p>
            } @else {
              <p>
                <a
                  class="btn btn-secondary"
                  routerLink="/invoices"
                  [queryParams]="{ project: project.id }"
                  [attr.aria-label]="i18n.t('uninvoiced.makeNamed', { project: project.label })"
                  >{{ i18n.t('uninvoiced.make') }}</a
                >
              </p>
            }
            <ul class="rows">
              @for (line of project.lines; track line.kind + (line.dismissed === null)) {
                <li class="row" [attr.data-kind]="line.kind">
                  <div class="row-main">
                    <span class="row-title">{{ title(line) }}</span>
                    <span class="row-meta">{{ meta(line) }}</span>
                    @if (line.dismissed; as dismissed) {
                      <span class="row-meta" data-dismissed>{{
                        i18n.t('uninvoiced.dismissed', { reason: dismissed.reason })
                      }}</span>
                    } @else {
                      @if (line.shared > 0) {
                        <span class="row-meta">{{ i18n.t('uninvoiced.shared') }}</span>
                      }
                      @if (line.kind === 'contract') {
                        <span class="row-meta">{{ i18n.t('uninvoiced.contractNote') }}</span>
                      } @else if (line.kind === 'extras') {
                        <span class="row-meta">{{ i18n.t('uninvoiced.extrasNote') }}</span>
                      }
                    }
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t(
                          line.dismissed ? 'uninvoiced.restoreNamed' : 'uninvoiced.dismissNamed',
                          { line: title(line), project: project.label }
                        )
                      "
                      [attr.aria-expanded]="line.dismissed ? null : open() === key(project, line)"
                      (click)="press(project, line)"
                    >
                      {{ i18n.t(line.dismissed ? 'uninvoiced.restore' : 'uninvoiced.dismiss') }}
                    </button>
                  </div>
                  @if (line.dismissed === null && open() === key(project, line)) {
                    <form class="form" (submit)="dismiss($event, project, line)">
                      <div class="field">
                        <label class="field-label" for="uninvoiced-reason">{{
                          i18n.t('uninvoiced.reason')
                        }}</label>
                        <input
                          id="uninvoiced-reason"
                          name="reason"
                          maxlength="200"
                          autocomplete="off"
                          aria-describedby="uninvoiced-reason-hint"
                          required
                        />
                        <p id="uninvoiced-reason-hint" class="field-hint">
                          {{ i18n.t('uninvoiced.reasonHint') }}
                        </p>
                      </div>
                      @if (line.latest !== null) {
                        <div class="field">
                          <label class="field-label" for="uninvoiced-through">{{
                            i18n.t('uninvoiced.through')
                          }}</label>
                          <input
                            id="uninvoiced-through"
                            name="through"
                            type="date"
                            [value]="line.latest"
                            [max]="today()"
                            aria-describedby="uninvoiced-through-hint"
                          />
                          <p id="uninvoiced-through-hint" class="field-hint">
                            {{ i18n.t('uninvoiced.throughHint') }}
                          </p>
                        </div>
                      }
                      <p>
                        <button type="submit" class="btn" [disabled]="busy()">
                          {{ i18n.t('uninvoiced.save') }}
                        </button>
                      </p>
                    </form>
                  }
                </li>
              }
            </ul>
          </section>
        } @empty {
          <p class="muted">{{ i18n.t('uninvoiced.none') }}</p>
        }
        @if (listed.orders.length > 0) {
          <section class="card" aria-labelledby="uninvoiced-orders">
            <h2 id="uninvoiced-orders">{{ i18n.t('uninvoiced.orders') }}</h2>
            <p class="muted small">{{ i18n.t('uninvoiced.ordersHint') }}</p>
            <ul class="rows">
              @for (order of listed.orders; track order.id) {
                <li class="row" [attr.data-order]="order.supplierName">
                  <div class="row-main">
                    <span class="row-title">{{ names(order.supplierName, order.reference) }}</span>
                    <span class="row-meta">{{
                      names(
                        order.projectLabel,
                        order.worksiteLabel,
                        i18n.t('uninvoiced.delivered', {
                          day: i18n.formatLocalDate(order.lastDeliveredOn),
                        })
                      )
                    }}</span>
                  </div>
                </li>
              }
            </ul>
            <p>
              <a routerLink="/withholding-checks/supplier-invoices">{{
                i18n.t('supplierInvoices.title')
              }}</a>
            </p>
          </section>
        }
        @if (listed.subcontractors?.length) {
          <section class="card" aria-labelledby="uninvoiced-subcontractors">
            <h2 id="uninvoiced-subcontractors">{{ i18n.t('uninvoiced.subcontractors') }}</h2>
            <p class="muted small">{{ i18n.t('uninvoiced.subcontractorsHint') }}</p>
            <ul class="rows">
              @for (one of listed.subcontractors; track $index) {
                <li class="row" [attr.data-subcontractor]="one.employerName">
                  <div class="row-main">
                    <span class="row-title">{{ one.employerName }}</span>
                    <span class="row-meta">{{
                      names(
                        one.projectLabel,
                        one.worksiteLabels.join(', '),
                        i18n.t(one.days === 1 ? 'uninvoiced.oneDay' : 'uninvoiced.someDays', {
                          count: one.days,
                          from: i18n.formatLocalDate(one.firstOn),
                          to: i18n.formatLocalDate(one.lastOn),
                        })
                      )
                    }}</span>
                    @if (!one.hasNumber) {
                      <span class="row-meta" data-no-number>{{
                        i18n.t('uninvoiced.noNumber')
                      }}</span>
                    }
                  </div>
                </li>
              }
            </ul>
            <p>
              <a routerLink="/withholding-checks/supplier-invoices">{{
                i18n.t('supplierInvoices.title')
              }}</a>
            </p>
          </section>
        }
      }
    </div>
  `,
})
export default class UninvoicedWork implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly listed = signal<UninvoicedList | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** The line whose reason is being written. */
  protected readonly open = signal<string | null>(null);

  ngOnInit(): void {
    void this.run(() => Promise.resolve());
  }

  protected today(): string {
    return localToday(this.company.timeZone());
  }

  protected readonly key = (project: ListedProject, line: WorkLine): string =>
    `${project.id}/${line.kind}`;

  protected readonly names = (...parts: readonly (string | null)[]): string =>
    parts.filter((part) => part !== null).join(' · ');

  protected title(line: WorkLine): string {
    return this.i18n.t(`uninvoiced.kind.${line.kind}`, {
      count: line.count,
      hours: new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 2 }).format(
        line.minutes / 60,
      ),
    });
  }

  protected meta(line: WorkLine): string {
    const day = (value: string): string => this.i18n.formatLocalDate(value);
    const { oldest, latest, invoiceBy, onDraft, cents } = line;
    const weeks = line.kind === 'hours';
    return this.names(
      cents === 0
        ? null
        : this.i18n.t('uninvoiced.amount', { amount: formatEuro(cents, this.i18n.locale()) }),
      oldest === null || latest === null || line.kind === 'extras'
        ? null
        : oldest === latest
          ? this.i18n.t(weeks ? 'uninvoiced.week' : 'uninvoiced.day', { day: day(oldest) })
          : this.i18n.t(weeks ? 'uninvoiced.weeks' : 'uninvoiced.days', {
              from: day(oldest),
              to: day(latest),
            }),
      invoiceBy === null || line.dismissed !== null
        ? null
        : this.i18n.t(invoiceBy < this.today() ? 'uninvoiced.late' : 'uninvoiced.by', {
            day: day(invoiceBy),
          }),
      onDraft === 0 ? null : this.i18n.t('uninvoiced.onDraft', { count: onDraft }),
    );
  }

  protected press(project: ListedProject, line: WorkLine): void {
    if (line.dismissed === null)
      this.open.update((open) =>
        open === this.key(project, line) ? null : this.key(project, line),
      );
    else
      void this.run(() =>
        this.api.send('DELETE', `/uninvoiced-work/${project.id}?kind=${line.kind}`),
      );
  }

  protected dismiss(event: Event, project: ListedProject, line: WorkLine): Promise<void> {
    event.preventDefault();
    const form = new FormData(event.target as HTMLFormElement);
    const text = (name: string): string => {
      const value = form.get(name);
      return typeof value === 'string' ? value.trim() : '';
    };
    return this.run(async () => {
      await this.api.send('PUT', `/uninvoiced-work/${project.id}`, {
        kind: line.kind,
        through: text('through') || null,
        reason: text('reason'),
      });
      this.open.set(null);
      this.message.set({ text: this.i18n.t('office.saved'), error: false });
    });
  }

  private async run(action: () => Promise<unknown>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      this.listed.set(await this.api.get<UninvoicedList>('/uninvoiced-work'));
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
