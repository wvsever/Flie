import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import {
  TOOL_TRADE_IDS,
  TOOL_TRADES,
  toolsOn,
  type OwnTools,
  type ToolTrade,
} from '../shared/pay-records';
import { localToday } from '../shared/today';

interface WorkerRow {
  readonly id: string;
  readonly name: string;
  readonly values: readonly OwnTools[];
  readonly current: OwnTools | null;
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'date-taken': 'payRecords.toolsDateTaken',
  'choice-off': 'payRecords.off',
};

/**
 * Which workers own every tool on the sector's list for their trade, from a date (BC35, ADR 0118),
 * for administrators, linked from the payroll export while the company records it. The payroll
 * office works out the allowance for wear (agreement 123026/CO/124, art. 3, A).
 */
@Component({
  selector: 'flie-own-tools',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        </p>
        <h1>{{ i18n.t('payRecords.toolsTitle') }}</h1>
        <p class="muted">{{ i18n.t('payRecords.toolsIntro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="own-tools-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (enabled() === false) {
        <p class="notice" role="note">
          {{ i18n.t('payRecords.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      } @else {
        <section class="card" aria-labelledby="tools-add-heading">
          <h2 id="tools-add-heading">{{ i18n.t('payRecords.toolsAdd') }}</h2>
          <form class="form" (submit)="$event.preventDefault(); add()">
            <div class="field">
              <label class="field-label" for="tools-worker">{{
                i18n.t('wageCategories.worker')
              }}</label>
              <select id="tools-worker" required (change)="workerId.set($any($event.target).value)">
                <option value="" [selected]="workerId() === ''">
                  {{ i18n.t('wageCategories.workerChoose') }}
                </option>
                @for (worker of active(); track worker.id) {
                  <option [value]="worker.id" [selected]="worker.id === workerId()">
                    {{ worker.displayName }}
                  </option>
                }
              </select>
            </div>
            <div class="field">
              <label class="field-label" for="tools-trade">{{ i18n.t('payRecords.trade') }}</label>
              <select
                id="tools-trade"
                aria-describedby="tools-trade-hint"
                (change)="trade.set($any($event.target).value)"
              >
                @for (option of trades; track option) {
                  <option [value]="option" [selected]="option === trade()">
                    {{ i18n.t(tradeKey(option)) }}
                  </option>
                }
                <option value="" [selected]="trade() === ''">
                  {{ i18n.t('payRecords.trade.none') }}
                </option>
              </select>
              <span id="tools-trade-hint" class="muted small">{{ hint() }}</span>
            </div>
            <div class="field">
              <label class="field-label" for="tools-from">{{
                i18n.t('wageCategories.from')
              }}</label>
              <input
                id="tools-from"
                type="date"
                required
                [value]="startsOn()"
                (input)="startsOn.set($any($event.target).value)"
              />
            </div>
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('wageCategories.add') }}
            </button>
          </form>
        </section>
        <section class="card" aria-labelledby="tools-list-heading">
          <h2 id="tools-list-heading">{{ i18n.t('wageCategories.listTitle') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.id) {
              <li class="row" [attr.data-worker]="row.id">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta" data-current>{{ today(row.current) }}</span>
                  <ul class="rows">
                    @for (value of row.values; track value.id) {
                      <li class="row">
                        <span class="row-main small">{{ dated(value) }}</span>
                        <div class="row-actions">
                          <button
                            type="button"
                            class="btn btn-secondary"
                            [disabled]="busy()"
                            [attr.aria-label]="
                              i18n.t('wageCategories.removeOne', {
                                name: row.name,
                                value: dated(value),
                              })
                            "
                            (click)="remove(row.name, value)"
                          >
                            {{ i18n.t('wageCategories.remove') }}
                          </button>
                        </div>
                      </li>
                    }
                  </ul>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('payRecords.toolsEmpty') }}</li>
            }
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('payRecords.toolsSource') }}</p>
    </div>
  `,
})
export class OwnToolsPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly trades = TOOL_TRADE_IDS;
  /** Null until read. */
  protected readonly enabled = signal<boolean | null>(null);
  private readonly values = signal<readonly OwnTools[]>([]);
  private readonly workers = signal<readonly Worker[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly workerId = signal('');
  /** '' records that from the date the worker no longer owns every tool. */
  protected readonly trade = signal<ToolTrade | ''>('bricklaying');
  protected readonly startsOn = signal('');
  protected readonly active = computed(() =>
    this.workers()
      .filter((worker) => worker.active && !worker.erased)
      .sort((a, b) => a.displayName.localeCompare(b.displayName)),
  );
  protected readonly hint = computed(() => {
    const trade = this.trade();
    if (trade === '') return this.i18n.t('payRecords.trade.noneHint');
    const { item, perHour } = TOOL_TRADES[trade];
    return this.i18n.t('payRecords.trade.hint', {
      item,
      amount: new Intl.NumberFormat(this.i18n.locale(), {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 3,
      }).format(perHour),
    });
  });
  /** Every worker with a recorded value, by name, newest value first. */
  protected readonly rows = computed((): WorkerRow[] => {
    const today = localToday(this.company.timeZone());
    const names = new Map(this.workers().map((worker) => [worker.id, worker.displayName]));
    return [...new Set(this.values().map((value) => value.workerId))]
      .map((id) => {
        const values = this.values()
          .filter((value) => value.workerId === id)
          .sort((a, b) => b.startsOn.localeCompare(a.startsOn));
        return {
          id,
          name: names.get(id) ?? this.i18n.t('wageCategories.unknownWorker'),
          values,
          current: toolsOn(values, today),
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  });

  ngOnInit(): void {
    this.startsOn.set(localToday(this.company.timeZone()));
    void this.load();
    void this.api
      .get<{ workers: Worker[] }>('/workers')
      .then(({ workers }) => {
        this.workers.set(workers);
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected tradeKey(trade: ToolTrade): MessageKey {
    return `payRecords.trade.${trade}`;
  }

  private describe(value: OwnTools): string {
    return this.i18n.t(value.trade === null ? 'payRecords.trade.none' : this.tradeKey(value.trade));
  }

  protected today(value: OwnTools | null): string {
    return value === null ? this.i18n.t('payRecords.toolsNoneToday') : this.describe(value);
  }

  protected dated(value: OwnTools): string {
    return this.i18n.t('wageCategories.since', {
      value: this.describe(value),
      from: this.i18n.formatLocalDate(value.startsOn),
    });
  }

  protected async add(): Promise<void> {
    const worker = this.active().find((w) => w.id === this.workerId());
    if (worker === undefined || this.startsOn() === '') return;
    const value: OwnTools = {
      id: crypto.randomUUID(),
      workerId: worker.id,
      trade: this.trade() || null,
      startsOn: this.startsOn(),
    };
    await this.run(async () => {
      await this.api.send('POST', '/payroll/own-tools', value);
      return this.i18n.t('wageCategories.added', {
        name: worker.displayName,
        value: this.dated(value),
      });
    });
  }

  protected async remove(name: string, value: OwnTools): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/payroll/own-tools/${value.id}`);
      return this.i18n.t('wageCategories.removed', { name, value: this.dated(value) });
    });
  }

  private async load(): Promise<void> {
    try {
      const { enabled, tools } = await this.api.get<{ enabled: boolean; tools: OwnTools[] }>(
        '/payroll/own-tools',
      );
      this.enabled.set(enabled);
      this.values.set(tools);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('own-tools-notice'));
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
    if (error instanceof ApiError) key = REFUSALS[error.reason ?? ''] ?? error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
