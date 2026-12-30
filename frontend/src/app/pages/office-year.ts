import { ChangeDetectionStrategy, Component, computed, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OfficeService } from './office-service';
import {
  OFFICE_LINES,
  PAPER_DAYS,
  taskDay,
  tasksDueEarly,
  tasksOf,
  type OfficeLine,
  type OfficeLineDay,
  type OfficeTask,
  type OfficeTick,
} from './office-rules';
import { OfficeYearDays } from './office-year-days';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage, type Register } from './register-page';
import { shiftDays } from '../shared/today';

interface YearLine {
  readonly key: string;
  readonly name: string;
  readonly note: string;
  readonly link: string | null;
  readonly line: OfficeLine | null;
  readonly task: OfficeTask | null;
  /** The day the company chose for a line of Flie's. */
  readonly day: OfficeLineDay | null;
  readonly tick: OfficeTick | null;
  readonly late: boolean;
}
/** Where Flie helps with one of its own lines. */
const LINKS: Readonly<Partial<Record<OfficeLine, string>>> = { 'replacement-days': '/calendar' };

/**
 * The office year (BC67, ADR 0137), for administrators: what a construction company does once a
 * year, four lines from Flie and the company's own, each ticked with a day and where the proof is
 * kept. Flie gives its own lines no day, since it does not know which of them the company owes; the
 * company may choose one, and is then reminded as of its own lines.
 */
@Component({
  selector: 'flie-office-year',
  imports: [OfficeService, RouterLink, OfficeYearDays, RegisterForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('officeYear.title') }}</h1>
        <p class="muted">{{ i18n.t('officeYear.hint') }}</p>
        <p>
          <a routerLink="/company-papers">{{ i18n.t('companyPapers.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled()) {
        <section class="card" aria-labelledby="year-list">
          <h2 id="year-list">{{ i18n.t('officeYear.list', { year: year() }) }}</h2>
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" (click)="go(-1)">
              {{ i18n.t('officeYear.before', { year: year() - 1 }) }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="go(1)">
              {{ i18n.t('officeYear.after', { year: year() + 1 }) }}
            </button>
          </div>
          @if (early(); as count) {
            <p class="notice" role="note" data-early>
              {{
                i18n.t(count === 1 ? 'officeYear.early.one' : 'officeYear.early', {
                  count,
                  year: year() + 1,
                })
              }}
            </p>
          }
          <flie-office-service [year]="year()" />
          <ul class="rows">
            @for (line of lines(); track line.key) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ line.name }}
                    @if (line.tick; as tick) {
                      <span class="badge" data-status="active">{{
                        i18n.t(
                          tick.outcome === 'done' ? 'officeYear.done' : 'officeYear.not-needed'
                        )
                      }}</span>
                    } @else if (line.late) {
                      <span class="badge" data-status="pending">{{
                        i18n.t('officeYear.open')
                      }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ line.note }}</span>
                  @if (line.link !== null) {
                    <a class="small" [routerLink]="line.link">{{ i18n.t('officeYear.where') }}</a>
                  }
                  @if (line.tick; as tick) {
                    <span class="row-meta">{{ ticked(tick) }}</span>
                  }
                  @if (ticking() === line.key) {
                    <flie-register-form
                      prefix="tick"
                      [fields]="tickFields()"
                      [value]="tickValue()"
                      [busy]="busy()"
                      [cancellable]="true"
                      (saved)="tick(line, $event)"
                      (cancelled)="ticking.set(null)"
                    />
                  }
                  @if (dating() !== null && dating() === line.line) {
                    <flie-register-form
                      prefix="day"
                      [fields]="dayFields()"
                      [value]="dayValue()"
                      [busy]="busy()"
                      [cancellable]="true"
                      (saved)="saveDay(line, $event)"
                      (cancelled)="dating.set(null)"
                    />
                  }
                </div>
                <div class="row-actions">
                  @if (line.tick; as tick) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('officeYear.untickOne', { name: line.name })"
                      (click)="remove(tick, ticked(tick))"
                    >
                      {{ i18n.t('officeYear.untick') }}
                    </button>
                  } @else {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-expanded]="ticking() === line.key"
                      [attr.aria-label]="i18n.t('officeYear.tickOne', { name: line.name })"
                      (click)="ticking.set(ticking() === line.key ? null : line.key)"
                    >
                      {{ i18n.t('officeYear.tick') }}
                    </button>
                  }
                  @if (line.line; as own) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-expanded]="dating() === own"
                      [attr.aria-label]="i18n.t('officeYear.dayOf', { name: line.name })"
                      (click)="dating.set(dating() === own ? null : own)"
                    >
                      {{ i18n.t('officeYear.day') }}
                    </button>
                  }
                  @if (line.day; as day) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('officeYear.removeDayOf', { name: line.name })"
                      (click)="remove(day, line.name + ': ' + dayShown(day), '/office-line-days')"
                    >
                      {{ i18n.t('officeYear.removeDay') }}
                    </button>
                  }
                  @if (line.task; as task) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.changeOne', { name: line.name })"
                      (click)="changeTask(task)"
                    >
                      {{ i18n.t('office.change') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('office.removeOne', { name: line.name })"
                      (click)="remove(task, line.name, '/office-tasks')"
                    >
                      {{ i18n.t('office.remove') }}
                    </button>
                  }
                </div>
              </li>
            }
          </ul>
          <p class="small muted">{{ i18n.t('officeYear.source') }}</p>
        </section>
        <flie-office-year-days [year]="year()" [today]="today()" />
        <section class="card" aria-labelledby="year-own">
          <h2 id="year-own">
            {{ i18n.t(task() === null ? 'officeYear.add' : 'officeYear.changing') }}
          </h2>
          <flie-register-form
            prefix="task"
            [fields]="taskFields()"
            [value]="taskValue()"
            [busy]="busy()"
            [cancellable]="task() !== null"
            (saved)="saveTask($event)"
            (cancelled)="task.set(null)"
          />
        </section>
      }
    </div>
  `,
})
export class OfficeYear extends RegisterPage<OfficeTick> {
  protected readonly path = '/office-ticks';
  protected readonly year = linkedSignal(() => Number(this.today().slice(0, 4)));
  private readonly tasks = signal<readonly OfficeTask[]>([]);
  private readonly days = signal<readonly OfficeLineDay[]>([]);
  /** The line of Flie's whose day is being chosen. */
  protected readonly dating = signal<OfficeLine | null>(null);
  protected readonly dayValue = computed(
    (): FieldValues =>
      (this.days().find(({ line }) => line === this.dating()) as unknown as
        FieldValues | undefined) ?? { firstYear: this.year() },
  );
  /** The key of the line whose tick is being filled in. */
  protected readonly ticking = signal<string | null>(null);
  protected readonly tickValue = computed((): FieldValues => ({ doneOn: this.today() }));
  /** The company's own line being changed. */
  protected readonly task = signal<OfficeTask | null>(null);
  protected readonly taskValue = computed(
    (): FieldValues => (this.task() as unknown as FieldValues | null) ?? { firstYear: this.year() },
  );
  protected readonly tickFields = computed((): FormField[] => [
    {
      name: 'outcome',
      label: 'officeYear.outcome',
      type: 'select',
      required: true,
      options: [
        { value: 'done', label: this.i18n.t('officeYear.done') },
        { value: 'not-needed', label: this.i18n.t('officeYear.not-needed') },
      ],
    },
    { name: 'doneOn', label: 'officeYear.doneOn', type: 'date', max: this.today(), required: true },
    {
      name: 'proof',
      label: 'officeYear.proof',
      hint: 'officeYear.proofHint',
      type: 'text',
      max: 160,
    },
  ]);
  private yearlyDay(required: boolean): FormField[] {
    return [
      {
        name: 'dueDay',
        label: 'officeYear.dueDay',
        hint: required ? 'officeYear.dayHint' : 'officeYear.dueHint',
        type: 'number',
        min: 1,
        max: 31,
        required,
      },
      {
        name: 'dueMonth',
        label: 'officeYear.dueMonth',
        type: 'select',
        required,
        options: Array.from({ length: 12 }, (_, index) => ({
          value: String(index + 1),
          label: new Intl.DateTimeFormat(this.i18n.locale(), {
            month: 'long',
            timeZone: 'UTC',
          }).format(new Date(Date.UTC(2026, index, 1))),
        })),
      },
      {
        name: 'firstYear',
        label: 'officeYear.firstYear',
        type: 'number',
        min: 2020,
        max: 2100,
        required: true,
      },
    ];
  }
  protected readonly dayFields = computed((): FormField[] => this.yearlyDay(true));
  protected readonly taskFields = computed((): FormField[] => [
    { name: 'name', label: 'officeYear.name', type: 'text', max: 100, required: true },
    ...this.yearlyDay(false),
    { name: 'lastYear', label: 'officeYear.lastYear', type: 'number', min: 2020, max: 2100 },
  ]);
  protected readonly lines = computed((): YearLine[] => {
    const year = this.year();
    const ticks = this.records().filter((tick) => tick.year === year);
    const soon = shiftDays(this.today(), PAPER_DAYS);
    return [
      ...OFFICE_LINES.map((line) => {
        const chosen = this.days().find((one) => one.line === line) ?? null;
        const due = chosen === null || chosen.firstYear > year ? null : taskDay(chosen, year);
        const note = this.i18n.t(`officeYear.note.${line}`);
        return {
          key: line,
          name: this.i18n.t(`officeYear.line.${line}`),
          note:
            due === null
              ? note
              : `${note} ${this.i18n.t('officeYear.dayShown', { date: this.date(due) })}`,
          link: LINKS[line] ?? null,
          line,
          task: null,
          day: chosen,
          tick: ticks.find((tick) => tick.line === line) ?? null,
          late: due !== null && due <= soon,
        };
      }),
      ...tasksOf(this.tasks(), year).map((task) => {
        const day = taskDay(task, year);
        return {
          key: task.id,
          name: task.name,
          note:
            day === null
              ? this.i18n.t('officeYear.noDay')
              : this.i18n.t('officeYear.dueShown', { date: this.date(day) }),
          link: null,
          line: null,
          task,
          day: null,
          tick: ticks.find((tick) => tick.taskId === task.id) ?? null,
          late: day !== null && day <= soon,
        };
      }),
    ];
  });

  /** Lines of next year that are due soon, while this year is shown. */
  protected readonly early = computed((): number =>
    this.year() === Number(this.today().slice(0, 4))
      ? tasksDueEarly(this.tasks(), this.records(), this.today()).length +
        tasksDueEarly(this.days(), this.records(), this.today()).length
      : 0,
  );

  protected go(step: number): void {
    this.ticking.set(null);
    this.dating.set(null);
    this.year.update((year) => Math.min(2100, Math.max(2020, year + step)));
  }
  protected ticked(tick: OfficeTick): string {
    return [this.date(tick.doneOn), tick.proof].filter((part) => part !== null).join(' · ');
  }
  protected override async load(): Promise<void> {
    const [tasks, days] = await Promise.all([
      this.api.get<Register<OfficeTask>>('/office-tasks'),
      this.api.get<Register<OfficeLineDay>>('/office-line-days'),
      super.load(),
    ]);
    this.tasks.set(tasks.records);
    this.days.set(days.records);
  }
  protected tick({ line, task }: YearLine, fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store(this.path, null, {
        ...fields,
        year: this.year(),
        line,
        taskId: task?.id ?? null,
      });
      this.ticking.set(null);
      return 'office.saved';
    });
  }
  protected dayShown(day: OfficeLineDay): string {
    return this.date(taskDay(day, Math.max(day.firstYear, this.year())) ?? '');
  }
  protected saveDay({ line, day }: YearLine, fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store('/office-line-days', day, {
        ...fields,
        line,
        dueMonth: Number(fields['dueMonth']),
      });
      this.dating.set(null);
      return 'office.saved';
    });
  }
  protected changeTask(task: OfficeTask): void {
    this.task.set(task);
    document.getElementById('task-name')?.focus();
  }
  protected saveTask(fields: FieldValues): Promise<void> {
    const month = fields['dueMonth'];
    return this.run(async () => {
      await this.store('/office-tasks', this.task(), {
        ...fields,
        dueMonth: month === null || month === undefined ? null : Number(month),
      });
      this.task.set(null);
      return 'office.saved';
    });
  }
}
