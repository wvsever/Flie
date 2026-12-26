import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import {
  asksDeposit,
  LOAN_LENDERS,
  loanNotes,
  type EventDay,
  type LoanLender,
  type LoanNote,
  type RenovationLoanPage,
} from './renovation-loan-rules';

const DAYS = ['appliedOn', 'approvedOn', 'signedOn', 'depositOn'] as const;
type Day = (typeof DAYS)[number];
interface Draft extends Readonly<Record<Day, string>> {
  readonly lender: LoanLender | '';
}
const EMPTY: Draft = { lender: '', appliedOn: '', approvedOn: '', signedOn: '', depositOn: '' };

/**
 * The renovation loan a private customer applies for, on the quotation page (BC83, ADR 0148): who
 * lends, up to four days, that lender's rule and what came too early. For administrators, while
 * the company choice is on. Flie blocks nothing and never says that a loan is safe or lost.
 */
@Component({
  selector: 'flie-renovation-loan',
  imports: [FormField, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (page(); as page) {
      @if (page.enabled || page.recorded) {
        <section class="card" aria-labelledby="loan-heading" data-renovation-loan>
          <h2 id="loan-heading">{{ i18n.t('loan.title') }}</h2>
          @if (page.enabled) {
            <p class="muted small">{{ i18n.t('loan.intro') }}</p>
            @for (note of notes(); track note.id) {
              <p
                [class.notice]="note.id !== 'done-by' && note.id !== 'apply-first'"
                [attr.data-loan-note]="note.id"
              >
                {{ text(note) }}
              </p>
            }
            <form class="form" (submit)="$event.preventDefault(); save()">
              <flie-form-field
                name="loan-lender"
                kind="select"
                [label]="i18n.t('loan.lender')"
                [options]="lenders()"
                [value]="draft().lender"
                (valueChange)="set('lender', $event)"
              />
              @if (draft().lender; as lender) {
                <p class="small" data-loan-rule>{{ i18n.t(ruleKey(lender)) }}</p>
                @for (day of days(); track day) {
                  <flie-form-field
                    [name]="'loan-' + day"
                    kind="date"
                    [label]="i18n.t(dayKey(day))"
                    [max]="today()"
                    [hint]="day === 'depositOn' ? i18n.t('loan.depositHint') : ''"
                    [value]="draft()[day]"
                    (valueChange)="set(day, $event)"
                  />
                }
                <button type="submit" class="btn btn-secondary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
              }
            </form>
            <p class="muted small">{{ i18n.t('loan.kept') }}</p>
          } @else {
            <p class="muted small">{{ i18n.t('loan.off') }}</p>
          }
          @if (page.recorded) {
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="run.busy()"
              (click)="remove()"
            >
              {{ i18n.t('loan.remove') }}
            </button>
          }
          <flie-run-message [run]="run" />
        </section>
      }
    } @else if (sealed(); as sealed) {
      <section class="card" [attr.aria-label]="i18n.t('loan.title')" data-renovation-loan>
        <h2>{{ i18n.t('loan.title') }}</h2>
        <p class="notice notice-error" role="alert">{{ i18n.t(sealed) }}</p>
        <button type="button" class="btn btn-secondary" [disabled]="run.busy()" (click)="remove()">
          {{ i18n.t('loan.remove') }}
        </button>
        <flie-run-message [run]="run" />
      </section>
    } @else {
      <flie-run-message [run]="run" />
    }
  `,
})
export class RenovationLoanCard {
  readonly quotationId = input.required<string>();
  /** Changes when the shown version does, such as once it is accepted: the days are read again. */
  readonly state = input.required<string>();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly page = signal<RenovationLoanPage | null>(null);
  /** Why the stored record cannot be read; it can still be removed. */
  protected readonly sealed = signal<MessageKey | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly days = computed(() =>
    DAYS.filter((day) => day !== 'depositOn' || asksDeposit(this.draft().lender)),
  );
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly lenders = computed(() => [
    { value: '', label: this.i18n.t('loan.lender.none') },
    ...LOAN_LENDERS.map((lender) => ({
      value: lender,
      label: this.i18n.t(`loan.lender.${lender}`),
    })),
  ]);
  /** About what is saved, never what is being typed. */
  protected readonly notes = computed<LoanNote[]>(() => {
    const { loan, facts } = this.page() ?? {};
    return loan && facts ? loanNotes(loan, facts) : [];
  });

  constructor() {
    effect(() => {
      this.quotationId();
      this.state();
      untracked(() => void this.run.do(() => Promise.resolve()));
    });
  }

  protected ruleKey(lender: LoanLender): MessageKey {
    return `loan.rule.${lender}`;
  }

  protected dayKey(day: Day): MessageKey {
    return `loan.${day}`;
  }

  protected text(note: LoanNote): string {
    const list = (events: readonly EventDay[]): string =>
      events
        .map(({ event, day }) =>
          this.i18n.t(`loan.event.${event}`, { day: this.i18n.formatLocalDate(day) }),
        )
        .join('; ');
    switch (note.id) {
      case 'before-application':
      case 'before-approval':
      case 'before-signature':
        return this.i18n.t(`loan.note.${note.id}`, { events: list(note.events) });
      case 'quotation-old':
        return this.i18n.t(`loan.note.old-${note.months}`, {
          day: this.i18n.formatLocalDate(note.sentOn),
        });
      case 'done-by':
        return this.i18n.t('loan.note.done-by', { day: this.i18n.formatLocalDate(note.day) });
      case 'apply-first':
        return this.i18n.t('loan.note.apply-first');
    }
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected async save(): Promise<void> {
    const { lender, ...days } = this.draft();
    if (lender === '') return;
    await this.run.do(
      () =>
        this.api.send('PUT', this.path(), {
          lender,
          appliedOn: days.appliedOn || null,
          approvedOn: days.approvedOn || null,
          signedOn: days.signedOn || null,
          depositOn: (asksDeposit(lender) && days.depositOn) || null,
          version: this.page()?.loan?.version ?? 0,
        }),
      'loan.saved',
    );
  }

  protected async remove(): Promise<void> {
    if (!window.confirm(this.i18n.t('loan.confirmRemove'))) return;
    if (await this.run.do(() => this.api.send('DELETE', this.path()), 'loan.removed'))
      this.draft.set(EMPTY);
  }

  private path(): string {
    return `/quotations/${this.quotationId()}/renovation-loan`;
  }

  private async load(): Promise<void> {
    const before = this.page()?.loan ?? null;
    let page: RenovationLoanPage;
    try {
      page = await this.api.get<RenovationLoanPage>(this.path());
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? error.reason : null;
      if (reason !== 'personal-data-key-missing' && reason !== 'personal-data-unreadable')
        throw error;
      this.page.set(null);
      this.sealed.set(`loan.${reason}`);
      return;
    }
    this.sealed.set(null);
    this.page.set(page);
    const loan = page.loan ?? null;
    // What was typed since stays while the stored version is the same.
    if (loan !== null && loan.version !== before?.version)
      this.draft.set({
        lender: loan.lender,
        appliedOn: loan.appliedOn ?? '',
        approvedOn: loan.approvedOn ?? '',
        signedOn: loan.signedOn ?? '',
        depositOn: loan.depositOn ?? '',
      });
  }
}
