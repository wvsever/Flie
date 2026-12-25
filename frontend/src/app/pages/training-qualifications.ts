import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { SafetyAnswer, SafetyKind, SafetyQualification } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { hoursLabel } from '../shared/absences';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { SAFETY_KINDS, suggestedEnd } from './safety-rules';
import { safetyKindKey } from './safety-text';
import { attendees } from './training-links';
import type { Stored } from './people-register-page';
import type { Training } from './training-rules';

/** The longest course name and issuer a qualification takes. */
const LONGEST = 60;

/**
 * Records a safety qualification for the people who were at a training (BC74 with BC8, ADR 0180).
 * The office picks the kind and ticks who obtained it: attendance alone does not say so. Each one
 * becomes an ordinary record of the Dossier page; the training keeps nothing about it.
 */
@Component({
  selector: 'flie-training-qualifications',
  imports: [SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="btn btn-secondary"
      [attr.aria-expanded]="records() !== null"
      [attr.aria-label]="i18n.t('trainings.qualifyOne', { title: training().title })"
      (click)="toggle()"
    >
      {{ i18n.t('trainings.qualify') }}
    </button>
    @if (records() !== null) {
      <form class="form" data-qualify (submit)="$event.preventDefault(); save()">
        <p class="small">{{ i18n.t('trainings.qualifyHint') }}</p>
        <flie-select-field
          [fieldId]="'qualify-kind-' + training().id"
          [label]="i18n.t('safety.kind')"
          [options]="kinds()"
          [value]="kind()"
          (valueChange)="choose($any($event))"
        />
        <flie-text-field
          [fieldId]="'qualify-label-' + training().id"
          [label]="i18n.t(kind() === 'other' ? 'safety.labelRequired' : 'safety.label')"
          [required]="kind() === 'other'"
          [maxlength]="60"
          [value]="label()"
          (valueChange)="label.set($event)"
        />
        <flie-text-field
          [fieldId]="'qualify-until-' + training().id"
          type="date"
          [label]="i18n.t('safety.validUntil')"
          [min]="training().endsOn"
          [value]="until()"
          (valueChange)="until.set($event)"
        />
        <fieldset class="chooser">
          <legend>{{ i18n.t('trainings.qualifyWho') }}</legend>
          @for (person of people(); track person.workerId) {
            <label class="choice" [attr.data-attendee]="person.workerId">
              <input
                type="checkbox"
                [disabled]="person.recorded"
                [checked]="person.recorded || chosen().has(person.workerId)"
                (change)="tick(person.workerId)"
              />
              <span>{{
                i18n.t(person.recorded ? 'trainings.qualifyRecorded' : 'trainings.qualifyPerson', {
                  name: nameOf()(person.workerId),
                  hours: clock(person.minutes),
                  date: i18n.formatLocalDate(person.lastDay),
                })
              }}</span>
            </label>
          }
        </fieldset>
        <button
          type="submit"
          class="btn btn-primary"
          [disabled]="busy() || picked().length === 0 || missingLabel()"
        >
          {{ i18n.t('trainings.qualifySave') }}
        </button>
      </form>
    }
    @if (message(); as message) {
      <p
        class="notice small"
        [class.notice-error]="message.error"
        [attr.role]="message.error ? 'alert' : 'status'"
      >
        {{ message.text }}
      </p>
    }
  `,
})
export class TrainingQualifications {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly training = input.required<Stored<Training>>();
  readonly nameOf = input.required<(workerId: string) => string>();

  /** Null while the form is closed. */
  protected readonly records = signal<readonly SafetyQualification[] | null>(null);
  protected readonly kind = signal<SafetyKind>('basic-safety');
  protected readonly label = signal('');
  protected readonly until = signal('');
  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly busy = signal(false);
  protected readonly message = signal<{ readonly text: string; readonly error: boolean } | null>(
    null,
  );
  /** One id per worker while the form stays as it is, so a repeated save makes no second record. */
  private ids = new Map<string, string>();

  protected readonly kinds = computed((): SelectOption[] =>
    SAFETY_KINDS.map((kind) => ({ value: kind, label: this.i18n.t(safetyKindKey(kind)) })),
  );
  protected readonly people = computed(() =>
    attendees(this.training(), this.records() ?? [], this.kind()),
  );
  protected readonly picked = computed(() =>
    this.people().filter((person) => !person.recorded && this.chosen().has(person.workerId)),
  );
  protected readonly missingLabel = computed(
    () => this.kind() === 'other' && this.label().trim() === '',
  );

  protected clock(minutes: number): string {
    return hoursLabel(minutes);
  }

  protected async toggle(): Promise<void> {
    this.message.set(null);
    if (this.records() !== null) {
      this.records.set(null);
      return;
    }
    this.label.set(this.training().title.slice(0, LONGEST));
    this.chosen.set(new Set());
    this.choose(this.kind());
    try {
      await this.read();
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected choose(kind: SafetyKind): void {
    this.kind.set(kind);
    this.until.set(suggestedEnd(kind, this.training().endsOn));
    this.ids = new Map();
  }

  protected tick(workerId: string): void {
    this.chosen.update((chosen) => {
      const next = new Set(chosen);
      if (!next.delete(workerId)) next.add(workerId);
      return next;
    });
  }

  protected async save(): Promise<void> {
    const people = this.picked();
    if (this.busy() || people.length === 0 || this.missingLabel()) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      for (const { workerId, lastDay } of people) {
        const id = this.ids.get(workerId) ?? crypto.randomUUID();
        this.ids.set(workerId, id);
        await this.api.send('POST', '/safety-qualifications', {
          id,
          workerId,
          kind: this.kind(),
          label: this.label(),
          issuer: (this.training().provider ?? '').slice(0, LONGEST),
          reference: null,
          exemptionReason: null,
          exemptionGround: null,
          obtainedOn: lastDay,
          validUntil: this.until(),
        });
      }
      this.message.set({
        text: this.i18n.t('trainings.qualifySaved', { n: people.length }),
        error: false,
      });
      this.chosen.set(new Set());
      this.ids = new Map();
    } catch (error: unknown) {
      this.fail(error);
    }
    // Also after a refusal: some may have been recorded before it.
    await this.read().catch(() => undefined);
    this.busy.set(false);
  }

  private async read(): Promise<void> {
    this.records.set((await this.api.get<SafetyAnswer>('/safety')).qualifications);
  }

  private fail(error: unknown): void {
    const reason = error instanceof ApiError ? error.reason : null;
    this.message.set({
      text: this.i18n.t(
        reason === 'too-many-qualifications'
          ? 'safety.refused.too-many'
          : error instanceof ApiError
            ? error.messageKey()
            : 'error.generic',
      ),
      error: true,
    });
  }
}
