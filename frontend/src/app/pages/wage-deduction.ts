import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Employer, Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { formatMoney, parseCents } from './invoice-rules';
import type { DamageFile, WorkerItem } from './office-rules';
import { PrintButton } from './print-button';
import {
  CAUSES,
  isDamage,
  judge,
  payments,
  REASONS,
  type Cause,
  type Reason,
  type Refusal,
} from './wage-deduction-rules';

const REASON_LABELS: Readonly<Record<Reason, MessageKey>> = {
  advance: 'wageDeduction.reason.advance',
  damage: 'wageDeduction.reason.damage',
  lost: 'wageDeduction.reason.lost',
  fine: 'wageDeduction.reason.fine',
  traffic: 'wageDeduction.reason.traffic',
};
const LISTED: Readonly<Record<Reason, MessageKey>> = {
  advance: 'wageDeduction.listed.advance',
  damage: 'wageDeduction.listed.damage',
  lost: 'wageDeduction.listed.damage',
  fine: 'wageDeduction.listed.fine',
  traffic: 'wageDeduction.listed.traffic',
};
const CAUSE_LABELS: Readonly<Record<Cause, MessageKey>> = {
  unknown: 'wageDeduction.cause.unknown',
  fraud: 'wageDeduction.cause.fraud',
  serious: 'wageDeduction.cause.serious',
  habitual: 'wageDeduction.cause.habitual',
  single: 'wageDeduction.cause.single',
  wear: 'wageDeduction.cause.wear',
  accident: 'wageDeduction.cause.accident',
  accepted: 'wageDeduction.cause.accepted',
};
const REFUSALS: Readonly<Record<Refusal, MessageKey>> = {
  'not-listed': 'wageDeduction.refused.notListed',
  'cause-unknown': 'wageDeduction.refused.causeUnknown',
  'single-fault': 'wageDeduction.refused.singleFault',
  wear: 'wageDeduction.refused.wear',
  accident: 'wageDeduction.refused.accident',
  accepted: 'wageDeduction.refused.accepted',
  'told-too-late': 'wageDeduction.refused.toldTooLate',
  'agreed-too-early': 'wageDeduction.refused.agreedTooEarly',
  'above-day-limit': 'wageDeduction.refused.aboveDayLimit',
  'net-too-low': 'wageDeduction.refused.netTooLow',
};
/** A longer plan is told in one line instead of a table. */
const LONGEST_TABLE = 24;

/**
 * May this come off a worker's wage, how much at a time, and on what paper (BC99, ADR 0242)? For
 * administrators, linked from the payroll page. What is typed stays in this page's memory; Flie
 * never says that a sum is owed, and passes nothing on.
 */
@Component({
  selector: 'flie-wage-deduction',
  imports: [FormField, PrintButton, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .paper-text {
      white-space: pre-line;
    }
    .signature {
      margin-top: 2.5rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/payroll">← {{ i18n.t('wageCategories.back') }}</a>
        </p>
        <h1>{{ i18n.t('wageDeduction.title') }}</h1>
        <p class="muted">{{ i18n.t('wageDeduction.intro') }}</p>
      </header>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (loaded()) {
        <section class="card" aria-labelledby="deduction-what">
          <h2 id="deduction-what">{{ i18n.t('wageDeduction.what') }}</h2>
          <div class="form">
            <flie-form-field
              name="deduction-reason"
              kind="select"
              [label]="i18n.t('wageDeduction.reason')"
              [options]="reasonOptions()"
              [value]="reason()"
              (valueChange)="reason.set($any($event))"
            />
            <flie-form-field
              name="deduction-worker"
              kind="select"
              [label]="i18n.t('plan.worker')"
              [options]="workerOptions()"
              [value]="workerId()"
              (valueChange)="workerId.set($event)"
            />
            @if (reason() !== 'traffic') {
              <flie-form-field
                name="deduction-sum"
                mode="decimal"
                [label]="i18n.t('wageDeduction.sum')"
                [value]="sum()"
                (valueChange)="sum.set($event)"
              />
              <flie-form-field
                name="deduction-net"
                mode="decimal"
                [label]="i18n.t('wageDeduction.net')"
                [hint]="i18n.t('wageDeduction.netHint')"
                [value]="net()"
                (valueChange)="net.set($event)"
              />
            }
            @if (damage()) {
              <flie-form-field
                name="deduction-happened"
                kind="date"
                [label]="i18n.t('wageDeduction.happenedOn')"
                [value]="happenedOn()"
                (valueChange)="happenedOn.set($event)"
              />
              <flie-form-field
                name="deduction-cause"
                kind="select"
                [label]="i18n.t('wageDeduction.cause')"
                [hint]="i18n.t('wageDeduction.causeHint')"
                [options]="causeOptions()"
                [value]="cause()"
                (valueChange)="cause.set($any($event))"
              />
              <flie-form-field
                name="deduction-agreed"
                kind="date"
                [label]="i18n.t('wageDeduction.agreedOn')"
                [hint]="i18n.t('wageDeduction.agreedHint')"
                [value]="agreedOn()"
                (valueChange)="agreedOn.set($event)"
              />
              <label class="choice">
                <input
                  type="checkbox"
                  [checked]="leftFreely()"
                  (change)="leftFreely.set($any($event.target).checked)"
                />
                {{ i18n.t('wageDeduction.leftFreely') }}
              </label>
              @if (lastDay(); as day) {
                <p class="small" data-last-day>
                  {{ i18n.t('wageDeduction.lastDay', { date: date(day) }) }}
                </p>
              }
            }
            @if (reason() === 'fine') {
              <flie-form-field
                name="deduction-day-wage"
                mode="decimal"
                [label]="i18n.t('wageDeduction.dayWage')"
                [value]="dayWage()"
                (valueChange)="dayWage.set($event)"
              />
              <flie-form-field
                name="deduction-found"
                kind="date"
                [label]="i18n.t('wageDeduction.foundOn')"
                [value]="foundOn()"
                (valueChange)="foundOn.set($event)"
              />
              <flie-form-field
                name="deduction-told"
                kind="date"
                [label]="i18n.t('wageDeduction.toldOn')"
                [value]="toldOn()"
                (valueChange)="toldOn.set($event)"
              />
            }
            <flie-form-field
              name="deduction-about"
              kind="area"
              [max]="600"
              [label]="i18n.t('wageDeduction.about')"
              [value]="about()"
              (valueChange)="about.set($event)"
            />
          </div>
          <p class="muted small">{{ i18n.t('wageDeduction.notKept') }}</p>
        </section>

        <section class="card" aria-labelledby="deduction-answer" aria-live="polite">
          <h2 id="deduction-answer">{{ i18n.t('wageDeduction.answer') }}</h2>
          <p data-listed>{{ i18n.t(listed[reason()]) }}</p>
          @if (unreadable()) {
            <p data-unreadable>{{ i18n.t('wageDeduction.unreadable') }}</p>
          }
          @if (finding(); as found) {
            @if (found.dayLimitCents !== null) {
              <p data-day-limit>
                {{ i18n.t('wageDeduction.dayLimit', { amount: money(found.dayLimitCents) }) }}
              </p>
            }
            @if (found.tellBy; as day) {
              <p data-tell-by>{{ i18n.t('wageDeduction.tellBy', { date: date(day) }) }}</p>
            }
            @if (found.toldLate && found.refusal !== 'told-too-late') {
              <p data-told-late>
                <strong>{{ i18n.t('wageDeduction.toldLate') }}</strong>
              </p>
            }
            @if (found.refusal; as refusal) {
              <p data-refusal>
                <strong>{{ i18n.t(refusals[refusal]) }}</strong>
              </p>
            }
            @if (found.noLimit) {
              <p data-no-limit>{{ i18n.t('wageDeduction.noLimit') }}</p>
            }
            @if (found.plan; as plan) {
              <p data-plan>
                <strong>{{
                  i18n.t('wageDeduction.limit', { amount: money(plan.limitCents) })
                }}</strong>
                {{
                  plan.count === 1
                    ? i18n.t('wageDeduction.onePayment')
                    : i18n.t('wageDeduction.manyPayments', {
                        count: plan.count,
                        last: money(plan.lastCents),
                      })
                }}
              </p>
              <p class="small">{{ i18n.t('wageDeduction.together') }}</p>
              @if (damage()) {
                <p class="small">{{ i18n.t('wageDeduction.fraud') }}</p>
              }
            }
          }
          @if (reason() === 'fine') {
            <p class="small">{{ i18n.t('wageDeduction.fineRules') }}</p>
          }
        </section>

        @if (paper(); as kind) {
          <flie-print-button [sheet]="sheet" />
          <article class="print-sheet" #sheet tabindex="0" aria-labelledby="deduction-paper">
            <h2 id="deduction-paper">
              {{
                i18n.t(
                  kind === 'agreement'
                    ? 'wageDeduction.paper.agreement'
                    : kind === 'question'
                      ? 'wageDeduction.paper.question'
                      : 'wageDeduction.paper.note'
                )
              }}
            </h2>
            <p>
              {{ company.name() }}<br />{{ i18n.t('plan.worker') }}:
              {{ workerName() ?? '……………………………' }}
            </p>
            @if (kind === 'question') {
              <p>{{ i18n.t('wageDeduction.paper.questionText') }}</p>
              <p class="paper-text">{{ about() }}</p>
            } @else {
              @if (kind === 'agreement') {
                <p>
                  {{
                    i18n.t('wageDeduction.paper.facts', {
                      date: happenedOn() === '' ? '……………' : date(happenedOn()),
                    })
                  }}
                </p>
              } @else {
                <p>{{ i18n.t(reasonLabels[reason()]) }}</p>
              }
              <p class="paper-text">{{ about() === '' ? '……………………………………………………' : about() }}</p>
              <p>
                {{
                  i18n.t(
                    kind === 'agreement'
                      ? 'wageDeduction.paper.agreed'
                      : 'wageDeduction.paper.please',
                    { amount: money(sumCents() ?? 0) }
                  )
                }}
              </p>
              @if (finding()?.plan; as plan) {
                @if (plan.count <= longestTable) {
                  <table data-payments>
                    <thead>
                      <tr>
                        <th scope="col">{{ i18n.t('wageDeduction.paper.payment') }}</th>
                        <th scope="col">{{ i18n.t('wageDeduction.paper.amount') }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (amount of list(plan); track $index) {
                        <tr>
                          <td>{{ $index + 1 }}</td>
                          <td>{{ money(amount) }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                } @else {
                  <p>
                    {{
                      i18n.t('wageDeduction.paper.long', {
                        count: plan.count,
                        amount: money(plan.limitCents),
                        last: money(plan.lastCents),
                      })
                    }}
                  </p>
                }
                <p class="small">{{ i18n.t('wageDeduction.paper.fifth') }}</p>
              }
              @if (kind === 'agreement') {
                <p>
                  {{
                    i18n.t('wageDeduction.paper.signedOn', {
                      date: agreedOn() === '' ? '……………' : date(agreedOn()),
                    })
                  }}
                </p>
                <p class="signature">{{ i18n.t('wageDeduction.paper.worker') }} ……………………………</p>
                <p class="signature">{{ i18n.t('wageDeduction.paper.company') }} ……………………………</p>
              }
            }
          </article>
        }

        <section class="card" aria-labelledby="deduction-ask">
          <h2 id="deduction-ask">{{ i18n.t('wageDeduction.ask') }}</h2>
          <p class="small">{{ i18n.t('wageDeduction.askText') }}</p>
          <p class="muted small">{{ i18n.t('wageDeduction.source') }}</p>
        </section>
      } @else if (error() === null) {
        <p class="muted">{{ i18n.t('common.loading') }}</p>
      }
    </div>
  `,
})
export class WageDeduction implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly query = inject(ActivatedRoute).snapshot.queryParamMap;
  protected readonly listed = LISTED;
  protected readonly refusals = REFUSALS;
  protected readonly reasonLabels = REASON_LABELS;
  protected readonly longestTable = LONGEST_TABLE;
  protected readonly list = payments;

  protected readonly reason = signal<Reason>(
    REASONS.find((one) => one === this.query.get('reason')) ?? 'advance',
  );
  protected readonly workerId = signal('');
  protected readonly sum = signal('');
  protected readonly net = signal('');
  protected readonly cause = signal<Cause>('unknown');
  protected readonly happenedOn = signal('');
  protected readonly agreedOn = signal('');
  protected readonly leftFreely = signal(false);
  protected readonly dayWage = signal('');
  protected readonly foundOn = signal('');
  protected readonly toldOn = signal('');
  protected readonly about = signal('');
  protected readonly loaded = signal(false);
  protected readonly error = signal<string | null>(null);
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly ownCompanies = signal<ReadonlySet<string>>(new Set());

  protected readonly damage = computed(() => isDamage(this.reason()));
  protected readonly sumCents = computed(() => parseCents(this.sum()));
  private readonly netCents = computed(() => parseCents(this.net()));
  /** Something was typed that is no amount. */
  protected readonly unreadable = computed(
    () =>
      this.reason() !== 'traffic' &&
      [this.sum(), this.net(), ...(this.reason() === 'fine' ? [this.dayWage()] : [])].some(
        (text) => text.trim() !== '' && parseCents(text) === null,
      ),
  );
  protected readonly finding = computed(() =>
    judge({
      reason: this.reason(),
      netCents: this.netCents(),
      sumCents: this.sumCents(),
      cause: this.cause(),
      happenedOn: this.happenedOn(),
      agreedOn: this.agreedOn(),
      leftFreely: this.leftFreely(),
      dayWageCents: parseCents(this.dayWage()),
      foundOn: this.foundOn(),
      toldOn: this.toldOn(),
    }),
  );
  /** Only what the answer above leaves room for gets a paper. */
  protected readonly paper = computed((): 'agreement' | 'note' | 'question' | null => {
    if (this.reason() === 'traffic') return 'question';
    const { refusal, plan, noLimit } = this.finding();
    if (refusal !== null || (this.sumCents() ?? 0) <= 0) return null;
    if (this.damage()) return plan !== null || noLimit ? 'agreement' : null;
    return plan === null ? null : 'note';
  });

  protected readonly reasonOptions = computed((): FieldOption[] =>
    REASONS.map((value) => ({ value, label: this.i18n.t(REASON_LABELS[value]) })),
  );
  protected readonly causeOptions = computed((): FieldOption[] =>
    CAUSES.map((value) => ({ value, label: this.i18n.t(CAUSE_LABELS[value]) })),
  );
  /** The company's own workers: an agency pays the wage of its people itself. */
  protected readonly workerOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('wageDeduction.chooseWorker') },
    ...this.workers()
      .filter(
        (worker) =>
          !worker.erased &&
          worker.engagements.some(({ employerId }) => this.ownCompanies().has(employerId)),
      )
      .map(({ id, displayName }) => ({ value: id, label: displayName })),
  ]);
  private readonly worker = computed(() => this.workers().find(({ id }) => id === this.workerId()));
  protected readonly workerName = computed(() => this.worker()?.displayName ?? null);
  /** The recorded last day with the company, when every contract with it has one. */
  protected readonly lastDay = computed(() => {
    const ends = (this.worker()?.engagements ?? [])
      .filter(({ employerId }) => this.ownCompanies().has(employerId))
      .map(({ endsOn }) => endsOn);
    return ends.length === 0 || ends.includes(null)
      ? null
      : (ends
          .filter((day) => day !== null)
          .sort()
          .at(-1) ?? null);
  });

  ngOnInit(): void {
    void this.load();
  }

  protected date(day: string): string {
    return this.i18n.formatLocalDate(day);
  }
  protected money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }

  private async load(): Promise<void> {
    try {
      const [{ workers }, { employers }] = await Promise.all([
        this.api.get<{ workers: Worker[] }>('/workers'),
        this.api.get<{ employers: Employer[] }>('/employers'),
        this.fromRecord(),
      ]);
      this.workers.set(workers);
      this.ownCompanies.set(
        new Set(employers.filter(({ ownCompany }) => ownCompany).map(({ id }) => id)),
      );
      const linked = this.query.get('worker');
      if (linked !== null) this.workerId.set(linked);
      if (!this.workerOptions().some(({ value }) => value === this.workerId()))
        this.workerId.set('');
      this.loaded.set(true);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  /** Opened from a thing handed out or a damage file: what is recorded there is filled in. */
  private async fromRecord(): Promise<void> {
    const item = this.query.get('item');
    const damage = this.query.get('damage');
    const read = async <T extends { id: string }>(
      path: string,
      id: string,
    ): Promise<T | undefined> => {
      const { records } = await this.api
        .get<{ records: T[] }>(path)
        .catch(() => ({ records: [] as T[] }));
      return records.find((one) => one.id === id);
    };
    if (item !== null) {
      const found = await read<WorkerItem>('/worker-items', item);
      if (found === undefined) return;
      this.reason.set('lost');
      this.workerId.set(found.workerId);
      this.about.set(
        [
          found.quantity === 1 ? found.name : `${String(found.quantity)} × ${found.name}`,
          found.identifier,
        ]
          .filter((part) => part !== null && part !== '')
          .join(', '),
      );
    } else if (damage !== null) {
      const found = await read<DamageFile>('/damage-files', damage);
      if (found === undefined) return;
      this.reason.set('damage');
      this.happenedOn.set(found.happenedOn);
      this.about.set(found.description);
      if (found.estimatedCents !== null) this.sum.set((found.estimatedCents / 100).toFixed(2));
    }
  }
}
