import { ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Employer, Worker } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { formatEuro } from '../shared/expense-receipts';
import { FormField as Field } from '../shared/form-field';
import { amountText } from '../shared/quotations';
import { OfficePaper } from './office-paper';
import { PreventionServiceInvoice, type BilledInvoices } from './prevention-service-invoice';
import { kindState, type PreventionDocument } from './prevention-rules';
import {
  countedWorkers,
  expectedAmount,
  lastNoticeDay,
  latestFacts,
  nextVisit,
  noticeEnd,
  SERVICES,
  WITH_ADVISER,
  type CountedWorker,
  type IncludedService,
  type ServiceYear,
} from './prevention-service-rules';
import { RegisterForm, type FormField } from './register-form';
import { RegisterPage } from './register-page';

/**
 * The external prevention service (BC107, ADR 0234), for administrators: its yearly bill against
 * the company's own engagements, the last day to give notice, the next visit, and a letter that
 * asks for what it still owes. Who had an examination is ticked for the sum only and never sent.
 */
@Component({
  selector: 'flie-prevention-service',
  imports: [Field, OfficePaper, PreventionServiceInvoice, RegisterForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings/prevention">← {{ i18n.t('prevention.title') }}</a>
        </p>
        <h1>{{ i18n.t('preventionService.title') }}</h1>
        <p class="muted">{{ i18n.t('preventionService.hint') }}</p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled()) {
        <section class="card" aria-labelledby="service-form">
          <h2 id="service-form">
            {{
              i18n.t(editing() === null ? 'preventionService.add' : 'preventionService.changing')
            }}
          </h2>
          <flie-prevention-service-invoice
            [today]="today()"
            [organisation]="contract()?.organisation ?? null"
            (chosen)="take($event)"
          />
          <flie-register-form
            prefix="service"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null"
            (saved)="save($event)"
            (cancelled)="reset()"
          />
        </section>
        @if (records().length > 0) {
          <section class="card" aria-labelledby="service-years">
            <h2 id="service-years">{{ i18n.t('preventionService.years') }}</h2>
            <ul class="rows">
              @for (one of records(); track one.id) {
                <li class="row" data-year>
                  <div class="row-main">
                    <span class="row-title">{{ one.year }}</span>
                    <span class="row-meta">{{ details(one) }}</span>
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.changeOne', { name: one.year })"
                      (click)="edit(one)"
                    >
                      {{ i18n.t('office.change') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: one.year })"
                      (click)="remove(one, '' + one.year)"
                    >
                      {{ i18n.t('office.remove') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
          </section>
          <section class="card" aria-labelledby="service-count">
            <h2 id="service-count">{{ i18n.t('preventionService.count') }}</h2>
            <flie-form-field
              name="service-count-year"
              kind="select"
              [label]="i18n.t('preventionService.year')"
              [options]="yearOptions()"
              [value]="'' + year()"
              (valueChange)="choose($event)"
            />
            <p data-count>
              {{ i18n.t('preventionService.whole', { count: whole().length }) }}
              {{ i18n.t('preventionService.part', { count: part().length }) }}
            </p>
            @if (part().length > 0) {
              <p class="small muted">{{ i18n.t('preventionService.examined') }}</p>
              <ul class="rows">
                @for (one of part(); track one.id) {
                  <li class="row">
                    <label class="choice">
                      <input
                        type="checkbox"
                        [checked]="examined().has(one.id)"
                        (change)="tick(one.id)"
                      />
                      {{ months(one) }}
                    </label>
                  </li>
                }
              </ul>
            }
            @if (expected(); as expected) {
              <p data-expected>
                <strong>{{ expected }}</strong>
              </p>
              @if (difference(); as difference) {
                <p class="notice" role="note" data-difference>{{ difference }}</p>
              }
            } @else {
              <p>{{ i18n.t('preventionService.noRate') }}</p>
            }
            <p class="small muted">{{ i18n.t('preventionService.countLaw') }}</p>
          </section>
        }
        <section class="card" aria-labelledby="service-notice">
          <h2 id="service-notice">{{ i18n.t('preventionService.notice') }}</h2>
          <p data-notice>{{ noticeText() }}</p>
          <flie-form-field
            name="service-notice-day"
            kind="date"
            [label]="i18n.t('preventionService.noticeDay')"
            [value]="noticeDay()"
            (valueChange)="noticeDay.set($event)"
          />
          @if (noticeEnds(); as text) {
            <p data-notice-end>{{ text }}</p>
          }
          <p class="small muted">{{ i18n.t('preventionService.noticeLaw') }}</p>
        </section>
        <section class="card" aria-labelledby="service-included">
          <h2 id="service-included">{{ i18n.t('preventionService.included') }}</h2>
          <p data-visit>{{ visitText() }}</p>
          <p class="small muted">{{ i18n.t('preventionService.includedLaw') }}</p>
          <p>{{ i18n.t('preventionService.missing') }}</p>
          <ul class="rows">
            @for (service of services(); track service) {
              <li class="row">
                <label class="choice">
                  <input type="checkbox" [checked]="asked().has(service)" (change)="ask(service)" />
                  {{ i18n.t(serviceKey(service)) }}
                </label>
              </li>
            }
          </ul>
          @if (claimed().length > 0) {
            <flie-office-paper
              [label]="i18n.t('preventionService.letter')"
              [paragraphs]="letter()"
            />
            <p class="small muted">{{ i18n.t('preventionService.letterLaw') }}</p>
          }
        </section>
      }
    </div>
  `,
})
export default class PreventionService extends RegisterPage<ServiceYear> {
  protected readonly path = '/prevention-service-years';
  /**
   * What the contribution always covers: with an own adviser of level I or II only health
   * surveillance, the health file and psychosocial tasks (art. II.3-16, § 2).
   */
  protected readonly services = computed(() =>
    latestFacts(this.records()).ownAdviser === 'yes'
      ? SERVICES.filter((service) => WITH_ADVISER.has(service))
      : SERVICES,
  );
  protected readonly claimed = computed(() =>
    this.services().filter((service) => this.asked().has(service)),
  );
  private readonly form = viewChild(RegisterForm);
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly employers = signal<readonly Employer[]>([]);
  private readonly documents = signal<readonly PreventionDocument[]>([]);
  private readonly chosenYear = signal<number | null>(null);
  /** Never sent: only the sum on this page uses it. */
  protected readonly examined = signal<ReadonlySet<string>>(new Set());
  protected readonly asked = signal<ReadonlySet<IncludedService>>(new Set());
  protected readonly noticeDay = signal('');

  /** The chosen year while it has a line, otherwise the newest one. */
  protected readonly line = computed(
    () =>
      this.records().find(({ year }) => year === this.chosenYear()) ?? this.records()[0] ?? null,
  );
  protected readonly year = computed(() => this.line()?.year ?? Number(this.today().slice(0, 4)));
  protected readonly yearOptions = computed(() =>
    this.records().map(({ year }) => ({ value: String(year), label: String(year) })),
  );
  private readonly counted = computed(() =>
    countedWorkers(this.workers(), this.employers(), this.year()),
  );
  protected readonly whole = computed(() => this.counted().filter(({ months }) => months === 12));
  protected readonly part = computed(() => this.counted().filter(({ months }) => months < 12));
  private readonly amount = computed(() => {
    const rate = this.line()?.rateCents ?? null;
    return rate === null ? null : expectedAmount(this.counted(), this.examined(), rate);
  });
  protected readonly expected = computed(() => {
    const amount = this.amount();
    return amount === null
      ? null
      : this.i18n.t('preventionService.expected', {
          amount: this.euro(amount.cents),
          full: amount.full,
          twelfths: amount.twelfths,
        });
  });
  protected readonly difference = computed(() => {
    const [amount, billed] = [this.amount(), this.line()?.billedCents ?? null];
    if (amount === null || billed === null) return null;
    const cents = billed - amount.cents;
    if (cents === 0) return this.i18n.t('preventionService.same');
    return this.i18n.t(cents > 0 ? 'preventionService.more' : 'preventionService.less', {
      billed: this.euro(billed),
      amount: this.euro(Math.abs(cents)),
    });
  });
  protected readonly noticeText = computed(() => {
    const last = lastNoticeDay(this.today());
    return this.i18n.t('preventionService.lastDay', {
      day: this.date(last),
      end: this.date(noticeEnd(last)),
    });
  });
  protected readonly noticeEnds = computed(() =>
    /^\d{4}-\d\d-\d\d$/.test(this.noticeDay())
      ? this.i18n.t('preventionService.noticeEnd', {
          day: this.date(this.noticeDay()),
          end: this.date(noticeEnd(this.noticeDay())),
        })
      : null,
  );
  protected readonly contract = computed(
    () => kindState(this.documents(), 'external-service', this.today()).document,
  );
  protected readonly visitText = computed(() => {
    const next = nextVisit(
      latestFacts(this.records()),
      this.contract()?.startsOn ?? null,
      this.today(),
    );
    if ('ask' in next) return this.i18n.t(`preventionService.ask.${next.ask}`);
    return this.i18n.t(
      next.late
        ? 'preventionService.lateVisit'
        : next.first
          ? 'preventionService.firstVisit'
          : 'preventionService.nextVisit',
      { day: this.date(next.by) },
    );
  });
  protected readonly letter = computed(() => [
    this.i18n.t('preventionService.letter.to', {
      service: this.contract()?.organisation ?? '…………………………',
    }),
    this.i18n.t('preventionService.letter.date', { day: this.date(this.today()) }),
    this.i18n.t('preventionService.letter.ask'),
    this.claimed()
      .map((service) => `• ${this.i18n.t(`preventionService.service.${service}`)}`)
      .join('\n'),
    this.i18n.t('preventionService.letter.answer'),
    this.i18n.t('preventionService.letter.copy'),
    this.i18n.t('preventionService.letter.sign'),
  ]);
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'year',
      label: 'preventionService.year',
      type: 'number',
      min: 2020,
      max: 2100,
      required: true,
    },
    {
      name: 'rateCents',
      label: 'preventionService.rate',
      hint: 'preventionService.rateHint',
      type: 'euro',
    },
    { name: 'billedCents', label: 'preventionService.billed', type: 'euro' },
    { name: 'invoiceNumber', label: 'preventionService.invoice', type: 'text', max: 60 },
    {
      name: 'tariffGroup',
      label: 'preventionService.group',
      hint: 'preventionService.groupHint',
      type: 'number',
      min: 1,
      max: 5,
    },
    {
      name: 'ownAdviser',
      label: 'preventionService.adviser',
      hint: 'preventionService.adviserHint',
      type: 'select',
      options: [
        { value: 'yes', label: this.i18n.t('preventionService.yes') },
        { value: 'no', label: this.i18n.t('preventionService.no') },
      ],
    },
    {
      name: 'visitedOn',
      label: 'preventionService.visited',
      type: 'date',
      max: this.today(),
    },
  ]);

  constructor() {
    super();
    this.reset();
  }

  protected override async prepare(): Promise<void> {
    const [{ workers }, { employers }, { documents }] = await Promise.all([
      this.api.get<{ workers: Worker[] }>('/workers'),
      this.api.get<{ employers: Employer[] }>('/employers'),
      this.api.get<{ documents: PreventionDocument[] }>('/prevention-documents'),
    ]);
    this.workers.set(workers);
    this.employers.set(employers);
    this.documents.set(documents);
  }
  protected override reset(): void {
    super.reset();
    this.value.set({ year: Number(this.today().slice(0, 4)) });
  }
  /** Beside what was typed already, so the year and the rate stay. */
  protected take({ billedCents, invoiceNumber }: BilledInvoices): void {
    this.form()?.set({ name: 'billedCents' }, amountText(billedCents));
    this.form()?.set({ name: 'invoiceNumber' }, invoiceNumber);
  }
  protected serviceKey(service: IncludedService): MessageKey {
    return `preventionService.service.${service}`;
  }
  protected choose(year: string): void {
    this.chosenYear.set(Number(year));
    this.examined.set(new Set());
  }
  protected tick(id: string): void {
    this.examined.update((before) => toggled(before, id));
  }
  protected ask(service: IncludedService): void {
    this.asked.update((before) => toggled(before, service));
  }
  protected months({ name, months }: CountedWorker): string {
    return this.i18n.t(months === 1 ? 'preventionService.month' : 'preventionService.months', {
      name,
      count: months,
    });
  }
  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  protected details(one: ServiceYear): string {
    return [
      one.rateCents === null
        ? null
        : this.i18n.t('preventionService.rateShown', { amount: this.euro(one.rateCents) }),
      one.billedCents === null
        ? null
        : this.i18n.t('preventionService.billedShown', { amount: this.euro(one.billedCents) }),
      one.invoiceNumber,
      one.tariffGroup === null
        ? null
        : this.i18n.t('preventionService.groupShown', { group: one.tariffGroup }),
      one.visitedOn === null
        ? null
        : this.i18n.t('preventionService.visitedShown', { day: this.date(one.visitedOn) }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
}

function toggled<T>(set: ReadonlySet<T>, value: T): ReadonlySet<T> {
  const next = new Set(set);
  if (!next.delete(value)) next.add(value);
  return next;
}
