import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { ApiError } from '../api/api';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { shiftDays } from '../shared/today';
import { quarterOf, shiftQuarter } from './contract-quarters';
import { ContractRegisterPage } from './contract-register-page';
import { agreementNote, SECTOR_AGREEMENT, type FlexiJob, type Pensioner } from './flexi-job-rules';
import { RegisterActions, RegisterHead, type Stored } from './people-register-page';
import { PrintButton } from './print-button';

interface Draft {
  readonly engagementId: string;
  readonly agreementSignedOn: string;
  readonly checkedQuarters: readonly string[];
  readonly pensioner: Pensioner;
}
const BLANK: Draft = {
  engagementId: '',
  agreementSignedOn: '',
  checkedQuarters: [],
  pensioner: 'unknown',
};

interface TimeRecord {
  readonly sessions: readonly {
    readonly date: string;
    readonly startedAt: string;
    readonly endedAt: string | null;
    readonly breakMs: number;
    readonly corrected: boolean;
  }[];
  readonly notApproved: number;
}

/**
 * Flexi-jobs (BC89, ADR 0154), for administrators, once the company switched it on: the framework
 * agreement's day, the quarters checked with the payroll office and whether somebody is a
 * pensioner, all stored encrypted; and the approved starts and stops on paper. The page never
 * says that Flie's record is the system the Act asks for.
 */
@Component({
  selector: 'flie-flexi-jobs',
  imports: [PrintButton, RegisterActions, RegisterHead, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('flexiJobs.title')"
        [intro]="i18n.t('flexiJobs.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        <section class="card" aria-labelledby="flexi-form">
          <h2 id="flexi-form">
            {{ i18n.t(editing() === null ? 'flexiJobs.add' : 'flexiJobs.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="flexi-engagement"
              [label]="i18n.t('workerContracts.engagement')"
              [hint]="i18n.t('workerContracts.ownOnly')"
              [options]="engagementOptions()"
              [required]="true"
              [value]="draft().engagementId"
              (valueChange)="set({ engagementId: $event })"
            />
            <flie-text-field
              fieldId="flexi-signed"
              type="date"
              [label]="i18n.t('flexiJobs.signedOn')"
              [max]="today()"
              [value]="draft().agreementSignedOn"
              (valueChange)="set({ agreementSignedOn: $event })"
            />
            <fieldset class="chooser">
              <legend>{{ i18n.t('flexiJobs.quarters') }}</legend>
              @for (quarter of quarters(); track quarter) {
                <label class="choice">
                  <input
                    type="checkbox"
                    [checked]="draft().checkedQuarters.includes(quarter)"
                    (change)="toggle(quarter)"
                  />
                  <span>{{ quarterName(quarter) }}</span>
                </label>
              }
            </fieldset>
            <flie-select-field
              fieldId="flexi-pensioner"
              [label]="i18n.t('flexiJobs.pensioner')"
              [options]="pensioners()"
              [value]="draft().pensioner"
              (valueChange)="set({ pensioner: $any($event) })"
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
        <section class="card" aria-labelledby="flexi-list">
          <h2 id="flexi-list">{{ i18n.t('flexiJobs.list') }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.record.id) {
              <li class="row" [attr.data-worker]="row.record.workerId">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <span class="row-meta">{{ row.signed }}</span>
                  <span class="small">{{ row.checked }}</span>
                  <span class="small">{{ row.pensioner }}</span>
                  @for (note of row.notes; track note.code) {
                    <span class="notice small" [attr.data-note]="note.code">{{ note.text }}</span>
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
              <li class="muted">{{ i18n.t('flexiJobs.empty') }}</li>
            }
          </ul>
        </section>
        @if (records().length > 0) {
          <section class="card" aria-labelledby="flexi-times">
            <h2 id="flexi-times">{{ i18n.t('flexiJobs.times') }}</h2>
            <p class="small">{{ i18n.t('flexiJobs.timesIntro') }}</p>
            <form class="form" (submit)="$event.preventDefault(); readTimes()">
              <flie-select-field
                fieldId="flexi-times-job"
                [label]="i18n.t('workerContracts.engagement')"
                [options]="jobOptions()"
                [required]="true"
                [value]="timesOf()"
                (valueChange)="timesOf.set($event); times.set(null)"
              />
              <flie-text-field
                fieldId="flexi-times-from"
                type="date"
                [label]="i18n.t('flexiJobs.from')"
                [required]="true"
                [value]="from()"
                (valueChange)="from.set($event); times.set(null)"
              />
              <flie-text-field
                fieldId="flexi-times-to"
                type="date"
                [label]="i18n.t('flexiJobs.to')"
                [hint]="i18n.t('flexiJobs.toHint')"
                [required]="true"
                [min]="from()"
                [value]="to()"
                (valueChange)="to.set($event); times.set(null)"
              />
              <button type="submit" class="btn btn-secondary">
                {{ i18n.t('flexiJobs.show') }}
              </button>
            </form>
            @if (timesError(); as error) {
              <p class="notice notice-error" role="alert">{{ error }}</p>
            }
            @if (times(); as read) {
              <p role="status" class="small" data-left-out>
                {{ i18n.t('flexiJobs.notApproved', { count: read.notApproved }) }}
              </p>
              <flie-print-button [sheet]="sheet" />
              <article class="print-sheet" #sheet tabindex="0" aria-labelledby="flexi-sheet">
                <h3 id="flexi-sheet">{{ i18n.t('flexiJobs.sheet') }}</h3>
                <p>{{ company.name() }}<br />{{ timesName() }}<br />{{ timesPeriod() }}</p>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{{ i18n.t('flexiJobs.day') }}</th>
                      <th scope="col">{{ i18n.t('flexiJobs.start') }}</th>
                      <th scope="col">{{ i18n.t('flexiJobs.stop') }}</th>
                      <th scope="col">{{ i18n.t('flexiJobs.break') }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (line of lines(); track line.key) {
                      <tr>
                        <td>{{ line.day }}</td>
                        <td>{{ line.start }}</td>
                        <td>{{ line.stop }}</td>
                        <td>{{ line.pause }}</td>
                      </tr>
                    } @empty {
                      <tr>
                        <td colspan="4">{{ i18n.t('flexiJobs.noTimes') }}</td>
                      </tr>
                    }
                  </tbody>
                </table>
                @if (anyCorrected()) {
                  <p class="small">{{ i18n.t('flexiJobs.corrected') }}</p>
                }
                <p class="small">{{ i18n.t('flexiJobs.sheetNote') }}</p>
              </article>
            }
          </section>
        }
        <section class="card" aria-labelledby="flexi-know">
          <h2 id="flexi-know">{{ i18n.t('flexiJobs.know') }}</h2>
          <ul class="small">
            <li data-sector>
              {{ i18n.t(sectorEnded() ? 'flexiJobs.ended' : 'flexiJobs.sector') }}
            </li>
            <li>{{ i18n.t('flexiJobs.know.record') }}</li>
            @if (!sectorEnded()) {
              <li>{{ i18n.t('flexiJobs.know.sector') }}</li>
            }
            <li>{{ i18n.t('flexiJobs.know.person') }}</li>
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('flexiJobs.source') }}</p>
    </div>
  `,
})
export class FlexiJobsPage extends ContractRegisterPage<FlexiJob> implements OnInit {
  protected readonly path = '/flexi-jobs';
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly timesOf = signal('');
  protected readonly from = signal('');
  protected readonly to = signal('');
  protected readonly times = signal<TimeRecord | null>(null);
  protected readonly timesError = signal<string | null>(null);

  protected readonly pensioners = computed((): SelectOption[] =>
    (['unknown', 'yes', 'no'] as const).map((value) => ({
      value,
      label: this.i18n.t(`flexiJobs.pensioner.${value}`),
    })),
  );
  /** Last quarter to the next, and every quarter that is ticked already. */
  protected readonly quarters = computed(() => {
    const now = quarterOf(this.today());
    return [
      ...new Set([
        ...(this.editing()?.checkedQuarters ?? []),
        ...[-1, 0, 1].map((steps) => shiftQuarter(now, steps)),
      ]),
    ].sort();
  });
  protected readonly rows = computed(() => {
    const now = quarterOf(this.today());
    return this.records()
      .map((record) => {
        const engagement = this.engagement(record.engagementId);
        const agreement = agreementNote(record.agreementSignedOn, engagement?.firstDay ?? null);
        const running = (engagement?.endsOn ?? this.today()) >= this.today();
        return {
          record,
          name: this.engagementName(record.engagementId),
          signed:
            record.agreementSignedOn === null
              ? this.i18n.t('flexiJobs.notSigned')
              : this.i18n.t('flexiJobs.signed', { date: this.date(record.agreementSignedOn) }),
          checked: this.i18n.t('flexiJobs.checked', {
            quarters: record.checkedQuarters.map((one) => this.quarterName(one)).join(', ') || '–',
          }),
          pensioner: this.i18n.t('flexiJobs.pensionerIs', {
            answer: this.i18n.t(`flexiJobs.pensioner.${record.pensioner}`),
          }),
          notes: [
            ...(agreement === null ? [] : [agreement]),
            ...(running && !record.checkedQuarters.includes(now)
              ? (['quarter-unchecked'] as const)
              : []),
          ].map((code) => ({ code, text: this.i18n.t(`flexiJobs.note.${code}`) })),
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  });
  protected readonly jobOptions = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('workerContracts.choose') },
    ...this.rows().map(({ record, name }) => ({ value: record.id, label: name })),
  ]);
  protected readonly timesName = computed(
    () => this.rows().find(({ record }) => record.id === this.timesOf())?.name ?? '',
  );
  protected readonly timesPeriod = computed(() =>
    this.i18n.t('flexiJobs.period', { from: this.date(this.from()), to: this.date(this.to()) }),
  );
  protected readonly lines = computed(() =>
    (this.times()?.sessions ?? []).map((session) => ({
      key: session.startedAt,
      day: this.date(session.date),
      start: `${this.clock(session.startedAt)}${session.corrected ? ' *' : ''}`,
      stop: session.endedAt === null ? '–' : this.clock(session.endedAt),
      pause: this.i18n.t('flexiJobs.minutes', { count: Math.round(session.breakMs / 60_000) }),
    })),
  );
  protected readonly anyCorrected = computed(
    () => this.times()?.sessions.some((session) => session.corrected) ?? false,
  );
  protected readonly sectorEnded = computed(() => this.today() > SECTOR_AGREEMENT.until);

  ngOnInit(): void {
    const today = this.today();
    this.from.set(`${today.slice(0, 7)}-01`);
    this.to.set(today);
    this.start();
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected toggle(quarter: string): void {
    const ticked = this.draft().checkedQuarters;
    this.set({
      checkedQuarters: ticked.includes(quarter)
        ? ticked.filter((one) => one !== quarter)
        : [...ticked, quarter].sort(),
    });
  }

  protected quarterName(quarter: string): string {
    return this.i18n.t('workerContracts.quarter', {
      number: quarter.slice(6),
      year: quarter.slice(0, 4),
    });
  }

  protected edit(record: Stored<FlexiJob>): void {
    this.editing.set(record);
    this.draft.set({
      engagementId: record.engagementId,
      agreementSignedOn: record.agreementSignedOn ?? '',
      checkedQuarters: record.checkedQuarters,
      pensioner: record.pensioner,
    });
    document.getElementById('flexi-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    const engagement = this.engagement(draft.engagementId);
    if (engagement === null) return;
    await this.store({
      workerId: engagement.workerId,
      engagementId: engagement.id,
      agreementSignedOn: draft.agreementSignedOn || null,
      checkedQuarters: draft.checkedQuarters,
      pensioner: draft.pensioner,
    });
  }

  protected async readTimes(): Promise<void> {
    const [id, from, to] = [this.timesOf(), this.from(), this.to()];
    if (id === '' || from === '' || to === '') return;
    this.times.set(null);
    if (to < from || to > shiftDays(from, 91)) {
      this.timesError.set(this.i18n.t('flexiJobs.tooLong'));
      return;
    }
    this.timesError.set(null);
    try {
      const read = await this.api.get<TimeRecord>(
        `/flexi-jobs/${id}/records?from=${from}&to=${to}`,
      );
      // The form may ask for something else by now.
      if (id === this.timesOf() && from === this.from() && to === this.to()) this.times.set(read);
    } catch (error: unknown) {
      this.timesError.set(
        this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      );
    }
  }

  private clock(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }
}
