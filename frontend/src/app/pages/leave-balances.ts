import { ChangeDetectionStrategy, Component, computed, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { CalendarList, DayOff } from '../shared/calendar';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { yearEndNear } from '../shared/holiday-days';
import { leaveCount, leavesOn, type LeaveAllowance, type LeaveYear } from './leave-rules';
import { RegisterActions, RegisterHead, RegisterPage, type Stored } from './people-register-page';

interface Draft {
  readonly workerId: string;
  readonly days: string;
  readonly correction: string;
}

const BLANK: Draft = { workerId: '', days: '', correction: '0' };

/** Half days from a typed number of days, or null when it is no whole or half number. */
function halves(text: string): number | null {
  const twice = Number(text.replace(',', '.')) * 2;
  return text.trim() !== '' && Number.isInteger(twice) ? twice : null;
}

/**
 * Who has holiday days left in a year (BC71, ADR 0142), for administrators, once the company
 * switched it on. The office types the days; the browser takes off approved holiday and the
 * building holiday. No entitlement, no reason for an absence, and no balance is stored.
 */
@Component({
  selector: 'flie-leave-balances',
  imports: [RegisterActions, RegisterHead, RouterLink, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('leaveDays.title')"
        [intro]="i18n.t('leaveDays.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
      />
      @if (enabled()) {
        <div class="row-actions">
          <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="move(-1)">
            ← {{ year() - 1 }}
          </button>
          <strong data-year>{{ year() }}</strong>
          <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="move(1)">
            {{ year() + 1 }} →
          </button>
        </div>
        @if (yearEnd()) {
          <p class="notice" role="note">{{ i18n.t('leaveDays.yearEnd', { year: year() }) }}</p>
        }
        <section class="card" aria-labelledby="leave-form">
          <h2 id="leave-form">{{ i18n.t('leaveDays.add', { year: year() }) }}</h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="leave-worker"
              [label]="i18n.t('wageCategories.worker')"
              [options]="people()"
              [required]="true"
              [value]="draft().workerId"
              (valueChange)="choose($event)"
            />
            <flie-text-field
              fieldId="leave-days"
              type="number"
              min="0"
              max="60"
              step="0.5"
              [label]="i18n.t('leaveDays.days')"
              [hint]="i18n.t('leaveDays.daysHint')"
              [required]="true"
              [value]="draft().days"
              (valueChange)="set({ days: $event })"
            />
            <flie-text-field
              fieldId="leave-correction"
              type="number"
              min="-60"
              max="60"
              step="0.5"
              [label]="i18n.t('leaveDays.correction')"
              [hint]="i18n.t('leaveDays.correctionHint')"
              [value]="draft().correction"
              (valueChange)="set({ correction: $event })"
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
        <section class="card" aria-labelledby="leave-list">
          <h2 id="leave-list">{{ i18n.t('leaveDays.list', { year: year() }) }}</h2>
          <ul class="rows">
            @for (row of rows(); track row.workerId) {
              <li class="row" [attr.data-worker]="row.workerId">
                <div class="row-main">
                  <span class="row-title">{{ row.name }}</span>
                  <strong data-left>{{ row.left }}</strong>
                  <span class="row-meta">{{ row.how }}</span>
                  @if (row.leaves; as leaves) {
                    <span class="small" data-leaves>{{ leaves }}</span>
                  }
                </div>
                @if (row.record; as record) {
                  <flie-register-actions
                    [what]="row.name"
                    [busy]="busy()"
                    (edit)="edit(record)"
                    (removed)="remove(record)"
                  />
                }
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('leaveDays.empty') }}</li>
            }
          </ul>
        </section>
        <p class="small">
          {{ i18n.t('leaveDays.how') }}
          <a routerLink="/plan/calendar">{{ i18n.t('plan.calendarLink') }}</a>
        </p>
        <p class="small">
          <a routerLink="/plan/closure-days">{{ i18n.t('closureDays.title') }}</a>
        </p>
      }
      <p class="muted small">{{ i18n.t('leaveDays.source') }}</p>
    </div>
  `,
})
export class LeaveBalances extends RegisterPage<LeaveAllowance> implements OnInit {
  protected readonly path = '/leave-allowances';
  protected readonly year = signal(0);
  private readonly data = signal<LeaveYear | null>(null);
  private readonly daysOff = signal<readonly DayOff[]>([]);
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly yearEnd = computed(
    () => String(this.year()) === this.today().slice(0, 4) && yearEndNear(this.today()),
  );
  /** The company's own workers of the year, and whoever has days typed. */
  private readonly ids = computed(() => {
    const data = this.data();
    return data === null
      ? []
      : [
          ...new Set([...data.engagements, ...data.allowances].map(({ workerId }) => workerId)),
        ].sort((a, b) => this.name(a).localeCompare(this.name(b)));
  });
  protected readonly people = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...this.ids().map((id) => ({ value: id, label: this.name(id) })),
  ]);
  protected readonly rows = computed(() => {
    const data = this.data();
    if (data === null) return [];
    return this.ids().map((workerId) => {
      const { approved, closure, left } = leaveCount(workerId, data, this.daysOff());
      const record = data.allowances.find((one) => one.workerId === workerId) ?? null;
      const leaves = leavesOn(workerId, data);
      const parts = { approved: this.days(approved), closure: this.days(closure) };
      return {
        workerId,
        name: this.name(workerId),
        record,
        left:
          left === null
            ? this.i18n.t('leaveDays.none')
            : this.i18n.t(left < 0 ? 'leaveDays.over' : 'leaveDays.left', {
                days: this.days(Math.abs(left)),
              }),
        how:
          record === null
            ? this.i18n.t('leaveDays.taken', parts)
            : this.i18n.t('leaveDays.sum', {
                ...parts,
                days: this.days(record.halfDays),
                correction: this.days(record.correctionHalfDays),
              }),
        leaves:
          leaves === null
            ? null
            : this.i18n.t('leaveDays.leaves', { date: this.i18n.formatLocalDate(leaves) }),
      };
    });
  });

  ngOnInit(): void {
    this.year.set(Number(this.today().slice(0, 4)));
    this.start();
  }

  private days(halfDays: number): string {
    return new Intl.NumberFormat(this.i18n.locale()).format(halfDays / 2);
  }

  protected clear(): void {
    this.draft.set(BLANK);
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }

  protected move(years: number): void {
    this.year.update((year) => Math.min(2100, Math.max(2020, year + years)));
    this.cancel();
    void this.load();
  }

  protected override async read(): Promise<void> {
    const year = this.year();
    const data = await this.api.get<LeaveYear>(`${this.path}?year=${year}`);
    // Nothing further is read for a company that does not use it.
    const calendar = data.enabled
      ? await this.api.get<CalendarList>(`/calendar?from=${year}-01-01&to=${year}-12-31`)
      : { entries: [] };
    // Somebody moved to another year in the meantime.
    if (year !== this.year()) return;
    this.enabled.set(data.enabled);
    this.data.set(data);
    this.daysOff.set(calendar.entries);
  }

  /** Choosing somebody with days typed opens that record, since a year has one. */
  protected choose(workerId: string): void {
    const record = this.data()?.allowances.find((one) => one.workerId === workerId);
    if (record === undefined) {
      this.editing.set(null);
      this.set({ workerId });
    } else this.edit(record);
  }

  protected edit(record: Stored<LeaveAllowance>): void {
    this.editing.set(record);
    this.draft.set({
      workerId: record.workerId,
      days: String(record.halfDays / 2),
      correction: String(record.correctionHalfDays / 2),
    });
    document.getElementById('leave-form')?.scrollIntoView();
  }

  protected async save(): Promise<void> {
    const { workerId, days, correction } = this.draft();
    const [halfDays, correctionHalfDays] = [halves(days), halves(correction || '0')];
    // The browser asks for whole or half days before it submits.
    if (workerId === '' || halfDays === null || correctionHalfDays === null) return;
    await this.store({ workerId, year: this.year(), halfDays, correctionHalfDays });
  }
}
