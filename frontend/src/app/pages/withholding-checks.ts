import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatCompanyNumber } from './chain';
import {
  CHECK_OUTCOMES,
  counterpartyLines,
  localInputValue,
  readCompanyNumber,
  type CheckOutcome,
  type CounterpartyLine,
  type Freshness,
  type WithholdingCheck,
  type WithholdingListing,
} from './withholding-check-rules';

/** The official service a person consults; Flie fetches nothing from it. */
export const WITHHOLDING_SERVICE =
  'https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/invoice.htm';

/** Refusals the server explains; its check is the one that counts. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'companyNumber:company-number': 'withholding.badCompanyNumber',
  'checkedAt:future': 'withholding.future',
};

const STATUS: Readonly<Record<Freshness, string>> = {
  unknown: 'expired',
  stale: 'pending',
  fresh: 'active',
};

/**
 * Counterparty withholding-obligation checks, recorded by hand by administrators (BC3, ADR
 * 0041). Per counterparty the latest check, its age and whether it is stale, or unknown when
 * none is recorded. Flie consults no service, computes no amount and never says a payment is
 * cleared; checks are never changed, and a mistake is answered by recording a new one.
 */
@Component({
  selector: 'flie-withholding-checks',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('withholding.title') }}</h1>
        <p class="muted">{{ i18n.t('withholding.hint') }}</p>
      </header>
      <p class="notice" role="note">
        {{ i18n.t('withholding.never') }}
        <a [href]="service" target="_blank" rel="noopener noreferrer">{{
          i18n.t('withholding.service')
        }}</a>
      </p>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (listing(); as listing) {
        <section class="card" aria-labelledby="counterparties-heading">
          <h2 id="counterparties-heading">{{ i18n.t('withholding.counterparties') }}</h2>
          <p class="small muted">
            {{ i18n.t('withholding.staleRule', { days: listing.staleAfterDays }) }}
          </p>
          @if (unknownCount() > 0) {
            <p class="small">
              {{ i18n.t('withholding.unknownLine', { count: unknownCount() }) }}
            </p>
          }
          <ul class="rows">
            @for (line of lines(); track line.companyNumber) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ line.name ?? formatNumber(line.companyNumber) }}
                    <span class="badge" [attr.data-status]="status(line)">{{
                      i18n.t(freshnessKey(line.freshness))
                    }}</span>
                  </span>
                  <span class="row-meta">{{
                    i18n.t('withholding.companyNumber', {
                      number: formatNumber(line.companyNumber),
                    })
                  }}</span>
                  @if (line.latest; as latest) {
                    <span class="row-meta">
                      {{ i18n.t(outcomeKey(latest.outcome)) }} ·
                      {{
                        i18n.t('withholding.checkedWhen', {
                          when: when(latest.checkedAt),
                          age: age(line.ageDays ?? 0),
                          name: latest.checkedByName,
                        })
                      }}
                    </span>
                    @if (latest.evidenceReference !== null) {
                      <span class="row-meta">{{
                        i18n.t('withholding.evidenceShown', {
                          evidence: latest.evidenceReference,
                        })
                      }}</span>
                    }
                  } @else {
                    <span class="row-meta">{{ i18n.t('withholding.noneRecorded') }}</span>
                  }
                  @if (history().number === line.companyNumber) {
                    <ul
                      class="small"
                      [attr.aria-label]="i18n.t('withholding.historyOf', { name: label(line) })"
                    >
                      @for (check of history().checks; track check.id) {
                        <li>
                          {{ when(check.checkedAt) }} · {{ i18n.t(outcomeKey(check.outcome)) }} ·
                          {{ check.evidenceReference ?? '–' }} · {{ check.checkedByName }} ·
                          {{ i18n.t('withholding.recordedAt', { when: when(check.recordedAt) }) }}
                        </li>
                      }
                    </ul>
                  }
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('withholding.noObligationTodayFor', { name: label(line) })
                    "
                    (click)="quick(line, 'no-obligation')"
                  >
                    {{ i18n.t('withholding.noObligationToday') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('withholding.obligationTodayFor', { name: label(line) })
                    "
                    (click)="quick(line, 'obligation')"
                  >
                    {{ i18n.t('withholding.obligationToday') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('withholding.recordFor', { name: label(line) })"
                    (click)="prefill(line)"
                  >
                    {{ i18n.t('withholding.record') }}
                  </button>
                  @if (line.latest !== null) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-expanded]="history().number === line.companyNumber"
                      [attr.aria-label]="i18n.t('withholding.historyOf', { name: label(line) })"
                      (click)="toggleHistory(line)"
                    >
                      {{ i18n.t('withholding.history') }}
                    </button>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('withholding.noCounterparties') }}</li>
            }
          </ul>
          @if (quickMessage(); as message) {
            <p class="notice" [class.notice-error]="message.error" role="status">
              {{ message.text }}
            </p>
          }
        </section>

        <form class="card form" aria-labelledby="record-heading" (submit)="record($event)">
          <h2 id="record-heading">{{ i18n.t('withholding.recordTitle') }}</h2>
          <p class="small muted">{{ i18n.t('withholding.recordHint') }}</p>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="check-number">{{
                i18n.t('withholding.numberField')
              }}</label>
              <input
                id="check-number"
                required
                inputmode="numeric"
                spellcheck="false"
                autocomplete="off"
                maxlength="20"
                [value]="companyNumber()"
                (input)="companyNumber.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="check-name">{{
                i18n.t('withholding.nameField')
              }}</label>
              <input
                id="check-name"
                maxlength="120"
                [value]="counterpartyName()"
                (input)="counterpartyName.set($any($event.target).value)"
              />
            </div>
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="check-at">{{
                i18n.t('withholding.checkedAt')
              }}</label>
              <input
                id="check-at"
                type="datetime-local"
                required
                [max]="maxAt"
                [value]="checkedAt()"
                (input)="checkedAt.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="check-outcome">{{
                i18n.t('withholding.outcome')
              }}</label>
              <select id="check-outcome" (change)="outcome.set($any($event.target).value)">
                @for (option of outcomes; track option) {
                  <option [value]="option" [selected]="option === outcome()">
                    {{ i18n.t(outcomeKey(option)) }}
                  </option>
                }
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="check-evidence">{{
              i18n.t('withholding.evidence')
            }}</label>
            <input
              id="check-evidence"
              maxlength="200"
              spellcheck="false"
              aria-describedby="check-evidence-hint"
              [value]="evidence()"
              (input)="evidence.set($any($event.target).value)"
            />
            <span id="check-evidence-hint" class="muted small">{{
              i18n.t('withholding.evidenceHint')
            }}</span>
          </div>
          @if (companyNumber().trim() !== '' && typedNumber() === null) {
            <p class="small notice-error" role="status">
              {{ i18n.t('withholding.badCompanyNumber') }}
            </p>
          }
          <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
            {{ i18n.t('withholding.save') }}
          </button>
          @if (message(); as message) {
            <p class="notice" [class.notice-error]="message.error" role="status">
              {{ message.text }}
            </p>
          }
        </form>

        <form
          class="card form"
          aria-labelledby="stale-heading"
          (submit)="$event.preventDefault(); saveSetting()"
        >
          <h2 id="stale-heading">{{ i18n.t('withholding.settingTitle') }}</h2>
          <div class="field">
            <label class="field-label" for="stale-days">{{
              i18n.t('withholding.staleDays')
            }}</label>
            <input
              id="stale-days"
              type="number"
              min="1"
              max="365"
              required
              aria-describedby="stale-days-hint"
              [value]="staleDays()"
              (input)="staleDays.set(+$any($event.target).value)"
            />
            <span id="stale-days-hint" class="muted small">{{
              i18n.t('withholding.staleHint')
            }}</span>
          </div>
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="busy() || !(staleDays() >= 1 && staleDays() <= 365)"
          >
            {{ i18n.t('common.save') }}
          </button>
          @if (settingMessage(); as message) {
            <p class="notice" [class.notice-error]="message.error" role="status">
              {{ message.text }}
            </p>
          }
        </form>
      }
    </div>
  `,
})
export class WithholdingChecks implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly service = WITHHOLDING_SERVICE;
  protected readonly outcomes = CHECK_OUTCOMES;
  /**
   * A company to record a check for, from the link on the dossier (ADR 0041 amendment of
   * 4 December 2026): bound from the query parameters, only to fill in the form.
   */
  readonly number = input<string | undefined>(undefined);
  readonly name = input<string | undefined>(undefined);

  protected readonly listing = signal<WithholdingListing | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly quickMessage = signal<{ text: string; error: boolean } | null>(null);
  protected readonly settingMessage = signal<{ text: string; error: boolean } | null>(null);
  protected readonly history = signal<{
    number: string | null;
    checks: readonly WithholdingCheck[];
  }>({ number: null, checks: [] });

  protected readonly companyNumber = signal('');
  protected readonly counterpartyName = signal('');
  protected readonly checkedAt = signal(localInputValue(new Date()));
  protected readonly outcome = signal<CheckOutcome>('no-obligation');
  protected readonly evidence = signal('');
  protected readonly staleDays = signal(1);
  /** Today's last minute here; the server refuses a check in its future. */
  protected readonly maxAt = `${localInputValue(new Date()).slice(0, 10)}T23:59`;

  private readonly now = signal(new Date());
  protected readonly lines = computed<CounterpartyLine[]>(() => {
    const listing = this.listing();
    return listing === null ? [] : counterpartyLines(listing, this.now());
  });
  /** Companies with no check at all, named once at the top instead of on every row. */
  protected readonly unknownCount = computed(
    () => this.lines().filter((line) => line.freshness === 'unknown').length,
  );
  protected readonly typedNumber = computed(() => readCompanyNumber(this.companyNumber()));
  /** Evidence is optional for every outcome (ADR 0041 amendment of 4 December 2026). */
  protected readonly complete = computed(
    () => this.typedNumber() !== null && this.checkedAt() !== '',
  );

  ngOnInit(): void {
    const number = readCompanyNumber(this.number() ?? '');
    if (number !== null) this.companyNumber.set(formatCompanyNumber(number));
    const name = (this.name() ?? '').trim().slice(0, 120);
    if (name !== '') this.counterpartyName.set(name);
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const listing = await this.api.get<WithholdingListing>('/withholding-checks');
      this.now.set(new Date());
      this.listing.set(listing);
      this.staleDays.set(listing.staleAfterDays);
      this.error.set(null);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected formatNumber(digits: string): string {
    return formatCompanyNumber(digits);
  }

  protected label(line: CounterpartyLine): string {
    return line.name ?? formatCompanyNumber(line.companyNumber);
  }

  protected status(line: CounterpartyLine): string {
    return STATUS[line.freshness];
  }

  protected freshnessKey(freshness: Freshness): MessageKey {
    return `withholding.freshness.${freshness}`;
  }

  protected outcomeKey(outcome: CheckOutcome): MessageKey {
    return `withholding.outcome.${outcome}`;
  }

  protected when(at: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(at));
  }

  protected age(days: number): string {
    if (days === 0) return this.i18n.t('withholding.age.today');
    return days === 1
      ? this.i18n.t('withholding.age.one')
      : this.i18n.t('withholding.age.many', { count: days });
  }

  protected prefill(line: CounterpartyLine): void {
    this.companyNumber.set(formatCompanyNumber(line.companyNumber));
    this.counterpartyName.set(line.name ?? '');
    this.checkedAt.set(localInputValue(new Date()));
    this.outcome.set('no-obligation');
    this.evidence.set('');
    this.message.set(null);
    document.getElementById('check-at')?.focus();
  }

  /** One tap: what the service reported for this company, consulted now, without evidence. */
  protected async quick(line: CounterpartyLine, outcome: CheckOutcome): Promise<void> {
    this.busy.set(true);
    this.quickMessage.set(null);
    try {
      await this.api.send('POST', '/withholding-checks', {
        id: crypto.randomUUID(),
        companyNumber: line.companyNumber,
        counterpartyName: line.name,
        checkedAt: new Date().toISOString(),
        outcome,
        evidenceReference: null,
      });
      this.history.set({ number: null, checks: [] });
      this.quickMessage.set({
        text: this.i18n.t('withholding.quickSaved', { name: this.label(line) }),
        error: false,
      });
      await this.load();
    } catch (error: unknown) {
      this.quickMessage.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }

  protected async toggleHistory(line: CounterpartyLine): Promise<void> {
    if (this.history().number === line.companyNumber) {
      this.history.set({ number: null, checks: [] });
      return;
    }
    try {
      const answer = await this.api.get<WithholdingListing>(
        `/withholding-checks?companyNumber=${line.companyNumber}`,
      );
      this.history.set({ number: line.companyNumber, checks: answer.checks });
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async record(event: Event): Promise<void> {
    event.preventDefault();
    const number = this.typedNumber();
    if (number === null || !this.complete()) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      const evidence = this.evidence().trim();
      const name = this.counterpartyName().trim();
      await this.api.send('POST', '/withholding-checks', {
        id: crypto.randomUUID(),
        companyNumber: number,
        counterpartyName: name === '' ? null : name,
        // A datetime-local value is read in this browser's zone.
        checkedAt: new Date(this.checkedAt()).toISOString(),
        outcome: this.outcome(),
        evidenceReference: evidence === '' ? null : evidence,
      });
      this.companyNumber.set('');
      this.counterpartyName.set('');
      this.evidence.set('');
      this.checkedAt.set(localInputValue(new Date()));
      this.history.set({ number: null, checks: [] });
      this.message.set({ text: this.i18n.t('withholding.saved'), error: false });
      await this.load();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  protected async saveSetting(): Promise<void> {
    const listing = this.listing();
    if (listing === null) return;
    this.busy.set(true);
    this.settingMessage.set(null);
    try {
      await this.api.send('PUT', '/withholding-check-settings', {
        staleAfterDays: this.staleDays(),
        version: listing.settingsVersion,
      });
      this.settingMessage.set({ text: this.i18n.t('withholding.settingSaved'), error: false });
      await this.load();
    } catch (error: unknown) {
      this.settingMessage.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const refusal =
      error instanceof ApiError
        ? REFUSALS[`${error.field ?? ''}:${error.reason ?? ''}`]
        : undefined;
    this.message.set({
      text: this.i18n.t(
        refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
      ),
      error: true,
    });
  }
}
