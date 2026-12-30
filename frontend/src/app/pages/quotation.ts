import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Project, TaxCode } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { holdFocus } from '../shared/focus';
import { quantityWithUnit } from '../shared/quantity-text';
import {
  amountText,
  formatRate,
  LINE_KINDS,
  lineNetCents,
  parseAmountCents,
  NO_SAFETY_PLAN,
  preventionNetCents,
  QUOTATION_UNITS,
  quantityText,
  quotationTotals,
  type LineKind,
  type QuotationDetail,
  type QuotationUnit,
  type RevisionView,
  type SafetyPlan,
  type TotalsLine,
} from '../shared/quotations';
import type { ContractRecord } from './contract-check-rules';
import { ContractChecksCard } from './contract-checks';
import { ContractCopy } from './contract-copy';
import { EarlyStartCard } from './early-start';
import { parseQuantity } from './materials';
import type { PremiumLine } from './premium-rules';
import { QuotationAsbestos } from './quotation-asbestos';
import { QuotationExtraCard } from './quotation-extra';
import { QuotationHeating } from './quotation-heating';
import { QuotationHolds, type HeldPrice } from './quotation-holds';
import { QuotationMail } from './quotation-mail';
import {
  QuotationPremium,
  readTypedPremium,
  typedPremium,
  type TypedPremium,
} from './quotation-premium';
import { QuotationMeasures } from './quotation-measures';
import { QuotationSigned } from './quotation-signed';
import { SafetyPlanForm, SafetyPlanPapers } from './quotation-safety-plan';
import { QuotationPriceChange, type NewPrices } from './quotation-price-change';
import { QuotationVat } from './quotation-vat';
import { RenovationLoanCard } from './renovation-loan';
import { TenderCard } from './tender';

/** A line as typed: text fields stay text until saved. */
interface EditLine {
  readonly id: string;
  readonly kind: LineKind;
  readonly description: string;
  readonly quantity: string;
  readonly unit: QuotationUnit;
  readonly price: string;
  readonly cost: string;
  readonly taxCodeId: string;
  readonly prevention: boolean;
  readonly premium: TypedPremium | null;
}

type Parsed = TotalsLine & {
  readonly id: string;
  readonly kind: LineKind;
  readonly description: string;
  readonly unit: QuotationUnit;
  readonly prevention: boolean;
  readonly premium: PremiumLine | null;
};

/**
 * One quotation, for administrators (B1, ADR 0067): its versions, the shown version's lines and
 * totals, and the moves a version can make. A draft is edited here and its totals are worked out
 * while typing, by the rule the server applies again on save. A sent, accepted or rejected
 * version is read only; an accepted one is the project budget and is amended into a new draft.
 * The customer copy leaves out cost rates and margins and is printed from the browser.
 */
@Component({
  selector: 'flie-quotation',
  imports: [
    RouterLink,
    ContractChecksCard,
    EarlyStartCard,
    QuotationAsbestos,
    QuotationHeating,
    QuotationPremium,
    QuotationPriceChange,
    QuotationVat,
    ContractCopy,
    SafetyPlanForm,
    SafetyPlanPapers,
    RenovationLoanCard,
    TenderCard,
    QuotationExtraCard,
    QuotationHolds,
    QuotationMail,
    QuotationMeasures,
    QuotationSigned,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .quote-line {
      display: grid;
      gap: 0.5rem;
      grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
      margin: 0 0 1rem;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: var(--radius);
    }
    .quote-line legend {
      font-weight: 600;
    }
    .quote-line .wide {
      grid-column: 1 / -1;
    }
    .quote-line .field {
      margin: 0;
    }
    .table-scroll {
      overflow-x: auto;
      max-width: 100%;
    }
    .quote-table {
      width: 100%;
      border-collapse: collapse;
    }
    .quote-table th,
    .quote-table td {
      padding: 0.25rem 0.375rem;
      border-bottom: 1px solid var(--border);
      text-align: start;
      vertical-align: top;
    }
    .quote-table .num {
      text-align: end;
      white-space: nowrap;
    }
    .quote-versions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .quote-totals dt {
      font-weight: 600;
    }
    .quote-totals dd {
      margin: 0 0 0.5rem;
    }
    @media print {
      body.printing-quotation * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-quotation:has(.quote-copy) :not(:has(.quote-copy), .quote-copy, .quote-copy *) {
        display: none;
      }
      body.printing-quotation .quote-copy,
      body.printing-quotation .quote-copy * {
        visibility: visible;
      }
      body.printing-quotation .quote-copy {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
      body.printing-quotation .quote-copy .table-scroll {
        overflow: visible;
      }
      body.printing-quotation .quote-copy .no-print {
        display: none;
      }
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/quotations">← {{ i18n.t('quotes.back') }}</a>
        </p>
        <h1>{{ shown()?.title ?? i18n.t('quotes.title') }}</h1>
        @if (project(); as project) {
          <p class="muted">{{ project.label }}</p>
        }
      </header>
      @if (notice(); as notice) {
        <p
          id="quote-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (detail(); as detail) {
        <section class="card" [attr.aria-label]="i18n.t('quotes.versions')">
          <h2>{{ i18n.t('quotes.versions') }}</h2>
          <div class="quote-versions">
            @for (revision of detail.revisions; track revision.id) {
              <button
                type="button"
                class="btn"
                [class.btn-primary]="revision.id === shown()?.id"
                [class.btn-secondary]="revision.id !== shown()?.id"
                [attr.aria-pressed]="revision.id === shown()?.id"
                (click)="show(revision.id)"
              >
                {{ versionLabel(revision) }}
              </button>
            }
          </div>
          @if (shown(); as shown) {
            <p class="small" data-version-status>{{ statusText(shown) }}</p>
          }
        </section>
      }
      @if (shown(); as shown) {
        @if (shown.state === 'draft') {
          <section class="card" [attr.aria-label]="i18n.t('quotes.editTitle')">
            <h2>{{ i18n.t('quotes.editTitle') }}</h2>
            <form class="form" (submit)="$event.preventDefault(); save()">
              <div class="field">
                <label class="field-label" for="quote-edit-title">{{
                  i18n.t('quotes.titleField')
                }}</label>
                <input
                  id="quote-edit-title"
                  maxlength="120"
                  required
                  autocomplete="off"
                  [value]="title()"
                  (input)="title.set($any($event.target).value); dirty.set(true)"
                />
              </div>
              <flie-safety-plan-form
                [plan]="plan()"
                [taggedLines]="taggedLines()"
                [quotationId]="id()"
                (changed)="plan.set($event); dirty.set(true)"
              />
              @for (line of lines(); track line.id; let i = $index) {
                <fieldset class="quote-line" [attr.data-line]="i + 1">
                  <legend>{{ i18n.t('quotes.line', { number: i + 1 }) }}</legend>
                  <div class="field">
                    <label class="field-label" [for]="'line-kind-' + i">{{
                      i18n.t('quotes.kind')
                    }}</label>
                    <select
                      [id]="'line-kind-' + i"
                      (change)="edit(i, 'kind', $any($event.target).value)"
                    >
                      @for (kind of kinds; track kind) {
                        <option [value]="kind" [selected]="kind === line.kind">
                          {{ kindLabel(kind) }}
                        </option>
                      }
                    </select>
                  </div>
                  <div class="field wide">
                    <label class="field-label" [for]="'line-description-' + i">{{
                      i18n.t('quotes.description')
                    }}</label>
                    <input
                      [id]="'line-description-' + i"
                      maxlength="200"
                      autocomplete="off"
                      [value]="line.description"
                      (input)="edit(i, 'description', $any($event.target).value)"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" [for]="'line-quantity-' + i">{{
                      i18n.t('quotes.quantity')
                    }}</label>
                    <input
                      [id]="'line-quantity-' + i"
                      inputmode="decimal"
                      autocomplete="off"
                      [value]="line.quantity"
                      (input)="edit(i, 'quantity', $any($event.target).value)"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" [for]="'line-unit-' + i">{{
                      i18n.t('quotes.unit')
                    }}</label>
                    <select
                      [id]="'line-unit-' + i"
                      (change)="edit(i, 'unit', $any($event.target).value)"
                    >
                      @for (unit of units; track unit) {
                        <option [value]="unit" [selected]="unit === line.unit">
                          {{ unitLabel(unit) }}
                        </option>
                      }
                    </select>
                  </div>
                  <div class="field">
                    <label class="field-label" [for]="'line-price-' + i">{{
                      i18n.t('quotes.unitPrice')
                    }}</label>
                    <input
                      [id]="'line-price-' + i"
                      inputmode="decimal"
                      autocomplete="off"
                      [value]="line.price"
                      (input)="edit(i, 'price', $any($event.target).value)"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" [for]="'line-cost-' + i">{{
                      i18n.t('quotes.unitCost')
                    }}</label>
                    <input
                      [id]="'line-cost-' + i"
                      inputmode="decimal"
                      autocomplete="off"
                      [value]="line.cost"
                      (input)="edit(i, 'cost', $any($event.target).value)"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" [for]="'line-tax-' + i">{{
                      i18n.t('quotes.taxCode')
                    }}</label>
                    <select
                      [id]="'line-tax-' + i"
                      (change)="edit(i, 'taxCodeId', $any($event.target).value)"
                    >
                      @for (code of codesFor(line); track code.id) {
                        <option [value]="code.id" [selected]="code.id === line.taxCodeId">
                          {{ code.label }} · {{ rate(code.rateBasisPoints) }}
                        </option>
                      }
                    </select>
                  </div>
                  @if (plan().requested) {
                    <label class="choice wide">
                      <input
                        type="checkbox"
                        [id]="'line-prevention-' + i"
                        [checked]="line.prevention"
                        (change)="tag(i, $any($event.target).checked)"
                      />
                      {{ i18n.t('quotes.plan.prevention') }}
                    </label>
                  }
                  <flie-quotation-premium
                    class="wide"
                    [premium]="line.premium"
                    [index]="i"
                    [squareMetres]="line.unit === 'square-metre'"
                    (changed)="setPremium(i, $event)"
                  />
                  <p class="field wide small" [attr.data-line-amount]="i + 1">
                    {{ lineAmount(i) }}
                  </p>
                  <div class="wide">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-label]="i18n.t('quotes.removeLineOne', { number: i + 1 })"
                      (click)="removeLine(i)"
                    >
                      {{ i18n.t('quotes.removeLine') }}
                    </button>
                  </div>
                </fieldset>
              }
              <div class="form-row">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy() || taxCodes().length === 0"
                  (click)="addLine()"
                >
                  {{ i18n.t('quotes.addLine') }}
                </button>
                <button type="submit" class="btn btn-primary" [disabled]="busy()">
                  {{ i18n.t('common.save') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy() || dirty() || shown.lines.length === 0"
                  (click)="move('in-review')"
                >
                  {{ i18n.t('quotes.send') }}
                </button>
              </div>
              @if (dirty()) {
                <p class="muted small">{{ i18n.t('quotes.unsaved') }}</p>
              }
              @if (taxCodes().length === 0) {
                <p class="muted small">{{ i18n.t('quotes.needTaxCode') }}</p>
              }
            </form>
          </section>
          @if (lines().length > 0) {
            <!-- Kept per version, so answers about another version are not used here. -->
            @for (each of [shown]; track each.id) {
              <flie-quotation-price-change
                [lines]="pricedLines()"
                [busy]="busy()"
                (pricesChosen)="setPrices($event)"
              />
              <flie-quotation-vat
                [lines]="lines()"
                [codes]="taxCodes()"
                [busy]="busy()"
                (codesChosen)="setTaxCodes($event)"
              />
            }
          }
        } @else {
          <section class="card" [attr.aria-label]="i18n.t('quotes.linesTitle')">
            <h2>{{ i18n.t('quotes.linesTitle') }}</h2>
            <!-- A wide table scrolls inside its box, never the page. -->
            <div
              class="table-scroll"
              tabindex="0"
              role="group"
              [attr.aria-label]="i18n.t('quotes.linesTitle')"
            >
              <table class="quote-table" data-quote-lines>
                <thead>
                  <tr>
                    <th scope="col">{{ i18n.t('quotes.description') }}</th>
                    <th scope="col" class="num">{{ i18n.t('quotes.quantity') }}</th>
                    <th scope="col" class="num">{{ i18n.t('quotes.unitPrice') }}</th>
                    <th scope="col" class="num">{{ i18n.t('quotes.unitCost') }}</th>
                    <th scope="col">{{ i18n.t('quotes.taxCode') }}</th>
                    <th scope="col" class="num">{{ i18n.t('quotes.amount') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (line of shown.lines; track line.id) {
                    <tr>
                      <td>
                        {{ kindLabel(line.kind) }} · {{ line.description }}
                        @if (shown.safetyPlan.requested && line.prevention) {
                          <span class="badge">{{ i18n.t('quotes.plan.tag') }}</span>
                        }
                      </td>
                      <td class="num">{{ quantity(line.quantityThousandths, line.unit) }}</td>
                      <td class="num">{{ euro(line.unitPriceCents) }}</td>
                      <td class="num">
                        {{ line.unitCostCents === null ? '—' : euro(line.unitCostCents) }}
                      </td>
                      <td>{{ line.taxLabel }} · {{ rate(line.taxRateBasisPoints) }}</td>
                      <td class="num">{{ euro(line.netCents) }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            <div class="form-row">
              @if (shown.state === 'in-review') {
                <button
                  type="button"
                  class="btn btn-primary"
                  [disabled]="busy()"
                  (click)="move('accepted')"
                >
                  {{ i18n.t('quotes.accept') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="move('rejected')"
                >
                  {{ i18n.t('quotes.reject') }}
                </button>
              } @else if (!hasOpen()) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="amend(shown)"
                >
                  {{ i18n.t('quotes.amend') }}
                </button>
              }
            </div>
          </section>
        }
        <section class="card" [attr.aria-label]="i18n.t('quotes.totalsTitle')">
          <h2>{{ i18n.t('quotes.totalsTitle') }}</h2>
          <dl class="quote-totals" data-totals>
            <dt>{{ i18n.t('quotes.net') }}</dt>
            <dd data-total="net">{{ euro(totals().netCents) }}</dd>
            @for (group of totals().byRate; track group.rateBasisPoints) {
              <dt>
                {{
                  i18n.t('quotes.taxOn', {
                    label: group.label,
                    rate: rate(group.rateBasisPoints),
                    base: euro(group.baseCents),
                  })
                }}
              </dt>
              <dd>{{ euro(group.taxCents) }}</dd>
            }
            <dt>{{ i18n.t('quotes.gross') }}</dt>
            <dd data-total="gross">{{ euro(totals().grossCents) }}</dd>
            <dt>{{ i18n.t('quotes.cost') }}</dt>
            <dd data-total="cost">
              {{
                totals().costCents === null
                  ? i18n.t('quotes.costUnknown')
                  : euro(totals().costCents ?? 0)
              }}
            </dd>
            <dt>{{ i18n.t('quotes.margin') }}</dt>
            <dd data-total="margin">
              {{
                totals().marginCents === null
                  ? i18n.t('quotes.costUnknown')
                  : euro(totals().marginCents ?? 0)
              }}
            </dd>
          </dl>
          @if (plan().requested) {
            <p data-total="prevention">
              {{ i18n.t('quotes.plan.total', { amount: euro(preventionCents()) }) }}
            </p>
          }
          <p class="muted small">{{ i18n.t('quotes.roundingRule') }}</p>
          <p class="muted small">{{ i18n.t('quotes.costsPrivate') }}</p>
        </section>
        <flie-quotation-extra
          [quotationId]="id()"
          [shown]="shown"
          [grossCents]="totals().grossCents"
          (answered)="load()"
        />
        @if (shown.state === 'accepted' && shown.safetyPlan.requested && taggedLines() > 0) {
          @for (each of [shown]; track each.id) {
            <flie-quotation-measures [detail]="detail()!" [shown]="each" [taxCodes]="taxCodes()" />
          }
        }
        @if (project(); as project) {
          <flie-quotation-asbestos [projectId]="project.id" />
        }
        <flie-quotation-heating [projectId]="projectId()" [descriptions]="descriptions()" />
        <flie-contract-checks
          [quotationId]="id()"
          [priceCents]="totals().grossCents"
          (recorded)="contract.set($event)"
        />
        @if (contract(); as contract) {
          <flie-early-start
            [record]="contract"
            [priceCents]="totals().grossCents"
            [subject]="subject()"
          />
        }
        <flie-renovation-loan [quotationId]="id()" [state]="shown.id + shown.state" />
        <flie-tender [quotationId]="id()" [subject]="subject()" [lines]="shown.lines" />
        @if (shown.state !== 'draft') {
          <article class="card quote-copy" [attr.aria-label]="i18n.t('quotes.copyTitle')">
            <h2>{{ company.name() }} · {{ i18n.t('quotes.copyTitle') }}</h2>
            <p>
              <strong>{{ shown.title }}</strong>
              @if (project(); as project) {
                · {{ project.label }}
              }
            </p>
            <p class="small">{{ versionLabel(shown) }}</p>
            <flie-quotation-holds [revisionId]="shown.id" (kept)="held.set($event)" />
            <!-- A wide table scrolls inside its box, never the page. -->
            <div
              class="table-scroll"
              tabindex="0"
              role="group"
              [attr.aria-label]="i18n.t('quotes.linesTitle')"
            >
              <table class="quote-table" data-customer-copy>
                <thead>
                  <tr>
                    <th scope="col">{{ i18n.t('quotes.description') }}</th>
                    <th scope="col" class="num">{{ i18n.t('quotes.quantity') }}</th>
                    <th scope="col" class="num">{{ i18n.t('quotes.unitPrice') }}</th>
                    <th scope="col">{{ i18n.t('quotes.taxCode') }}</th>
                    <th scope="col" class="num">{{ i18n.t('quotes.amount') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (line of shown.lines; track line.id) {
                    <tr>
                      <td>{{ line.description }}</td>
                      <td class="num">{{ quantity(line.quantityThousandths, line.unit) }}</td>
                      <td class="num">{{ euro(line.unitPriceCents) }}</td>
                      <td>{{ line.taxLabel }} · {{ rate(line.taxRateBasisPoints) }}</td>
                      <td class="num">{{ euro(line.netCents) }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            <p>
              {{ i18n.t('quotes.net') }}: {{ euro(totals().netCents) }} ·
              {{ i18n.t('quotes.taxTotal') }}: {{ euro(totals().taxCents) }} ·
              <strong>{{ i18n.t('quotes.gross') }}: {{ euro(totals().grossCents) }}</strong>
            </p>
            @if (contract(); as contract) {
              <flie-contract-copy [record]="contract" />
            }
            <button type="button" class="btn btn-secondary no-print" (click)="print()">
              {{ i18n.t('quotes.print') }}
            </button>
            <flie-quotation-mail
              class="no-print"
              [revision]="shown"
              [project]="project()?.label ?? null"
              [held]="held()"
              [contract]="contract()"
            />
          </article>
          <!-- Kept per version: a copy is signed for one price. -->
          @for (each of [shown]; track each.id) {
            <flie-quotation-signed
              [revisionId]="each.id"
              [title]="each.title"
              [version]="each.number"
            />
          }
          @if (shown.safetyPlan.requested) {
            <!-- Kept per version, so another version's papers are read afresh. -->
            @for (each of [shown]; track each.id) {
              <flie-safety-plan-papers
                [revision]="each"
                [projectId]="projectId()"
                [project]="project()"
              />
            }
          }
        }
      }
    </div>
  `,
})
export class QuotationPage {
  readonly id = input.required<string>();
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  protected readonly kinds = LINE_KINDS;
  protected readonly units = QUOTATION_UNITS;
  protected readonly detail = signal<QuotationDetail | null>(null);
  protected readonly project = signal<Project | null>(null);
  protected readonly taxCodes = signal<TaxCode[]>([]);
  /** The stored contract checks, for the texts the customer copy adds (BC24, ADR 0087). */
  protected readonly contract = signal<ContractRecord | null>(null);
  /** The last day the price holds, as the customer copy read it. */
  protected readonly held = signal<HeldPrice | null>(null);
  protected readonly shownId = signal<string | null>(null);
  protected readonly title = signal('');
  protected readonly lines = signal<EditLine[]>([]);
  /** The customer's safety and health plan on the shown version (BC59, ADR 0120). */
  protected readonly plan = signal<SafetyPlan>(NO_SAFETY_PLAN);
  protected readonly dirty = signal(false);
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);

  protected readonly shown = computed<RevisionView | null>(() => {
    const revisions = this.detail()?.revisions ?? [];
    return revisions.find((each) => each.id === this.shownId()) ?? revisions.at(-1) ?? null;
  });

  protected readonly projectId = computed(() => this.detail()?.quotation.projectId ?? '');
  protected readonly descriptions = computed(() => this.lines().map((line) => line.description));
  protected readonly taggedLines = computed(
    () => this.lines().filter((line) => line.prevention).length,
  );
  /** The marked lines before tax; a line that cannot be read yet counts once it can. */
  protected readonly preventionCents = computed(() =>
    preventionNetCents(this.parsed().filter((line) => line !== null)),
  );

  /** What a letter to an authority is about (BC58). */
  protected readonly subject = computed(() =>
    [this.shown()?.title, this.project()?.label].filter((part) => part !== undefined).join(' · '),
  );

  protected readonly hasOpen = computed(() =>
    (this.detail()?.revisions ?? []).some(
      (each) => each.state === 'draft' || each.state === 'in-review',
    ),
  );

  /** A prevention mark counts only while the quotation holds a safety plan. */
  protected readonly pricedLines = computed(() => {
    const { requested } = this.plan();
    return this.lines().map(({ id, price, prevention }) => ({
      id,
      price,
      prevention: prevention && requested,
    }));
  });

  /** Each typed line, read as the server would, or null while it cannot be read. */
  private readonly parsed = computed<(Parsed | null)[]>(() => {
    const codes = new Map(this.taxCodes().map((code) => [code.id, code]));
    return this.lines().map((line) => {
      const quantityThousandths = parseQuantity(line.quantity);
      const unitPriceCents = parseAmountCents(line.price);
      const unitCostCents = line.cost.trim() === '' ? null : parseAmountCents(line.cost);
      const code = codes.get(line.taxCodeId);
      const premium = readTypedPremium(line.premium);
      if (
        'unreadable' in premium ||
        quantityThousandths === null ||
        unitPriceCents === null ||
        (line.cost.trim() !== '' && unitCostCents === null) ||
        code === undefined ||
        line.description.trim() === ''
      )
        return null;
      return {
        id: line.id,
        kind: line.kind,
        description: line.description.trim(),
        unit: line.unit,
        prevention: line.prevention,
        premium: premium.line,
        quantityThousandths,
        unitPriceCents,
        unitCostCents,
        taxCodeId: code.id,
        taxLabel: code.label,
        taxRateBasisPoints: code.rateBasisPoints,
      };
    });
  });

  /** A draft's totals while typing; a sent version's as the server computed them. */
  protected readonly totals = computed(() => {
    const shown = this.shown();
    if (shown === null) return quotationTotals([]);
    if (shown.state !== 'draft') return shown.computed;
    return quotationTotals(this.parsed().filter((line): line is Parsed => line !== null));
  });

  constructor() {
    // Also when a link opens another quotation: the router keeps this page for it.
    effect(() => {
      this.id();
      untracked(() => {
        this.detail.set(null);
        this.contract.set(null);
        this.shownId.set(null);
        this.notice.set(null);
        this.dirty.set(false);
        void this.load();
      });
    });
  }

  protected show(id: string): void {
    this.shownId.set(id);
    this.reset();
  }

  protected versionLabel(revision: RevisionView): string {
    return this.i18n.t('quotes.versionState', {
      number: revision.number,
      state: this.i18n.t(`quotes.state.${revision.state}` as MessageKey),
    });
  }

  protected statusText(revision: RevisionView): string {
    if (this.detail()?.budgetRevisionId === revision.id) return this.i18n.t('quotes.isBudget');
    if (revision.state === 'accepted') return this.i18n.t('quotes.wasBudget');
    if (revision.state === 'in-review') return this.i18n.t('quotes.inReviewHint');
    if (revision.state === 'rejected') return this.i18n.t('quotes.rejectedHint');
    return this.i18n.t('quotes.draftHint');
  }

  protected kindLabel(kind: LineKind): string {
    return this.i18n.t(`quotes.kind.${kind}` as MessageKey);
  }

  protected unitLabel(unit: QuotationUnit): string {
    return unit === 'hour' || unit === 'day' || unit === 'lump-sum'
      ? this.i18n.t(`quotes.unit.${unit}` as MessageKey)
      : this.i18n.t(`materials.unit.${unit}` as MessageKey);
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected rate(basisPoints: number): string {
    return formatRate(basisPoints, this.i18n.locale());
  }

  protected quantity(thousandths: number, unit: QuotationUnit): string {
    return quantityWithUnit(this.i18n, thousandths, unit);
  }

  /** Active codes, and the line's own code when it was switched off after it was chosen. */
  protected codesFor(line: EditLine): TaxCode[] {
    return this.taxCodes().filter((code) => code.active || code.id === line.taxCodeId);
  }

  protected lineAmount(index: number): string {
    const line = this.parsed()[index];
    if (line === null || line === undefined) return this.i18n.t('quotes.lineIncomplete');
    return this.i18n.t('quotes.lineAmount', {
      amount: this.euro(lineNetCents(line.quantityThousandths, line.unitPriceCents)),
    });
  }

  protected edit(
    index: number,
    field: Exclude<keyof EditLine, 'prevention' | 'premium'>,
    value: string,
  ): void {
    this.lines.update((lines) =>
      lines.map((line, at) => (at === index ? { ...line, [field]: value } : line)),
    );
    this.dirty.set(true);
  }

  protected setPrices(prices: NewPrices): void {
    this.lines.update((lines) =>
      lines.map((line) => ({ ...line, price: prices[line.id] ?? line.price })),
    );
    this.dirty.set(true);
  }

  protected setTaxCodes(codes: Readonly<Record<string, string>>): void {
    this.lines.update((lines) =>
      lines.map((line) => ({ ...line, taxCodeId: codes[line.id] ?? line.taxCodeId })),
    );
    this.dirty.set(true);
  }

  protected tag(index: number, prevention: boolean): void {
    this.lines.update((lines) =>
      lines.map((line, at) => (at === index ? { ...line, prevention } : line)),
    );
    this.dirty.set(true);
  }

  protected setPremium(index: number, premium: TypedPremium | null): void {
    this.lines.update((lines) =>
      lines.map((line, at) => (at === index ? { ...line, premium } : line)),
    );
    this.dirty.set(true);
  }

  protected addLine(): void {
    const code = this.taxCodes().find((each) => each.active);
    this.lines.update((lines) => [
      ...lines,
      {
        id: crypto.randomUUID(),
        kind: 'labour',
        description: '',
        quantity: '1',
        unit: 'hour',
        price: '',
        cost: '',
        taxCodeId: code?.id ?? '',
        prevention: false,
        premium: null,
      },
    ]);
    this.dirty.set(true);
  }

  protected removeLine(index: number): void {
    this.lines.update((lines) => lines.filter((_, at) => at !== index));
    this.dirty.set(true);
  }

  protected async save(): Promise<void> {
    const shown = this.shown();
    if (shown === null) return;
    const parsed = this.parsed();
    const bad = parsed.findIndex((line) => line === null);
    if (bad >= 0) {
      this.notice.set({
        text: this.i18n.t('quotes.lineInvalid', { number: bad + 1 }),
        error: true,
      });
      return;
    }
    const lines = parsed.flatMap((line) =>
      line === null
        ? []
        : [
            {
              id: line.id,
              kind: line.kind,
              description: line.description,
              quantityThousandths: line.quantityThousandths,
              unit: line.unit,
              unitPriceCents: line.unitPriceCents,
              unitCostCents: line.unitCostCents,
              taxCodeId: line.taxCodeId,
              prevention: line.prevention,
              premium: line.premium,
            },
          ],
    );
    await this.run(async () => {
      await this.api.send('PUT', `/quotation-revisions/${shown.id}`, {
        version: shown.version,
        title: this.title().trim(),
        safetyPlan: this.plan(),
        lines,
      });
      return this.i18n.t('quotes.saved');
    });
  }

  protected async move(state: 'in-review' | 'accepted' | 'rejected'): Promise<void> {
    const shown = this.shown();
    if (shown === null) return;
    if (state === 'accepted' && !window.confirm(this.i18n.t('quotes.confirmAccept'))) return;
    await this.run(async () => {
      await this.api.send('PUT', `/quotation-revisions/${shown.id}/state`, {
        version: shown.version,
        state,
      });
      return this.i18n.t(`quotes.moved.${state}` as MessageKey);
    });
  }

  protected async amend(base: RevisionView): Promise<void> {
    const id = crypto.randomUUID();
    await this.run(async () => {
      await this.api.send('POST', `/quotations/${this.id()}/revisions`, { id, basedOnId: base.id });
      this.shownId.set(id);
      return this.i18n.t('quotes.amended');
    });
  }

  protected print(): void {
    document.body.classList.add('printing-quotation');
    window.print();
    document.body.classList.remove('printing-quotation');
  }

  /** The form shows the shown draft as stored. */
  private reset(): void {
    const shown = this.shown();
    this.title.set(shown?.title ?? '');
    this.plan.set(shown?.safetyPlan ?? NO_SAFETY_PLAN);
    this.lines.set(
      (shown?.lines ?? []).map((line) => ({
        id: line.id,
        kind: line.kind,
        description: line.description,
        quantity: quantityText(line.quantityThousandths),
        unit: line.unit,
        price: amountText(line.unitPriceCents),
        cost: line.unitCostCents === null ? '' : amountText(line.unitCostCents),
        taxCodeId: line.taxCodeId,
        prevention: line.prevention,
        premium: typedPremium(this.i18n, line.premium),
      })),
    );
    this.dirty.set(false);
  }

  protected async load(): Promise<void> {
    try {
      const [detail, codes, projects] = await Promise.all([
        this.api.get<QuotationDetail>(`/quotations/${this.id()}`),
        this.api.get<{ taxCodes: TaxCode[] }>('/tax-codes'),
        this.api.get<{ projects: Project[] }>('/projects'),
      ]);
      this.detail.set(detail);
      this.taxCodes.set(codes.taxCodes);
      this.project.set(
        projects.projects.find((each) => each.id === detail.quotation.projectId) ?? null,
      );
      if (this.shownId() === null) {
        const open = detail.revisions.find(
          (each) => each.state === 'draft' || each.state === 'in-review',
        );
        this.shownId.set(open?.id ?? detail.revisions.at(-1)?.id ?? null);
      }
      // What is being typed stays after a refused save.
      if (!this.dirty()) this.reset();
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(action: () => Promise<string>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('quote-notice'));
    this.busy.set(true);
    try {
      this.notice.set({ text: await action(), error: false });
      this.dirty.set(false);
    } catch (error: unknown) {
      this.fail(error);
    }
    // The buttons wait for the new version number; the old one would be refused as stale.
    await this.load();
    this.busy.set(false);
    restore();
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) {
      if (error.reason === 'stale-version') key = 'quotes.error.stale';
      else if (error.reason === 'version-open') key = 'quotes.error.open';
      else if (error.reason === 'no-lines') key = 'quotes.error.noLines';
      else if (error.status === 422) key = 'quotes.error.invalid';
      else key = error.messageKey();
    }
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
