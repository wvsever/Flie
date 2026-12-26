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
import { localToday } from '../shared/today';
import {
  WAGE_CATEGORIES,
  starterTerms,
  wageCategoryOn,
  type DatedWageCategory,
  type WageCategory,
  type WorkerWageCategory,
} from '../shared/wage-categories';

/** The public database of minimum wages of the federal employment service. */
const MINIMUM_WAGES = 'https://www.minimumlonen.be';

interface WorkerRow {
  readonly id: string;
  readonly name: string;
  readonly values: readonly WorkerWageCategory[];
  readonly current: WorkerWageCategory | null;
  /** The dates that count if this worker is starting out, in words. */
  readonly starter: string | null;
}

/**
 * Each worker's wage category, from a date (BC35, ADR 0077), for administrators, linked from the
 * payroll export. The employer decides the category (PC 124 agreement of 12 June 2014, art. 12);
 * the page repeats what each one covers, suggests none, and states no wage.
 */
@Component({
  selector: 'flie-wage-categories',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        </p>
        <h1>{{ i18n.t('wageCategories.title') }}</h1>
        <p class="muted">{{ i18n.t('wageCategories.intro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="wage-categories-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <section class="card" aria-labelledby="wage-add-heading">
        <h2 id="wage-add-heading">{{ i18n.t('wageCategories.addTitle') }}</h2>
        <form class="form" (submit)="$event.preventDefault(); add()">
          <div class="field">
            <label class="field-label" for="wage-worker">{{
              i18n.t('wageCategories.worker')
            }}</label>
            <select id="wage-worker" required (change)="workerId.set($any($event.target).value)">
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
            <label class="field-label" for="wage-category">{{
              i18n.t('wageCategories.category')
            }}</label>
            <select
              id="wage-category"
              aria-describedby="wage-category-hint"
              (change)="category.set($any($event.target).value)"
            >
              @for (option of categories; track option) {
                <option [value]="option" [selected]="option === category()">
                  {{ name(option) }}
                </option>
              }
              <option value="" [selected]="category() === ''">
                {{ i18n.t('wageCategories.none') }}
              </option>
            </select>
            <span id="wage-category-hint" class="muted small">{{ hint() }}</span>
          </div>
          @if (mayLead()) {
            <label class="check">
              <input
                type="checkbox"
                [checked]="crewLeader()"
                (change)="crewLeader.set($any($event.target).checked)"
              />
              <span>{{ i18n.t('wageCategories.crewLeader') }}</span>
            </label>
            <p class="muted small">{{ i18n.t('wageCategories.crewLeaderPay') }}</p>
          }
          <div class="field">
            <label class="field-label" for="wage-from">{{ i18n.t('wageCategories.from') }}</label>
            <input
              id="wage-from"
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
      <section class="card" aria-labelledby="wage-list-heading">
        <h2 id="wage-list-heading">{{ i18n.t('wageCategories.listTitle') }}</h2>
        <ul class="rows">
          @for (row of rows(); track row.id) {
            <li class="row" [attr.data-worker]="row.id">
              <div class="row-main">
                <span class="row-title">{{ row.name }}</span>
                <span class="row-meta" data-current>{{
                  row.current === null ? i18n.t('wageCategories.noneToday') : describe(row.current)
                }}</span>
                @if (row.starter; as starter) {
                  <span class="small" data-starter>{{ starter }}</span>
                }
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
            <li class="muted">{{ i18n.t('wageCategories.empty') }}</li>
          }
        </ul>
      </section>
      <p class="small">
        {{ i18n.t('wageCategories.minimum') }}
        <a [href]="minimumWages" target="_blank" rel="noopener noreferrer">{{
          i18n.t('wageCategories.minimumLink')
        }}</a>
      </p>
      <p class="muted small">{{ i18n.t('wageCategories.starter.note') }}</p>
      <p class="muted small">{{ i18n.t('wageCategories.source') }}</p>
    </div>
  `,
})
export class WageCategories implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly categories = WAGE_CATEGORIES;
  protected readonly minimumWages = MINIMUM_WAGES;
  private readonly values = signal<readonly WorkerWageCategory[]>([]);
  private readonly workers = signal<readonly Worker[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly workerId = signal('');
  /** '' records that the company states none from the date. */
  protected readonly category = signal<WageCategory | ''>('I');
  protected readonly crewLeader = signal(false);
  protected readonly startsOn = signal('');
  protected readonly active = computed(() =>
    this.workers()
      .filter((worker) => worker.active && !worker.erased)
      .sort((a, b) => a.displayName.localeCompare(b.displayName)),
  );
  protected readonly mayLead = computed(
    () => this.category() !== '' && this.category() !== 'foreman',
  );
  protected readonly hint = computed(() => {
    const category = this.category();
    return this.i18n.t(
      category === '' ? 'wageCategories.hint.none' : `wageCategories.hint.${category}`,
    );
  });
  /** Every worker with a recorded value, by name, newest value first. */
  protected readonly rows = computed((): WorkerRow[] => {
    const today = localToday(this.company.timeZone());
    const names = new Map(this.workers().map((worker) => [worker.id, worker.displayName]));
    const active = new Set(this.active().map((worker) => worker.id));
    return [...new Set(this.values().map((value) => value.workerId))]
      .map((id) => {
        const values = this.values()
          .filter((value) => value.workerId === id)
          .sort((a, b) => b.startsOn.localeCompare(a.startsOn));
        return {
          id,
          name: names.get(id) ?? this.i18n.t('wageCategories.unknownWorker'),
          values,
          current: wageCategoryOn(values, today),
          starter: active.has(id) ? this.starter(values, today) : null,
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

  protected name(category: WageCategory): string {
    return category === 'foreman'
      ? this.i18n.t('wageCategories.foreman')
      : this.i18n.t('wageCategories.named', { category: category.replace('-', ' ') });
  }

  private starter(values: readonly WorkerWageCategory[], today: string): string | null {
    const terms = starterTerms(values, today);
    if (terms === null) return null;
    const from = this.i18n.formatLocalDate(terms.from);
    if (terms.kind === 'assess')
      return this.i18n.t('wageCategories.starter.assess', {
        from,
        by: this.i18n.formatLocalDate(terms.by),
      });
    const secondA = this.i18n.formatLocalDate(terms.secondA);
    return terms.second === null
      ? this.i18n.t('wageCategories.starter.secondA', { from, secondA })
      : this.i18n.t('wageCategories.starter.trained', {
          from,
          second: this.i18n.formatLocalDate(terms.second),
          secondA,
        });
  }

  protected describe(value: DatedWageCategory): string {
    if (value.category === null) return this.i18n.t('wageCategories.none');
    const name = this.name(value.category);
    return value.crewLeader ? this.i18n.t('wageCategories.leads', { category: name }) : name;
  }

  protected dated(value: DatedWageCategory): string {
    return this.i18n.t('wageCategories.since', {
      value: this.describe(value),
      from: this.i18n.formatLocalDate(value.startsOn),
    });
  }

  protected async add(): Promise<void> {
    const worker = this.active().find((w) => w.id === this.workerId());
    if (worker === undefined) return;
    const value: WorkerWageCategory = {
      id: crypto.randomUUID(),
      workerId: worker.id,
      category: this.category() || null,
      crewLeader: this.mayLead() && this.crewLeader(),
      startsOn: this.startsOn(),
    };
    await this.run(async () => {
      await this.api.send('POST', '/payroll/wage-categories', value);
      this.crewLeader.set(false);
      return this.i18n.t('wageCategories.added', {
        name: worker.displayName,
        value: this.dated(value),
      });
    });
  }

  protected async remove(name: string, value: WorkerWageCategory): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/payroll/wage-categories/${value.id}`);
      return this.i18n.t('wageCategories.removed', { name, value: this.dated(value) });
    });
  }

  private async load(): Promise<void> {
    try {
      const { categories } = await this.api.get<{ categories: WorkerWageCategory[] }>(
        '/payroll/wage-categories',
      );
      this.values.set(categories);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('wage-categories-notice'));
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
    if (error instanceof ApiError)
      key = error.reason === 'date-taken' ? 'wageCategories.dateTaken' : error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
