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
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { PRINT_AREA_STYLES, printArea } from '../shared/print-area';
import { amountText, parseAmountCents } from '../shared/quotations';
import { localToday } from '../shared/today';
import { RoofPremiumSource, type RoofTaken } from './roof-premium-source';
import {
  dateLines,
  exclusions,
  panelShare,
  roofAmounts,
  ROOF_ANSWERS,
  ROOF_DAYS,
  ROOF_KINDS,
  ROOF_PAPERS,
  ROOF_PRICES,
  type RoofAmount,
  type RoofFacts,
  type RoofPaper,
  type RoofPremiumPage,
} from './roof-premium-rules';

const AMOUNTS: readonly RoofAmount[] = ['clearedDm2', ...ROOF_KINDS, ...ROOF_PRICES, 'panelDm2'];
const FIELDS = [...ROOF_ANSWERS, ...AMOUNTS, 'panelCount', ...ROOF_DAYS] as const;
type Field = (typeof FIELDS)[number];
type Draft = Readonly<Record<Field, string>>;
const EMPTY = Object.fromEntries(FIELDS.map((field) => [field, ''])) as Draft;
interface Line {
  readonly text: string;
  readonly warn: boolean;
}

const draftOf = (facts: RoofFacts): Draft =>
  Object.fromEntries([
    ...ROOF_ANSWERS.map((field) => {
      const value = facts[field];
      return [field, value === null ? '' : value ? 'yes' : 'no'] as const;
    }),
    ...AMOUNTS.map((field) => {
      const value = facts[field];
      return [field, value === null ? '' : amountText(value)] as const;
    }),
    ['panelCount', facts.panelCount === null ? '' : String(facts.panelCount)] as const,
    ...ROOF_DAYS.map((field) => [field, facts[field] ?? ''] as const),
  ]) as Draft;

/**
 * The Flemish premium for an asbestos roof that makes way for solar panels, on a building that is
 * not a home (BC111, ADR 0218), for administrators: the amount, the running dates and the papers,
 * from what the office types. Advice only; the customer applies and Flie sends nothing.
 */
@Component({
  selector: 'flie-roof-premium',
  imports: [FormField, RoofPremiumSource, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: PRINT_AREA_STYLES,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('roofPremium.title') }}</h1>
        <p class="muted">{{ page()?.projectLabel }}</p>
        <p class="muted">{{ i18n.t('roofPremium.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (page(); as page) {
        <section class="card" aria-labelledby="roof-premium-sheet">
          <h2 id="roof-premium-sheet">{{ i18n.t('roofPremium.follows') }}</h2>
          <ul data-advice>
            @for (line of lines(); track line.text) {
              <li>
                @if (line.warn) {
                  <strong>{{ i18n.t('roofPremium.check') }}</strong>
                }
                {{ line.text }}
              </li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('roofPremium.law') }}</p>
          @if (sheet()) {
            <button type="button" class="btn btn-secondary" (click)="print(paper)">
              {{ i18n.t('roofPremium.print') }}
            </button>
          }
        </section>
        <article class="print-area" #paper>
          <h1>{{ i18n.t('roofPremium.title') }}</h1>
          <p>{{ page.projectLabel }}, {{ i18n.formatLocalDate(today()) }}</p>
          <ul>
            @for (line of lines(); track line.text) {
              <li>{{ line.text }}</li>
            }
          </ul>
          <table>
            @for (paper of papers; track paper) {
              <tr>
                <td>{{ i18n.t(paperKey(paper)) }}</td>
                <td>{{ i18n.t(stored(paper) ? 'roofPremium.found' : 'roofPremium.missing') }}</td>
              </tr>
            }
          </table>
          <p>{{ i18n.t('roofPremium.law') }}</p>
        </article>
        @if (page.inFlanders || page.premium !== null) {
          <section class="card" aria-labelledby="roof-premium-facts">
            <h2 id="roof-premium-facts">{{ i18n.t('roofPremium.facts') }}</h2>
            <flie-roof-premium-source [projectId]="id()" (taken)="take($event)" />
            <form class="form" (submit)="save($event)">
              @for (field of answerFields; track field) {
                <flie-form-field
                  [name]="field"
                  kind="select"
                  [label]="i18n.t(fieldKey(field))"
                  [options]="answers()"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <h3>{{ i18n.t('roofPremium.areas') }}</h3>
              <p class="muted small">{{ i18n.t('roofPremium.areasHint') }}</p>
              @for (field of amountFields; track field) {
                <flie-form-field
                  [name]="field"
                  mode="decimal"
                  [label]="i18n.t(fieldKey(field))"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <flie-form-field
                name="panelCount"
                kind="number"
                [min]="0"
                [label]="i18n.t('roofPremium.field.panelCount')"
                [value]="draft().panelCount"
                (valueChange)="set('panelCount', $event)"
              />
              <h3>{{ i18n.t('roofPremium.days') }}</h3>
              <p class="muted small">{{ i18n.t('roofPremium.daysHint') }}</p>
              @for (field of dayFields; track field) {
                <flie-form-field
                  [name]="field"
                  kind="date"
                  [label]="i18n.t(fieldKey(field))"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <fieldset class="field">
                <legend class="field-label">{{ i18n.t('roofPremium.papers') }}</legend>
                <p class="muted small">{{ i18n.t('roofPremium.papersHint') }}</p>
                @for (paper of papers; track paper) {
                  <label class="choice">
                    <input
                      type="checkbox"
                      [checked]="seen().includes(paper)"
                      (change)="tick(paper)"
                    />
                    {{ i18n.t(paperKey(paper)) }}
                  </label>
                }
              </fieldset>
              @if (wrong(); as field) {
                <p class="notice notice-error" role="alert">
                  {{ i18n.t('roofPremium.wrong', { field: i18n.t(fieldKey(field)) }) }}
                </p>
              }
              <p>
                <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
                @if (page.premium !== null) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="run.busy()"
                    (click)="remove()"
                  >
                    {{ i18n.t('records.remove') }}
                  </button>
                }
              </p>
            </form>
          </section>
        }
      }
    </div>
  `,
})
export default class RoofPremiumForProject implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly answerFields = ROOF_ANSWERS;
  protected readonly amountFields = AMOUNTS;
  protected readonly dayFields = ROOF_DAYS;
  protected readonly papers = ROOF_PAPERS;
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<RoofPremiumPage | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly seen = signal<readonly RoofPaper[]>([]);
  protected readonly wrong = signal<RoofAmount | 'panelCount' | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly answers = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('records.unknown') },
    { value: 'yes', label: this.i18n.t('roofPremium.yes') },
    { value: 'no', label: this.i18n.t('roofPremium.no') },
  ]);
  /** No sheet for a building that gives no premium. */
  protected readonly sheet = computed(() => {
    const page = this.page();
    return (
      page !== null &&
      page.premium !== null &&
      exclusions(page.premium, page.inFlanders).length === 0
    );
  });

  /** What follows from what is stored, never from what is still being typed. */
  protected readonly lines = computed((): Line[] => {
    const page = this.page();
    if (page === null) return [];
    const facts = page.premium;
    const out = exclusions(facts, page.inFlanders);
    if (out.length > 0)
      return out.map((why) => ({ text: this.i18n.t(`roofPremium.none.${why}`), warn: true }));
    if (facts === null) return [{ text: this.i18n.t('roofPremium.empty'), warn: false }];
    const euro = (cents: number): string => formatEuro(cents, this.i18n.locale());
    const lines: Line[] = [];
    const add = (text: string, warn = false): void => {
      lines.push({ text, warn });
    };
    const open = ROOF_ANSWERS.filter((field) => facts[field] === null);
    if (open.length > 0)
      add(
        this.i18n.t('roofPremium.confirm', {
          list: open.map((field) => this.i18n.t(`roofPremium.field.${field}`)).join(' '),
        }),
      );
    const amounts = roofAmounts(facts);
    if (amounts === null) add(this.i18n.t('roofPremium.noArea'));
    else if (amounts.cost === null)
      add(this.i18n.t('roofPremium.uncapped', { amount: euro(amounts.full) }));
    else
      add(
        this.i18n.t(amounts.cost < amounts.full ? 'roofPremium.capped' : 'roofPremium.amount', {
          amount: euro(amounts.premium),
          full: euro(amounts.full),
        }),
      );
    const share = panelShare(facts);
    if (share !== null)
      add(
        this.i18n.t(share.enough ? 'roofPremium.panelsEnough' : 'roofPremium.panelsFew', {
          panels: this.area(share.panels),
          needed: this.area(share.needed),
        }),
        !share.enough,
      );
    for (const line of dateLines(facts, this.today()))
      add(
        this.i18n.t(`roofPremium.date.${line.note}`, {
          date: this.i18n.formatLocalDate(line.date),
        }),
        line.warn,
      );
    const missing = ROOF_PAPERS.length - facts.papers.length;
    add(
      missing === 0
        ? this.i18n.t('roofPremium.papersAll')
        : this.i18n.t('roofPremium.papersMissing', { count: missing }),
    );
    return lines;
  });

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  protected fieldKey(field: Field): MessageKey {
    return `roofPremium.field.${field}`;
  }

  protected paperKey(paper: RoofPaper): MessageKey {
    return `roofPremium.paper.${paper}`;
  }

  private area(dm2: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 2 }).format(
      dm2 / 100,
    );
  }

  protected stored(paper: RoofPaper): boolean {
    return this.page()?.premium?.papers.includes(paper) ?? false;
  }

  protected set(field: Field, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  /** Fills the form in from the project's own papers; the office checks and saves. */
  protected take({ firstInvoiceOn, ...amounts }: RoofTaken): void {
    this.draft.update((draft) => ({
      ...draft,
      ...Object.fromEntries(
        Object.entries(amounts).map(([field, value]) => [
          field,
          value === null ? '' : amountText(value),
        ]),
      ),
      ...(firstInvoiceOn ? { firstInvoiceOn } : {}),
    }));
  }

  protected tick(paper: RoofPaper): void {
    this.seen.update((seen) =>
      seen.includes(paper) ? seen.filter((one) => one !== paper) : [...seen, paper],
    );
  }

  protected print(paper: HTMLElement): void {
    printArea(paper);
  }

  protected save(event: Event): void {
    event.preventDefault();
    const page = this.page();
    if (page === null) return;
    const draft = this.draft();
    const read = AMOUNTS.map((field) => {
      const typed = draft[field].trim();
      return [field, typed === '' ? null : parseAmountCents(typed), typed] as const;
    });
    const count = draft.panelCount.trim();
    const wrong =
      read.find(([, value, typed]) => typed !== '' && value === null)?.[0] ??
      (/^\d{0,6}$/.test(count) ? null : 'panelCount');
    this.wrong.set(wrong);
    if (wrong !== null) return;
    void this.run.do(
      () =>
        this.api.send('PUT', `/projects/${this.id()}/roof-premium`, {
          version: page.premium?.version ?? 0,
          ...Object.fromEntries(
            ROOF_ANSWERS.map((field) => [field, draft[field] ? draft[field] === 'yes' : null]),
          ),
          ...Object.fromEntries(read.map(([field, value]) => [field, value])),
          panelCount: count === '' ? null : Number(count),
          ...Object.fromEntries(ROOF_DAYS.map((field) => [field, draft[field] || null])),
          papers: this.seen(),
        }),
      'records.saved',
    );
  }

  protected remove(): void {
    if (!window.confirm(this.i18n.t('roofPremium.confirmRemove'))) return;
    void this.run.do(
      () => this.api.send('DELETE', `/projects/${this.id()}/roof-premium`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const page = await this.api.get<RoofPremiumPage>(`/projects/${this.id()}/roof-premium`);
    const before = this.page();
    this.page.set(page);
    // A refused save keeps what was typed, unless somebody else saved meanwhile.
    if (before !== null && before.premium?.version === page.premium?.version) return;
    this.draft.set(page.premium === null ? EMPTY : draftOf(page.premium));
    this.seen.set(page.premium?.papers ?? []);
  }
}
