import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { crewNotice, CrewPicker, recordForEach, type CrewMember } from '../shared/crew';
import { holdFocus } from '../shared/focus';
import { FormField, type FieldOption } from '../shared/form-field';
import { shiftDays } from '../shared/today';
import { describeWork, NO_WORK, SupplementWork, type Work } from './supplement-work';

interface SupplementForm {
  readonly siteLabel: string;
  readonly today: string;
  readonly specialWork: boolean;
  readonly shiftHours: boolean;
  readonly crew: readonly CrewMember[];
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'switched-off': 'siteReport.error.off',
  'site-archived': 'siteReport.error.archived',
  'not-supervised': 'siteReport.error.notSupervised',
  'not-on-site': 'siteReport.error.notOnSite',
  'kind-taken': 'siteSupplement.taken',
};

/**
 * A supervisor records how long the crew did work with a sector supplement (BC35, ADR 0118), once
 * the company chose it. The office reads and corrects the lines; nothing recorded is shown here but
 * what was just sent, and nothing is kept on the phone.
 */
@Component({
  selector: 'flie-site-supplement-hours',
  imports: [CrewPicker, FormField, RouterLink, SupplementWork],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('siteCondition.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('siteSupplement.title') }}</h1>
        @if (form(); as form) {
          <p class="muted">{{ form.siteLabel }}</p>
        }
        <p class="muted">{{ i18n.t('siteSupplement.hint') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="site-supplement-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (form(); as form) {
        @if (!form.specialWork && !form.shiftHours) {
          <p class="notice" role="note">{{ i18n.t('siteReport.error.off') }}</p>
        } @else {
          <section class="card" aria-labelledby="site-supplement-heading">
            <h2 id="site-supplement-heading">{{ i18n.t('travelDays.addTitle') }}</h2>
            <form class="form" (submit)="$event.preventDefault(); send()">
              <flie-form-field
                name="supplement-day"
                kind="date"
                [label]="i18n.t('travelDays.date')"
                [required]="true"
                [min]="firstDay()"
                [max]="form.today"
                [value]="day()"
                (valueChange)="pickDay($event)"
              />
              <flie-form-field
                name="supplement-worker"
                kind="select"
                [label]="i18n.t('wageCategories.worker')"
                [hint]="i18n.t('siteSupplement.crewHint')"
                [required]="true"
                [options]="options()"
                [value]="workerId()"
                (valueChange)="workerId.set($event)"
              />
              <flie-supplement-work
                [specialWork]="form.specialWork"
                [shiftHours]="form.shiftHours"
                (workChange)="work.set($event)"
              />
              <flie-crew-picker
                [workers]="form.crew"
                [first]="workerId()"
                [hint]="i18n.t('payRecords.crewHint')"
                (crewChange)="others.set($event)"
              />
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('siteReport.send') }}
              </button>
            </form>
          </section>
        }
      }
    </div>
  `,
})
export default class SiteSupplementHours implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The site, from the address. */
  readonly id = input.required<string>();

  protected readonly form = signal<SupplementForm | null>(null);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  /** The crew to choose from is that of this day. */
  protected readonly day = signal('');
  protected readonly workerId = signal('');
  protected readonly others = signal<ReadonlySet<string>>(new Set());
  protected readonly work = signal<Work>(NO_WORK);
  /** The ids of what was sent without an answer, by its content: sent again, it counts once. */
  private readonly ids = new Map<string, string>();

  protected readonly firstDay = computed(() => shiftDays(this.form()?.today ?? '', -6));
  protected readonly options = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...(this.form()?.crew ?? []).map(({ id, displayName }) => ({ value: id, label: displayName })),
  ]);

  ngOnInit(): void {
    void this.api.get<SupplementForm>(this.path()).then(
      (form) => {
        this.day.set(form.today);
        this.form.set(form);
      },
      (error: unknown) => {
        this.fail(error);
      },
    );
  }

  protected async pickDay(day: string): Promise<void> {
    this.day.set(day);
    if (day < this.firstDay() || day > (this.form()?.today ?? '')) return;
    try {
      const form = await this.api.get<SupplementForm>(`${this.path()}?day=${day}`);
      if (this.day() !== day) return;
      this.form.set(form);
      // Somebody of another day's crew is no longer chosen.
      if (!form.crew.some(({ id }) => id === this.workerId())) this.workerId.set('');
    } catch (error: unknown) {
      if (this.day() === day) this.fail(error);
    }
  }

  protected async send(): Promise<void> {
    const crew = this.form()?.crew ?? [];
    const first = crew.find(({ id }) => id === this.workerId());
    const { supplement, caseNo, minutes } = this.work();
    const date = this.day();
    if (first === undefined || date === '' || supplement === '') return;
    if (minutes === null) {
      this.notice.set({ text: this.i18n.t('payRecords.badTime'), error: true });
      return;
    }
    const value = { date, supplement, caseNo, minutes };
    const people = [first, ...crew.filter(({ id }) => id !== first.id && this.others().has(id))];
    const restore = holdFocus(() => document.getElementById('site-supplement-notice'));
    this.busy.set(true);
    // Everything typed stays, so the next person or kind of work takes one change.
    const result = await recordForEach(people, 'kind-taken', ({ id: workerId }) =>
      this.record({ workerId, ...value }),
    );
    this.notice.set(
      crewNotice(
        this.i18n,
        result,
        this.i18n.t('travelDays.on', {
          value: describeWork(this.i18n, value),
          date: this.i18n.formatLocalDate(date),
        }),
        (error) => this.i18n.t(this.errorKey(error)),
      ),
    );
    this.busy.set(false);
    restore();
  }

  private async record(fields: Omit<SupplementHoursBody, 'id'>): Promise<void> {
    const content = JSON.stringify(fields);
    const id = this.ids.get(content) ?? crypto.randomUUID();
    this.ids.set(content, id);
    await this.api.send('POST', this.path(), { id, ...fields });
  }

  private path(): string {
    return `/worksites/${this.id()}/supplement-hours`;
  }
  private errorKey(error: unknown): MessageKey {
    if (!(error instanceof ApiError)) return 'error.generic';
    return REFUSALS[error.reason ?? ''] ?? error.messageKey();
  }
  private fail(error: unknown): void {
    this.notice.set({ text: this.i18n.t(this.errorKey(error)), error: true });
  }
}

interface SupplementHoursBody {
  readonly id: string;
  readonly workerId: string;
  readonly date: string;
  readonly supplement: string;
  readonly caseNo: number;
  readonly minutes: number;
}
