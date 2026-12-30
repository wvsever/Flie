import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Worker } from '../api/models';
import { ITEM_KINDS, type WorkerItem } from './office-rules';
import { PrintButton } from './print-button';
import { RegisterForm, type FormField } from './register-form';
import { RegisterPage } from './register-page';

/**
 * Things handed to workers and returned (BC72, ADR 0138), for administrators while the company
 * chooses to record them: a line per thing, what somebody still has, and a receipt to sign on
 * paper. Flie keeps no size, value or signature and works out no deduction from a wage.
 */
@Component({
  selector: 'flie-worker-items',
  imports: [RouterLink, RegisterForm, PrintButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('workerItems.title') }}</h1>
        <p class="muted">{{ i18n.t('workerItems.hint') }}</p>
        <p>
          <a routerLink="/workers">{{ i18n.t('workers.title') }}</a> ·
          <a routerLink="/tools">{{ i18n.t('tools.title') }}</a>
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
      @if (enabled() === false) {
        <p class="notice" role="note">
          {{ i18n.t('workerItems.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      }
      @if (enabled()) {
        <section class="card" aria-labelledby="item-form">
          <h2 id="item-form">
            {{ i18n.t(editing() === null ? 'workerItems.add' : 'workerItems.changing') }}
          </h2>
          <flie-register-form
            prefix="item"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null"
            (saved)="save($event)"
            (cancelled)="reset()"
          />
        </section>
        <section class="card" aria-labelledby="item-list">
          <h2 id="item-list">{{ i18n.t('workerItems.list') }}</h2>
          @for (person of people(); track person.id) {
            <h3>
              {{ person.name }}
              @if (person.left !== null) {
                <span class="badge" data-status="expired">{{
                  i18n.t('workerItems.left', { date: date(person.left) })
                }}</span>
              }
            </h3>
            <ul class="rows">
              @for (item of person.items; track item.id) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ label(item) }}</span>
                    <span class="row-meta">{{ details(item) }}</span>
                    @if (item.returnedOn === null) {
                      <a
                        class="small"
                        routerLink="/payroll/wage-deduction"
                        [queryParams]="{ item: item.id }"
                        [attr.aria-label]="i18n.t('wageDeduction.openLost') + ' ' + label(item)"
                        >{{ i18n.t('wageDeduction.openLost') }}</a
                      >
                    }
                  </div>
                  <div class="row-actions">
                    @if (item.returnedOn === null) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="i18n.t('workerItems.backOne', { name: label(item) })"
                        (click)="back(item)"
                      >
                        {{ i18n.t('workerItems.back') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.changeOne', { name: label(item) })"
                      (click)="edit(item)"
                    >
                      {{ i18n.t('office.change') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: label(item) })"
                      (click)="remove(item, label(item))"
                    >
                      {{ i18n.t('office.remove') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
            @if (person.out.length > 0) {
              <button
                type="button"
                class="btn btn-secondary"
                [attr.aria-expanded]="receipt() === person.id"
                [attr.aria-label]="i18n.t('workerItems.receipt') + ': ' + person.name"
                (click)="receipt.set(receipt() === person.id ? null : person.id)"
              >
                {{ i18n.t('workerItems.receipt') }}
              </button>
            }
            @if (receipt() === person.id) {
              <flie-print-button [sheet]="sheet" />
              <article
                #sheet
                class="print-sheet"
                tabindex="0"
                [attr.aria-label]="i18n.t('workerItems.receipt')"
              >
                <h3>{{ i18n.t('workerItems.receipt') }}</h3>
                <p>{{ company.name() }}</p>
                <p>{{ i18n.t('workerItems.received', { name: person.name }) }}</p>
                <ul>
                  @for (item of person.out; track item.id) {
                    <li>
                      {{ label(item) }},
                      {{ i18n.t('workerItems.givenShown', { date: date(item.givenOn) }) }}
                    </li>
                  }
                </ul>
                <p>{{ i18n.t('workerItems.sign') }}</p>
              </article>
            }
          } @empty {
            <p class="muted">{{ i18n.t('workerItems.none') }}</p>
          }
          @if (returned() > 0) {
            <button
              type="button"
              class="link-button"
              [attr.aria-pressed]="all()"
              (click)="all.set(!all())"
            >
              {{ i18n.t('workerItems.returned', { count: returned() }) }}
            </button>
          }
          <p class="small muted">{{ i18n.t('workerItems.source') }}</p>
        </section>
      }
    </div>
  `,
})
export class WorkerItems extends RegisterPage<WorkerItem> {
  protected readonly path = '/worker-items';
  private readonly workers = signal<readonly Worker[]>([]);
  protected readonly all = signal(false);
  /** The person whose receipt is open; one at a time, so printing never prints two. */
  protected readonly receipt = signal<string | null>(null);
  protected readonly returned = computed(
    () => this.records().filter((item) => item.returnedOn !== null).length,
  );
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'workerId',
      label: 'workerItems.worker',
      type: 'select',
      required: true,
      options: this.workers()
        .filter((worker) => worker.active || worker.id === this.editing()?.workerId)
        .map((worker) => ({ value: worker.id, label: worker.displayName })),
    },
    {
      name: 'kind',
      label: 'workerItems.kind',
      type: 'select',
      required: true,
      options: ITEM_KINDS.map((value) => ({
        value,
        label: this.i18n.t(`workerItems.kind.${value}`),
      })),
    },
    {
      name: 'name',
      label: 'workerItems.name',
      hint: 'workerItems.nameHint',
      type: 'text',
      max: 80,
      required: true,
    },
    { name: 'identifier', label: 'workerItems.identifier', type: 'text', max: 40 },
    {
      name: 'quantity',
      label: 'workerItems.quantity',
      type: 'number',
      min: 1,
      max: 999,
      required: true,
    },
    {
      name: 'givenOn',
      label: 'workerItems.givenOn',
      type: 'date',
      max: this.today(),
      required: true,
    },
    { name: 'returnedOn', label: 'workerItems.returnedOn', type: 'date', max: this.today() },
  ]);
  /** Everybody with something, those who left first. */
  protected readonly people = computed(() => {
    const today = this.today();
    return this.workers()
      .flatMap((worker) => {
        const mine = this.records().filter((item) => item.workerId === worker.id);
        const items = mine.filter((item) => this.all() || item.returnedOn === null);
        const out = mine.filter((item) => item.returnedOn === null);
        const last = worker.engagements
          .map((one) => one.endsOn ?? '9999')
          .sort()
          .at(-1);
        const left = last !== undefined && last < today && out.length > 0 ? last : null;
        return items.length === 0
          ? []
          : [{ id: worker.id, name: worker.displayName, items, out, left }];
      })
      .sort(
        (a, b) => Number(a.left === null) - Number(b.left === null) || a.name.localeCompare(b.name),
      );
  });

  constructor() {
    super();
    this.reset();
  }

  protected override async prepare(): Promise<void> {
    this.workers.set((await this.api.get<{ workers: Worker[] }>('/workers')).workers);
  }
  protected override reset(): void {
    super.reset();
    this.value.set({ quantity: 1, givenOn: this.today() });
  }
  protected label(item: WorkerItem): string {
    const name = item.quantity === 1 ? item.name : `${String(item.quantity)} × ${item.name}`;
    return item.identifier === null ? name : `${name} (${item.identifier})`;
  }
  protected details(item: WorkerItem): string {
    return [
      this.i18n.t(`workerItems.kind.${item.kind}`),
      this.i18n.t('workerItems.givenShown', { date: this.date(item.givenOn) }),
      item.returnedOn === null
        ? null
        : this.i18n.t('workerItems.returnedShown', { date: this.date(item.returnedOn) }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
  protected back(item: WorkerItem): Promise<void> {
    const { id, version, ...fields } = item;
    return this.run(async () => {
      await this.store(this.path, { id, version }, { ...fields, returnedOn: this.today() });
      return 'office.saved';
    });
  }
}
