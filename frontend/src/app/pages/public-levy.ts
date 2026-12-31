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
import { formatEuro } from '../shared/expense-receipts';
import { afterPaint } from '../shared/focus';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { parseAmountCents } from '../shared/quotations';
import { OfficePaper } from './office-paper';
import type { PublicContract } from './public-contract-rules';
import { PublicEvents } from './public-events';
import { costTest, extraCents, FIXED_FROM_CENTS, levyTest } from './public-levy-rules';
import type { PublicTermFacts } from './public-term-rules';
import { documentLines } from './public-term-text';
import { parseThousandths } from './register-form';
import { tenderFor, type ListedTender } from './tender-rules';

const EMPTY = {
  kind: 'levy',
  levyOn: '',
  tendersOn: '',
  inFormula: '',
  mainlyPrice: '',
};
type Draft = Readonly<Record<keyof typeof EMPTY, string>>;

/** One good or levy as typed; `key` keeps its fields apart, the first one's is empty. */
interface Item {
  readonly key: string;
  readonly item: string;
  readonly oldCost: string;
  readonly newCost: string;
  readonly quantity: string;
}
const blankItem = (key: string): Item => ({
  key,
  item: '',
  oldCost: '',
  newCost: '',
  quantity: '',
});
const isBlank = ({ item, oldCost, newCost, quantity }: Item): boolean =>
  [item, oldCost, newCost, quantity].every((text) => text.trim() === '');
const MAX_ITEMS = 10;

/**
 * A changed levy or a cost that jumped on a public works contract (BC118, ADR 0223), for
 * administrators: a sheet that compares what is typed with the decree's first test and prints. It
 * stores nothing and never says that a claim is due; the report to the authority is BC43's.
 */
@Component({
  selector: 'flie-public-levy',
  imports: [FormField, OfficePaper, PublicEvents, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('publicLevy.title') }}</h1>
        <p class="muted">{{ facts()?.projectLabel }}</p>
        <p class="muted">{{ i18n.t('publicLevy.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (loaded() && contract() === null) {
        <p>{{ i18n.t('publicLevy.private') }}</p>
      }
      @if (contract(); as contract) {
        <section class="card" aria-labelledby="levy-facts">
          <h2 id="levy-facts">{{ i18n.t('publicLevy.facts') }}</h2>
          <flie-form-field
            name="kind"
            kind="select"
            [label]="i18n.t('publicLevy.kind')"
            [options]="kinds()"
            [value]="draft().kind"
            (valueChange)="set('kind', $event)"
          />
          @for (item of items(); track item.key; let index = $index) {
            <fieldset [attr.data-item]="item.key">
              <legend>{{ i18n.t('publicLevy.itemNumber', { number: index + 1 }) }}</legend>
              <flie-form-field
                [name]="'item' + item.key"
                [label]="i18n.t('publicLevy.item')"
                [hint]="i18n.t('publicLevy.itemHint')"
                [max]="100"
                [value]="item.item"
                (valueChange)="change(item.key, { item: $event })"
              />
              <flie-form-field
                [name]="'old-cost' + item.key"
                mode="decimal"
                [label]="i18n.t('publicLevy.oldCost')"
                [value]="item.oldCost"
                (valueChange)="change(item.key, { oldCost: $event })"
              />
              <flie-form-field
                [name]="'new-cost' + item.key"
                mode="decimal"
                [label]="i18n.t('publicLevy.newCost')"
                [value]="item.newCost"
                (valueChange)="change(item.key, { newCost: $event })"
              />
              <flie-form-field
                [name]="'quantity' + item.key"
                mode="decimal"
                [label]="i18n.t('publicLevy.quantity')"
                [value]="item.quantity"
                (valueChange)="change(item.key, { quantity: $event })"
              />
              @if (items().length > 1) {
                <button type="button" class="btn btn-secondary" (click)="remove(item.key)">
                  {{ i18n.t('publicLevy.removeItem', { number: index + 1 }) }}
                </button>
              }
            </fieldset>
          }
          <button
            type="button"
            class="btn btn-secondary"
            id="levy-add"
            [disabled]="items().length >= maxItems"
            (click)="add()"
          >
            {{ i18n.t('publicLevy.addItem') }}
          </button>
          <p class="small muted">{{ i18n.t('publicLevy.addItemHint') }}</p>
          @if (draft().kind === 'levy') {
            <flie-form-field
              name="levy-on"
              kind="date"
              [label]="i18n.t('publicLevy.levyOn')"
              [value]="draft().levyOn"
              (valueChange)="set('levyOn', $event)"
            />
            <flie-form-field
              name="tenders-on"
              kind="date"
              [label]="i18n.t('publicLevy.tendersOn')"
              [value]="draft().tendersOn"
              (valueChange)="set('tendersOn', $event)"
            />
            <flie-form-field
              name="in-formula"
              kind="select"
              [label]="i18n.t('publicLevy.inFormula')"
              [hint]="i18n.t('publicLevy.inFormulaHint')"
              [options]="known()"
              [value]="draft().inFormula"
              (valueChange)="set('inFormula', $event)"
            />
          } @else if ((facts()?.valueCents ?? 0) > fixedFrom) {
            <flie-form-field
              name="mainly-price"
              kind="select"
              [label]="i18n.t('publicLevy.mainlyPrice')"
              [options]="known()"
              [value]="draft().mainlyPrice"
              (valueChange)="set('mainlyPrice', $event)"
            />
          }
        </section>

        <section class="card" aria-labelledby="levy-answer">
          <h2 id="levy-answer">{{ i18n.t('publicLevy.answer') }}</h2>
          @if (paper(); as paper) {
            <flie-office-paper [label]="i18n.t('publicLevy.answer')" [paragraphs]="paper" />
          } @else {
            <p>{{ i18n.t('publicLevy.waiting') }}</p>
          }
        </section>

        <section class="card" aria-labelledby="levy-report">
          <h2 id="levy-report">{{ i18n.t('publicLevy.report') }}</h2>
          <p>{{ i18n.t('publicLevy.reportHint') }}</p>
          <flie-public-events [contract]="contract" [project]="facts()?.projectLabel ?? ''" />
        </section>
      }
    </div>
  `,
})
export class PublicLevyPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();
  protected readonly fixedFrom = FIXED_FROM_CENTS;

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly loaded = signal(false);
  protected readonly contract = signal<PublicContract | null>(null);
  protected readonly facts = signal<PublicTermFacts | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly items = signal<readonly Item[]>([blankItem('')]);
  protected readonly maxItems = MAX_ITEMS;
  private added = 1;

  protected readonly kinds = computed((): FieldOption[] => [
    { value: 'levy', label: this.i18n.t('publicLevy.kind.levy') },
    { value: 'cost', label: this.i18n.t('publicLevy.kind.cost') },
  ]);
  protected readonly known = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('records.unknown') },
    { value: 'no', label: this.i18n.t('publicAdvance.no') },
    { value: 'yes', label: this.i18n.t('publicAdvance.yes') },
  ]);

  /** The sheet to print; null until every item's costs and quantity can be read. */
  protected readonly paper = computed((): readonly string[] | null => {
    const [draft, facts, contract] = [this.draft(), this.facts(), this.contract()];
    if (facts === null || contract === null) return null;
    // An added item left empty is not part of the sheet.
    const filled = this.items().filter((item) => !isBlank(item));
    const sums = filled.flatMap((item) => this.itemSum(item) ?? []);
    if (sums.length === 0 || sums.length < filled.length) return null;
    const extra = sums.reduce((total, sum) => total + sum.extra, 0);
    const lines = draft.kind === 'levy' ? this.levyLines(extra) : this.costLines(extra);
    return [
      this.i18n.t(draft.kind === 'levy' ? 'publicLevy.kind.levy' : 'publicLevy.kind.cost'),
      [
        this.company.name(),
        [facts.projectLabel, contract.authority, contract.reference]
          .filter((part) => part !== null)
          .join(', '),
      ].join('\n'),
      ...sums.map(({ text }) => text),
      ...(sums.length > 1
        ? [this.i18n.t('publicLevy.total', { count: sums.length, extra: this.euro(extra) })]
        : []),
      ...lines,
      ...documentLines(contract, this.i18n),
      this.i18n.t('publicLevy.law'),
    ];
  });

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  /** What one item costs more, and its line on the sheet; null while a field cannot be read. */
  private itemSum(item: Item): { extra: number; text: string } | null {
    const [before, after] = [parseAmountCents(item.oldCost), parseAmountCents(item.newCost)];
    const quantity = parseThousandths(item.quantity);
    if (before === null || after === null || quantity === null) return null;
    const extra = extraCents(before, after, quantity);
    const sum = this.i18n.t('publicLevy.sum', {
      before: this.euro(before),
      after: this.euro(after),
      quantity: item.quantity.trim(),
      extra: this.euro(extra),
    });
    const name = item.item.trim();
    return { extra, text: name === '' ? sum : `${name}\n${sum}` };
  }

  protected change(key: string, change: Partial<Item>): void {
    this.items.update((items) =>
      items.map((item) => (item.key === key ? { ...item, ...change } : item)),
    );
  }

  protected add(): void {
    this.added += 1;
    const key = `-${String(this.added)}`;
    this.items.update((items) => [...items, blankItem(key)]);
    afterPaint(() => document.getElementById(`field-item${key}`)?.focus());
  }

  protected remove(key: string): void {
    this.items.update((items) => items.filter((item) => item.key !== key));
    afterPaint(() => document.getElementById('levy-add')?.focus());
  }

  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  private levyLines(extra: number): string[] {
    const { levyOn, tendersOn, inFormula } = this.draft();
    const lines: string[] = [];
    if (levyOn === '' || tendersOn === '') lines.push(this.i18n.t('publicLevy.levy.days'));
    else {
      const { tenthDay, inForceAfter } = levyTest(levyOn, tendersOn);
      lines.push(
        this.i18n.t(inForceAfter ? 'publicLevy.levy.after' : 'publicLevy.levy.before', {
          levy: this.i18n.formatLocalDate(levyOn),
          day: this.i18n.formatLocalDate(tenthDay),
        }),
      );
    }
    lines.push(
      this.i18n.t(
        inFormula === 'yes'
          ? 'publicLevy.levy.formula'
          : inFormula === 'no'
            ? 'publicLevy.levy.noFormula'
            : 'publicLevy.levy.checkFormula',
      ),
      this.i18n.t(extra < 0 ? 'publicLevy.levy.lower' : 'publicLevy.levy.proof'),
    );
    return lines;
  }

  private costLines(extra: number): string[] {
    const valueCents = this.facts()?.valueCents ?? null;
    if (extra <= 0) return [this.i18n.t('publicLevy.cost.lower')];
    if (valueCents === null) return [this.i18n.t('publicLevy.cost.noValue')];
    const { mainlyPrice } = this.draft();
    const { limitCents, fixed, reached } = costTest(extra, valueCents, mainlyPrice === 'yes');
    return [
      this.i18n.t(fixed ? 'publicLevy.cost.fixed' : 'publicLevy.cost.limit', {
        limit: this.euro(limitCents),
        value: this.euro(valueCents),
      }),
      this.i18n.t(reached ? 'publicLevy.cost.reached' : 'publicLevy.cost.below'),
      ...(valueCents > FIXED_FROM_CENTS && mainlyPrice === ''
        ? [this.i18n.t('publicLevy.cost.checkPrice')]
        : []),
      this.i18n.t('publicLevy.cost.conditions'),
    ];
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  private async load(): Promise<void> {
    const project = `/projects/${this.id()}`;
    const { contract } = await this.api.get<{ contract: PublicContract | null }>(
      `${project}/public-contract`,
    );
    if (contract !== null) {
      const [facts, closesOn] = await Promise.all([
        this.api.get<PublicTermFacts>(`${project}/public-term`),
        this.closesOn(),
      ]);
      this.facts.set(facts);
      if (closesOn !== null && this.draft().tendersOn === '') this.set('tendersOn', closesOn);
    }
    this.contract.set(contract);
    this.loaded.set(true);
  }

  /** The last day for tenders of the project's own tender (BC58); a failure leaves it empty. */
  private async closesOn(): Promise<string | null> {
    try {
      const { tenders } = await this.api.get<{ tenders: ListedTender[] }>('/tenders');
      return tenderFor(tenders, this.id())?.closesOn ?? null;
    } catch {
      return null;
    }
  }
}
