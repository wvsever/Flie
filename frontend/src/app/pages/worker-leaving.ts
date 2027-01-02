import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  ViewEncapsulation,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type {
  ExpenseReceipt,
  Employer,
  Engagement,
  Member,
  TimesheetRow,
  VehicleView,
  Worker,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { pc124FitOn, type WorkerCategories } from '../shared/joint-committee';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import type { RestOwed } from '../shared/working-time';
import { readCatchUp } from './catch-up-ledger';
import type { WorkerItem } from './office-rules';
import { notGiven, type PayrollGiven } from './payroll-given-rules';
import type { DriverCard } from './tachograph-rules';
import type { WageClaim } from './wage-claim-rules';
import { holidaysAfter, leavingDates, weeksBefore } from './worker-leaving-rules';

interface PlanAnswer {
  readonly shifts: readonly { readonly workerId: string; readonly date: string }[];
  readonly absences: readonly { readonly workerId: string; readonly date: string }[];
}
/** What the worker still has on the sites; ending an engagement leaves it as it is. */
interface OpenWork {
  readonly assignments: readonly {
    readonly worksiteId: string;
    readonly siteLabel: string;
    readonly siteRole: 'crew' | 'supervisor';
    readonly startsOn: string;
    readonly endsOn: string | null;
  }[];
  readonly workOrders: readonly {
    readonly worksiteId: string;
    readonly siteLabel: string;
    readonly title: string;
    readonly plannedOn: string;
  }[];
}
/** One thing still open for the worker, with the page to settle it. */
interface LooseEnd {
  readonly text: string;
  readonly link: string;
  readonly label: MessageKey;
}
interface ReceiptList {
  readonly complete: boolean;
  readonly receipts: readonly ExpenseReceipt[];
}
/** The plan is read this many days after the last day: the most one request takes. */
const PLAN_DAYS = 62;

/**
 * When a worker of the own company leaves (BC53, ADR 0095): the dates counted from the last day,
 * what Flie still holds open, and two sheets to print. Administrators only. Nothing is stored,
 * sent or worked out in pay, and Flie asks no reason for the end.
 */
@Component({
  selector: 'flie-worker-leaving',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    @media print {
      body.printing-certificate * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-certificate:has(.leaving-certificate)
        :not(:has(.leaving-certificate), .leaving-certificate, .leaving-certificate *) {
        display: none;
      }
      body.printing-certificate .leaving-certificate,
      body.printing-certificate .leaving-certificate * {
        visibility: visible;
      }
      body.printing-certificate .leaving-certificate {
        position: absolute;
        inset: 0;
        border: 0;
      }
      .leaving-no-print {
        display: none !important;
      }
    }
  `,
  template: `
    <div class="page">
      <a class="back-link leaving-no-print" routerLink="/workers"
        >← {{ i18n.t('workers.title') }}</a
      >
      <header class="page-header">
        <h1>{{ i18n.t('leaving.title') }}</h1>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (found(); as one) {
        <p>
          <strong>{{ one.worker.displayName }}</strong>,
          {{
            i18n.t('leaving.period', {
              from: date(one.engagement.startsOn),
              to: date(one.lastDay),
            })
          }}
        </p>
        <section class="card" aria-labelledby="leaving-dates">
          <h2 id="leaving-dates">{{ i18n.t('leaving.dates') }}</h2>
          <ul>
            <li>{{ i18n.t('leaving.c4', { date: date(one.dates.certificate) }) }}</li>
            <li>{{ i18n.t('leaving.employment', { date: date(one.dates.certificate) }) }}</li>
            <li>{{ i18n.t('leaving.dimona', { date: date(one.dates.dimona) }) }}</li>
            <li>
              {{ i18n.t('leaving.wage') }}
              @if (construction() !== 'no') {
                {{ i18n.t('leaving.wage124') }}
              }
            </li>
            <li>{{ i18n.t('leaving.account', { date: date(one.dates.account) }) }}</li>
          </ul>
          @if (holidays(); as holidays) {
            @if (holidays.length > 0) {
              <p>{{ i18n.t('leaving.holidays') }}</p>
              <ul>
                @for (day of holidays; track day.date) {
                  <li>
                    {{ date(day.date) }}, {{ i18n.t(holidayKey(day.holiday)) }}
                    @if (day.construction) {
                      ({{ i18n.t('leaving.holiday124') }})
                    }
                  </li>
                }
              </ul>
              <p class="small">{{ i18n.t('leaving.holidaysIf') }}</p>
            }
          }
          <p class="small muted">{{ i18n.t('leaving.datesHint') }}</p>
        </section>

        <section class="card" aria-labelledby="leaving-open">
          <h2 id="leaving-open">{{ i18n.t('leaving.open') }}</h2>
          @if (reading()) {
            <p role="status">{{ i18n.t('common.loading') }}</p>
          } @else {
            <ul>
              @for (end of looseEnds(); track end.text) {
                <li>
                  {{ end.text }}
                  <a class="leaving-no-print" [routerLink]="end.link">{{ i18n.t(end.label) }}</a>
                </li>
              } @empty {
                <li>{{ i18n.t('leaving.nothing') }}</li>
              }
            </ul>
            @if (unread().length > 0) {
              <p class="notice small" role="status">
                {{ i18n.t('leaving.unread', { parts: unread().join(', ') }) }}
              </p>
            }
            <p class="small muted">{{ i18n.t('leaving.openHint') }}</p>
          }
          <button type="button" class="btn btn-secondary leaving-no-print" (click)="print(null)">
            {{ i18n.t('leaving.printFacts') }}
          </button>
        </section>

        <section class="card leaving-no-print" aria-labelledby="leaving-certificate-heading">
          <h2 id="leaving-certificate-heading">{{ i18n.t('leaving.certificate') }}</h2>
          <p class="small">{{ i18n.t('leaving.certificateHint') }}</p>
          <div class="field">
            <label class="field-label" for="leaving-work">{{ i18n.t('leaving.work') }}</label>
            <input
              id="leaving-work"
              maxlength="160"
              autocomplete="off"
              [value]="work()"
              (input)="work.set($any($event.target).value)"
            />
          </div>
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="work().trim() === ''"
            (click)="print('printing-certificate')"
          >
            {{ i18n.t('leaving.printCertificate') }}
          </button>
        </section>
        <!-- Only the dates and the kind of work: art. 21 allows nothing else on it. -->
        <article
          class="card leaving-certificate"
          [class.leaving-no-print]="printing() === null"
          [attr.aria-label]="i18n.t('leaving.certificate')"
        >
          <h2>{{ i18n.t('leaving.certificate') }}</h2>
          <p>
            {{
              i18n.t('leaving.certificateText', {
                company: company.name(),
                worker: one.worker.displayName,
                from: date(one.engagement.startsOn),
                to: date(one.lastDay),
              })
            }}
          </p>
          <p>{{ i18n.t('leaving.work') }}: {{ work().trim() || '…' }}</p>
          <p>{{ i18n.t('leaving.signature') }}</p>
        </article>
        <p class="small muted">{{ i18n.t('leaving.source') }}</p>
      }
    </div>
  `,
})
export class WorkerLeaving implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** The engagement's id, from the address. */
  readonly id = input.required<string>();

  protected readonly error = signal<string | null>(null);
  protected readonly work = signal('');
  protected readonly printing = signal<string | null>(null);
  private readonly worker = signal<Worker | null>(null);
  private readonly engagement = signal<Engagement | null>(null);
  protected readonly reading = signal(true);
  protected readonly looseEnds = signal<readonly LooseEnd[]>([]);
  protected readonly unread = signal<readonly string[]>([]);
  private readonly categories = signal<WorkerCategories | null>(null);

  protected readonly found = computed(() => {
    const worker = this.worker();
    const engagement = this.engagement();
    const lastDay = engagement?.endsOn ?? null;
    if (worker === null || engagement === null || lastDay === null) return null;
    return { worker, engagement, lastDay, dates: leavingDates(lastDay) };
  });
  protected readonly construction = computed(() => {
    const one = this.found();
    return one === null ? 'no' : pc124FitOn(this.categories(), one.worker.id, one.lastDay);
  });
  protected readonly holidays = computed(() => {
    const one = this.found();
    return one === null
      ? []
      : holidaysAfter(one.engagement.startsOn, one.lastDay, this.construction() !== 'no');
  });

  ngOnInit(): void {
    void this.load();
  }

  protected date(value: string): string {
    return this.i18n.formatLocalDate(value);
  }

  protected holidayKey<T extends string>(holiday: T): `calendar.holiday.${T}` {
    return `calendar.holiday.${holiday}`;
  }

  protected print(only: string | null): void {
    // Set on the element too, so the sheet is in the print before Angular draws it again.
    this.printing.set(only);
    const sheet = document.querySelector('.leaving-certificate');
    sheet?.classList.toggle('leaving-no-print', only === null);
    if (only !== null) document.body.classList.add(only);
    const done = (): void => {
      if (only !== null) document.body.classList.remove(only);
      this.printing.set(null);
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }

  private async load(): Promise<void> {
    try {
      const [{ workers }, { employers }] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ employers: Employer[] }>('/employers'),
      ]);
      const own = new Set(employers.filter((one) => one.ownCompany).map((one) => one.id));
      const worker = workers.find((one) => one.engagements.some((e) => e.id === this.id()));
      const engagement = worker?.engagements.find((one) => one.id === this.id());
      if (
        worker === undefined ||
        worker.erased ||
        engagement === undefined ||
        engagement.endsOn === null ||
        !own.has(engagement.employerId)
      ) {
        this.error.set(this.i18n.t('leaving.notFound'));
        return;
      }
      this.worker.set(worker);
      this.engagement.set(engagement);
      await this.readOpen(worker, engagement, engagement.endsOn);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.reading.set(false);
    }
  }

  /** Each part is read on its own, so one that fails is named and the others still show. */
  private async readOpen(worker: Worker, engagement: Engagement, lastDay: string): Promise<void> {
    const today = localToday(this.company.timeZone());
    // A later engagement takes over: what lies in it is not a loose end of this one.
    const next = worker.engagements
      .map((one) => one.startsOn)
      .filter((day) => day > lastDay)
      .sort()[0];
    const after = (day: string): boolean => day > lastDay && (next === undefined || day < next);
    const failed: string[] = [];
    const part = async (name: MessageKey, read: () => Promise<LooseEnd[]>): Promise<LooseEnd[]> => {
      try {
        return await read();
      } catch {
        failed.push(this.i18n.t(name));
        return [];
      }
    };
    const dates = (days: readonly string[]): string =>
      [...new Set(days)]
        .sort()
        .map((day) => this.date(day))
        .join('; ');
    const line = (
      key: MessageKey,
      days: readonly string[],
      link: string,
      label: MessageKey,
    ): LooseEnd[] =>
      days.length === 0 ? [] : [{ text: this.i18n.t(key, { days: dates(days) }), link, label }];

    void this.api.get<WorkerCategories>('/worker-categories').then(
      (categories) => {
        this.categories.set(categories);
      },
      () => undefined,
    );
    const from = shiftDays(lastDay, 1);
    const parts = await Promise.all([
      part('nav.plan', async () => {
        const plan = await this.api.get<PlanAnswer>(
          `/plan?from=${from}&to=${shiftDays(from, PLAN_DAYS)}`,
        );
        const mine = (list: PlanAnswer['shifts']): string[] =>
          list.filter((one) => one.workerId === worker.id && after(one.date)).map((o) => o.date);
        return [
          ...line('leaving.shifts', mine(plan.shifts), '/plan', 'nav.plan'),
          ...line('leaving.absences', mine(plan.absences), '/plan', 'nav.plan'),
        ];
      }),
      part('nav.timesheets', async () => {
        const weeks = weeksBefore(lastDay, today, mondayOf);
        const rows = await Promise.all(
          weeks.map((week) =>
            this.api.get<{ timesheets: TimesheetRow[] }>(`/timesheets?week=${week}`),
          ),
        );
        const open = weeks.filter((_, index) =>
          rows[index]?.timesheets.some(
            (row) => row.workerId === worker.id && row.sessionCount > 0 && row.state !== 'approved',
          ),
        );
        return line('leaving.weeks', open, '/timesheets', 'nav.timesheets');
      }),
      part('leaving.givenPart', async () => {
        const last = mondayOf(lastDay < today ? lastDay : today);
        const from = mondayOf(engagement.startsOn);
        if (from > last) return [];
        const { since, weeks } = await this.api.get<PayrollGiven>(
          `/payroll/given?worker=${worker.id}&from=${from}&to=${last}`,
        );
        return line('leaving.notGiven', notGiven(since, weeks), '/payroll', 'payroll.title');
      }),
      part('leaving.restPart', async () => {
        const { lines } = await readCatchUp(this.api, this.i18n, today);
        const owed = lines.filter(
          (rest: RestOwed) =>
            rest.workerId === worker.id &&
            rest.state !== 'granted' &&
            rest.date >= engagement.startsOn &&
            rest.date <= lastDay,
        );
        return line(
          'leaving.rest',
          owed.map((rest) => rest.date),
          '/timesheets',
          'nav.timesheets',
        );
      }),
      part('nav.vehicles', async () => {
        const { vehicles } = await this.api.get<{ vehicles: VehicleView[] }>('/vehicles');
        return vehicles
          .filter((vehicle) =>
            vehicle.assignments.some(
              (one) =>
                one.workerId === worker.id &&
                (one.endsOn === null ? next === undefined : after(one.endsOn)),
            ),
          )
          .map((vehicle) => ({
            text: this.i18n.t('leaving.vehicle', { vehicle: vehicle.label }),
            link: '/vehicles',
            label: 'nav.vehicles',
          }));
      }),
      part('workerItems.title', async () => {
        const { records } = await this.api.get<{ records: WorkerItem[] }>('/worker-items');
        const out = records.filter((o) => o.workerId === worker.id && o.returnedOn === null);
        return out.length === 0 || next !== undefined
          ? []
          : [
              {
                text: this.i18n.t('leaving.items', {
                  items: out.map((item) => item.name).join(', '),
                }),
                link: '/worker-items',
                label: 'workerItems.title',
              },
            ];
      }),
      part('driverCards.title', async () => {
        const { records } = await this.api.get<{ records: DriverCard[] }>('/driver-cards');
        return records.some(
          ({ engagementId, downloadedOn }) =>
            engagementId === engagement.id && (downloadedOn === null || downloadedOn < lastDay),
        )
          ? [
              {
                text: this.i18n.t('leaving.driverCard'),
                link: '/tachographs',
                label: 'driverCards.title',
              },
            ]
          : [];
      }),
      part('wageClaims.title', async () => {
        if (next !== undefined) return [];
        const { records } = await this.api.get<{ records: WageClaim[] }>('/wage-claims');
        return records.some((one) => one.workerId === worker.id && one.closedOn === null)
          ? [
              {
                text: this.i18n.t('leaving.wageClaim'),
                link: '/payroll/wage-claims',
                label: 'wageClaims.title',
              },
            ]
          : [];
      }),
      part('leaving.sitesPart', async () => {
        if (next !== undefined) return [];
        const { assignments, workOrders } = await this.api.get<OpenWork>(
          `/workers/${worker.id}/open-work`,
        );
        return [
          ...assignments
            .filter(({ endsOn }) => endsOn === null || endsOn > lastDay)
            .map(({ worksiteId, siteLabel, siteRole }) => ({
              text: this.i18n.t(siteRole === 'supervisor' ? 'leaving.leads' : 'leaving.crew', {
                site: siteLabel,
              }),
              link: `/sites/${worksiteId}`,
              label: 'nav.sites' as const,
            })),
          // Before the last day somebody can still finish what was planned by then.
          ...workOrders
            .filter(({ plannedOn }) => lastDay < today || plannedOn > lastDay)
            .map(({ worksiteId, siteLabel, title, plannedOn }) => ({
              text: this.i18n.t('leaving.workOrder', {
                title,
                site: siteLabel,
                day: this.date(plannedOn),
              }),
              link: `/sites/${worksiteId}`,
              label: 'nav.sites' as const,
            })),
        ];
      }),
      part('expenseReceipts.title', async () => {
        const mine = ({ workerId, spentOn }: ExpenseReceipt): boolean =>
          workerId === worker.id && spentOn >= engagement.startsOn && spentOn <= lastDay;
        // Every receipt that waits for a decision comes with any period.
        const [waiting, repay] = await Promise.all([
          this.api.get<ReceiptList>(`/expense-receipts?from=${today}&to=${today}`),
          this.api.get<ReceiptList>('/expense-receipts/repayment'),
        ]);
        if (!waiting.complete || !repay.complete) failed.push(this.i18n.t('expenseReceipts.title'));
        const open = waiting.receipts.filter((one) => one.state === 'submitted' && mine(one));
        const cents = repay.receipts.filter(mine).reduce((sum, one) => sum + one.amountCents, 0);
        return [
          ...line(
            'leaving.receiptsWaiting',
            open.map(({ spentOn }) => spentOn),
            '/expense-receipts',
            'expenseReceipts.title',
          ),
          ...(cents === 0
            ? []
            : [
                {
                  text: this.i18n.t('leaving.receiptsRepay', {
                    amount: formatEuro(cents, this.i18n.locale()),
                  }),
                  link: '/expense-receipts',
                  label: 'expenseReceipts.title' as const,
                },
              ]),
        ];
      }),
      part('nav.people', async () => {
        if (worker.userId === null || next !== undefined) return [];
        const { members } = await this.api.get<{ members: Member[] }>('/members');
        return members.some((one) => one.id === worker.userId && one.status === 'active')
          ? [{ text: this.i18n.t('leaving.login'), link: '/people', label: 'nav.people' }]
          : [];
      }),
    ]);
    this.looseEnds.set(parts.flat());
    this.unread.set(failed);
  }
}
