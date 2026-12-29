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
import type { TravelRole } from '../shared/travel-days';
import { describeTravel, NO_TRAVEL, TravelFields, type Travel } from './travel-fields';

interface TravelForm {
  readonly siteLabel: string;
  readonly today: string;
  readonly enabled: boolean;
  readonly crew: readonly CrewMember[];
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'switched-off': 'siteReport.error.off',
  'site-archived': 'siteReport.error.archived',
  'not-supervised': 'siteReport.error.notSupervised',
  'not-on-site': 'siteReport.error.notOnSite',
  'role-taken': 'siteTravel.taken',
};

/**
 * A supervisor records how the crew travelled that day and how far (BC35, ADR 0077), once the
 * company chose it. The office reads and corrects the lines; nothing recorded is shown here but
 * what was just sent, and nothing is kept on the phone.
 */
@Component({
  selector: 'flie-site-travel-days',
  imports: [CrewPicker, FormField, RouterLink, TravelFields],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('siteCondition.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('siteTravel.title') }}</h1>
        @if (form(); as form) {
          <p class="muted">{{ form.siteLabel }}</p>
        }
        <p class="muted">{{ i18n.t('siteTravel.hint') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="site-travel-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (form(); as form) {
        @if (!form.enabled) {
          <p class="notice" role="note">{{ i18n.t('siteReport.error.off') }}</p>
        } @else {
          <section class="card" aria-labelledby="site-travel-heading">
            <h2 id="site-travel-heading">{{ i18n.t('travelDays.addTitle') }}</h2>
            <form class="form" (submit)="$event.preventDefault(); send()">
              <flie-form-field
                name="travel-day"
                kind="date"
                [label]="i18n.t('travelDays.date')"
                [required]="true"
                [min]="firstDay()"
                [max]="form.today"
                [value]="day()"
                (valueChange)="pickDay($event)"
              />
              <flie-form-field
                name="travel-worker"
                kind="select"
                [label]="i18n.t('wageCategories.worker')"
                [hint]="i18n.t('siteTravel.crewHint')"
                [required]="true"
                [options]="options()"
                [value]="workerId()"
                (valueChange)="workerId.set($event)"
              />
              <flie-travel-fields (travelChange)="travel.set($event)" />
              <flie-crew-picker
                [workers]="form.crew"
                [first]="workerId()"
                [hint]="i18n.t('travelDays.crewHint')"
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
export default class SiteTravelDays implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The site, from the address. */
  readonly id = input.required<string>();

  protected readonly form = signal<TravelForm | null>(null);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  /** The crew to choose from is that of this day. */
  protected readonly day = signal('');
  protected readonly workerId = signal('');
  protected readonly others = signal<ReadonlySet<string>>(new Set());
  protected readonly travel = signal<Travel>(NO_TRAVEL);
  /** The ids of what was sent without an answer, by its content: sent again, it counts once. */
  private readonly ids = new Map<string, string>();

  protected readonly firstDay = computed(() => shiftDays(this.form()?.today ?? '', -6));
  protected readonly options = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('wageCategories.workerChoose') },
    ...(this.form()?.crew ?? []).map(({ id, displayName }) => ({ value: id, label: displayName })),
  ]);

  ngOnInit(): void {
    void this.api.get<TravelForm>(this.path()).then(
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
      const form = await this.api.get<TravelForm>(`${this.path()}?day=${day}`);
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
    const { role, kilometres } = this.travel();
    const date = this.day();
    if (first === undefined || date === '') return;
    if (kilometres === null) {
      this.notice.set({ text: this.i18n.t('travelDays.badKm'), error: true });
      return;
    }
    const value = { date, role, kilometres };
    const people = [first, ...crew.filter(({ id }) => id !== first.id && this.others().has(id))];
    const restore = holdFocus(() => document.getElementById('site-travel-notice'));
    this.busy.set(true);
    // Everything typed stays, so the next person or way of travelling takes one change.
    const result = await recordForEach(people, 'role-taken', ({ id: workerId }) =>
      this.record({ workerId, ...value }),
    );
    this.notice.set(
      crewNotice(
        this.i18n,
        result,
        this.i18n.t('travelDays.on', {
          value: describeTravel(this.i18n, value),
          date: this.i18n.formatLocalDate(date),
        }),
        (error) => this.i18n.t(this.errorKey(error)),
      ),
    );
    this.busy.set(false);
    restore();
  }

  private async record(fields: Omit<TravelBody, 'id'>): Promise<void> {
    const content = JSON.stringify(fields);
    const id = this.ids.get(content) ?? crypto.randomUUID();
    this.ids.set(content, id);
    await this.api.send('POST', this.path(), { id, ...fields });
  }

  private path(): string {
    return `/worksites/${this.id()}/travel-days`;
  }
  private errorKey(error: unknown): MessageKey {
    if (!(error instanceof ApiError)) return 'error.generic';
    return REFUSALS[error.reason ?? ''] ?? error.messageKey();
  }
  private fail(error: unknown): void {
    this.notice.set({ text: this.i18n.t(this.errorKey(error)), error: true });
  }
}

interface TravelBody {
  readonly id: string;
  readonly workerId: string;
  readonly date: string;
  readonly role: TravelRole;
  readonly kilometres: number;
}
