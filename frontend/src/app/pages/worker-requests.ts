import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { RegisterActions, RegisterHead, RegisterPage, type Stored } from './people-register-page';
import {
  REQUEST_KINDS,
  REQUEST_SIZES,
  requestDates,
  requestOpen,
  type RequestKind,
  type RequestSize,
  type WorkerRequest,
} from './worker-request-rules';

interface Draft {
  readonly workerId: string;
  readonly kind: RequestKind;
  readonly madeOn: string;
  readonly size: RequestSize | '';
  readonly answeredOn: string;
  readonly alreadyGiven: boolean;
  readonly adviserConfirmed: boolean;
}
const BLANK: Draft = {
  workerId: '',
  kind: 'time-credit',
  madeOn: '',
  size: '',
  answeredOn: '',
  alreadyGiven: false,
  adviserConfirmed: false,
};

/**
 * Written requests of workers (BC91, ADR 0156), for administrators, once the company switched it
 * on: who asked, one of three kinds, the day, and when it was answered, all stored encrypted. It
 * says never to type the motive or the reason, and has no place for them.
 */
@Component({
  selector: 'flie-worker-requests',
  imports: [RegisterActions, RegisterHead, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('workerRequests.title')"
        [intro]="i18n.t('workerRequests.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        <section class="card" aria-labelledby="request-form">
          <h2 id="request-form">
            {{ i18n.t(editing() === null ? 'workerRequests.add' : 'workerRequests.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="request-worker"
              [label]="i18n.t('wageCategories.worker')"
              [options]="people()"
              [required]="true"
              [value]="draft().workerId"
              (valueChange)="set({ workerId: $event })"
            />
            <flie-select-field
              fieldId="request-kind"
              [label]="i18n.t('workerRequests.kind')"
              [options]="kinds()"
              [value]="draft().kind"
              (valueChange)="set({ kind: $any($event) })"
            />
            <flie-text-field
              fieldId="request-made"
              type="date"
              [label]="
                i18n.t(dismissal() ? 'workerRequests.postedOn' : 'workerRequests.receivedOn')
              "
              [required]="true"
              [max]="today()"
              [value]="draft().madeOn"
              (valueChange)="set({ madeOn: $event })"
            />
            @if (dismissal()) {
              <label class="choice">
                <input
                  id="request-adviser"
                  type="checkbox"
                  [checked]="draft().adviserConfirmed"
                  (change)="set({ adviserConfirmed: !draft().adviserConfirmed })"
                />
                <span>{{ i18n.t('workerRequests.adviser') }}</span>
              </label>
              <label class="choice">
                <input
                  id="request-given"
                  type="checkbox"
                  [checked]="draft().alreadyGiven"
                  (change)="set({ alreadyGiven: !draft().alreadyGiven })"
                />
                <span>{{ i18n.t('workerRequests.given') }}</span>
              </label>
            } @else {
              <flie-select-field
                fieldId="request-size"
                [label]="i18n.t('workerRequests.size')"
                [hint]="i18n.t('workerRequests.sizeHint')"
                [options]="sizes()"
                [value]="draft().size"
                (valueChange)="set({ size: $any($event) })"
              />
            }
            <flie-text-field
              fieldId="request-answered"
              type="date"
              [label]="i18n.t('workerRequests.answeredOn')"
              [min]="draft().madeOn"
              [max]="today()"
              [value]="draft().answeredOn"
              (valueChange)="set({ answeredOn: $event })"
            />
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
        <section class="card" aria-labelledby="request-list">
          <h2 id="request-list">{{ i18n.t('workerRequests.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.record.id) {
              <li class="row" [attr.data-open]="row.open">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.what }}</span>
                  @if (row.closed; as closed) {
                    <span class="small" data-closed>{{ closed }}</span>
                  }
                  @for (line of row.dates; track line.kind) {
                    <span
                      class="small"
                      [class.notice]="line.past"
                      [attr.data-rule]="line.kind"
                      [attr.data-date]="line.date"
                      ><strong>{{ line.text }}</strong> {{ line.rule }}
                      @if (line.past) {
                        {{ i18n.t('workerRequests.past') }}
                      }
                    </span>
                  }
                  @if (row.adviser) {
                    <span class="notice small" data-adviser>{{
                      i18n.t('workerRequests.askAdviser')
                    }}</span>
                  }
                </div>
                <flie-register-actions
                  [what]="row.name"
                  [busy]="busy()"
                  (edit)="edit(row.record)"
                  (removed)="remove(row.record)"
                />
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('workerRequests.empty') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="request-know">
          <h2 id="request-know">{{ i18n.t('workerRequests.know') }}</h2>
          <ul class="small">
            <li>{{ i18n.t('workerRequests.know.motive') }}</li>
            <li>{{ i18n.t('workerRequests.know.credit') }}</li>
            <li>{{ i18n.t('workerRequests.know.share') }}</li>
            <li>{{ i18n.t('workerRequests.know.dismissal') }}</li>
            <li>{{ i18n.t('workerRequests.know.agency') }}</li>
            <li>{{ i18n.t('workerRequests.know.other') }}</li>
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('workerRequests.source') }}</p>
    </div>
  `,
})
export class WorkerRequestsPage extends RegisterPage<WorkerRequest> implements OnInit {
  protected readonly path = '/worker-requests';
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly dismissal = computed(() => this.draft().kind === 'dismissal-reasons');

  /** Also people who left: a letter about a dismissal often comes after the last day. */
  protected readonly people = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...this.workers()
      .filter((worker) => !worker.erased)
      .map((worker) => ({ value: worker.id, label: worker.displayName }))
      .sort((a, b) => a.label.localeCompare(b.label)),
  ]);
  protected readonly kinds = computed((): SelectOption[] =>
    REQUEST_KINDS.map((kind) => ({
      value: kind,
      label: this.i18n.t(`workerRequests.kind.${kind}`),
    })),
  );
  protected readonly sizes = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('workerRequests.size.unknown') },
    ...REQUEST_SIZES.map((size) => ({
      value: size,
      label: this.i18n.t(`workerRequests.size.${size}`),
    })),
  ]);
  protected readonly rows = computed(() => {
    const today = this.today();
    return this.records()
      .map((record) => {
        const open = requestOpen(record);
        const dates = open ? requestDates(record) : [];
        return {
          record,
          open,
          name: this.name(record.workerId),
          what: this.i18n.t(
            record.kind === 'dismissal-reasons'
              ? 'workerRequests.whatPosted'
              : 'workerRequests.whatReceived',
            {
              kind: this.i18n.t(`workerRequests.kind.${record.kind}`),
              date: this.date(record.madeOn),
            },
          ),
          closed:
            record.answeredOn !== null
              ? this.i18n.t('workerRequests.answered', { date: this.date(record.answeredOn) })
              : record.alreadyGiven
                ? this.i18n.t('workerRequests.givenLine')
                : null,
          adviser: open && record.kind === 'dismissal-reasons' && !record.adviserConfirmed,
          dates: dates.map(({ kind, date }) => ({
            kind,
            date,
            past: date < today,
            text: this.i18n.t(
              kind === 'credit-postpone' ? 'workerRequests.postponeBy' : 'workerRequests.answerBy',
              { date: this.date(date) },
            ),
            rule: this.i18n.t(`workerRequests.rule.${kind}`),
          })),
        };
      })
      .sort(
        (a, b) =>
          Number(b.open) - Number(a.open) ||
          (a.open
            ? (a.dates[0]?.date ?? '').localeCompare(b.dates[0]?.date ?? '')
            : b.record.madeOn.localeCompare(a.record.madeOn)),
      );
  });

  ngOnInit(): void {
    this.start();
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected edit(record: Stored<WorkerRequest>): void {
    this.editing.set(record);
    this.draft.set({
      workerId: record.workerId,
      kind: record.kind,
      madeOn: record.madeOn,
      size: record.size ?? '',
      answeredOn: record.answeredOn ?? '',
      alreadyGiven: record.alreadyGiven,
      adviserConfirmed: record.adviserConfirmed,
    });
    document.getElementById('request-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    if (draft.workerId === '' || draft.madeOn === '') return;
    const dismissal = draft.kind === 'dismissal-reasons';
    await this.store({
      workerId: draft.workerId,
      kind: draft.kind,
      madeOn: draft.madeOn,
      size: dismissal ? null : draft.size || null,
      answeredOn: draft.answeredOn || null,
      alreadyGiven: dismissal && draft.alreadyGiven,
      adviserConfirmed: dismissal && draft.adviserConfirmed,
    });
  }
}
