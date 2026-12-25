import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { ContractRegisterPage } from './contract-register-page';
import { RegisterActions, RegisterHead, type Stored } from './people-register-page';
import {
  contractNote,
  minutesOver,
  type StudentContract,
  type StudentQuarter,
} from './student-rules';

interface Draft {
  readonly engagementId: string;
  readonly contractSignedOn: string;
  /** What was typed per quarter; an empty text is not declared. */
  readonly hours: Readonly<Record<string, string>>;
  readonly chairLetterOn: string;
  readonly riskTalkOn: string;
}
const BLANK: Draft = {
  engagementId: '',
  contractSignedOn: '',
  hours: {},
  chairLetterOn: '',
  riskTalkOn: '',
};
const QUARTERS = [1, 2, 3, 4] as const;

/**
 * Student contracts (BC90, ADR 0155), for administrators, once the company switched it on: the
 * contract's day, the hours declared per quarter and two days for Saturday work, all stored
 * encrypted. It counts this company's hours only and asks for no birth date, school or
 * certificate.
 */
@Component({
  selector: 'flie-student-contracts',
  imports: [RegisterActions, RegisterHead, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('studentWork.title')"
        [intro]="i18n.t('studentWork.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        <section class="card">
          <flie-select-field
            fieldId="student-year"
            [label]="i18n.t('studentWork.year')"
            [options]="years()"
            [value]="year()"
            (valueChange)="year.set($event); readHours()"
          />
        </section>
        <section class="card" aria-labelledby="student-form">
          <h2 id="student-form">
            {{ i18n.t(editing() === null ? 'studentWork.add' : 'studentWork.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="student-engagement"
              [label]="i18n.t('workerContracts.engagement')"
              [hint]="i18n.t('workerContracts.ownOnly')"
              [options]="engagementOptions()"
              [required]="true"
              [value]="draft().engagementId"
              (valueChange)="set({ engagementId: $event })"
            />
            <flie-text-field
              fieldId="student-signed"
              type="date"
              [label]="i18n.t('studentWork.signedOn')"
              [max]="today()"
              [value]="draft().contractSignedOn"
              (valueChange)="set({ contractSignedOn: $event })"
            />
            <fieldset class="chooser">
              <legend>{{ i18n.t('studentWork.declared', { year: year() }) }}</legend>
              @for (number of numbers; track number) {
                <flie-text-field
                  [fieldId]="'student-hours-' + number"
                  type="number"
                  min="1"
                  max="650"
                  step="1"
                  [label]="i18n.t('studentWork.quarterHours', { number })"
                  [value]="draft().hours[year() + '-Q' + number] ?? ''"
                  (valueChange)="type(year() + '-Q' + number, $event)"
                />
              }
            </fieldset>
            <flie-text-field
              fieldId="student-letter"
              type="date"
              [label]="i18n.t('studentWork.letterOn')"
              [hint]="i18n.t('studentWork.saturdayOnly')"
              [max]="today()"
              [value]="draft().chairLetterOn"
              (valueChange)="set({ chairLetterOn: $event })"
            />
            <flie-text-field
              fieldId="student-risk"
              type="date"
              [label]="i18n.t('studentWork.riskOn')"
              [hint]="i18n.t('studentWork.saturdayOnly')"
              [max]="today()"
              [value]="draft().riskTalkOn"
              (valueChange)="set({ riskTalkOn: $event })"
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
        <section class="card" aria-labelledby="student-list">
          <h2 id="student-list">{{ i18n.t('studentWork.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.record.id) {
              <li class="row" [attr.data-worker]="row.record.workerId">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.signed }}</span>
                  @if (row.note; as note) {
                    <span class="notice small" data-contract-note>{{ note }}</span>
                  }
                  @for (line of row.lines; track line.quarter) {
                    <span
                      class="small"
                      [class.notice]="line.over"
                      [attr.data-quarter]="line.quarter"
                      [attr.data-over]="line.over"
                      >{{ line.text }}</span
                    >
                  } @empty {
                    <span class="small">{{ i18n.t('studentWork.noHours', { year: year() }) }}</span>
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
              <li class="muted">{{ i18n.t('studentWork.empty') }}</li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('studentWork.counted') }}</p>
        </section>
        <section class="card" aria-labelledby="student-know">
          <h2 id="student-know">{{ i18n.t('studentWork.know') }}</h2>
          <ul class="small">
            <li>{{ i18n.t('studentWork.know.year') }}</li>
            <li>{{ i18n.t('studentWork.know.saturday') }}</li>
            <li>{{ i18n.t('studentWork.know.person') }}</li>
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('studentWork.source') }}</p>
    </div>
  `,
})
export class StudentContractsPage extends ContractRegisterPage<StudentContract> implements OnInit {
  protected readonly path = '/student-contracts';
  protected readonly numbers = QUARTERS;
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly year = signal('');
  /** The counted hours per record, for the year shown. */
  private readonly counted = signal<ReadonlyMap<string, readonly StudentQuarter[]>>(new Map());
  /** Counts the reads, so an answer for an earlier choice is dropped. */
  private reads = 0;

  protected readonly years = computed((): SelectOption[] => {
    const now = Number(this.today().slice(0, 4));
    const declared = this.records().flatMap((record) =>
      record.declared.map(({ quarter }) => Number(quarter.slice(0, 4))),
    );
    return [...new Set([now - 1, now, now + 1, ...declared])]
      .sort((a, b) => a - b)
      .map((one) => ({ value: String(one), label: String(one) }));
  });
  protected readonly rows = computed(() =>
    this.records()
      .map((record) => {
        const engagement = this.engagement(record.engagementId);
        const note =
          engagement === null
            ? null
            : contractNote(record.contractSignedOn, engagement.firstDay ?? engagement.startsOn);
        const counted = this.counted().get(record.id);
        return {
          record,
          name: this.engagementName(record.engagementId),
          signed:
            record.contractSignedOn === null
              ? this.i18n.t('studentWork.notSigned')
              : this.i18n.t('studentWork.signed', { date: this.date(record.contractSignedOn) }),
          note: note === null ? null : this.i18n.t(`studentWork.note.${note}`),
          lines: record.declared
            .filter(({ quarter }) => quarter.startsWith(`${this.year()}-`))
            .map((line) =>
              this.line(
                line,
                counted?.find((one) => one.quarter === line.quarter),
              ),
            ),
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name)),
  );

  ngOnInit(): void {
    this.year.set(this.today().slice(0, 4));
    this.start();
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected type(quarter: string, hours: string): void {
    this.set({ hours: { ...this.draft().hours, [quarter]: hours } });
  }

  protected edit(record: Stored<StudentContract>): void {
    this.editing.set(record);
    this.draft.set({
      engagementId: record.engagementId,
      contractSignedOn: record.contractSignedOn ?? '',
      hours: Object.fromEntries(
        record.declared.map(({ quarter, hours }) => [quarter, String(hours)]),
      ),
      chairLetterOn: record.chairLetterOn ?? '',
      riskTalkOn: record.riskTalkOn ?? '',
    });
    document.getElementById('student-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    const engagement = this.engagement(draft.engagementId);
    if (engagement === null) return;
    await this.store({
      workerId: engagement.workerId,
      engagementId: engagement.id,
      contractSignedOn: draft.contractSignedOn || null,
      declared: Object.entries(draft.hours)
        .filter(([, hours]) => hours !== '')
        .map(([quarter, hours]) => ({ quarter, hours: Number(hours) }))
        .sort((a, b) => a.quarter.localeCompare(b.quarter)),
      chairLetterOn: draft.chairLetterOn || null,
      riskTalkOn: draft.riskTalkOn || null,
    });
  }

  protected override async read(): Promise<void> {
    await super.read();
    await this.readHours();
  }

  /** Counts the declared quarters of the year shown, one student after another. */
  protected async readHours(): Promise<void> {
    const read = ++this.reads;
    const year = this.year();
    this.counted.set(new Map());
    for (const { id, declared } of this.records()) {
      if (!declared.some(({ quarter }) => quarter.startsWith(`${year}-`))) continue;
      try {
        const { quarters } = await this.api.get<{ quarters: StudentQuarter[] }>(
          `${this.path}/${id}/hours?year=${year}`,
        );
        if (read !== this.reads) return;
        this.counted.update((counted) => new Map([...counted, [id, quarters]]));
      } catch (error: unknown) {
        if (read === this.reads) this.fail(error);
        return;
      }
    }
  }

  private line(
    declared: { readonly quarter: string; readonly hours: number },
    counted: StudentQuarter | undefined,
  ): { readonly quarter: string; readonly over: boolean; readonly text: string } {
    const { quarter } = declared;
    const params = { number: quarter.slice(6), declared: this.hours(declared.hours * 60) };
    if (counted === undefined)
      return { quarter, over: false, text: this.i18n.t('studentWork.lineDeclared', params) };
    const over = minutesOver(counted);
    return {
      quarter,
      over: over > 0,
      text: this.i18n.t(over > 0 ? 'studentWork.lineOver' : 'studentWork.line', {
        ...params,
        approved: this.hours(counted.approvedMinutes),
        planned: this.hours(counted.plannedMinutes),
        over: this.hours(over),
      }),
    };
  }

  /** Hours with at most two decimals; never 0 for a few minutes too many. */
  private hours(minutes: number): string {
    const hours = minutes > 0 ? Math.max(0.01, minutes / 60) : 0;
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 2 }).format(hours);
  }
}
