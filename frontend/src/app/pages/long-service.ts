import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { PrintPaper } from '../shared/print-paper';
import { SelectField, TextField } from '../shared/text-field';
import { ContractRegisterPage } from './contract-register-page';
import {
  serviceLines,
  type LongService,
  type ServiceLine,
  type ServiceYear,
} from './long-service-rules';
import { RegisterActions, RegisterHead, type Stored } from './people-register-page';

interface Draft {
  readonly engagementId: string;
  readonly seniorityFrom: string;
}
const BLANK: Draft = { engagementId: '', seniorityFrom: '' };

/**
 * Extra leave and the bonus for long service (BC126, ADR 0241), for administrators, once the
 * company switched it on: who has a right this year, what follows and by when, printed for payroll.
 * The office confirms the day from which the years count, stored encrypted; the extra days go to
 * the leave figures of BC71 with one press, once a year.
 */
@Component({
  selector: 'flie-long-service',
  imports: [PrintPaper, RegisterActions, RegisterHead, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    @media print {
      .row-actions {
        display: none;
      }
    }
  `,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('longService.title')"
        [intro]="i18n.t('longService.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        @if (otherCommittee(); as committee) {
          <p class="notice" role="note" data-other-committee>
            {{ i18n.t('longService.otherCommittee', { committee }) }}
          </p>
        } @else {
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" (click)="move(-1)">
              ← {{ year() - 1 }}
            </button>
            <strong data-year>{{ year() }}</strong>
            <button type="button" class="btn btn-secondary" (click)="move(1)">
              {{ year() + 1 }} →
            </button>
          </div>
          <section class="card">
            <flie-print-paper />
            <article class="paper-doc">
              <h2>{{ i18n.t('longService.list', { year: year() }) }}</h2>
              @if (data()?.committee === null) {
                <p class="small" data-no-committee>{{ i18n.t('longService.noCommittee') }}</p>
              }
              <ul class="rows">
                @for (row of rows(); track row.line.engagementId) {
                  <li class="row" [attr.data-worker]="row.line.workerId">
                    <div class="row-main">
                      <span class="row-title">{{ row.name }}</span>
                      <span data-what>{{ row.what }}</span>
                      <span class="row-meta">{{ row.from }}</span>
                      @if (row.line.noWork) {
                        <span class="notice small" data-ask>{{
                          i18n.t('longService.noWork')
                        }}</span>
                      }
                      @if (row.line.categoryUnknown) {
                        <span class="small" data-category>{{
                          i18n.t('longService.categoryUnknown')
                        }}</span>
                      }
                      @if (row.earlier; as earlier) {
                        <span class="small" data-earlier>{{ earlier }}</span>
                      }
                      @if (row.leave === 'added') {
                        <span class="small" data-added>{{
                          i18n.t('longService.added', { year: year() })
                        }}</span>
                      } @else if (row.leave === 'too-early') {
                        <span class="small" data-too-early>{{
                          i18n.t(
                            row.line.days === 1
                              ? 'longService.tooEarly'
                              : 'longService.tooEarlyMore',
                            { date: date(row.line.reachedOn ?? '') }
                          )
                        }}</span>
                      } @else if (row.leave === 'no-figure') {
                        <span class="small" data-no-figure>{{
                          i18n.t('longService.noFigure', { year: year() })
                        }}</span>
                      }
                    </div>
                    <div class="row-actions">
                      @if (row.line.record === null) {
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [disabled]="busy()"
                          [attr.aria-label]="i18n.t('longService.confirmOne', { name: row.name })"
                          (click)="confirm(row.line)"
                        >
                          {{ i18n.t('longService.confirm') }}
                        </button>
                      } @else if (row.leave === 'to-add') {
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [disabled]="busy()"
                          [attr.aria-label]="i18n.t('longService.addDaysOne', { name: row.name })"
                          (click)="addDays(row.line)"
                        >
                          {{ i18n.t('longService.addDays', { days: row.line.days }) }}
                        </button>
                      }
                    </div>
                  </li>
                } @empty {
                  <li class="muted">{{ i18n.t('longService.empty', { year: year() }) }}</li>
                }
              </ul>
            </article>
          </section>
        }
        <section class="card" aria-labelledby="service-form">
          <h2 id="service-form">{{ i18n.t('longService.form') }}</h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="service-engagement"
              [label]="i18n.t('workerContracts.engagement')"
              [options]="engagementOptions()"
              [required]="true"
              [value]="draft().engagementId"
              (valueChange)="choose($event)"
            />
            <flie-text-field
              fieldId="service-from"
              type="date"
              [label]="i18n.t('longService.from')"
              [hint]="i18n.t('longService.fromHint')"
              min="1950-01-01"
              [max]="today()"
              [required]="true"
              [value]="draft().seniorityFrom"
              (valueChange)="set({ seniorityFrom: $event })"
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
        <section class="card" aria-labelledby="service-confirmed">
          <h2 id="service-confirmed">{{ i18n.t('longService.confirmed') }}</h2>
          <ul class="rows">
            @for (one of confirmed(); track one.record.id) {
              <li class="row" [attr.data-confirmed]="one.record.workerId">
                <div class="row-main">
                  <span class="row-title">{{ one.name }}</span>
                  <span class="row-meta">{{ one.from }}</span>
                </div>
                <flie-register-actions
                  [what]="one.name"
                  [busy]="busy()"
                  (edit)="edit(one.record)"
                  (removed)="remove(one.record)"
                />
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('longService.noneConfirmed') }}</li>
            }
          </ul>
        </section>
        <section class="card" aria-labelledby="service-know">
          <h2 id="service-know">{{ i18n.t('studentWork.know') }}</h2>
          <ul class="small">
            <li>{{ i18n.t('longService.know.leave') }}</li>
            <li>{{ i18n.t('longService.know.bonus') }}</li>
            <li>{{ i18n.t('longService.know.better') }}</li>
          </ul>
        </section>
      }
      <p class="muted small">{{ i18n.t('longService.source') }}</p>
    </div>
  `,
})
export class LongServicePage extends ContractRegisterPage<LongService> implements OnInit {
  protected readonly path = '/long-service';
  protected readonly year = signal(0);
  protected readonly data = signal<ServiceYear | null>(null);
  protected readonly draft = signal<Draft>(BLANK);
  /** Another committee than 124: these agreements do not apply there. */
  protected readonly otherCommittee = computed(() => {
    const committee = this.data()?.committee ?? null;
    return committee === '124' ? null : committee;
  });
  protected readonly rows = computed(() => {
    const data = this.data();
    return data === null
      ? []
      : serviceLines(data, this.today()).map((line) => ({
          line,
          name: this.name(line.workerId),
          what: this.what(line),
          from: this.i18n.t(line.record === null ? 'longService.toConfirm' : 'longService.counts', {
            date: this.date(line.from),
          }),
          earlier:
            line.earlier === null
              ? null
              : this.i18n.t('longService.earlier', { date: this.date(line.earlier) }),
          leave: this.leave(line, data),
        }));
  });
  protected readonly confirmed = computed(() =>
    this.records()
      .map((record) => ({
        record,
        name: this.engagementName(record.engagementId),
        from: this.i18n.t('longService.counts', { date: this.date(record.seniorityFrom) }),
      }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  );

  ngOnInit(): void {
    this.year.set(Number(this.today().slice(0, 4)));
    this.start();
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  /** The engagement's first day is the first guess. */
  protected choose(engagementId: string): void {
    this.set({ engagementId, seniorityFrom: this.engagement(engagementId)?.startsOn ?? '' });
  }

  protected confirm(line: ServiceLine): void {
    this.editing.set(null);
    this.set({ engagementId: line.engagementId, seniorityFrom: line.from });
    document.getElementById('service-from')?.focus();
  }

  protected edit(record: Stored<LongService>): void {
    this.editing.set(record);
    this.draft.set({ engagementId: record.engagementId, seniorityFrom: record.seniorityFrom });
    document.getElementById('service-from')?.focus();
  }

  protected move(years: number): void {
    this.year.update((year) => Math.min(2100, Math.max(2020, year + years)));
    this.data.set(null);
    void this.load();
  }

  protected override async read(): Promise<void> {
    const year = this.year();
    const data = await this.api.get<ServiceYear>(`${this.path}?year=${year}`);
    // Somebody moved to another year in the meantime.
    if (year !== this.year()) return;
    this.enabled.set(data.enabled);
    this.records.set(data.records);
    this.engagements.set(data.engagements.map((one) => ({ ...one, firstDay: null })));
    this.data.set(data);
  }

  protected async save(): Promise<void> {
    const { engagementId, seniorityFrom } = this.draft();
    const engagement = this.engagement(engagementId);
    if (engagement === null || seniorityFrom === '') return;
    await this.store({
      workerId: engagement.workerId,
      engagementId,
      seniorityFrom,
      leaveYears: this.editing()?.leaveYears ?? [],
    });
  }

  protected async addDays({ record, workerId, days }: ServiceLine): Promise<void> {
    const allowance = this.data()?.allowances?.find((one) => one.workerId === workerId);
    if (record === null || allowance === undefined) return;
    await this.run(async () => {
      await this.api.send('POST', `${this.path}/${record.id}/leave`, {
        year: this.year(),
        days,
        version: record.version,
        allowanceVersion: allowance.version,
      });
      return this.i18n.t('officeRecords.saved');
    });
  }

  private what({ years, days, reachedOn, noWork }: ServiceLine): string {
    if (days === 0) return this.i18n.t('longService.maybe', { year: this.year() });
    if (reachedOn === null) return this.i18n.t('longService.stays', { years, days });
    const date = this.date(reachedOn);
    if (years === 15) return this.i18n.t('longService.reach15', { date });
    if (years === 30) return this.i18n.t('longService.reach30', { date });
    if (years === 25)
      return this.i18n.t(noWork ? 'longService.reach25leave' : 'longService.reach25', { date });
    return this.i18n.t(noWork ? 'longService.reach35leave' : 'longService.reach35', { date });
  }

  /** What can happen with the leave figure of the year; null while the company keeps none. */
  private leave(
    { record, workerId, reachedOn, years }: ServiceLine,
    { allowances, year }: ServiceYear,
  ): 'added' | 'to-add' | 'too-early' | 'no-figure' | null {
    if (record === null || allowances === null) return null;
    if (record.leaveYears.includes(year)) return 'added';
    // The new day may only be taken from the day itself; 35 years give no new day.
    if (reachedOn !== null && reachedOn > this.today() && years !== 35) return 'too-early';
    return allowances.some((one) => one.workerId === workerId) ? 'to-add' : 'no-figure';
  }
}
