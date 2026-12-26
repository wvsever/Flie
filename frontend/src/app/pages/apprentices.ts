import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { shiftDays } from '../shared/today';
import {
  APPRENTICE_KINDS,
  endsSoon,
  type Apprentice,
  type ApprenticeKind,
} from './apprentice-rules';
import { WorkerWelcome, welcomeEngagement } from './worker-welcome';
import { RegisterActions, RegisterHead, RegisterPage, type Stored } from './people-register-page';

interface Draft {
  readonly workerId: string;
  readonly mentorWorkerId: string;
  readonly kind: ApprenticeKind;
  readonly startsOn: string;
  readonly endsOn: string;
  readonly schoolDays: readonly number[];
  readonly adultOn: string;
}

const BLANK: Draft = {
  workerId: '',
  mentorWorkerId: '',
  kind: 'alternating',
  startsOn: '',
  endsOn: '',
  schoolDays: [],
  adultOn: '',
};
const SCHOOL_DAYS = [1, 2, 3, 4, 5, 6] as const;

/**
 * Apprentices, students and young workers (BC75, ADR 0144), for administrators, once the company
 * switched it on: what the notes beside the plan need. Often about minors, so the page asks for no
 * school, results, parent or allowance.
 */
@Component({
  selector: 'flie-apprentices',
  imports: [RegisterActions, RegisterHead, SelectField, TextField, WorkerWelcome],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('apprentices.title')"
        [intro]="i18n.t('apprentices.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        <section class="card" aria-labelledby="apprentice-form">
          <h2 id="apprentice-form">
            {{ i18n.t(editing() === null ? 'apprentices.add' : 'apprentices.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="apprentice-worker"
              [label]="i18n.t('wageCategories.worker')"
              [options]="workerOptions()"
              [required]="true"
              [value]="draft().workerId"
              (valueChange)="set({ workerId: $event })"
            />
            <flie-select-field
              fieldId="apprentice-kind"
              [label]="i18n.t('apprentices.kind')"
              [options]="kinds()"
              [value]="draft().kind"
              (valueChange)="set({ kind: $any($event) })"
            />
            <flie-select-field
              fieldId="apprentice-mentor"
              [label]="i18n.t('apprentices.mentor')"
              [options]="mentors()"
              [value]="draft().mentorWorkerId"
              (valueChange)="set({ mentorWorkerId: $event })"
            />
            <flie-text-field
              fieldId="apprentice-starts"
              type="date"
              [label]="i18n.t('apprentices.startsOn')"
              [required]="true"
              [value]="draft().startsOn"
              (valueChange)="set({ startsOn: $event })"
            />
            <flie-text-field
              fieldId="apprentice-ends"
              type="date"
              [label]="i18n.t('apprentices.endsOn')"
              [min]="draft().startsOn"
              [value]="draft().endsOn"
              (valueChange)="set({ endsOn: $event })"
            />
            <fieldset class="chooser">
              <legend>{{ i18n.t('apprentices.schoolDays') }}</legend>
              @for (day of schoolDays; track day) {
                <label class="choice">
                  <input
                    type="checkbox"
                    [checked]="draft().schoolDays.includes(day)"
                    (change)="toggle(day)"
                  />
                  <span>{{ dayName(day) }}</span>
                </label>
              }
            </fieldset>
            <flie-text-field
              fieldId="apprentice-adult"
              type="date"
              [label]="i18n.t('apprentices.adultOn')"
              [hint]="i18n.t('apprentices.adultHint')"
              [value]="draft().adultOn"
              (valueChange)="set({ adultOn: $event })"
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
        <section class="card" aria-labelledby="apprentice-list">
          <h2 id="apprentice-list">{{ i18n.t('apprentices.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.record.id) {
              <li class="row" [attr.data-worker]="row.record.workerId">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.what }}</span>
                  <span class="small">{{ row.mentor }}</span>
                  @if (row.school; as school) {
                    <span class="small">{{ school }}</span>
                  }
                  @if (row.adult; as adult) {
                    <span class="small" data-minor>{{ adult }}</span>
                  }
                  @if (row.soon; as soon) {
                    <span class="notice small" data-ends-soon>{{ soon }}</span>
                  }
                </div>
                <flie-register-actions
                  [what]="row.name"
                  [busy]="busy()"
                  (edit)="edit(row.record)"
                  (removed)="remove(row.record)"
                />
                @if (row.engagementId; as engagementId) {
                  <flie-worker-welcome
                    [engagementId]="engagementId"
                    [name]="row.name"
                    [colleagues]="colleagues()"
                    [mentor]="row.record.mentorWorkerId"
                  />
                }
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('apprentices.empty') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="apprentice-know">
          <h2 id="apprentice-know">{{ i18n.t('apprentices.know') }}</h2>
          <ul class="small">
            <li>{{ i18n.t('apprentices.know.minor') }}</li>
            <li>{{ i18n.t('apprentices.know.danger') }}</li>
            <li>{{ i18n.t('apprentices.know.mentor') }}</li>
            <li>{{ i18n.t('apprentices.know.regions') }}</li>
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('apprentices.source') }}</p>
    </div>
  `,
})
export class ApprenticesPage extends RegisterPage<Apprentice> implements OnInit {
  protected readonly path = '/apprentices';
  protected readonly schoolDays = SCHOOL_DAYS;
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly kinds = computed((): SelectOption[] =>
    APPRENTICE_KINDS.map((kind) => ({
      value: kind,
      label: this.i18n.t(`apprentices.kind.${kind}`),
    })),
  );
  protected readonly mentors = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('apprentices.mentorNone') },
    ...this.workerOptions().filter(({ value }) => value !== '' && value !== this.draft().workerId),
  ]);
  protected readonly colleagues = computed(() =>
    this.workers()
      .filter((worker) => worker.active && !worker.erased)
      .map(({ id, displayName }) => ({ id, name: displayName })),
  );
  protected readonly rows = computed(() => {
    const today = this.today();
    return this.records().map((record) => ({
      record,
      engagementId: this.welcomeOf(record, today),
      name: this.name(record.workerId),
      what: this.i18n.t(record.endsOn === null ? 'apprentices.from' : 'apprentices.period', {
        kind: this.i18n.t(`apprentices.kind.${record.kind}`),
        from: this.date(record.startsOn),
        to: record.endsOn === null ? '' : this.date(record.endsOn),
      }),
      mentor:
        record.mentorWorkerId === null
          ? this.i18n.t('apprentices.mentorNone')
          : this.i18n.t('apprentices.mentorIs', { name: this.name(record.mentorWorkerId) }),
      school:
        record.schoolDays.length === 0
          ? null
          : this.i18n.t('apprentices.schoolOn', {
              days: record.schoolDays.map((day) => this.dayName(day)).join(', '),
            }),
      adult:
        record.adultOn === null || record.adultOn <= today
          ? null
          : this.i18n.t('apprentices.minorUntil', { date: this.date(record.adultOn) }),
      soon:
        record.endsOn !== null && endsSoon(record, today)
          ? this.i18n.t('apprentices.endsSoon', { date: this.date(record.endsOn) })
          : null,
    }));
  });

  /** The engagement whose welcome is recorded here (BC44, ADR 0180); none once it is over. */
  private welcomeOf({ workerId, endsOn }: Apprentice, today: string): string | null {
    const worker = this.workers().find(({ id }) => id === workerId);
    if (worker === undefined || worker.erased || (endsOn ?? today) < today) return null;
    return welcomeEngagement(worker.engagements, today)?.id ?? null;
  }

  /** 5 January 2026 was a Monday. */
  protected dayName(day: number): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${shiftDays('2026-01-04', day)}T12:00:00Z`));
  }

  ngOnInit(): void {
    this.start();
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected toggle(day: number): void {
    const days = this.draft().schoolDays;
    this.set({
      schoolDays: days.includes(day) ? days.filter((one) => one !== day) : [...days, day].sort(),
    });
  }

  protected edit(record: Stored<Apprentice>): void {
    this.editing.set(record);
    this.draft.set({
      workerId: record.workerId,
      mentorWorkerId: record.mentorWorkerId ?? '',
      kind: record.kind,
      startsOn: record.startsOn,
      endsOn: record.endsOn ?? '',
      schoolDays: record.schoolDays,
      adultOn: record.adultOn ?? '',
    });
    document.getElementById('apprentice-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    if (draft.workerId === '' || draft.startsOn === '') return;
    await this.store({
      workerId: draft.workerId,
      mentorWorkerId: draft.mentorWorkerId || null,
      kind: draft.kind,
      startsOn: draft.startsOn,
      endsOn: draft.endsOn || null,
      schoolDays: draft.schoolDays,
      adultOn: draft.adultOn || null,
    });
  }
}
