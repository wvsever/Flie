import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import type { InvoiceSummary, Project } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { HeldAmountDetail } from './held-amount';
import { HeldAmountForm } from './held-amount-form';
import type { InterestRate } from './interest-rules';
import {
  heldTasks,
  outstanding,
  SIDES,
  type HeldAmount,
  type HeldDocument,
  type HeldFields,
  type Side,
} from './held-rules';

interface ReceivedInvoice {
  readonly id: string;
  readonly kind: 'invoice' | 'credit-note';
  readonly projectId: string | null;
  readonly number: string;
  readonly supplierName: string;
  readonly issuedOn: string;
}

/**
 * Money held back and guarantees (BC68, ADR 0131), for administrators: what others hold of the
 * company and what it holds of subcontractors, and when to ask for it back.
 */
@Component({
  selector: 'flie-held-amounts',
  imports: [FormField, HeldAmountDetail, HeldAmountForm, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .row-title {
      text-align: start;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('held.title') }}</h1>
        <p class="muted">{{ i18n.t('held.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (amounts(); as amounts) {
        <section class="card" aria-labelledby="held-list">
          <h2 id="held-list">{{ i18n.t('held.list') }}</h2>
          <flie-form-field
            name="filter"
            kind="select"
            [label]="i18n.t('held.project')"
            [options]="projectOptions()"
            [value]="shownProject()"
            (valueChange)="shownProject.set($event)"
          />
          @for (side of sides; track side) {
            <h3>{{ i18n.t(sideKey(side)) }}</h3>
            <p>{{ i18n.t('held.sum', { amount: total(side) }) }}</p>
            <ul class="rows">
              @for (held of of(side); track held.id) {
                <li class="row" [class.row-inactive]="left(held) === 0">
                  <div class="row-main">
                    <button
                      type="button"
                      class="link-button row-title"
                      [attr.aria-expanded]="open() === held.id"
                      (click)="open.set(open() === held.id ? null : held.id)"
                    >
                      {{ held.projectLabel }}: {{ held.party }}
                    </button>
                    <span class="row-meta">{{ euro(left(held)) }}</span>
                    @for (task of tasks(held); track task) {
                      <span class="row-meta">{{ task }}</span>
                    }
                    @if (open() === held.id) {
                      <flie-held-amount
                        [held]="held"
                        [projects]="projects()"
                        [documents]="documents()"
                        [today]="today()"
                        [run]="run"
                        [rates]="rates()"
                        (ratesSaved)="rates.set($event)"
                        (gone)="open.set(null)"
                      />
                    }
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('held.none') }}</li>
              }
            </ul>
          }
          <p class="muted small">{{ i18n.t('held.publicHint') }}</p>
        </section>
        <section class="card" aria-labelledby="held-add">
          <h2 id="held-add">{{ i18n.t('held.add') }}</h2>
          <flie-held-amount-form
            #adding
            [projects]="projects()"
            [documents]="documents()"
            [project]="shownProject()"
            [today]="today()"
            [busy]="run.busy()"
            (changed)="renew()"
            (saved)="add($event)"
          />
        </section>
      }
    </div>
  `,
})
export class HeldAmounts implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** Bound from `?project=`. */
  readonly project = input<string | undefined>();
  private readonly adding = viewChild<HeldAmountForm>('adding');

  protected readonly sides = SIDES;
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly amounts = signal<readonly HeldAmount[] | null>(null);
  protected readonly projects = signal<readonly Project[]>([]);
  protected readonly documents = signal<readonly HeldDocument[]>([]);
  protected readonly shownProject = linkedSignal(() => this.project() ?? '');
  /** Official rates the office typed (ADR 0177). */
  protected readonly rates = signal<readonly InterestRate[]>([]);
  protected readonly open = signal<string | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly projectOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('held.project.all') },
    ...this.projects().map((project) => ({ value: project.id, label: project.label })),
  ]);
  /** Kept until the amount is added or the form edited, so sending it again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run.do(async () => {
      const [{ projects }, own, received, { rates }] = await Promise.all([
        this.api.get<{ projects: Project[] }>('/projects'),
        this.api.get<{ invoices: InvoiceSummary[] }>('/invoices'),
        this.api.get<{ invoices: ReceivedInvoice[] }>('/supplier-invoices'),
        this.api.get<{ rates: InterestRate[] }>('/interest-rates'),
      ]);
      this.projects.set(projects);
      this.rates.set(rates);
      this.documents.set([
        ...own.invoices
          .filter(({ kind, state }) => kind === 'invoice' && state === 'issued')
          .map(({ id, projectId, number, billToName, issuedOn }) =>
            this.document(id, 'ours', projectId, number, billToName, issuedOn),
          ),
        ...received.invoices
          .filter(({ kind }) => kind === 'invoice')
          .map(({ id, projectId, number, supplierName, issuedOn }) =>
            this.document(id, 'theirs', projectId, number, supplierName, issuedOn),
          ),
      ]);
    });
  }

  private document(
    id: string,
    side: Side,
    projectId: string | null,
    number: string | null,
    party: string | null,
    issuedOn: string | null,
  ): HeldDocument {
    const day = issuedOn === null ? null : this.i18n.formatLocalDate(issuedOn);
    const label = [number, party, day].filter((part) => part !== null).join(' · ');
    return { id, side, projectId, label };
  }

  protected sideKey(side: Side): MessageKey {
    return `held.side.${side}`;
  }

  protected of(side: Side): HeldAmount[] {
    const project = this.shownProject();
    return (this.amounts() ?? [])
      .filter((held) => held.side === side && (project === '' || held.projectId === project))
      .sort((a, b) => Number(outstanding(a) === 0) - Number(outstanding(b) === 0));
  }

  protected left(held: HeldAmount): number {
    return outstanding(held);
  }

  protected total(side: Side): string {
    return this.euro(this.of(side).reduce((sum, held) => sum + outstanding(held), 0));
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected tasks(held: HeldAmount): string[] {
    const date = (day: string): string => this.i18n.formatLocalDate(day);
    return heldTasks(held, this.today()).map((task) => {
      switch (task.kind) {
        case 'ask':
          return this.i18n.t('held.canAsk', {
            part: this.i18n.t(`held.part.${task.askable.part}`),
            amount: this.euro(task.askable.amountCents),
            date: date(task.askable.since),
          });
        case 'late':
          return this.i18n.t('held.late', { date: date(task.by) });
        case 'ends':
          return this.i18n.t('held.ends', { date: date(task.on) });
      }
    });
  }

  protected renew(): void {
    this.sendId = crypto.randomUUID();
  }

  protected async add(fields: HeldFields): Promise<void> {
    const added = await this.run.do(
      () => this.api.send('POST', '/held-amounts', { id: this.sendId, ...fields }),
      'records.saved',
    );
    if (!added) return;
    this.renew();
    this.adding()?.reset();
  }

  private async load(): Promise<void> {
    this.amounts.set((await this.api.get<{ amounts: HeldAmount[] }>('/held-amounts')).amounts);
  }
}
