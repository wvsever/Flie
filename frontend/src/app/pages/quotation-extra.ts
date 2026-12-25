import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { ExtraAnswer, QuotationExtraPage } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { FormField } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import type { RevisionView } from '../shared/quotations';
import { localToday } from '../shared/today';

/**
 * Extra work the customer approves, on the quotation page (BC10, BC18, ADR 0163): the mark, the
 * one customer who sees the price and may answer, and the approval of the shown version with its
 * day. An approval on paper is typed here. Nothing is blocked without one; it is only named.
 */
@Component({
  selector: 'flie-quotation-extra',
  imports: [FormField, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (page(); as page) {
      <section class="card" aria-labelledby="extra-heading" data-extra>
        <h2 id="extra-heading">{{ i18n.t('extras.title') }}</h2>
        @if (page.extra; as extra) {
          @if (page.measure; as measure) {
            <p data-extra-measure>
              {{ i18n.t('extras.measure', { description: measure.description }) }}
              <a [routerLink]="['/quotations', measure.quotationId]">{{ measure.title }}</a>
            </p>
          }
          @if (answer(); as answer) {
            <p data-extra-answer>{{ answerText(answer) }}</p>
          } @else if (shown().state === 'accepted') {
            <p class="notice" data-extra-missing>
              {{ i18n.t('extras.missing', { version: shown().number }) }}
            </p>
          } @else if (shown().state === 'in-review') {
            <p data-extra-waiting>
              {{
                extra.customerId === null
                  ? i18n.t('extras.notShown')
                  : i18n.t('extras.waiting', { name: nameOf(extra.customerId) })
              }}
            </p>
          }
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-form-field
              name="extra-customer"
              kind="select"
              [label]="i18n.t('extras.customer')"
              [hint]="i18n.t('extras.customerHint')"
              [options]="customers()"
              [value]="chosen()"
              (valueChange)="chosen.set($event)"
            />
            <button
              type="submit"
              class="btn btn-secondary"
              [disabled]="run.busy() || chosen() === (extra.customerId ?? '')"
            >
              {{ i18n.t('common.save') }}
            </button>
          </form>
          @if (canRecord()) {
            <form class="form" (submit)="$event.preventDefault(); approve()">
              <h3>{{ i18n.t('extras.paper', { version: shown().number }) }}</h3>
              <flie-form-field
                name="extra-day"
                kind="date"
                [label]="i18n.t('extras.day')"
                [required]="true"
                [max]="today()"
                [value]="day()"
                (valueChange)="day.set($event)"
              />
              <flie-form-field
                name="extra-reference"
                [label]="i18n.t('extras.reference')"
                [max]="120"
                [value]="reference()"
                (valueChange)="reference.set($event)"
              />
              <button type="submit" class="btn btn-secondary" [disabled]="run.busy()">
                {{ i18n.t(answer() === null ? 'extras.record' : 'extras.correct') }}
              </button>
            </form>
          }
          <p class="muted small">{{ i18n.t('extras.law') }}</p>
          @if (page.answers.length === 0) {
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="run.busy()"
              (click)="unmark()"
            >
              {{ i18n.t('extras.unmark') }}
            </button>
          }
        } @else {
          <p class="muted small">{{ i18n.t('extras.intro') }}</p>
          <button type="button" class="btn btn-secondary" [disabled]="run.busy()" (click)="mark()">
            {{ i18n.t('extras.mark') }}
          </button>
        }
        <flie-run-message [run]="run" />
      </section>
    } @else {
      <flie-run-message [run]="run" />
    }
  `,
})
export class QuotationExtraCard {
  readonly quotationId = input.required<string>();
  /** The version the page shows. */
  readonly shown = input.required<Pick<RevisionView, 'id' | 'number' | 'state' | 'version'>>();
  readonly grossCents = input.required<number>();
  /** An approval was recorded, which accepts a sent version: the page reads itself again. */
  readonly answered = output();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly page = signal<QuotationExtraPage | null>(null);
  protected readonly chosen = signal('');
  protected readonly day = signal('');
  protected readonly reference = signal('');
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly answer = computed<ExtraAnswer | null>(
    () => this.page()?.answers.find((each) => each.revisionId === this.shown().id) ?? null,
  );
  /** A sent or accepted version, unless the customer answered it in their own area. */
  protected readonly canRecord = computed(
    () =>
      ['in-review', 'accepted'].includes(this.shown().state) && this.answer()?.way !== 'account',
  );
  protected readonly customers = computed(() => {
    const { customers = [], extra } = this.page() ?? {};
    const stored = extra?.customerId ?? null;
    const gone = stored !== null && !customers.some((each) => each.id === stored);
    return [
      { value: '', label: this.i18n.t('extras.nobody') },
      ...customers.map((each) => ({ value: each.id, label: each.displayName })),
      ...(gone ? [{ value: stored, label: this.i18n.t('extras.noAccess') }] : []),
    ];
  });

  constructor() {
    effect(() => {
      // Also when the shown version changes state; what was typed belongs to the version before.
      this.quotationId();
      const { id, state } = this.shown();
      untracked(() => {
        this.day.set('');
        this.reference.set('');
        if (`${id}/${state}` !== this.read) void this.run.refresh();
        this.read = `${id}/${state}`;
      });
    });
  }
  private read = '';

  protected nameOf(customerId: string): string {
    return this.customers().find((each) => each.value === customerId)?.label ?? '';
  }

  protected answerText(answer: ExtraAnswer): string {
    const words = {
      version: this.shown().number,
      amount: formatEuro(this.grossCents(), this.i18n.locale()),
      day: this.i18n.formatLocalDate(answer.answeredOn),
      name: answer.customerName ?? this.i18n.t('extras.formerCustomer'),
      reference: answer.reference ?? this.i18n.t('extras.noReference'),
    };
    return this.i18n.t(
      answer.way === 'paper' ? 'extras.approvedOnPaper' : `extras.${answer.answer}`,
      words,
    );
  }

  protected async mark(): Promise<void> {
    await this.run.do(() => this.api.send('PUT', this.path(), { customerId: null, version: 0 }));
  }

  protected async save(): Promise<void> {
    await this.run.do(
      () =>
        this.api.send('PUT', this.path(), {
          customerId: this.chosen() || null,
          version: this.page()?.extra?.version ?? 0,
        }),
      'extras.saved',
    );
  }

  protected async unmark(): Promise<void> {
    await this.run.do(() => this.api.send('DELETE', this.path()));
  }

  protected async approve(): Promise<void> {
    const { id, version } = this.shown();
    const done = await this.run.do(
      () =>
        this.api.send('PUT', `/quotation-revisions/${id}/approval`, {
          version,
          answeredOn: this.day() || null,
          reference: this.reference().trim() || null,
        }),
      'extras.recorded',
    );
    if (done) this.answered.emit();
  }

  private path(): string {
    return `/quotations/${this.quotationId()}/extra`;
  }

  private async load(): Promise<void> {
    const before = this.page()?.extra?.version;
    const page = await this.api.get<QuotationExtraPage>(this.path());
    this.page.set(page);
    if (page.extra?.version !== before) this.chosen.set(page.extra?.customerId ?? '');
  }
}
