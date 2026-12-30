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
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import type { OrderRisk, OrderRisksPage, RiskKind } from './risky-work-rules';

type Draft = Omit<OrderRisk, 'kind'> & { readonly marked: boolean };
const BLANK: Draft = { marked: false, bySubcontractor: false, lastOn: null, repeatDays: null };

/**
 * Risky work on a work order (BC102, ADR 0237): administrators tick it, the site's supervisor
 * reads it. Flie never ticks from the order's text, and a tick holds no work: the ready-to-start
 * check then asks who supervises.
 */
@Component({
  selector: 'flie-work-order-risks',
  imports: [FormField, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .choice {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      min-height: 2.75rem;
    }
    .choice input {
      margin-top: 0.25rem;
      width: 1.25rem;
      height: 1.25rem;
      flex: none;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        @if (page(); as p) {
          <p>
            <a [routerLink]="['/sites', p.workOrder.worksiteId]"
              >← {{ i18n.t('siteCondition.back') }}</a
            >
          </p>
        }
        <h1>{{ i18n.t('risk.title') }}</h1>
        @if (page(); as p) {
          <p class="muted">
            {{ p.workOrder.title }} · {{ p.workOrder.worksiteLabel }} ·
            {{
              i18n.t('workOrders.planned', { date: i18n.formatLocalDate(p.workOrder.plannedOn) })
            }}
          </p>
        }
        <p class="muted">{{ i18n.t('risk.intro') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (page(); as p) {
        @if (p.kinds.length === 0) {
          <p class="card" data-off>{{ i18n.t('siteCondition.off') }}</p>
        }
        @for (row of rows(); track row.kind) {
          <section
            class="card"
            [attr.aria-labelledby]="'risk-' + row.kind"
            [attr.data-risk]="row.kind"
          >
            <h2 [id]="'risk-' + row.kind">{{ i18n.t(row.title) }}</h2>
            <p class="small muted">{{ i18n.t(hintKey(row.kind)) }}</p>
            @if (row.kind === 'dust') {
              <p class="small muted">{{ i18n.t('dust.young') }}</p>
            }
            @if (p.canEdit) {
              <form class="form" (submit)="$event.preventDefault(); save(row.kind)">
                <label class="choice">
                  <input
                    type="checkbox"
                    [checked]="row.draft.marked"
                    (change)="set(row.kind, { marked: $any($event.target).checked })"
                  />
                  {{ i18n.t('risk.marked') }}
                </label>
                @if (row.draft.marked) {
                  <label class="choice">
                    <input
                      type="checkbox"
                      [checked]="row.draft.bySubcontractor"
                      (change)="set(row.kind, { bySubcontractor: $any($event.target).checked })"
                    />
                    {{ i18n.t('risk.bySubcontractor') }}
                  </label>
                  <flie-form-field
                    [name]="row.kind + '-last'"
                    kind="date"
                    [label]="i18n.t('risk.lastOn')"
                    [hint]="i18n.t('risk.lastOnHint')"
                    [min]="p.workOrder.plannedOn"
                    [value]="row.draft.lastOn ?? ''"
                    (valueChange)="set(row.kind, { lastOn: $event || null })"
                  />
                  @if (row.kind === 'scaffold') {
                    <flie-form-field
                      name="scaffold-repeat"
                      kind="number"
                      [label]="i18n.t('risk.repeatDays')"
                      [hint]="i18n.t('risk.repeatHint')"
                      [min]="1"
                      [max]="90"
                      [value]="row.draft.repeatDays === null ? '' : '' + row.draft.repeatDays"
                      (valueChange)="set(row.kind, { repeatDays: $event === '' ? null : +$event })"
                    />
                  }
                }
                <p>
                  <button
                    type="submit"
                    class="btn btn-primary"
                    [attr.aria-label]="i18n.t('common.save') + ': ' + i18n.t(row.title)"
                    [disabled]="run.busy()"
                  >
                    {{ i18n.t('common.save') }}
                  </button>
                </p>
              </form>
            } @else {
              <p>{{ said(row.draft) }}</p>
            }
            @if (row.kind === 'scaffold' && row.draft.marked) {
              <p>
                <a [routerLink]="['/sites', p.workOrder.worksiteId, 'scaffold-inspections']">{{
                  i18n.t('scaffold.title')
                }}</a>
              </p>
            }
          </section>
        }
        @if (p.kinds.includes('demolition')) {
          <p class="small muted">{{ i18n.t('risk.law') }}</p>
        }
        @if (p.kinds.includes('dust')) {
          <p class="small muted">{{ i18n.t('dust.law') }}</p>
        }
      }
    </div>
  `,
})
export default class WorkOrderRisks implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The work order, from the route. */
  readonly id = input.required<string>();

  protected readonly page = signal<OrderRisksPage | null>(null);
  protected readonly run = new PageRun(this.i18n, () => this.load());
  /** What was typed and not saved, per kind. */
  private readonly typed = signal<Partial<Record<RiskKind, Partial<Draft>>>>({});
  protected readonly rows = computed(() => {
    const page = this.page();
    return (page?.kinds ?? []).map((kind) => {
      const stored = page?.risks.find((risk) => risk.kind === kind);
      const draft: Draft = {
        ...(stored === undefined ? BLANK : { ...stored, marked: true }),
        ...this.typed()[kind],
      };
      return { kind, title: `risk.kind.${kind}` as MessageKey, draft };
    });
  });

  ngOnInit(): void {
    void this.run.refresh();
  }

  private path(): string {
    return `/work-orders/${this.id()}/risks`;
  }
  private async load(): Promise<void> {
    this.page.set(await this.api.get<OrderRisksPage>(this.path()));
  }

  protected hintKey(kind: RiskKind): MessageKey {
    return `risk.hint.${kind}` as MessageKey;
  }
  protected set(kind: RiskKind, change: Partial<Draft>): void {
    this.typed.update((typed) => ({ ...typed, [kind]: { ...typed[kind], ...change } }));
  }
  protected async save(kind: RiskKind): Promise<void> {
    const row = this.rows().find((one) => one.kind === kind);
    if (row === undefined) return;
    const { marked, bySubcontractor, lastOn, repeatDays } = row.draft;
    await this.run.do(async () => {
      await this.api.send('PUT', this.path(), {
        kind,
        marked,
        ...(marked ? { bySubcontractor, lastOn, repeatDays } : {}),
      });
      this.typed.update((typed) => ({ ...typed, [kind]: {} }));
    }, 'siteCondition.saved');
  }

  /** For a supervisor, in words. */
  protected said({ marked, bySubcontractor, lastOn }: Draft): string {
    if (!marked) return this.i18n.t('risk.notMarked');
    return [
      this.i18n.t(bySubcontractor ? 'risk.saidSubcontractor' : 'risk.saidOwn'),
      lastOn === null ? '' : this.i18n.t('risk.until', { day: this.i18n.formatLocalDate(lastOn) }),
    ]
      .filter((part) => part !== '')
      .join(' ');
  }
}
