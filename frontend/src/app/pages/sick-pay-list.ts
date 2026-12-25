import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { RegisterActions, RegisterHead, RegisterPage, type Stored } from './people-register-page';
import {
  holidaysAround,
  nextStep,
  oneDayCount,
  ONE_DAY_MOST,
  SICK_PAY_OUTCOMES,
  type SickPayClaim,
  type SickPayOutcome,
} from './sick-pay-list-rules';
import { SICK_PAY_CASES, type SickPayCase } from './sick-pay-refund-rules';

interface Draft {
  readonly workerId: string;
  readonly firstDay: string;
  readonly kind: SickPayCase;
  readonly sentOn: string;
  readonly confirmedOn: string;
  readonly outcome: SickPayOutcome | '';
  readonly outcomeOn: string;
}

/**
 * Certificates sent and refunds received per sick worker (ADR 0141, on top of BC50), for
 * administrators, once the company switched it on. Health data: the page asks for no illness,
 * length, doctor or amount, and every reading is audited.
 */
@Component({
  selector: 'flie-sick-pay-list',
  imports: [RegisterActions, RegisterHead, RouterLink, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('sickList.title')"
        [intro]="i18n.t('sickList.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      <p class="small">
        <a routerLink="/plan/sick-pay-refund">{{ i18n.t('sickPay.title') }}</a>
      </p>
      @if (enabled()) {
        <section class="card" aria-labelledby="sick-list-form">
          <h2 id="sick-list-form">
            {{ i18n.t(editing() === null ? 'sickList.add' : 'sickList.change') }}
          </h2>
          <p class="small" data-only>{{ i18n.t('sickList.only') }}</p>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="sick-worker"
              [label]="i18n.t('wageCategories.worker')"
              [options]="workerOptions()"
              [required]="true"
              [value]="draft().workerId"
              (valueChange)="set({ workerId: $event })"
            />
            <flie-text-field
              fieldId="sick-first"
              type="date"
              [label]="i18n.t('sickPay.first')"
              [hint]="i18n.t('sickList.firstHint')"
              [required]="true"
              [max]="today()"
              [value]="draft().firstDay"
              (valueChange)="set({ firstDay: $event })"
            />
            <flie-select-field
              fieldId="sick-kind"
              [label]="i18n.t('sickList.kind')"
              [options]="kinds()"
              [value]="draft().kind"
              (valueChange)="set({ kind: $any($event) })"
            />
            <flie-text-field
              fieldId="sick-sent"
              type="date"
              [label]="i18n.t('sickList.sentOn')"
              [max]="today()"
              [value]="draft().sentOn"
              (valueChange)="set({ sentOn: $event })"
            />
            <flie-text-field
              fieldId="sick-confirmed"
              type="date"
              [label]="i18n.t('sickList.confirmedOn')"
              [max]="today()"
              [value]="draft().confirmedOn"
              (valueChange)="set({ confirmedOn: $event })"
            />
            <flie-select-field
              fieldId="sick-outcome"
              [label]="i18n.t('sickList.outcome')"
              [options]="outcomes()"
              [value]="draft().outcome"
              (valueChange)="set({ outcome: $any($event) })"
            />
            @if (draft().outcome !== '') {
              <flie-text-field
                fieldId="sick-outcome-on"
                type="date"
                [label]="i18n.t('sickList.outcomeOn')"
                [required]="true"
                [max]="today()"
                [value]="draft().outcomeOn"
                (valueChange)="set({ outcomeOn: $event })"
              />
            }
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('officeRecords.save') }}
              </button>
              @if (editing() !== null) {
                <button type="button" class="btn btn-secondary" (click)="cancel()">
                  {{ i18n.t('officeRecords.cancel') }}
                </button>
              }
            </div>
          </form>
        </section>
        <section class="card" aria-labelledby="sick-list-heading">
          <h2 id="sick-list-heading">{{ i18n.t('sickList.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.record.id) {
              <li class="row" [attr.data-step]="row.step">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.what }}</span>
                  <span class="small" [class.notice]="row.over" [class.notice-error]="row.over">{{
                    row.next
                  }}</span>
                  @if (row.oneDay; as oneDay) {
                    <span class="small" data-one-day>{{ oneDay }}</span>
                  }
                </div>
                <flie-register-actions
                  [what]="row.name + ', ' + row.what"
                  [busy]="busy()"
                  (edit)="edit(row.record)"
                  (removed)="remove(row.record)"
                />
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('sickList.empty') }}</li>
            }
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('sickList.source') }}</p>
    </div>
  `,
})
export class SickPayList extends RegisterPage<SickPayClaim> implements OnInit {
  protected readonly path = '/sick-pay-claims';
  protected readonly draft = signal<Draft>(this.blank());
  protected readonly kinds = computed((): SelectOption[] =>
    SICK_PAY_CASES.map((kind) => ({ value: kind, label: this.i18n.t(`sickPay.case.${kind}`) })),
  );
  protected readonly outcomes = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('sickList.outcome.open') },
    ...SICK_PAY_OUTCOMES.map((outcome) => ({
      value: outcome,
      label: this.i18n.t(`sickList.outcome.${outcome}`),
    })),
  ]);
  /** What still has to be done first, then the newest. */
  protected readonly rows = computed(() => {
    const today = this.today();
    const records = this.records();
    return records
      .map((record) => {
        const year = record.firstDay.slice(0, 4);
        const step = nextStep(record, today, holidaysAround(record.firstDay));
        const count = oneDayCount(records, record.workerId, year);
        return {
          record,
          name: this.name(record.workerId),
          what: this.i18n.t('sickList.what', {
            date: this.date(record.firstDay),
            kind: this.i18n.t(`sickPay.case.${record.kind}`),
          }),
          step: step.kind,
          over: step.kind === 'send' && step.over !== null,
          next: this.next(record, step),
          oneDay:
            record.kind === 'one-day'
              ? this.i18n.t(count > ONE_DAY_MOST ? 'sickList.oneDayMore' : 'sickList.oneDay', {
                  count,
                  most: ONE_DAY_MOST,
                  year,
                })
              : null,
        };
      })
      .sort(
        (a, b) =>
          Number(a.step === 'done') - Number(b.step === 'done') ||
          b.record.firstDay.localeCompare(a.record.firstDay),
      );
  });

  ngOnInit(): void {
    this.start();
  }

  protected clear(): void {
    this.draft.set(this.blank());
  }

  private blank(): Draft {
    return {
      workerId: '',
      firstDay: '',
      kind: 'certificate',
      sentOn: '',
      confirmedOn: '',
      outcome: '',
      outcomeOn: '',
    };
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  private next(record: SickPayClaim, step: ReturnType<typeof nextStep>): string {
    switch (step.kind) {
      case 'done':
        return this.i18n.t('sickList.done', {
          outcome: this.i18n.t(`sickList.outcome.${record.outcome ?? 'not-asked'}`),
          date: this.date(record.outcomeOn ?? record.firstDay),
        });
      case 'confirm':
      case 'refund':
        return this.i18n.t(`sickList.next.${step.kind}` satisfies MessageKey, {
          date: this.date(record.confirmedOn ?? record.sentOn ?? record.firstDay),
        });
      case 'send':
        return this.i18n.t(
          step.over === null
            ? 'sickList.next.send'
            : step.over === 'safe'
              ? 'sickList.next.safeOver'
              : 'sickList.next.latestOver',
          { safe: this.date(step.safe), latest: this.date(step.latest) },
        );
    }
  }

  protected edit(record: Stored<SickPayClaim>): void {
    this.editing.set(record);
    this.draft.set({
      workerId: record.workerId,
      firstDay: record.firstDay,
      kind: record.kind,
      sentOn: record.sentOn ?? '',
      confirmedOn: record.confirmedOn ?? '',
      outcome: record.outcome ?? '',
      outcomeOn: record.outcomeOn ?? '',
    });
    document.getElementById('sick-list-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    if (draft.workerId === '' || draft.firstDay === '') return;
    await this.store({
      workerId: draft.workerId,
      firstDay: draft.firstDay,
      kind: draft.kind,
      sentOn: draft.sentOn || null,
      confirmedOn: draft.confirmedOn || null,
      outcome: draft.outcome || null,
      outcomeOn: draft.outcome === '' ? null : draft.outcomeOn || null,
    });
  }
}
