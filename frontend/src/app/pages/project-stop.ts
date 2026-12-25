import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday } from '../shared/today';
import { formatQuantity, unitKey } from './invoice-rules';
import { ProjectStopInvoice } from './project-stop-invoice';
import { ProjectStopSheet } from './project-stop-sheet';
import {
  STOP_REASONS,
  STOP_TOLD,
  type ProjectStop,
  type ProjectStopPage,
  type StopGoods,
} from './project-stop-rules';

interface DraftMaterial {
  readonly description: string;
  readonly amount: string;
  readonly returnable: string;
}
interface Draft {
  readonly reason: string;
  readonly stoppedOn: string;
  readonly told: string;
  readonly contractOn: string;
  readonly fixedPrice: string;
  readonly received: string;
  readonly done: Readonly<Record<string, string>>;
  readonly materials: readonly DraftMaterial[];
}
type Field = Exclude<keyof Draft, 'done' | 'materials'>;
const MATERIALS_MAX = 50;
const wholePercent = (text: string): number | null =>
  /^\d{1,3}$/.test(text.trim()) && Number(text) <= 100 ? Number(text) : null;

/**
 * A job that stops before it is done (BC93, ADR 0147). For administrators: who stopped it, what was
 * carried out and bought, and the sheet. For a supervisor: the hours, the goods and the shifts
 * still planned at their sites, without amounts. Flie cancels no shift or order by itself.
 */
@Component({
  selector: 'flie-project-stop',
  imports: [FormField, ProjectStopInvoice, ProjectStopSheet, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      min-width: 0;
      margin: 0;
      padding: 0.75rem;
      border: 1px solid var(--border);
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('stop.title') }}</h1>
        <p class="muted">{{ page()?.projectLabel }}</p>
        <p class="muted">{{ i18n.t('stop.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (page(); as page) {
        @if (page.stoppedOn !== null) {
          <p class="notice" role="note" data-stopped>
            {{ i18n.t('stop.stopped', { date: date(page.stoppedOn) }) }}
          </p>
        }
        <section class="card" aria-labelledby="stop-work">
          <h2 id="stop-work">{{ i18n.t('stop.work') }}</h2>
          <p data-hours>{{ hoursLine() }}</p>
          <h3>{{ i18n.t('stop.goods') }}</h3>
          <ul class="rows small">
            @for (goods of page.goods; track $index) {
              <li class="row">
                <span class="row-title">{{ goodsText(goods) }}</span>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('stop.goodsNone') }}</li>
            }
          </ul>
          <h3>{{ i18n.t('stop.shifts') }}</h3>
          <ul class="rows small" data-shifts>
            @for (shift of page.shifts; track shift.date + shift.worksiteId) {
              <li class="row">
                <span class="row-title">{{
                  i18n.t('stop.shift', {
                    date: date(shift.date),
                    site: shift.worksiteLabel,
                    people: shift.people,
                  })
                }}</span>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('stop.shiftsNone') }}</li>
            }
          </ul>
          @if (page.shifts.length > 0 && page.canManage) {
            <p>
              <a routerLink="/plan">{{ i18n.t('stop.toPlan') }}</a>
            </p>
          }
          @if (page.canManage) {
            <h3>{{ i18n.t('stop.orders') }}</h3>
            <ul class="rows small">
              @for (order of page.orders ?? []; track order.id) {
                <li class="row">
                  <span class="row-title">
                    {{ order.supplierName }} {{ order.reference }}
                    @if (order.expectedOn !== null) {
                      ({{ date(order.expectedOn) }})
                    }
                  </span>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('stop.ordersNone') }}</li>
              }
            </ul>
            @if ((page.orders ?? []).length > 0) {
              <p>
                <a routerLink="/purchases">{{ i18n.t('stop.toPurchases') }}</a>
              </p>
            }
          }
        </section>

        @if (page.canManage) {
          <section class="card" aria-labelledby="stop-facts">
            <h2 id="stop-facts">{{ i18n.t('stop.facts') }}</h2>
            <form class="form" (submit)="save($event)">
              <flie-form-field
                name="reason"
                kind="select"
                [label]="i18n.t('stop.reason')"
                [hint]="i18n.t('stop.reasonHint')"
                [required]="true"
                [options]="reasons()"
                [value]="draft().reason"
                (valueChange)="set('reason', $event)"
              />
              <flie-form-field
                name="stopped-on"
                kind="date"
                [label]="i18n.t('stop.stoppedOn')"
                [required]="true"
                [max]="today()"
                [value]="draft().stoppedOn"
                (valueChange)="set('stoppedOn', $event)"
              />
              <flie-form-field
                name="told"
                kind="select"
                [label]="i18n.t('stop.told')"
                [options]="told()"
                [value]="draft().told"
                (valueChange)="set('told', $event)"
              />
              <flie-form-field
                name="contract-on"
                kind="date"
                [label]="i18n.t('stop.contractOn')"
                [hint]="i18n.t('stop.contractHint')"
                [max]="today()"
                [value]="draft().contractOn"
                (valueChange)="set('contractOn', $event)"
              />
              <flie-form-field
                name="fixed-price"
                kind="select"
                [label]="i18n.t('stop.fixedPrice')"
                [options]="answers()"
                [value]="draft().fixedPrice"
                (valueChange)="set('fixedPrice', $event)"
              />
              <fieldset>
                <legend>{{ i18n.t('stop.done') }}</legend>
                <p class="muted small">{{ i18n.t('stop.doneHint') }}</p>
                @for (line of page.lines ?? []; track line.id) {
                  <flie-form-field
                    [name]="'done-' + line.id"
                    kind="number"
                    [label]="line.description + ' (' + euro(line.netCents) + ')'"
                    [min]="0"
                    [max]="100"
                    [value]="draft().done[line.id] ?? ''"
                    (valueChange)="setDone(line.id, $event)"
                  />
                } @empty {
                  <p class="muted small">{{ i18n.t('stop.linesNone') }}</p>
                }
              </fieldset>
              <fieldset>
                <legend>{{ i18n.t('stop.materials') }}</legend>
                <p class="muted small">{{ i18n.t('stop.materialsHint') }}</p>
                @for (material of draft().materials; track $index) {
                  <flie-form-field
                    [name]="'material-' + $index"
                    [label]="i18n.t('stop.material', { number: $index + 1 })"
                    [required]="true"
                    [max]="120"
                    [value]="material.description"
                    (valueChange)="setMaterial($index, { description: $event })"
                  />
                  <flie-form-field
                    [name]="'material-amount-' + $index"
                    mode="decimal"
                    [label]="i18n.t('stop.materialAmount')"
                    [required]="true"
                    [max]="16"
                    [value]="material.amount"
                    (valueChange)="setMaterial($index, { amount: $event })"
                  />
                  <flie-form-field
                    [name]="'material-return-' + $index"
                    kind="select"
                    [label]="i18n.t('stop.returnable')"
                    [options]="answers()"
                    [value]="material.returnable"
                    (valueChange)="setMaterial($index, { returnable: $event })"
                  />
                  <p>
                    <button type="button" class="btn btn-secondary" (click)="dropMaterial($index)">
                      {{ i18n.t('stop.materialRemove', { number: $index + 1 }) }}
                    </button>
                  </p>
                }
                <div class="row-actions">
                  @if (draft().materials.length < materialsMax) {
                    <button type="button" class="btn btn-secondary" (click)="addMaterial()">
                      {{ i18n.t('stop.materialAdd') }}
                    </button>
                  }
                  @if (delivered().length > 0 && draft().materials.length === 0) {
                    <button type="button" class="btn btn-secondary" (click)="takeDeliveries()">
                      {{ i18n.t('stop.takeDeliveries') }}
                    </button>
                  }
                </div>
              </fieldset>
              <flie-form-field
                name="received"
                mode="decimal"
                [label]="i18n.t('stop.received')"
                [hint]="i18n.t('stop.receivedHint', { amount: euro(page.invoicedCents ?? 0) })"
                [max]="16"
                [value]="draft().received"
                (valueChange)="set('received', $event)"
              />
              @if (wrong()) {
                <p class="notice notice-error" role="alert">{{ i18n.t('stop.wrongNumber') }}</p>
              }
              <div class="row-actions">
                <button type="submit" class="btn btn-primary" [disabled]="run.busy() || wrong()">
                  {{ i18n.t('common.save') }}
                </button>
                @if (page.stop) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="run.busy()"
                    (click)="remove()"
                  >
                    {{ i18n.t('records.remove') }}
                  </button>
                }
              </div>
            </form>
          </section>
          @if (page.stop; as stop) {
            <flie-project-stop-sheet
              [page]="page"
              [stop]="stop"
              [hours]="hoursLine()"
              [today]="today()"
            />
            <flie-project-stop-invoice [projectId]="id()" [page]="page" [stop]="stop" [run]="run" />
          }
        }
      }
    </div>
  `,
})
export default class ProjectStopView implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** From the route. */
  readonly id = input.required<string>();
  protected readonly materialsMax = MATERIALS_MAX;
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<ProjectStopPage | null>(null);
  private readonly hours = signal<{
    readonly minutes: number;
    readonly from: string | null;
    readonly complete: boolean;
  } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly draft = linkedSignal<ProjectStopPage | null, Draft>({
    source: this.page,
    // What was typed stays while the stored version is still the one it started from.
    computation: (page, previous) =>
      previous?.source && page && previous.source.stop?.version === page.stop?.version
        ? previous.value
        : this.fresh(page),
  });
  protected readonly reasons = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('stop.choose') },
    ...STOP_REASONS.map((value) => ({ value, label: this.i18n.t(`stop.reason.${value}`) })),
  ]);
  protected readonly told = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('records.unknown') },
    ...STOP_TOLD.map((value) => ({ value, label: this.i18n.t(`stop.told.${value}`) })),
  ]);
  protected readonly answers = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('records.unknown') },
    { value: 'yes', label: this.i18n.t('stop.yes') },
    { value: 'no', label: this.i18n.t('stop.no') },
  ]);
  protected readonly delivered = computed(() =>
    (this.page()?.goods ?? []).filter(({ source }) => source === 'delivered'),
  );
  protected readonly wrong = computed(() => {
    const { done, materials, received } = this.draft();
    return (
      Object.values(done).some((text) => text.trim() !== '' && wholePercent(text) === null) ||
      materials.some(({ amount }) => parseAmountCents(amount) === null) ||
      (received.trim() !== '' && parseAmountCents(received) === null)
    );
  });
  protected readonly hoursLine = computed((): string => {
    const hours = this.hours();
    if (hours === null) return this.i18n.t('stop.hoursUnknown');
    const text = `${String(Math.floor(hours.minutes / 60))}:${String(hours.minutes % 60).padStart(2, '0')}`;
    return hours.complete || hours.from === null
      ? this.i18n.t('stop.hours', { hours: text })
      : this.i18n.t('stop.hoursPart', { hours: text, date: this.date(hours.from) });
  });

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

  private fresh(page: ProjectStopPage | null): Draft {
    const stop: ProjectStop | null = page?.stop ?? null;
    return {
      reason: stop?.reason ?? '',
      stoppedOn: stop?.stoppedOn ?? '',
      told: stop?.told ?? '',
      contractOn: (stop === null ? page?.knownContractOn : stop.contractOn) ?? '',
      fixedPrice: stop?.fixedPrice ?? '',
      received: stop?.receivedCents == null ? '' : amountText(stop.receivedCents),
      done: Object.fromEntries(
        Object.entries(stop?.done ?? {}).map(([line, percent]) => [line, String(percent)]),
      ),
      materials: (stop?.materials ?? []).map(({ description, amountCents, returnable }) => ({
        description,
        amount: amountText(amountCents),
        returnable: returnable ?? '',
      })),
    };
  }

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected goodsText(goods: StopGoods): string {
    const key = unitKey(goods.unit);
    return this.i18n.t(`stop.${goods.source}`, {
      item: goods.item,
      quantity: formatQuantity(goods.quantityThousandths, this.i18n.locale()),
      unit: key === null ? goods.unit : this.i18n.t(key),
    });
  }

  private change(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected set(field: Field, value: string): void {
    this.change({ [field]: value });
  }

  protected setDone(line: string, value: string): void {
    this.change({ done: { ...this.draft().done, [line]: value } });
  }

  protected addMaterial(): void {
    this.change({
      materials: [...this.draft().materials, { description: '', amount: '', returnable: '' }],
    });
  }

  /** Delivered goods at the order's price, to correct: what was used is in the work done. */
  protected takeDeliveries(): void {
    this.change({
      materials: this.delivered()
        .slice(0, MATERIALS_MAX)
        .map((goods) => ({
          description: this.goodsText(goods).slice(0, 120),
          amount: goods.amountCents == null ? '' : amountText(goods.amountCents),
          returnable: '',
        })),
    });
  }

  protected setMaterial(index: number, change: Partial<DraftMaterial>): void {
    this.change({
      materials: this.draft().materials.map((material, at) =>
        at === index ? { ...material, ...change } : material,
      ),
    });
  }

  protected dropMaterial(index: number): void {
    this.change({ materials: this.draft().materials.filter((_, at) => at !== index) });
  }

  protected save(event: Event): void {
    event.preventDefault();
    if (this.wrong()) return;
    const draft = this.draft();
    const text = (field: Field): string | null => draft[field] || null;
    void this.run.do(
      () =>
        this.api.send('PUT', `/projects/${this.id()}/stop`, {
          reason: text('reason'),
          stoppedOn: text('stoppedOn'),
          told: text('told'),
          contractOn: text('contractOn'),
          fixedPrice: text('fixedPrice'),
          done: Object.fromEntries(
            Object.entries(draft.done).flatMap(([line, percent]) => {
              const whole = wholePercent(percent);
              return whole === null ? [] : [[line, whole]];
            }),
          ),
          materials: draft.materials.map(({ description, amount, returnable }) => ({
            description: description.trim(),
            amountCents: parseAmountCents(amount),
            returnable: returnable || null,
          })),
          receivedCents: parseAmountCents(draft.received),
          version: this.page()?.stop?.version ?? 0,
        }),
      'records.saved',
    );
  }

  protected remove(): void {
    if (!confirm(this.i18n.t('stop.confirmRemove'))) return;
    void this.run.do(
      () => this.api.send('DELETE', `/projects/${this.id()}/stop`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    this.page.set(await this.api.get<ProjectStopPage>(`/projects/${this.id()}/stop`));
  }
}
