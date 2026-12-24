import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import type { OpenSiteDay, TeamMember, TeamOutcome, TeamPartner } from '../shared/team-work';

export interface TeamAnswer {
  readonly outcome: TeamOutcome;
  readonly task: string | null;
  readonly partner: TeamPartner | null;
  readonly members: readonly TeamMember[];
}

interface Line {
  readonly workerId: string;
  readonly open: number;
  readonly in: boolean;
  readonly minutes: number;
  readonly learner: boolean;
}

/** One site and day of the team-work page (BC51, ADR 0125): who worked together, and on what. */
@Component({
  selector: 'flie-team-work-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset class="chooser" [attr.data-open]="key()">
      <legend>
        {{
          i18n.t('teamWork.answerTitle', { date: i18n.formatLocalDate(day().date), site: site() })
        }}
      </legend>
      @for (line of lines(); track line.workerId) {
        <div class="field" [attr.data-candidate]="line.workerId">
          <label class="choice">
            <input
              type="checkbox"
              [checked]="line.in"
              (change)="change(line.workerId, { in: $any($event.target).checked })"
            />
            <span>{{ nameOf()(line.workerId) }}</span>
          </label>
          @if (line.in) {
            <label class="field-label" [for]="'minutes-' + key() + line.workerId">{{
              i18n.t('teamWork.minutes', { max: line.open })
            }}</label>
            <input
              type="number"
              min="1"
              [id]="'minutes-' + key() + line.workerId"
              [max]="line.open"
              [value]="line.minutes"
              (input)="change(line.workerId, { minutes: +$any($event.target).value })"
            />
            <label class="choice small">
              <input
                type="checkbox"
                [checked]="line.learner"
                (change)="change(line.workerId, { learner: $any($event.target).checked })"
              />
              <span>{{ i18n.t('teamWork.isLearner') }}</span>
            </label>
            @if (learners().has(line.workerId)) {
              <span class="muted small" data-listed>{{ i18n.t('teamWork.listed') }}</span>
            }
          }
        </div>
      }
      <div class="field">
        <label class="field-label" [for]="'partner-' + key()">{{
          i18n.t('teamWork.partner')
        }}</label>
        <select [id]="'partner-' + key()" (change)="partner.set($any($event.target).value)">
          <option value="" [selected]="partner() === ''">
            {{ i18n.t('teamWork.partner.nobody') }}
          </option>
          <option value="manager" [selected]="partner() === 'manager'">
            {{ i18n.t('teamWork.partner.manager') }}
          </option>
          <option value="subcontractor" [selected]="partner() === 'subcontractor'">
            {{ i18n.t('teamWork.partner.subcontractor') }}
          </option>
        </select>
      </div>
      <div class="field">
        <label class="field-label" [for]="'task-' + key()">{{
          i18n.t('teamWork.whichTask')
        }}</label>
        <input
          [id]="'task-' + key()"
          type="text"
          autocomplete="off"
          [attr.maxlength]="200"
          [value]="text()"
          (input)="text.set($any($event.target).value)"
        />
      </div>
      <p>
        <button
          type="button"
          class="btn btn-primary"
          [disabled]="busy() || !teamReady()"
          (click)="send('team')"
        >
          {{ i18n.t('teamWork.outcome.team') }}
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          [disabled]="busy() || !ready()"
          (click)="send('separate')"
        >
          {{ i18n.t('teamWork.outcome.separate') }}
        </button>
        <button
          type="button"
          class="btn btn-secondary"
          [disabled]="busy() || !ready()"
          (click)="send('unsure')"
        >
          {{ i18n.t('teamWork.outcome.unsure') }}
        </button>
      </p>
      @if (!teamReady()) {
        <p class="muted small">{{ i18n.t('teamWork.needs') }}</p>
      }
    </fieldset>
  `,
})
export class TeamWorkCard {
  protected readonly i18n = inject(I18n);
  readonly day = input.required<OpenSiteDay>();
  readonly site = input.required<string>();
  readonly nameOf = input.required<(workerId: string) => string>();
  /** A first text for the task; the office changes it when the day was different. */
  readonly task = input('');
  readonly busy = input(false);
  /** Workers the lists of students and apprentices name that day: ticked, and still a choice. */
  readonly learners = input<ReadonlySet<string>>(new Set());
  readonly answered = output<TeamAnswer>();

  protected readonly key = computed(() => `${this.day().date}-${this.day().worksiteId}`);
  /** Those who overlapped are ticked, with the minutes together; a day alone starts with all of it. */
  protected readonly lines = linkedSignal((): readonly Line[] => {
    const { candidates, together } = this.day();
    return candidates.map((candidate) => ({
      workerId: candidate.workerId,
      open: candidate.open,
      in: !together || candidate.together > 0,
      minutes: together && candidate.together > 0 ? candidate.together : candidate.open,
      learner: this.learners().has(candidate.workerId),
    }));
  });
  protected readonly partner = signal<TeamPartner | ''>('');
  protected readonly text = linkedSignal(() => this.task());

  private readonly chosen = computed(() => this.lines().filter((line) => line.in));
  protected readonly ready = computed(
    () =>
      this.chosen().length > 0 &&
      this.chosen().every(
        ({ minutes, open }) => Number.isInteger(minutes) && minutes >= 1 && minutes <= open,
      ),
  );
  protected readonly teamReady = computed(
    () =>
      this.ready() &&
      this.text().trim() !== '' &&
      (this.chosen().length > 1 || this.partner() !== ''),
  );

  protected change(workerId: string, part: Partial<Line>): void {
    this.lines.update((lines) =>
      lines.map((line) => (line.workerId === workerId ? { ...line, ...part } : line)),
    );
  }

  protected send(outcome: TeamOutcome): void {
    const partner = this.partner();
    this.answered.emit({
      outcome,
      task: outcome === 'team' ? this.text().trim() : null,
      partner: outcome === 'team' && partner !== '' ? partner : null,
      members: this.chosen().map(({ workerId, minutes, learner }) => ({
        workerId,
        minutes,
        learner,
      })),
    });
  }
}
