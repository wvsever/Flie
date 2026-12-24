import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  type WritableSignal,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import {
  asksAge,
  isCareBuilding,
  occupationYear,
  suggestVat,
  VAT_CUSTOMERS,
  VAT_JOBS,
  VAT_SPECIALS,
  VAT_USES,
  VAT_WORKS,
  type VatAnswers,
  type VatCustomer,
  type VatJob,
  type VatSpecial,
  type VatSuggestion,
  type VatUse,
  type VatWork,
} from './invoice-vat-rules';

type Known = Pick<VatAnswers, 'customer' | 'job' | 'special'>;

/**
 * What the office answers about the VAT of an invoice or a quotation (BC10, ADRs 0165 and 0174).
 * It lives as long as the page and is never sent or stored.
 */
export class VatForm {
  readonly customer = signal<VatCustomer | null>(null);
  readonly job = signal<VatJob | null>(null);
  readonly special = signal<VatSpecial | null>(null);
  readonly use = signal<VatUse | null>(null);
  readonly year = signal('');
  readonly notOccupied = signal(false);
  readonly work = signal<VatWork | null>(null);
  readonly lineWork = signal<Readonly<Record<string, VatWork>>>({});

  constructor(
    private readonly lines: () => readonly { readonly id: string }[],
    readonly invoiceYear: () => number,
    private readonly known: () => Known = () => ({ customer: null, job: null, special: null }),
  ) {}

  readonly answers = computed<VatAnswers>(() => {
    const known = this.known();
    return {
      customer: this.customer() ?? known.customer,
      job: this.job() ?? known.job,
      special: this.special() ?? known.special,
      use: this.use(),
      occupiedIn: occupationYear(this.year(), this.invoiceYear()),
      notOccupied: this.notOccupied(),
    };
  });
  /** At 12%, a building first occupied ten years ago is at 6% instead. */
  readonly asksNotOccupied = computed(
    () => this.answers().job === 'special' && asksAge(this.answers()),
  );
  readonly asksYear = computed(
    () => this.answers().job === 'existing-home' || (this.asksNotOccupied() && !this.notOccupied()),
  );
  /** Buildings of which a part may not be for living in, and a new home that gets a heat pump. */
  readonly asksUse = computed(() => {
    const { job, special } = this.answers();
    if (job === 'existing-home') return true;
    if (job === 'special') return special !== null && special !== 'school';
    if (job !== 'new-home' && job !== 'rebuild-undeclared') return false;
    return this.lines().some(({ id }) => this.workOf(id) === 'heat-pump');
  });

  private workOf(lineId: string): VatWork | null {
    return this.lineWork()[lineId] ?? this.work();
  }

  suggestion(lineId: string): VatSuggestion {
    return suggestVat(this.answers(), this.workOf(lineId), this.invoiceYear());
  }

  setWork(lineId: string, value: VatWork | ''): void {
    this.lineWork.update((all) => {
      const others = Object.fromEntries(Object.entries(all).filter(([id]) => id !== lineId));
      return value === '' ? others : { ...others, [lineId]: value };
    });
  }
}

/** The questions behind the VAT suggestion, for the invoice and the quotation page. */
@Component({
  selector: 'flie-vat-questions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    select {
      max-width: 100%;
    }
  `,
  template: `
    <div class="field">
      <label class="field-label" for="vat-customer">{{ i18n.t('invoiceVat.customer') }}</label>
      <select
        id="vat-customer"
        aria-describedby="vat-customer-help"
        (change)="answer(form().customer, $any($event.target).value)"
      >
        <option value="" [selected]="form().answers().customer === null">
          {{ i18n.t('invoiceVat.choose') }}
        </option>
        @for (option of customers; track option) {
          <option [value]="option" [selected]="form().answers().customer === option">
            {{ i18n.t(customerKey(option)) }}
          </option>
        }
      </select>
      <p class="small muted" id="vat-customer-help">
        {{ i18n.t('invoiceVat.customerHelp') }}
      </p>
    </div>
    @if (form().answers().customer !== null && form().answers().customer !== 'returns') {
      <div class="field">
        <label class="field-label" for="vat-job">{{ i18n.t('invoiceVat.job') }}</label>
        <select
          id="vat-job"
          aria-describedby="vat-job-help"
          (change)="answer(form().job, $any($event.target).value)"
        >
          <option value="" [selected]="form().answers().job === null">
            {{ i18n.t('invoiceVat.choose') }}
          </option>
          @for (option of jobs; track option) {
            <option [value]="option" [selected]="form().answers().job === option">
              {{ i18n.t(jobKey(option)) }}
            </option>
          }
        </select>
        <p class="small muted" id="vat-job-help">
          {{
            i18n.t(
              form().answers().job === 'rebuild'
                ? 'invoiceVat.rebuildHelp'
                : 'invoiceVat.existingHelp'
            )
          }}
        </p>
      </div>
      @if (form().answers().job === 'special') {
        <div class="field">
          <label class="field-label" for="vat-special">{{ i18n.t('invoiceVat.special') }}</label>
          <select
            id="vat-special"
            aria-describedby="vat-special-help"
            (change)="answer(form().special, $any($event.target).value)"
          >
            <option value="" [selected]="form().answers().special === null">
              {{ i18n.t('invoiceVat.choose') }}
            </option>
            @for (option of specials; track option) {
              <option [value]="option" [selected]="form().answers().special === option">
                {{ i18n.t(specialKey(option)) }}
              </option>
            }
          </select>
          <p class="small muted" id="vat-special-help">{{ i18n.t(specialHelp()) }}</p>
        </div>
      }
      @if (form().asksNotOccupied()) {
        <label class="choice">
          <input
            type="checkbox"
            id="vat-not-occupied"
            [checked]="form().notOccupied()"
            (change)="setNotOccupied($any($event.target).checked)"
          />
          {{ i18n.t('invoiceVat.notOccupied') }}
        </label>
      }
      @if (form().asksYear()) {
        <div class="field">
          <label class="field-label" for="vat-year">{{ i18n.t('invoiceVat.year') }}</label>
          <input
            id="vat-year"
            inputmode="numeric"
            maxlength="4"
            autocomplete="off"
            aria-describedby="vat-year-help"
            [value]="form().year()"
            (input)="typeYear($any($event.target).value)"
          />
          <p class="small muted" id="vat-year-help">
            {{ i18n.t(yearHelp(), { year: form().invoiceYear() }) }}
          </p>
        </div>
      }
      @if (form().asksUse()) {
        <div class="field">
          <label class="field-label" for="vat-use">{{
            i18n.t(care() ? 'invoiceVat.careUse' : 'invoiceVat.use')
          }}</label>
          <select id="vat-use" (change)="answer(form().use, $any($event.target).value)">
            <option value="" [selected]="form().answers().use === null">
              {{ i18n.t('invoiceVat.choose') }}
            </option>
            @for (option of uses; track option) {
              <option [value]="option" [selected]="form().answers().use === option">
                {{ i18n.t(useKey(option)) }}
              </option>
            }
          </select>
        </div>
      }
    }
    <div class="field">
      <label class="field-label" for="vat-work">{{ i18n.t('invoiceVat.workAll') }}</label>
      <select id="vat-work" (change)="answer(form().work, $any($event.target).value)">
        <option value="" [selected]="form().work() === null">
          {{ i18n.t('invoiceVat.choose') }}
        </option>
        @for (option of works; track option) {
          <option [value]="option" [selected]="form().work() === option">
            {{ i18n.t(workKey(option)) }}
          </option>
        }
      </select>
    </div>
    <details>
      <summary>{{ i18n.t('invoiceVat.workHelp') }}</summary>
      <ul class="small">
        <li>{{ i18n.t('invoiceVat.workHelp.fossil') }}</li>
        <li>{{ i18n.t('invoiceVat.workHelp.pump') }}</li>
        <li>{{ i18n.t('invoiceVat.workHelp.outside') }}</li>
        <li>{{ i18n.t('invoiceVat.workHelp.mixed') }}</li>
        <li>{{ i18n.t('invoiceVat.workHelp.appliances') }}</li>
        <li>{{ i18n.t('invoiceVat.workHelp.cleaning') }}</li>
        <li>{{ i18n.t('invoiceVat.workHelp.other') }}</li>
      </ul>
    </details>
  `,
})
export class VatQuestions {
  readonly form = input.required<VatForm>();
  /** The rate follows a later invoice, not the paper these questions stand on. */
  readonly quotation = input(false);
  readonly changed = output();
  protected readonly i18n = inject(I18n);
  protected readonly customers = VAT_CUSTOMERS;
  protected readonly jobs = VAT_JOBS;
  protected readonly specials = VAT_SPECIALS;
  protected readonly uses = VAT_USES;
  protected readonly works = VAT_WORKS;
  /** A building run for its residents, where the question about its use reads differently. */
  protected readonly care = computed(() => {
    const { job, special } = this.form().answers();
    return job === 'special' && isCareBuilding(special);
  });

  protected answer<T extends string>(question: WritableSignal<T | null>, value: T | ''): void {
    question.set(value === '' ? null : value);
    this.changed.emit();
  }

  protected typeYear(value: string): void {
    this.form().year.set(value);
    this.changed.emit();
  }

  protected setNotOccupied(value: boolean): void {
    this.form().notOccupied.set(value);
    this.changed.emit();
  }

  protected customerKey(option: VatCustomer): MessageKey {
    return `invoiceVat.customer.${option}`;
  }
  protected jobKey(option: VatJob): MessageKey {
    return `invoiceVat.job.${option}`;
  }
  protected specialKey(option: VatSpecial): MessageKey {
    return `invoiceVat.special.${option}`;
  }
  protected useKey(option: VatUse): MessageKey {
    return this.care() ? `invoiceVat.careUse.${option}` : `invoiceVat.use.${option}`;
  }
  protected workKey(option: VatWork): MessageKey {
    return `invoiceVat.work.${option}`;
  }
  protected specialHelp(): MessageKey {
    const { special } = this.form().answers();
    return special === null ? 'invoiceVat.specialHelp' : `invoiceVat.specialHelp.${special}`;
  }
  protected yearHelp(): MessageKey {
    return this.quotation() ? 'invoiceVat.yearHelpQuotation' : 'invoiceVat.yearHelp';
  }
}
