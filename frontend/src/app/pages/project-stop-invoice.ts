import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { draftInvoice, lastCustomer, type InvoiceList } from '../shared/draft-invoice';
import { formatEuro } from '../shared/expense-receipts';
import { FormField, type FieldOption } from '../shared/form-field';
import type { PageRun } from '../shared/page-run';
import {
  stopInvoiceLines,
  stopRule,
  stopSheet,
  type ProjectStop,
  type ProjectStopPage,
} from './project-stop-rules';

/** At most this many lines go on one invoice. */
const LINES_MAX = 200;

/**
 * A draft invoice from the settlement sheet of a stopped job (BC93, ADR 0173): what was done, what
 * was bought and the lost profit, less what was invoiced before. The office picks the VAT rate of
 * the last two, checks the draft and issues it itself.
 */
@Component({
  selector: 'flie-project-stop-invoice',
  imports: [FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!noClaim()) {
      <section class="card" aria-labelledby="stop-invoice">
        <h2 id="stop-invoice">{{ i18n.t('stop.invoice') }}</h2>
        @if (page().invoice; as invoice) {
          <p>
            <a [routerLink]="['/invoices', invoice.id]">{{
              invoice.number === null
                ? i18n.t('stop.invoice.draft')
                : i18n.t('stop.invoice.made', { number: invoice.number })
            }}</a>
          </p>
        } @else {
          <p class="muted small">{{ i18n.t('stop.invoice.hint') }}</p>
          @if (sheet().undecided.length > 0) {
            <p class="notice small" role="note">
              {{ i18n.t('stop.doc.undecided', { count: sheet().undecided.length }) }}
            </p>
          }
          @if (list() === null) {
            <p>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="run().busy()"
                (click)="prepare()"
              >
                {{ i18n.t('stop.invoice.prepare') }}
              </button>
            </p>
          } @else {
            <form class="form" (submit)="make($event)">
              <flie-form-field
                name="bill-to"
                [label]="i18n.t('draftInvoice.customer')"
                [required]="true"
                [max]="120"
                [value]="name()"
                (valueChange)="name.set($event)"
              />
              <flie-form-field
                name="stop-tax"
                kind="select"
                [label]="i18n.t('stop.invoice.tax')"
                [hint]="i18n.t('stop.invoice.taxHint')"
                [required]="true"
                [options]="taxCodes()"
                [value]="taxCode()"
                (valueChange)="taxCode.set($event)"
              />
              <ul data-invoice-lines>
                @for (line of lines(); track $index) {
                  <li>{{ line.description }}: {{ euro(line.amountCents) }}</li>
                }
              </ul>
              <p>
                <strong data-invoice-total>{{
                  i18n.t('stop.invoice.total', { amount: euro(total()) })
                }}</strong>
              </p>
              @if (total() <= 0) {
                <p class="notice small" role="note">{{ i18n.t('stop.invoice.nothing') }}</p>
              } @else if (lines().length > linesMax) {
                <p class="notice small" role="note">
                  {{ i18n.t('stop.invoice.tooMany', { max: linesMax }) }}
                </p>
              }
              <p>
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="
                    run().busy() || total() <= 0 || lines().length > linesMax || taxCode() === ''
                  "
                >
                  {{ i18n.t('stop.invoice.make') }}
                </button>
              </p>
            </form>
          }
          <p class="muted small">{{ i18n.t('stop.invoice.vat') }}</p>
        }
      </section>
    }
  `,
})
export class ProjectStopInvoice {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  readonly projectId = input.required<string>();
  readonly page = input.required<ProjectStopPage>();
  /** What is saved, never what is being typed. */
  readonly stop = input.required<ProjectStop>();
  readonly run = input.required<PageRun>();

  protected readonly linesMax = LINES_MAX;
  /** Null until somebody wants to make the invoice. */
  protected readonly list = signal<InvoiceList | null>(null);
  protected readonly taxCode = signal('');
  private readonly customer = computed(() =>
    lastCustomer(this.list()?.invoices ?? [], this.projectId()),
  );
  protected readonly name = linkedSignal(() => this.customer()?.billToName ?? '');
  protected readonly noClaim = computed(
    () => stopRule(this.stop(), this.page().publicContract ?? false).noClaim !== null,
  );
  protected readonly sheet = computed(() => stopSheet(this.page().lines ?? [], this.stop()));
  protected readonly lines = computed(() =>
    stopInvoiceLines(
      this.sheet(),
      this.stop().materials,
      this.page().invoicedByTax ?? [],
      this.taxCode(),
      {
        done: (line, percent) => this.i18n.t('stop.invoice.done', { line, percent }),
        margin: this.i18n.t('stop.invoice.margin'),
        invoiced: this.i18n.t('stop.invoice.before'),
      },
    ),
  );
  protected readonly total = computed(() =>
    this.lines().reduce((sum, { amountCents }) => sum + amountCents, 0),
  );
  protected readonly taxCodes = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('draftInvoice.chooseTax') },
    ...(this.list()?.taxCodes ?? [])
      .filter(({ active }) => active)
      .map(({ id, label }) => ({ value: id, label })),
  ]);

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected prepare(): void {
    void this.run().do(async () => {
      this.list.set(await this.api.get<InvoiceList>('/invoices'));
    });
  }

  protected async make(event: Event): Promise<void> {
    event.preventDefault();
    const name = this.name().trim();
    if (name === '' || this.taxCode() === '' || this.total() <= 0) return;
    // The address and VAT number belong to the customer the last invoice went to.
    const customer = this.customer()?.billToName === name ? this.customer() : null;
    await this.run().do(async () => {
      const invoice = await draftInvoice(
        this.api,
        {
          projectId: this.projectId(),
          billToName: name,
          billToAddress: customer?.billToAddress ?? '',
          billToVatNumber: customer?.billToVatNumber ?? null,
        },
        { kind: 'project-stop' },
        this.lines(),
      );
      await this.router.navigate(['/invoices', invoice]);
    });
  }
}
