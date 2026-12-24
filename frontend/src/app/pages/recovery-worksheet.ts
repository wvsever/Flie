import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { FormField, type FieldOption } from '../shared/form-field';
import type { RecoveryYear, WeekTotals } from '../shared/working-time';
import {
  aboveAverage,
  clockHours,
  countedUntil,
  firstRecorded,
  parseHours,
  recordedMs,
  restLeft,
  weeksBetween,
} from './recovery-worksheet-rules';

/** What the recovery card counted for one worker. */
export interface WorksheetLine {
  readonly workerId: string;
  readonly workerName: string;
  readonly overMs: number;
  readonly agreedMs: number;
  readonly given: number;
  readonly planned: number;
}

type Field = 'above' | 'noRest' | 'days' | 'start' | 'leftOut' | 'absent' | 'average' | 'limit';

/**
 * A worksheet for one worker's catch-up rest and the limit of 143 hours (BC22, ADR 0182). Flie
 * fills in what it recorded; the office types what Flie cannot know: which hours need no rest,
 * which rest days were for these hours, which absences count. Nothing typed is kept or sent.
 */
@Component({
  selector: 'flie-recovery-worksheet',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="worksheet-heading" data-worksheet>
      <h2 id="worksheet-heading">{{ i18n.t('worksheet.title') }}</h2>
      <p class="small">{{ i18n.t('worksheet.about') }}</p>
      <flie-form-field
        name="worksheet-worker"
        kind="select"
        [label]="i18n.t('plan.worker')"
        [options]="options()"
        [value]="line()?.workerId ?? ''"
        (valueChange)="workerId.set($event)"
      />
      @if (line(); as line) {
        <h3>{{ i18n.t('worksheet.rest') }}</h3>
        <div class="form">
          <flie-form-field
            name="worksheet-above"
            mode="decimal"
            [label]="i18n.t('worksheet.above')"
            [hint]="i18n.t('worksheet.aboveHint')"
            [value]="draft().above"
            (valueChange)="set('above', $event)"
          />
          <flie-form-field
            name="worksheet-no-rest"
            mode="decimal"
            [label]="i18n.t('worksheet.noRest')"
            [hint]="i18n.t('worksheet.noRestHint', { agreed: hours(line.agreedMs) })"
            [value]="draft().noRest"
            (valueChange)="set('noRest', $event)"
          />
          <flie-form-field
            name="worksheet-days"
            kind="number"
            [min]="0"
            [max]="366"
            [label]="i18n.t('worksheet.days')"
            [hint]="i18n.t('worksheet.daysHint', { given: line.given, planned: line.planned })"
            [value]="draft().days"
            (valueChange)="set('days', $event)"
          />
        </div>
        <p role="status" data-rest-left>
          @if (rest(); as rest) {
            <strong>{{
              i18n.t('worksheet.left', {
                hours: hours(rest.leftMs),
                days: rest.days,
                remainder: hours(rest.remainderMs),
              })
            }}</strong>
          } @else {
            {{ i18n.t('worksheet.unreadable') }}
          }
        </p>
        <p class="small">{{ i18n.t('worksheet.restNote') }}</p>

        <h3>{{ i18n.t('worksheet.limit') }}</h3>
        <flie-form-field
          name="worksheet-start"
          kind="date"
          [min]="period().from"
          [max]="period().to"
          [label]="i18n.t('worksheet.start')"
          [hint]="startHint()"
          [value]="draft().start"
          (valueChange)="set('start', $event)"
        />
        @if (until(); as until) {
          <p class="small" data-recorded>
            {{
              i18n.t('worksheet.recorded', {
                hours: hours(recorded()),
                from: i18n.formatLocalDate(draft().start),
                to: i18n.formatLocalDate(until),
              })
            }}
          </p>
          <div class="form">
            @for (field of limitFields; track field.key) {
              <flie-form-field
                [name]="'worksheet-' + field.key"
                mode="decimal"
                [label]="i18n.t(field.label)"
                [hint]="i18n.t(field.hint)"
                [value]="draft()[field.key]"
                (valueChange)="set(field.key, $event)"
              />
            }
          </div>
          <div role="status" data-limit>
            @if (above(); as above) {
              <p>
                <strong>{{ above.text }}</strong>
              </p>
              @if (above.strict; as strict) {
                <p data-strict>{{ strict }}</p>
              }
              @if (above.reached) {
                <p class="notice" data-reached>{{ i18n.t('worksheet.reached') }}</p>
              }
              <p class="small">{{ i18n.t('worksheet.limitNote', { date: above.date }) }}</p>
            } @else {
              <p>{{ i18n.t('worksheet.unreadable') }}</p>
            }
          </div>
        } @else {
          <p class="muted">{{ i18n.t('worksheet.tooEarly') }}</p>
        }
      }
      <p class="muted small">{{ i18n.t('worksheet.source') }}</p>
    </section>
  `,
})
export class RecoveryWorksheet {
  protected readonly i18n = inject(I18n);
  readonly lines = input.required<readonly WorksheetLine[]>();
  readonly weeks = input.required<readonly WeekTotals[]>();
  readonly period = input.required<RecoveryYear>();
  readonly today = input.required<string>();
  protected readonly hours = clockHours;

  protected readonly limitFields = [
    { key: 'leftOut', label: 'worksheet.leftOut', hint: 'worksheet.leftOutHint' },
    { key: 'average', label: 'worksheet.average', hint: 'worksheet.averageHint' },
    { key: 'limit', label: 'worksheet.limitHours', hint: 'worksheet.limitHint' },
    { key: 'absent', label: 'worksheet.absent', hint: 'worksheet.absentHint' },
  ] as const;

  /** Another period's workers start without a choice. */
  protected readonly workerId = linkedSignal({ source: this.lines, computation: () => '' });
  protected readonly line = computed(
    () => this.lines().find((line) => line.workerId === this.workerId()) ?? null,
  );
  protected readonly options = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...this.lines().map((line) => ({ value: line.workerId, label: line.workerName })),
  ]);
  /** What was typed; starts again for another worker, so no figure moves to somebody else. */
  protected readonly draft = linkedSignal((): Record<Field, string> => ({
    above: clockHours(this.line()?.overMs ?? 0),
    noRest: '0',
    days: '0',
    start: this.period().from,
    leftOut: '0',
    absent: '0',
    average: '40',
    limit: '143',
  }));

  protected readonly rest = computed(() => {
    const draft = this.draft();
    const above = parseHours(draft.above);
    const noRest = parseHours(draft.noRest);
    if (above === null || noRest === null || !/^\d{1,3}$/.test(draft.days)) return null;
    return restLeft(above, noRest, Number(draft.days));
  });

  protected readonly startHint = computed(() => {
    const first = firstRecorded(this.weeks(), this.workerId(), this.period().from);
    return first === null
      ? this.i18n.t('worksheet.startNone')
      : this.i18n.t('worksheet.startHint', { date: this.i18n.formatLocalDate(first) });
  });
  protected readonly until = computed(() => {
    const { from, to } = this.period();
    const { start } = this.draft();
    return start < from || start > to ? null : countedUntil(start, to, this.today());
  });
  protected readonly recorded = computed(() => {
    const until = this.until();
    return until === null
      ? 0
      : recordedMs(this.weeks(), this.workerId(), this.draft().start, until);
  });
  /** The comparison in words; null while a field cannot be read. */
  protected readonly above = computed(() => {
    const until = this.until();
    const draft = this.draft();
    const leftOutMs = parseHours(draft.leftOut);
    const absentMs = parseHours(draft.absent);
    const averageMs = parseHours(draft.average);
    const limitMs = parseHours(draft.limit);
    if (
      until === null ||
      leftOutMs === null ||
      absentMs === null ||
      averageMs === null ||
      limitMs === null
    )
      return null;
    const ms = aboveAverage({
      recordedMs: this.recorded(),
      leftOutMs,
      averageMs,
      weeks: weeksBetween(draft.start, until),
    });
    const date = this.i18n.formatLocalDate(until);
    const words = (value: number): string =>
      this.i18n.t(value > 0 ? 'worksheet.higher' : 'worksheet.lower', {
        date,
        hours: clockHours(Math.abs(value)),
        limit: clockHours(limitMs),
      });
    return {
      date,
      text: words(ms),
      // Whether these hours count is not settled, so they stay a second figure.
      strict:
        absentMs === 0 ? null : this.i18n.t('worksheet.strict', { result: words(ms + absentMs) }),
      reached: ms + absentMs >= limitMs,
    };
  });

  protected set(field: Field, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
}
