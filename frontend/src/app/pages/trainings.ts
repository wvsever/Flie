import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
  ViewEncapsulation,
  type OnInit,
} from '@angular/core';
import { hoursLabel } from '../shared/absences';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { PRINT_AREA_STYLES, printArea } from '../shared/print-area';
import { RegisterActions, RegisterHead, RegisterPage, type Stored } from './people-register-page';
import { TrainingNeeds, type TrainingIdea } from './training-needs';
import { TrainingPremiums } from './training-premiums';
import { TrainingQualifications } from './training-qualifications';
import {
  claimAmount,
  DAY_MINUTES,
  RATES_READ_ON,
  TRAINING_KINDS,
  trainingRemarks,
  trainingsOf,
  yearHours,
  type Training,
  type TrainingAttendance,
  type TrainingKind,
} from './training-rules';

interface Draft {
  readonly title: string;
  readonly provider: string;
  readonly kind: TrainingKind;
  readonly formal: 'yes' | 'no';
  readonly startsOn: string;
  readonly endsOn: string;
  readonly plannedPeople: string;
  readonly planSentOn: string;
  readonly planApprovedOn: string;
  readonly proof: string;
  readonly askedOn: string;
  readonly outcome: 'received' | 'refused' | '';
  readonly outcomeOn: string;
  readonly attendance: readonly TrainingAttendance[];
}

const BLANK: Draft = {
  title: '',
  provider: '',
  kind: 'in-company',
  formal: 'yes',
  startsOn: '',
  endsOn: '',
  plannedPeople: '',
  planSentOn: '',
  planApprovedOn: '',
  proof: '',
  askedOn: '',
  outcome: '',
  outcomeOn: '',
  attendance: [],
};

/**
 * Trainings, who followed them and Constructiv's refunds (BC74, ADR 0143), for administrators,
 * once the company switched it on. The page shows what could stand in the way of a refund, prints
 * a claim list and a draft of the yearly plan, and adds up hours per worker. It sends nothing.
 */
@Component({
  selector: 'flie-trainings',
  imports: [
    RegisterActions,
    RegisterHead,
    SelectField,
    TextField,
    TrainingNeeds,
    TrainingPremiums,
    TrainingQualifications,
  ],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: PRINT_AREA_STYLES,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('trainings.title')"
        [intro]="i18n.t('trainings.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        <p class="notice small" role="note" data-extension>
          {{ i18n.t('trainings.extension', { date: date(readOn) }) }}
        </p>
        <section class="card" aria-labelledby="training-form">
          <h2 id="training-form">
            {{ i18n.t(editing() === null ? 'trainings.add' : 'trainings.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-text-field
              fieldId="training-title"
              [label]="i18n.t('trainings.name')"
              [required]="true"
              [maxlength]="120"
              [value]="draft().title"
              (valueChange)="set({ title: $event })"
            />
            <flie-text-field
              fieldId="training-provider"
              [label]="i18n.t('trainings.provider')"
              [maxlength]="80"
              [value]="draft().provider"
              (valueChange)="set({ provider: $event })"
            />
            <flie-select-field
              fieldId="training-kind"
              [label]="i18n.t('trainings.kind')"
              [hint]="i18n.t('trainings.kindHint')"
              [options]="kinds()"
              [value]="draft().kind"
              (valueChange)="set({ kind: $any($event) })"
            />
            <flie-select-field
              fieldId="training-formal"
              [label]="i18n.t('trainings.formal')"
              [hint]="i18n.t('trainings.formalHint')"
              [options]="formals()"
              [value]="draft().formal"
              (valueChange)="set({ formal: $any($event) })"
            />
            <flie-text-field
              fieldId="training-starts"
              type="date"
              [label]="i18n.t('trainings.startsOn')"
              [required]="true"
              [value]="draft().startsOn"
              (valueChange)="set({ startsOn: $event, endsOn: draft().endsOn || $event })"
            />
            <flie-text-field
              fieldId="training-ends"
              type="date"
              [label]="i18n.t('trainings.endsOn')"
              [required]="true"
              [min]="draft().startsOn"
              [value]="draft().endsOn"
              (valueChange)="set({ endsOn: $event })"
            />
            <flie-text-field
              fieldId="training-planned"
              type="number"
              min="1"
              max="500"
              [label]="i18n.t('trainings.planned')"
              [hint]="i18n.t('trainings.plannedHint')"
              [value]="draft().plannedPeople"
              (valueChange)="set({ plannedPeople: $event })"
            />
            @if (draft().kind !== 'other') {
              <h3>{{ i18n.t('trainings.refund') }}</h3>
              <flie-text-field
                fieldId="training-plan-sent"
                type="date"
                [label]="i18n.t('trainings.planSentOn')"
                [max]="today()"
                [value]="draft().planSentOn"
                (valueChange)="set({ planSentOn: $event })"
              />
              <flie-text-field
                fieldId="training-plan-approved"
                type="date"
                [label]="i18n.t('trainings.planApprovedOn')"
                [max]="today()"
                [value]="draft().planApprovedOn"
                (valueChange)="set({ planApprovedOn: $event })"
              />
              <flie-text-field
                fieldId="training-proof"
                [label]="i18n.t('trainings.proof')"
                [hint]="i18n.t('trainings.proofHint')"
                [maxlength]="120"
                [value]="draft().proof"
                (valueChange)="set({ proof: $event })"
              />
              <flie-text-field
                fieldId="training-asked"
                type="date"
                [label]="i18n.t('trainings.askedOn')"
                [max]="today()"
                [value]="draft().askedOn"
                (valueChange)="set({ askedOn: $event })"
              />
              <flie-select-field
                fieldId="training-outcome"
                [label]="i18n.t('trainings.outcome')"
                [options]="outcomes()"
                [value]="draft().outcome"
                (valueChange)="set({ outcome: $any($event) })"
              />
              @if (draft().outcome !== '') {
                <flie-text-field
                  fieldId="training-outcome-on"
                  type="date"
                  [label]="i18n.t('trainings.outcomeOn')"
                  [required]="true"
                  [max]="today()"
                  [value]="draft().outcomeOn"
                  (valueChange)="set({ outcomeOn: $event })"
                />
              }
            }
            <h3>{{ i18n.t('trainings.attendance') }}</h3>
            <ul class="rows" data-attendance>
              @for (line of draft().attendance; track line.date + line.workerId) {
                <li class="row">
                  <span class="row-main">{{ attended(line) }}</span>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-label]="
                        i18n.t('officeRecords.removeOne', { what: attended(line) })
                      "
                      (click)="drop(line)"
                    >
                      {{ i18n.t('officeRecords.remove') }}
                    </button>
                  </div>
                </li>
              } @empty {
                <li class="muted small">{{ i18n.t('trainings.nobody') }}</li>
              }
            </ul>
            <flie-select-field
              fieldId="training-worker"
              [label]="i18n.t('wageCategories.worker')"
              [options]="workerOptions()"
              [value]="who()"
              (valueChange)="who.set($event)"
            />
            <flie-text-field
              fieldId="training-day"
              type="date"
              [label]="i18n.t('trainings.day')"
              [min]="draft().startsOn"
              [max]="lastDay()"
              [value]="day()"
              (valueChange)="day.set($event)"
            />
            <flie-text-field
              fieldId="training-hours"
              type="number"
              min="0.25"
              max="12"
              step="0.25"
              [label]="i18n.t('trainings.hours')"
              [value]="hours()"
              (valueChange)="hours.set($event)"
            />
            <button type="button" class="btn btn-secondary" (click)="attend()">
              {{ i18n.t('trainings.attend') }}
            </button>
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

        <section class="card" aria-labelledby="training-list">
          <h2 id="training-list">{{ i18n.t('trainings.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.record.id) {
              <li class="row" [attr.data-training]="row.record.id">
                <div class="row-main">
                  <span class="row-title">{{ row.record.title }}</span>
                  <span class="row-meta">{{ row.what }}</span>
                  <span class="small" data-state>{{ row.state }}</span>
                  @if (row.remarks.length > 0) {
                    <ul class="small" data-remarks>
                      @for (remark of row.remarks; track remark) {
                        <li>{{ remark }}</li>
                      }
                    </ul>
                  }
                  <flie-training-premiums
                    [training]="row.record"
                    [all]="records()"
                    [today]="today()"
                    [nameOf]="nameOf"
                  />
                  @if (row.record.kind !== 'other' && row.record.attendance.length > 0) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-label]="
                        i18n.t('trainings.printClaimOne', { title: row.record.title })
                      "
                      (click)="printClaim(row.record, claimSheet)"
                    >
                      {{ i18n.t('trainings.printClaim') }}
                    </button>
                  }
                  @if (row.record.attendance.length > 0) {
                    <flie-training-qualifications [training]="row.record" [nameOf]="nameOf" />
                  }
                </div>
                <flie-register-actions
                  [what]="row.record.title"
                  [busy]="busy()"
                  (edit)="edit(row.record)"
                  (removed)="remove(row.record)"
                />
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('trainings.empty') }}</li>
            }
          </ul>
        </section>

        <section class="card" aria-labelledby="training-needs">
          <flie-training-needs [today]="today()" [workers]="active()" (planned)="begin($event)" />
        </section>

        <section class="card" aria-labelledby="training-year">
          <h2 id="training-year">{{ i18n.t('trainings.year', { year: year() }) }}</h2>
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" (click)="year.set(year() - 1)">
              ← {{ year() - 1 }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="year.set(year() + 1)">
              {{ year() + 1 }} →
            </button>
          </div>
          <ul class="rows" data-year-hours>
            @for (row of totals(); track row.workerId) {
              <li class="row">
                <span class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.text }}</span>
                </span>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('trainings.yearEmpty') }}</li>
            }
          </ul>
          <p class="small">{{ i18n.t('trainings.days') }}</p>
          <h3>{{ i18n.t('trainings.plan') }}</h3>
          <p class="small">{{ i18n.t('trainings.planIntro') }}</p>
          <button type="button" class="btn btn-secondary" (click)="print(planSheet)">
            {{ i18n.t('trainings.printPlan', { year: year() }) }}
          </button>
        </section>

        <div class="print-area" #claimSheet>
          @if (claim(); as claim) {
            <h1>{{ i18n.t('trainings.claimTitle') }}</h1>
            <p>
              {{ company.name() }}<br />
              {{ claim.record.title }}<br />
              {{ claim.what }}
            </p>
            <p>{{ claim.plan }}</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">{{ i18n.t('trainings.day') }}</th>
                  <th scope="col">{{ i18n.t('wageCategories.worker') }}</th>
                  <th scope="col">{{ i18n.t('trainings.hours') }}</th>
                </tr>
              </thead>
              <tbody>
                @for (line of claim.record.attendance; track line.date + line.workerId) {
                  <tr>
                    <td>{{ date(line.date) }}</td>
                    <td>{{ name(line.workerId) }}</td>
                    <td>{{ clock(line.minutes) }}</td>
                  </tr>
                }
              </tbody>
            </table>
            <p>{{ claim.total }}</p>
            <p>{{ claim.proof }}</p>
            <p>{{ i18n.t('trainings.claimNote', { date: date(readOn) }) }}</p>
          }
        </div>
        <div class="print-area" #planSheet>
          <h1>{{ i18n.t('trainings.planTitle', { year: year() }) }}</h1>
          <p>{{ company.name() }}</p>
          <table>
            <thead>
              <tr>
                <th scope="col">{{ i18n.t('trainings.name') }}</th>
                <th scope="col">{{ i18n.t('trainings.formal') }}</th>
                <th scope="col">{{ i18n.t('trainings.when') }}</th>
                <th scope="col">{{ i18n.t('trainings.planned') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (row of plan(); track row.id) {
                <tr>
                  <td>{{ row.title }}</td>
                  <td>
                    {{ i18n.t(row.formal ? 'trainings.formal.yes' : 'trainings.formal.no') }}
                  </td>
                  <td>{{ span(row) }}</td>
                  <td>{{ row.plannedPeople ?? '…' }}</td>
                </tr>
              }
            </tbody>
          </table>
          <p>{{ i18n.t('trainings.planGroups') }} …</p>
          <p>{{ i18n.t('trainings.planAdvice') }} …</p>
          <p>{{ i18n.t('trainings.planNote') }}</p>
        </div>
      }
      <p class="muted small">{{ i18n.t('trainings.source') }}</p>
    </div>
  `,
})
export class TrainingsPage extends RegisterPage<Training> implements OnInit {
  protected readonly path = '/trainings';
  protected readonly readOn = RATES_READ_ON;
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly who = signal('');
  protected readonly day = signal('');
  protected readonly hours = signal('8');
  protected readonly year = signal(0);
  private readonly claimed = signal<Stored<Training> | null>(null);

  protected readonly kinds = computed((): SelectOption[] =>
    TRAINING_KINDS.map((kind) => ({ value: kind, label: this.i18n.t(`trainings.kind.${kind}`) })),
  );
  protected readonly formals = computed((): SelectOption[] => [
    { value: 'yes', label: this.i18n.t('trainings.formal.yes') },
    { value: 'no', label: this.i18n.t('trainings.formal.no') },
  ]);
  protected readonly outcomes = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('trainings.outcome.open') },
    { value: 'received', label: this.i18n.t('trainings.outcome.received') },
    { value: 'refused', label: this.i18n.t('trainings.outcome.refused') },
  ]);
  /** Attendance is about days that have been. */
  protected readonly lastDay = computed(() => {
    const [end, today] = [this.draft().endsOn, this.today()];
    return end !== '' && end < today ? end : today;
  });

  protected readonly nameOf = (workerId: string): string => this.name(workerId);
  protected readonly active = computed(
    () =>
      new Map(
        this.workers()
          .filter((worker) => worker.active && !worker.erased)
          .map((worker) => [worker.id, worker.displayName]),
      ),
  );

  protected readonly rows = computed(() => {
    const [records, today] = [this.records(), this.today()];
    return records.map((record) => ({
      record,
      what: this.what(record),
      state: this.state(record),
      remarks: trainingRemarks(record, records, today).map((remark) =>
        this.i18n.t(`trainings.remark.${remark.kind}`, {
          names:
            'workerIds' in remark ? remark.workerIds.map((id) => this.name(id)).join(', ') : '',
        }),
      ),
    }));
  });
  protected readonly totals = computed(() =>
    yearHours(this.records(), this.year())
      .map(({ workerId, formal, informal }) => ({
        workerId,
        name: this.name(workerId),
        text: this.i18n.t('trainings.yearHours', {
          hours: this.clock(formal + informal),
          days: this.number((formal + informal) / DAY_MINUTES),
          formal: this.clock(formal),
          informal: this.clock(informal),
        }),
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  );
  protected readonly plan = computed(() => trainingsOf(this.records(), this.year()));
  protected readonly claim = computed(() => {
    const record = this.claimed();
    if (record === null) return null;
    const amount = claimAmount(record);
    const minutes = record.attendance.reduce((sum, line) => sum + line.minutes, 0);
    return {
      record,
      what: this.what(record),
      plan:
        record.planApprovedOn === null
          ? this.i18n.t('trainings.claimNoPlan')
          : this.i18n.t('trainings.claimPlan', { date: this.date(record.planApprovedOn) }),
      total:
        amount === null
          ? this.i18n.t('trainings.claimHours', { hours: this.clock(minutes) })
          : this.i18n.t('trainings.claimAmount', {
              hours: this.clock(minutes),
              rate: this.euro(amount.rate),
              amount: this.euro(amount.euro),
            }),
      proof: this.i18n.t('trainings.claimProof', { proof: record.proof ?? '…' }),
    };
  });

  ngOnInit(): void {
    this.year.set(Number(this.today().slice(0, 4)));
    this.start();
  }

  protected clock(minutes: number): string {
    return hoursLabel(minutes);
  }

  private number(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 }).format(value);
  }

  private euro(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { style: 'currency', currency: 'EUR' }).format(
      value,
    );
  }

  protected span({ startsOn, endsOn }: Pick<Training, 'startsOn' | 'endsOn'>): string {
    return startsOn === endsOn
      ? this.date(startsOn)
      : `${this.date(startsOn)} – ${this.date(endsOn)}`;
  }

  private what(record: Training): string {
    return [
      this.span(record),
      this.i18n.t(`trainings.kind.${record.kind}`),
      ...(record.provider === null ? [] : [record.provider]),
    ].join(' · ');
  }

  private state(record: Training): string {
    if (record.kind === 'other') return this.i18n.t('trainings.state.none');
    if (record.outcome !== null)
      return this.i18n.t(`trainings.state.${record.outcome}`, {
        date: this.date(record.outcomeOn ?? record.endsOn),
      });
    return record.askedOn === null
      ? this.i18n.t('trainings.state.toAsk')
      : this.i18n.t('trainings.state.asked', { date: this.date(record.askedOn) });
  }

  protected attended(line: TrainingAttendance): string {
    return `${this.date(line.date)} · ${this.name(line.workerId)} · ${this.clock(line.minutes)}`;
  }

  protected clear(): void {
    this.draft.set(BLANK);
    this.who.set('');
    this.day.set('');
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  /** Starts a new training from qualifications that end soon. */
  protected begin({ title, people }: TrainingIdea): void {
    this.cancel();
    this.set({ title, plannedPeople: String(people) });
    document.getElementById('training-form')?.scrollIntoView();
  }

  /** Adds one worker's hours of a day to the form; the same worker and day again replaces them. */
  protected attend(): void {
    const [workerId, date] = [this.who(), this.day() || this.draft().startsOn];
    const minutes = Math.round(Number(this.hours()) * 60);
    if (workerId === '' || date === '' || !(minutes >= 15 && minutes <= 720)) {
      this.notice.set({ text: this.i18n.t('trainings.attendNeeds'), error: true });
      return;
    }
    this.set({
      attendance: [
        ...this.draft().attendance.filter(
          (line) => line.workerId !== workerId || line.date !== date,
        ),
        { workerId, date, minutes },
      ].sort((a, b) => a.date.localeCompare(b.date) || a.workerId.localeCompare(b.workerId)),
    });
    this.who.set('');
  }

  protected drop(line: TrainingAttendance): void {
    this.set({ attendance: this.draft().attendance.filter((one) => one !== line) });
  }

  protected edit(record: Stored<Training>): void {
    this.editing.set(record);
    this.draft.set({
      title: record.title,
      provider: record.provider ?? '',
      kind: record.kind,
      formal: record.formal ? 'yes' : 'no',
      startsOn: record.startsOn,
      endsOn: record.endsOn,
      plannedPeople: record.plannedPeople === null ? '' : String(record.plannedPeople),
      planSentOn: record.planSentOn ?? '',
      planApprovedOn: record.planApprovedOn ?? '',
      proof: record.proof ?? '',
      askedOn: record.askedOn ?? '',
      outcome: record.outcome ?? '',
      outcomeOn: record.outcomeOn ?? '',
      attendance: record.attendance,
    });
    document.getElementById('training-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    if (draft.title.trim() === '' || draft.startsOn === '' || draft.endsOn === '') return;
    // A training without a refund keeps none of the refund's facts.
    const refund = draft.kind !== 'other';
    const outcome = refund ? draft.outcome || null : null;
    await this.store({
      title: draft.title,
      provider: draft.provider.trim() || null,
      kind: draft.kind,
      formal: draft.formal === 'yes',
      startsOn: draft.startsOn,
      endsOn: draft.endsOn,
      plannedPeople: draft.plannedPeople === '' ? null : Number(draft.plannedPeople),
      planSentOn: refund ? draft.planSentOn || null : null,
      planApprovedOn: refund ? draft.planApprovedOn || null : null,
      proof: refund ? draft.proof.trim() || null : null,
      askedOn: refund ? draft.askedOn || null : null,
      outcome,
      outcomeOn: outcome === null ? null : draft.outcomeOn || null,
      attendance: draft.attendance,
    });
  }

  protected printClaim(record: Stored<Training>, sheet: HTMLElement): void {
    this.claimed.set(record);
    this.print(sheet);
  }

  protected print(sheet: HTMLElement): void {
    printArea(sheet);
  }
}
