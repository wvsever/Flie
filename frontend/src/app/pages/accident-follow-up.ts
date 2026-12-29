import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import {
  inForce,
  type JointCommittee,
  type WorkerCategories,
  categoryOn,
} from '../shared/joint-committee';
import { localToday, mondayOf, shiftDays } from '../shared/today';
import type { TimeEntry } from '../shared/working-time';
import {
  EVENTS,
  INJURIES,
  OBJECTS,
  OUTCOMES,
  reportBy,
  steps,
  type Answers,
  type OnList,
  type Outcome,
  type Step,
} from './accident-follow-up-rules';
import type { Accident } from './accident-rules';

interface DayShift {
  readonly workerId: string;
  readonly date: string;
  readonly startsAt: string;
  readonly endsAt: string;
}
interface PlanDay {
  readonly workerId: string;
  readonly date: string;
  readonly reason: string;
  /** Set when the day is approved leave, which says nothing about being unfit. */
  readonly requestId: string | null;
  readonly catchUpRest?: boolean;
}

/** How long after the accident the plan is read for days away. */
const AWAY_DAYS = 30;

interface DayFacts {
  readonly planned: string;
  readonly recorded: string;
  readonly committee: string;
  readonly away: string;
}

/**
 * Under one line of the accident log (BC8, ADR 0112 amendment of 24 December 2026): what Flie
 * holds of that day's hours and the joint committee, looked up on request, and which steps the
 * texts name for a serious accident or four days off. The answers are about someone's health:
 * they stay on the screen, and nothing is saved or sent.
 */
@Component({
  selector: 'flie-accident-follow-up',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    dt {
      font-weight: 600;
      margin-top: 0.5rem;
    }
    dd {
      margin: 0;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 2.75rem;
    }
    .check input {
      flex: none;
      width: 1.25rem;
      height: 1.25rem;
      min-height: 0;
      margin: 0;
    }
  `,
  template: `
    @if (facts(); as facts) {
      <dl class="small" data-day>
        <dt>24. {{ i18n.t('accidentNext.planned') }}</dt>
        <dd>{{ facts.planned }}</dd>
        <dt>24. {{ i18n.t('accidentNext.recorded') }}</dt>
        <dd>{{ facts.recorded }}</dd>
        <dt>51. {{ i18n.t('accidentNext.committee') }}</dt>
        <dd>{{ facts.committee }}</dd>
        <dt>{{ i18n.t('accidentNext.away', { days: awayDays }) }}</dt>
        <dd>
          {{ facts.away }}
          <p class="muted">{{ i18n.t('accidentNext.awayHint') }}</p>
        </dd>
      </dl>
    } @else {
      <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="look()">
        {{ i18n.t('accidentNext.look') }}
      </button>
      @if (failed()) {
        <p class="notice notice-error small" role="alert">{{ i18n.t('error.generic') }}</p>
      }
    }

    <h3 class="small">{{ i18n.t('accidentNext.title') }}</h3>
    <p class="muted small">{{ i18n.t('accidentNext.hint') }}</p>
    @if (!accident().commuting) {
      <div class="field">
        <label class="field-label" [for]="'outcome-' + accident().id">{{
          i18n.t('accidentNext.outcome')
        }}</label>
        <select [id]="'outcome-' + accident().id" (change)="outcome.set($any($event.target).value)">
          @for (choice of outcomes; track choice) {
            <option [value]="choice" [selected]="choice === outcome()">
              {{ i18n.t(outcomeKey(choice)) }}
            </option>
          }
        </select>
        <details class="small">
          <summary>{{ i18n.t('accidentNext.injuries') }}</summary>
          <ul>
            @for (item of injuries; track item) {
              <li>{{ i18n.t(injuryKey(item)) }}</li>
            }
          </ul>
        </details>
      </div>
      <div class="field">
        <label class="field-label" [for]="'listed-' + accident().id">{{
          i18n.t('accidentNext.onList')
        }}</label>
        <select [id]="'listed-' + accident().id" (change)="onList.set($any($event.target).value)">
          @for (choice of answers; track choice) {
            <option [value]="choice" [selected]="choice === onList()">
              {{ i18n.t(answerKey(choice)) }}
            </option>
          }
        </select>
        <details class="small">
          <summary>{{ i18n.t('accidentNext.lists') }}</summary>
          <ul>
            @for (item of events; track item) {
              <li>{{ i18n.t(eventKey(item)) }}</li>
            }
            @for (item of objects; track item) {
              <li>{{ i18n.t(objectKey(item)) }}</li>
            }
          </ul>
        </details>
      </div>
    }
    <label class="check">
      <input
        type="checkbox"
        [checked]="fourDays()"
        (change)="fourDays.set($any($event.target).checked)"
      />
      {{ i18n.t('accidentNext.fourDays') }}
    </label>
    <div role="status">
      <ul class="small">
        @for (step of next(); track step) {
          <li [attr.data-step]="step">{{ stepText(step) }}</li>
        }
      </ul>
    </div>
    <p class="muted small">{{ i18n.t('accidentNext.source') }}</p>
  `,
})
export class AccidentFollowUp {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly accident = input.required<Accident>();

  protected readonly awayDays = AWAY_DAYS;
  protected readonly outcomes = OUTCOMES;
  protected readonly answers: readonly OnList[] = ['unknown', 'yes', 'no'];
  protected readonly events = EVENTS;
  protected readonly objects = OBJECTS;
  protected readonly injuries = INJURIES;
  protected readonly outcome = signal<Outcome>('unknown');
  protected readonly onList = signal<OnList>('unknown');
  protected readonly fourDays = signal(false);
  protected readonly facts = signal<DayFacts | null>(null);
  protected readonly busy = signal(false);
  protected readonly failed = signal(false);
  protected readonly next = computed(() => {
    const given: Answers = {
      outcome: this.outcome(),
      onList: this.onList(),
      fourDays: this.fourDays(),
    };
    return steps(given, this.accident().commuting);
  });

  protected outcomeKey(outcome: Outcome): MessageKey {
    return `accidentNext.outcome.${outcome}`;
  }
  protected answerKey(answer: OnList): MessageKey {
    return `accidents.known.${answer}`;
  }
  protected eventKey(item: (typeof EVENTS)[number]): MessageKey {
    return `accidentNext.event.${item}`;
  }
  protected objectKey(item: (typeof OBJECTS)[number]): MessageKey {
    return `accidentNext.object.${item}`;
  }
  protected injuryKey(item: (typeof INJURIES)[number]): MessageKey {
    return `accidentNext.injury.${item}`;
  }

  protected stepText(step: Step): string {
    return this.i18n.t(`accidentNext.step.${step}`, {
      date: this.i18n.formatLocalDate(reportBy(this.accident().happenedOn)),
    });
  }

  /** That day's planned and recorded hours, the committee and the days away since. */
  protected async look(): Promise<void> {
    const { workerId, happenedOn: day } = this.accident();
    this.busy.set(true);
    this.failed.set(false);
    try {
      const [plan, time, committees, categories] = await Promise.all([
        this.api.get<{ shifts: DayShift[]; absences: PlanDay[] }>(
          `/plan?from=${day}&to=${shiftDays(day, AWAY_DAYS)}`,
        ),
        this.api.get<{ entries: TimeEntry[] }>(
          `/timesheets/entries?workerId=${workerId}&week=${mondayOf(day)}`,
        ),
        this.api.get<{ committees: JointCommittee[] }>('/joint-committees'),
        this.api.get<WorkerCategories>('/worker-categories'),
      ]);
      this.facts.set({
        planned: this.or(
          plan.shifts
            .filter((shift) => shift.workerId === workerId && shift.date === day)
            .map((shift) => `${shift.startsAt}–${shift.endsAt}`)
            .sort(),
        ),
        recorded: this.or(this.recorded(time.entries, day)),
        committee: this.committee(committees.committees, categories, workerId, day),
        away: this.away(plan.absences, workerId, day),
      });
    } catch {
      this.failed.set(true);
    } finally {
      this.busy.set(false);
    }
  }

  private or(parts: readonly string[]): string {
    return parts.length === 0 ? this.i18n.t('accidents.notRecorded') : parts.join(', ');
  }

  /** The days after the accident the worker is away on the plan, leave left out, with the reason. */
  private away(days: readonly PlanDay[], workerId: string, day: string): string {
    const texts = days
      .filter(
        (one) =>
          one.workerId === workerId &&
          one.date > day &&
          one.requestId === null &&
          one.catchUpRest !== true,
      )
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((one) => {
        const date = this.i18n.formatLocalDate(one.date);
        return one.reason === '' ? date : `${date} (${one.reason})`;
      });
    return this.or([...new Set(texts)]);
  }

  /** Each step of that day's time record, as a clock time in the company's time zone. */
  private recorded(entries: readonly TimeEntry[], day: string): string[] {
    const zone = this.company.timeZone();
    const clock = new Intl.DateTimeFormat('nl-BE', {
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
      timeZone: zone,
    });
    return entries
      .filter((entry) => localToday(zone, new Date(entry.occurredAt)) === day)
      .sort((a, b) => a.occurredAt.localeCompare(b.occurredAt))
      .map(
        (entry) =>
          `${this.i18n.t(`accidentNext.time.${entry.type}`)} ${clock.format(new Date(entry.occurredAt))}`,
      );
  }

  /** Unknown unless both the worker's group and that group's committee are recorded. */
  private committee(
    values: readonly JointCommittee[],
    categories: WorkerCategories,
    workerId: string,
    day: string,
  ): string {
    const group = categoryOn(categories.engagements, workerId, day);
    const value = group === 'unknown' ? null : inForce(values, group, day);
    return value?.committee ?? this.i18n.t('accidents.notRecorded');
  }
}
