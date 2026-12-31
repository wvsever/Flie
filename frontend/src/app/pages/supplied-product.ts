import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { PrintPaper } from '../shared/print-paper';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday } from '../shared/today';
import {
  hoursText,
  materialCents,
  materialsTotal,
  minutesOf,
  PRODUCT_CENTS,
  PRODUCT_DAYS,
  PRODUCT_TEXTS,
  productLines,
  promisesYear,
  type SuppliedProduct,
  type SuppliedProductPage,
} from './supplied-product-rules';

const FIELDS = [
  'buyer',
  'job',
  ...PRODUCT_TEXTS,
  ...PRODUCT_DAYS,
  'remedy',
  'ownHours',
  ...PRODUCT_CENTS,
] as const;
type Field = (typeof FIELDS)[number];
type Draft = Readonly<Record<Field, string>>;
const EMPTY = Object.fromEntries(FIELDS.map((field) => [field, ''])) as Draft;
type Typed = 'ownHours' | (typeof PRODUCT_CENTS)[number];

const draftOf = (product: SuppliedProduct): Draft => ({
  ...(Object.fromEntries(
    ([...PRODUCT_TEXTS, ...PRODUCT_DAYS, 'buyer', 'job', 'remedy'] as const).map((field) => [
      field,
      product[field] ?? '',
    ]),
  ) as Draft),
  ownHours: product.ownMinutes === null ? '' : hoursText(product.ownMinutes),
  ownWorkCents: product.ownWorkCents === null ? '' : amountText(product.ownWorkCents),
  materialsCents: product.materialsCents === null ? '' : amountText(product.materialsCents),
});

/**
 * A product the company supplied, inside a complaint file (BC95, ADR 0220), for administrators: the
 * days that follow if it counts as a sale, the choice for the customer to sign and a letter to the
 * supplier. The person decides whether the guarantee applies; Flie sends nothing.
 */
@Component({
  selector: 'flie-supplied-product',
  imports: [FormField, PrintPaper, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/after-sales', id()]"
        >← {{ i18n.t('suppliedProduct.back') }}</a
      >
      <header class="page-header">
        <h1>{{ i18n.t('suppliedProduct.title') }}</h1>
        <p class="muted paper-lines">{{ page()?.description }}</p>
        <p class="muted">{{ i18n.t('suppliedProduct.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (page(); as page) {
        @if (!page.enabled) {
          <p class="notice" role="note">{{ i18n.t('suppliedProduct.off') }}</p>
        } @else {
          <section class="card" aria-labelledby="supplied-product-follows">
            <h2 id="supplied-product-follows">{{ i18n.t('suppliedProduct.follows') }}</h2>
            @if (page.product) {
              <ul data-advice>
                @for (line of lines(); track line.text) {
                  <li>
                    @if (line.warn) {
                      <strong>{{ i18n.t('suppliedProduct.check') }}</strong>
                    }
                    {{ line.text }}
                  </li>
                }
              </ul>
              <p class="muted small">{{ i18n.t('suppliedProduct.law') }}</p>
            } @else {
              <p class="muted">{{ i18n.t('suppliedProduct.empty') }}</p>
            }
          </section>
          <section class="card" aria-labelledby="supplied-product-facts">
            <h2 id="supplied-product-facts">{{ i18n.t('suppliedProduct.facts') }}</h2>
            <form class="form" (submit)="save($event)">
              @for (field of choiceFields; track field) {
                <flie-form-field
                  [name]="field"
                  kind="select"
                  [label]="i18n.t(fieldKey(field))"
                  [options]="options()[field]"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              @if (orders().length > 1) {
                <flie-form-field
                  name="fromOrder"
                  kind="select"
                  [label]="i18n.t('suppliedProduct.fromOrder')"
                  [options]="orders()"
                  value=""
                  (valueChange)="takeOrder($event)"
                />
              }
              @if (devices().length > 1) {
                <flie-form-field
                  name="fromDevice"
                  kind="select"
                  [label]="i18n.t('suppliedProduct.fromDevice')"
                  [options]="devices()"
                  value=""
                  (valueChange)="takeDevice($event)"
                />
              }
              @for (field of textFields; track field) {
                <flie-form-field
                  [name]="field"
                  [label]="i18n.t(fieldKey(field))"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <p class="muted small">{{ i18n.t('suppliedProduct.deliveredHint') }}</p>
              @for (field of dayFields; track field) {
                @if (field === 'remedyOn') {
                  <flie-form-field
                    name="remedy"
                    kind="select"
                    [label]="i18n.t('suppliedProduct.field.remedy')"
                    [options]="options().remedy"
                    [value]="draft().remedy"
                    (valueChange)="set('remedy', $event)"
                  />
                }
                <flie-form-field
                  [name]="field"
                  kind="date"
                  [label]="i18n.t(fieldKey(field))"
                  [max]="today()"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <h3>{{ i18n.t('suppliedProduct.costs') }}</h3>
              @if (materials().length > 0) {
                <p id="supplied-product-materials">{{ i18n.t('suppliedProduct.materials') }}</p>
                <ul aria-labelledby="supplied-product-materials" data-materials>
                  @for (line of materials(); track line.id) {
                    <li>{{ line.text }}</li>
                  }
                </ul>
                <p class="muted small">{{ i18n.t('suppliedProduct.materialsHint') }}</p>
                @if (materialsSum(); as sum) {
                  <p>
                    <button type="button" class="btn btn-secondary" (click)="takeMaterials()">
                      {{ i18n.t('suppliedProduct.takeMaterials', { amount: sum }) }}
                    </button>
                  </p>
                }
              }
              @for (field of numberFields; track field) {
                <flie-form-field
                  [name]="field"
                  mode="decimal"
                  [label]="i18n.t(fieldKey(field))"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              @if (wrong(); as field) {
                <p class="notice notice-error" role="alert">
                  {{ i18n.t('suppliedProduct.wrong', { field: i18n.t(fieldKey(field)) }) }}
                </p>
              }
              <p>
                <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
              </p>
            </form>
          </section>
          @if (page.product; as product) {
            <section class="card" aria-labelledby="supplied-product-papers">
              <h2 id="supplied-product-papers">{{ i18n.t('suppliedProduct.papers') }}</h2>
              <flie-form-field
                name="paper"
                kind="select"
                [label]="i18n.t('afterSales.paper')"
                [options]="papers()"
                [value]="paper()"
                (valueChange)="paper.set($event)"
              />
              @if (paper() === 'choice' && !consumer()) {
                <p class="notice" role="note">{{ i18n.t('suppliedProduct.choiceNot') }}</p>
              } @else {
                <flie-print-paper />
                <article class="paper-doc" [attr.aria-label]="i18n.t(paperKey())">
                  <p>{{ company.name() }}<br />{{ date(today()) }}</p>
                  <h3>{{ i18n.t(paperKey()) }}</h3>
                  @if (paper() === 'letter') {
                    <p>{{ i18n.t('afterSales.doc.to', { name: product.supplier ?? dots }) }}</p>
                  }
                  <p>
                    @for (fact of paperFacts(); track fact) {
                      {{ fact }}<br />
                    }
                  </p>
                  <p class="paper-lines">
                    {{ i18n.t('suppliedProduct.doc.defect', { text: page.description ?? '' }) }}
                  </p>
                  @if (paper() === 'choice') {
                    <p>{{ i18n.t('suppliedProduct.doc.choose') }}</p>
                    <p>☐ {{ i18n.t('suppliedProduct.doc.repair') }}</p>
                    <p>☐ {{ i18n.t('suppliedProduct.doc.replacement') }}</p>
                    @if (extraYear()) {
                      <p>{{ i18n.t('suppliedProduct.doc.year') }}</p>
                    }
                    <p>{{ i18n.t('suppliedProduct.doc.limits') }}</p>
                    <p class="paper-sign">{{ i18n.t('suppliedProduct.doc.sign') }}</p>
                  } @else {
                    <p>
                      {{
                        i18n.t(
                          sale() ? 'suppliedProduct.doc.passOn' : 'suppliedProduct.doc.passOnPlain'
                        )
                      }}
                    </p>
                    <p>
                      @for (cost of costs(); track cost) {
                        {{ cost }}<br />
                      }
                    </p>
                    <p>{{ i18n.t('suppliedProduct.doc.ask', { date: dots }) }}</p>
                    @if (sale()) {
                      <p>{{ i18n.t('suppliedProduct.doc.law') }}</p>
                    }
                    <p class="paper-sign">{{ company.name() }}</p>
                  }
                </article>
              }
            </section>
          }
        }
        @if (page.recorded) {
          <section class="card" aria-labelledby="supplied-product-remove">
            <h2 id="supplied-product-remove">{{ i18n.t('suppliedProduct.removeTitle') }}</h2>
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="run.busy()"
              (click)="remove()"
            >
              {{ i18n.t('records.remove') }}
            </button>
          </section>
        }
      }
    </div>
  `,
})
export default class SuppliedProductForFile implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly company = inject(CompanyProfile);
  /** Bound from the route parameter: the complaint file. */
  readonly id = input.required<string>();

  protected readonly dots = '…………………………';
  protected readonly choiceFields = ['buyer', 'job'] as const;
  protected readonly textFields = PRODUCT_TEXTS;
  protected readonly numberFields = ['ownHours', ...PRODUCT_CENTS] as const;
  /** The remedy stands with its day, after the days that lead to it. */
  protected readonly dayFields = PRODUCT_DAYS;
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<SuppliedProductPage | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly wrong = signal<Typed | null>(null);
  protected readonly paper = signal('choice');
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly options = computed(() => {
    const list = (field: 'buyer' | 'job' | 'remedy', values: readonly string[]): FieldOption[] => [
      { value: '', label: this.i18n.t('records.unknown') },
      ...values.map((value) => ({
        value,
        label: this.i18n.t(`suppliedProduct.${field}.${value}` as MessageKey),
      })),
    ];
    return {
      buyer: list('buyer', ['private', 'business']),
      job: list('job', ['sale', 'contracting']),
      remedy: list('remedy', ['repair', 'replacement']),
    };
  });
  protected readonly papers = computed((): FieldOption[] =>
    (['choice', 'letter'] as const).map((value) => ({
      value,
      label: this.i18n.t(`suppliedProduct.paper.${value}`),
    })),
  );
  /** Business customers and contracting work have no choice under these rules. */
  protected readonly consumer = computed(() => {
    const product = this.page()?.product;
    return product?.buyer !== 'business' && product?.job !== 'contracting';
  });
  /** The letter names the consumer rules only once the office noted a sale to a private customer. */
  protected readonly sale = computed(() => {
    const product = this.page()?.product;
    return product?.buyer === 'private' && product.job === 'sale';
  });
  protected readonly extraYear = computed(() => {
    const product = this.page()?.product;
    return product ? promisesYear(product) : false;
  });
  private readonly pick = computed((): FieldOption => ({
    value: '',
    label: this.i18n.t('suppliedProduct.pick'),
  }));
  protected readonly orders = computed((): FieldOption[] => [
    this.pick(),
    ...(this.page()?.suggestions?.orders ?? []).map((order) => ({
      value: order.id,
      label: [order.supplier, order.reference, this.date(order.orderedOn), order.items]
        .filter((part) => part)
        .join(' · ')
        .slice(0, 160),
    })),
  ]);
  protected readonly devices = computed((): FieldOption[] => [
    this.pick(),
    ...(this.page()?.suggestions?.devices ?? []).map(({ id, name, serial }) => ({
      value: id,
      label: [name, serial].filter((part) => part).join(' · '),
    })),
  ]);

  /** What was booked on the repair's work order, for the office to judge. */
  protected readonly materials = computed(() => {
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 });
    return (this.page()?.suggestions?.materials ?? []).map((line) => {
      const cents = materialCents(line);
      return {
        id: line.id,
        text: this.i18n.t('suppliedProduct.materialLine', {
          item: line.item,
          quantity: number.format(line.quantityThousandths / 1000),
          unit: this.i18n.t(`materials.unit.${line.unit}` as MessageKey),
          amount:
            cents === null
              ? this.i18n.t('suppliedProduct.noPrice')
              : formatEuro(cents, this.i18n.locale()),
        }),
      };
    });
  });
  private readonly materialsCents = computed(() =>
    materialsTotal(this.page()?.suggestions?.materials ?? []),
  );
  protected readonly materialsSum = computed(() => {
    const cents = this.materialsCents();
    return cents === null ? null : formatEuro(cents, this.i18n.locale());
  });

  /** What follows from what is stored, never from what is still being typed. */
  protected readonly lines = computed(() => {
    const page = this.page();
    if (!page?.product || page.reportedOn === undefined) return [];
    return productLines(page.product, page.reportedOn).map(({ note, date, days, warn }) => ({
      text: this.i18n.t(`suppliedProduct.note.${note}`, {
        date: date === undefined ? '' : this.date(date),
        count: days ?? 0,
      }),
      warn: warn === true,
    }));
  });

  protected readonly paperFacts = computed((): string[] => {
    const page = this.page();
    const product = page?.product;
    if (!page || !product) return [];
    const letter = this.paper() === 'letter';
    const fact = (field: Field, value: string | null): string[] =>
      value === null ? [] : [`${this.i18n.t(this.fieldKey(field))}: ${value}`];
    const day = (field: 'deliveredOn' | 'foundOn'): string[] =>
      fact(field, product[field] === null ? this.dots : this.date(product[field]));
    return [
      ...fact('product', product.product ?? this.dots),
      ...fact('serial', product.serial),
      ...(letter
        ? [
            ...fact('orderReference', product.orderReference),
            ...fact('deliveryNote', product.deliveryNote),
          ]
        : []),
      ...day('deliveredOn'),
      ...day('foundOn'),
      this.i18n.t('afterSales.doc.reported', {
        date: page.reportedOn === undefined ? this.dots : this.date(page.reportedOn),
      }),
    ];
  });

  protected readonly costs = computed((): string[] => {
    const product = this.page()?.product;
    if (!product) return [];
    const euro = (cents: number): string => formatEuro(cents, this.i18n.locale());
    const { ownMinutes, ownWorkCents, materialsCents } = product;
    const total = (ownWorkCents ?? 0) + (materialsCents ?? 0);
    const hours =
      ownMinutes === null
        ? this.dots
        : new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 2 }).format(
            ownMinutes / 60,
          );
    return [
      this.i18n.t('suppliedProduct.doc.work', {
        hours,
        amount: ownWorkCents === null ? this.dots : euro(ownWorkCents),
      }),
      this.i18n.t('suppliedProduct.doc.materials', {
        amount: materialsCents === null ? this.dots : euro(materialsCents),
      }),
      // A total only when both are known.
      this.i18n.t('suppliedProduct.doc.total', {
        amount: ownWorkCents === null || materialsCents === null ? this.dots : euro(total),
      }),
    ];
  });

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  protected fieldKey(field: Field): MessageKey {
    return `suppliedProduct.field.${field}`;
  }

  protected paperKey(): MessageKey {
    return this.paper() === 'letter'
      ? 'suppliedProduct.paper.letter'
      : 'suppliedProduct.paper.choice';
  }

  protected date(value: string): string {
    return this.i18n.formatLocalDate(value);
  }

  protected set(field: Field, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected takeOrder(id: string): void {
    const order = this.page()?.suggestions?.orders.find((one) => one.id === id);
    if (order === undefined) return;
    this.draft.update((draft) => ({
      ...draft,
      product: draft.product || order.items.slice(0, 120),
      supplier: order.supplier,
      orderReference: order.reference ?? '',
      deliveryNote: order.deliveryNote ?? '',
    }));
  }

  protected takeMaterials(): void {
    const cents = this.materialsCents();
    if (cents !== null) this.set('materialsCents', amountText(cents));
  }

  protected takeDevice(id: string): void {
    const device = this.page()?.suggestions?.devices.find((one) => one.id === id);
    if (device === undefined) return;
    this.draft.update((draft) => ({
      ...draft,
      product: device.name || draft.product,
      serial: device.serial ?? '',
    }));
  }

  protected save(event: Event): void {
    event.preventDefault();
    const page = this.page();
    if (page === null) return;
    const draft = this.draft();
    const typed = {
      ownHours: draft.ownHours.trim(),
      ownWorkCents: draft.ownWorkCents.trim(),
      materialsCents: draft.materialsCents.trim(),
    };
    const read = {
      ownHours: minutesOf(typed.ownHours),
      ownWorkCents: parseAmountCents(typed.ownWorkCents),
      materialsCents: parseAmountCents(typed.materialsCents),
    };
    const wrong =
      this.numberFields.find((field) => typed[field] !== '' && read[field] === null) ?? null;
    this.wrong.set(wrong);
    if (wrong !== null) return;
    const plain = ['buyer', 'job', 'remedy', ...PRODUCT_TEXTS, ...PRODUCT_DAYS] as const;
    void this.run.do(
      () =>
        this.api.send('PUT', `/after-sales/${this.id()}/product`, {
          version: page.product?.version ?? 0,
          ...Object.fromEntries(plain.map((field) => [field, draft[field].trim() || null])),
          ownMinutes: read.ownHours,
          ownWorkCents: typed.ownWorkCents === '' ? null : read.ownWorkCents,
          materialsCents: typed.materialsCents === '' ? null : read.materialsCents,
        }),
      'records.saved',
    );
  }

  protected remove(): void {
    if (!window.confirm(this.i18n.t('suppliedProduct.confirmRemove'))) return;
    void this.run.do(
      () => this.api.send('DELETE', `/after-sales/${this.id()}/product`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const page = await this.api.get<SuppliedProductPage>(`/after-sales/${this.id()}/product`);
    const before = this.page();
    this.page.set(page);
    // A refused save keeps what was typed, unless somebody else saved meanwhile.
    if (before !== null && before.product?.version === page.product?.version) return;
    this.draft.set(
      page.product
        ? draftOf(page.product)
        : {
            ...EMPTY,
            supplier: page.supplier ?? '',
            orderReference: page.supplierReference ?? '',
          },
    );
  }
}
