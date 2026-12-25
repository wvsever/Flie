import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Project, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import {
  PLAN_APPROACH_MAX,
  preventionNetCents,
  type QuotationDetail,
  type QuotationLine,
  type QuotationUnit,
  type QuotationSummary,
  type RevisionView,
  type SafetyPlan,
} from '../shared/quotations';

const unitKey = (unit: QuotationUnit): MessageKey =>
  unit === 'hour' || unit === 'day' || unit === 'lump-sum'
    ? `quotes.unit.${unit}`
    : `materials.unit.${unit}`;

/** What the two papers still miss; advice only, a quotation is always sent. */
export function planGaps(plan: SafetyPlan, taggedLines: number): MessageKey[] {
  if (!plan.requested) return [];
  return [
    ...(taggedLines === 0 ? (['quotes.plan.noLines'] as const) : []),
    ...(plan.approach === null || plan.approach.trim() === ''
      ? (['quotes.plan.noApproach'] as const)
      : []),
    ...(plan.reference === null || plan.reference.trim() === ''
      ? (['quotes.plan.noReference'] as const)
      : []),
  ];
}

/** The notes on what is missing, in the draft and on a sent version. */
@Component({
  selector: 'flie-safety-plan-gaps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (gaps().length > 0) {
      <div class="notice" data-plan-gaps>
        <ul>
          @for (gap of gaps(); track gap) {
            <li>{{ i18n.t(gap) }}</li>
          }
        </ul>
        <p class="small">{{ i18n.t('quotes.plan.canSend') }}</p>
      </div>
    }
  `,
})
export class SafetyPlanGaps {
  protected readonly i18n = inject(I18n);
  readonly plan = input.required<SafetyPlan>();
  readonly taggedLines = input.required<number>();
  protected readonly gaps = computed(() => planGaps(this.plan(), this.taggedLines()));
}

/**
 * The customer's safety and health plan on a draft quotation (BC59, ADR 0120): one tick, and only
 * then its reference, what the request asks and how the company takes the plan into account. The
 * page that holds the draft saves it with the lines.
 */
@Component({
  selector: 'flie-safety-plan-form',
  imports: [SafetyPlanGaps],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      margin: 0 0 1rem;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: var(--radius);
    }
    legend {
      font-weight: 600;
    }
    textarea {
      width: 100%;
      min-height: 10rem;
      padding: 0.75rem;
      font: inherit;
      line-height: 1.4;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--muted);
      border-radius: 8px;
      resize: vertical;
    }
  `,
  template: `
    <fieldset data-safety-plan>
      <legend>{{ i18n.t('quotes.plan.title') }}</legend>
      <label class="choice">
        <input
          type="checkbox"
          id="plan-requested"
          [checked]="plan().requested"
          (change)="set({ requested: $any($event.target).checked })"
        />
        {{ i18n.t('quotes.plan.requested') }}
      </label>
      @if (plan().requested) {
        <p class="small">{{ i18n.t('quotes.plan.advice') }}</p>
        <p class="muted small">{{ i18n.t('quotes.plan.source') }}</p>
        <flie-safety-plan-gaps [plan]="plan()" [taggedLines]="taggedLines()" />
        <div class="field">
          <label class="field-label" for="plan-reference">{{
            i18n.t('quotes.plan.reference')
          }}</label>
          <input
            id="plan-reference"
            maxlength="60"
            autocomplete="off"
            [value]="plan().reference ?? ''"
            (input)="set({ reference: $any($event.target).value })"
          />
        </div>
        <div class="field">
          <label class="field-label" for="plan-parts">{{ i18n.t('quotes.plan.parts') }}</label>
          <input
            id="plan-parts"
            maxlength="300"
            autocomplete="off"
            [value]="plan().parts ?? ''"
            (input)="set({ parts: $any($event.target).value })"
          />
        </div>
        <div class="field">
          <label class="field-label" for="plan-approach">{{
            i18n.t('quotes.plan.approach')
          }}</label>
          <textarea
            id="plan-approach"
            [attr.maxlength]="approachMax"
            aria-describedby="plan-approach-hint"
            [value]="plan().approach ?? ''"
            (input)="set({ approach: $any($event.target).value })"
          ></textarea>
          <span class="muted small" id="plan-approach-hint">{{
            i18n.t('quotes.plan.approachHint')
          }}</span>
        </div>
        <div class="form-row">
          <button
            type="button"
            class="btn btn-secondary"
            (click)="add(i18n.t('quotes.plan.headings'))"
          >
            {{ i18n.t('quotes.plan.addHeadings') }}
          </button>
          @if (earlier() === null) {
            <button type="button" class="btn btn-secondary" (click)="loadEarlier()">
              {{ i18n.t('quotes.plan.showTexts') }}
            </button>
          }
        </div>
        @if (earlier(); as earlier) {
          @if (earlier.length === 0) {
            <p class="muted small" role="status">{{ i18n.t('quotes.plan.noTexts') }}</p>
          } @else {
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="plan-earlier">{{
                  i18n.t('quotes.plan.copyFrom')
                }}</label>
                <select id="plan-earlier" (change)="chosen.set($any($event.target).value)">
                  <option value="" [selected]="chosen() === ''">
                    {{ i18n.t('quotes.plan.chooseText') }}
                  </option>
                  @for (each of earlier; track each.id) {
                    <option [value]="each.id" [selected]="chosen() === each.id">
                      {{ each.title }}
                    </option>
                  }
                </select>
              </div>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="chosen() === ''"
                (click)="copy()"
              >
                {{ i18n.t('quotes.plan.copy') }}
              </button>
            </div>
          }
        }
        @if (problem(); as problem) {
          <p class="notice notice-error" role="alert">{{ i18n.t(problem) }}</p>
        }
      }
    </fieldset>
  `,
})
export class SafetyPlanForm {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly plan = input.required<SafetyPlan>();
  readonly taggedLines = input.required<number>();
  /** This quotation, left out of the texts to copy from. */
  readonly quotationId = input.required<string>();
  readonly changed = output<SafetyPlan>();
  protected readonly approachMax = PLAN_APPROACH_MAX;
  protected readonly earlier = signal<{ id: string; title: string }[] | null>(null);
  protected readonly chosen = signal('');
  protected readonly problem = signal<MessageKey | null>(null);

  protected set(patch: Partial<SafetyPlan>): void {
    this.changed.emit({ ...this.plan(), ...patch });
  }

  /** Adds below what is typed; nothing typed is ever replaced. */
  protected add(text: string): void {
    const typed = (this.plan().approach ?? '').trimEnd();
    const joined = typed === '' ? text : `${typed}\n\n${text}`;
    if (joined.length > PLAN_APPROACH_MAX) {
      this.problem.set('quotes.plan.tooLong');
      return;
    }
    this.problem.set(null);
    this.set({ approach: joined });
  }

  protected async loadEarlier(): Promise<void> {
    await this.attempt(async () => {
      const { quotations } = await this.api.get<{ quotations: QuotationSummary[] }>('/quotations');
      this.earlier.set(
        quotations
          .filter((each) => each.id !== this.quotationId())
          .flatMap((each) => {
            const written = each.revisions.filter((revision) => revision.safetyPlanWritten).at(-1);
            return written === undefined ? [] : [{ id: each.id, title: written.title }];
          }),
      );
    });
  }

  protected async copy(): Promise<void> {
    const id = this.chosen();
    await this.attempt(async () => {
      const { revisions } = await this.api.get<QuotationDetail>(`/quotations/${id}`);
      const text = revisions
        .map((each) => each.safetyPlan.approach)
        .filter((each) => each)
        .at(-1);
      if (text) this.add(text);
    });
  }

  private async attempt(action: () => Promise<void>): Promise<void> {
    this.problem.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.problem.set(error instanceof ApiError ? error.messageKey() : 'error.generic');
    }
  }
}

/**
 * The two papers a bidder adds when the request holds a safety and health plan (BC59, ADR 0120):
 * the separate price of the marked lines, and how the plan is taken into account, with the
 * coordinator's company as recorded on the project's sites. No cost or margin is on them.
 */
@Component({
  selector: 'flie-safety-plan-papers',
  imports: [SafetyPlanGaps],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .plan-papers .plan-text {
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
    .plan-papers table {
      width: 100%;
      border-collapse: collapse;
    }
    .plan-papers th,
    .plan-papers td {
      padding: 0.25rem 0.375rem;
      border-bottom: 1px solid var(--border);
      text-align: start;
      vertical-align: top;
    }
    .plan-papers .num {
      text-align: end;
      white-space: nowrap;
    }
    .plan-papers .table-scroll {
      overflow-x: auto;
      max-width: 100%;
    }
    @media print {
      body.printing-safety-plan * {
        visibility: hidden;
      }
      /* What is neither around nor in the paper takes no room, so no empty page follows. */
      body.printing-safety-plan :not(:has(.plan-papers), .plan-papers, .plan-papers *) {
        display: none;
      }
      body.printing-safety-plan .plan-papers,
      body.printing-safety-plan .plan-papers * {
        visibility: visible;
      }
      body.printing-safety-plan .plan-papers {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
      body.printing-safety-plan .plan-papers .table-scroll {
        overflow: visible;
      }
      body.printing-safety-plan .plan-papers .plan-second {
        break-before: page;
      }
      body.printing-safety-plan .plan-papers .no-print {
        display: none;
      }
    }
  `,
  template: `
    <article class="card plan-papers" [attr.aria-label]="i18n.t('quotes.plan.title')">
      <flie-safety-plan-gaps class="no-print" [plan]="plan()" [taggedLines]="tagged().length" />
      @if (plan().parts; as parts) {
        <p class="small no-print">{{ i18n.t('quotes.plan.asked', { parts }) }}</p>
      }
      <section data-plan-price>
        <h2>{{ company.name() }} · {{ i18n.t('quotes.plan.priceTitle') }}</h2>
        <p>{{ heading() }}</p>
        <p>{{ i18n.t('quotes.plan.reference') }}: {{ reference() }}</p>
        <!-- A wide table scrolls inside its box, never the page. -->
        <div
          class="table-scroll"
          tabindex="0"
          role="group"
          [attr.aria-label]="i18n.t('quotes.plan.priceTitle')"
        >
          <table>
            <thead>
              <tr>
                <th scope="col">{{ i18n.t('quotes.description') }}</th>
                <th scope="col" class="num">{{ i18n.t('quotes.quantity') }}</th>
                <th scope="col" class="num">{{ i18n.t('quotes.unitPrice') }}</th>
                <th scope="col" class="num">{{ i18n.t('quotes.amount') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (line of tagged(); track line.id) {
                <tr>
                  <td>{{ line.description }}</td>
                  <td class="num">{{ quantity(line) }}</td>
                  <td class="num">{{ euro(line.unitPriceCents) }}</td>
                  <td class="num">{{ euro(line.netCents) }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <p>
          <strong
            >{{ i18n.t('quotes.plan.priceTotal') }}:
            <span data-plan-total>{{ euro(total()) }}</span></strong
          >
        </p>
        <p class="small">{{ i18n.t('quotes.plan.included') }}</p>
      </section>
      <section class="plan-second" data-plan-approach>
        <h2>{{ company.name() }} · {{ i18n.t('quotes.plan.approachTitle') }}</h2>
        <p>{{ heading() }}</p>
        <p>{{ i18n.t('quotes.plan.reference') }}: {{ reference() }}</p>
        @if (companies().length > 0) {
          <p>{{ i18n.t('quotes.plan.coordinator') }}: {{ companies().join(', ') }}</p>
        }
        @if (tagged().length > 0) {
          <h3>{{ i18n.t('quotes.plan.measures') }}</h3>
          <ul>
            @for (line of tagged(); track line.id) {
              <li>{{ line.description }}</li>
            }
          </ul>
        }
        @if (plan().approach; as approach) {
          <h3>{{ i18n.t('quotes.plan.approach') }}</h3>
          <p class="plan-text">{{ approach }}</p>
        }
      </section>
      @if (failed()) {
        <p class="notice notice-error no-print" role="alert">
          {{ i18n.t('quotes.plan.coordinatorFailed') }}
        </p>
      }
      <button type="button" class="btn btn-secondary no-print" (click)="print()">
        {{ i18n.t('quotes.plan.print') }}
      </button>
    </article>
  `,
})
export class SafetyPlanPapers implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  readonly revision = input.required<RevisionView>();
  readonly projectId = input.required<string>();
  readonly project = input<Project | null>(null);
  protected readonly companies = signal<string[]>([]);
  protected readonly failed = signal(false);

  protected readonly plan = computed(() => this.revision().safetyPlan);
  protected readonly tagged = computed(() =>
    this.revision().lines.filter((line) => line.prevention),
  );
  protected readonly total = computed(() => preventionNetCents(this.revision().lines));
  protected readonly reference = computed(
    () => this.plan().reference ?? this.i18n.t('quotes.plan.notRecorded'),
  );
  protected readonly heading = computed(() => {
    const revision = this.revision();
    const project = this.project();
    return [
      ...(project === null ? [] : [`${this.i18n.t('quotes.plan.project')}: ${project.label}`]),
      `${this.i18n.t('quotes.plan.quotation')}: ${revision.title}, ${this.i18n.t(
        'quotes.versionState',
        {
          number: revision.number,
          state: this.i18n.t(`quotes.state.${revision.state}` as MessageKey),
        },
      )}`,
    ].join(' · ');
  });

  ngOnInit(): void {
    void this.loadCompanies();
  }

  /** The coordinator's company of the project's active sites; never a person's name. */
  private async loadCompanies(): Promise<void> {
    try {
      const { worksites } = await this.api.get<{ worksites: Worksite[] }>('/worksites');
      const sites = worksites.filter(
        (site) => site.projectId === this.projectId() && site.state === 'active',
      );
      const facts = await Promise.all(
        sites.map((site) =>
          this.api.get<{ coordinatorCompany: string | null }>(`/worksites/${site.id}/coordination`),
        ),
      );
      this.companies.set([
        ...new Set(
          facts.flatMap((each) => (each.coordinatorCompany ? [each.coordinatorCompany] : [])),
        ),
      ]);
    } catch {
      this.failed.set(true);
    }
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected quantity(line: QuotationLine): string {
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 });
    return `${number.format(line.quantityThousandths / 1000)} ${this.i18n.t(unitKey(line.unit))}`;
  }

  protected print(): void {
    document.body.classList.add('printing-safety-plan');
    window.print();
    document.body.classList.remove('printing-safety-plan');
  }
}
