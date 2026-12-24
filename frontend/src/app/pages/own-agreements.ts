import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import { agreementDay, ownAgreementLines, type OwnAgreementDates } from './agreement-lines';
import { agreementState } from './agreement-sources-rules';

/** An agreement as the company typed it (backend/src/domain/company-agreements.ts). */
export interface OwnAgreement {
  readonly id: string;
  readonly title: string;
  readonly number: string | null;
  readonly concludedOn: string;
  readonly startsOn: string;
  readonly endsOn: string | null;
  readonly noticeOn: string | null;
  readonly decreeSignedOn: string | null;
  readonly decreePublishedOn: string | null;
}

const DAYS = [
  'concludedOn',
  'startsOn',
  'endsOn',
  'noticeOn',
  'decreeSignedOn',
  'decreePublishedOn',
] as const;
type DayField = (typeof DAYS)[number];
type Typed = Readonly<Record<'title' | 'number' | DayField, string>>;

const EMPTY: Typed = {
  title: '',
  number: '',
  concludedOn: '',
  startsOn: '',
  endsOn: '',
  noticeOn: '',
  decreeSignedOn: '',
  decreePublishedOn: '',
};

/** Refusals the page explains in its own words, by the field or reason the server names. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'number-taken': 'ownAgreements.taken',
  'too-many-agreements': 'ownAgreements.full',
  title: 'ownAgreements.titleNeeded',
  concludedOn: 'ownAgreements.daysNeeded',
  startsOn: 'ownAgreements.daysNeeded',
  endsOn: 'ownAgreements.endBeforeStart',
  decreeSignedOn: 'ownAgreements.decreeDays',
  decreePublishedOn: 'ownAgreements.decreeDays',
};

const datesOf = (one: OwnAgreement): OwnAgreementDates => ({
  start: one.startsOn,
  end: one.endsOn,
  notice: one.noticeOn === null ? null : { published: one.noticeOn, source: '' },
  decree:
    one.decreeSignedOn === null || one.decreePublishedOn === null
      ? null
      : { signed: one.decreeSignedOn, published: one.decreePublishedOn, source: '' },
});

/**
 * The collective agreements the company adds beside the list Flie ships (BC30, ADR 0074 amendment
 * of 24 December 2026), such as its own company agreement. Typed from the agreement itself; from
 * when it binds is worked out here. No figure in Flie changes because of one.
 */
@Component({
  selector: 'flie-own-agreements',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .badge[data-state='in-force'] {
      background: var(--accent-soft);
      color: var(--ok);
    }

    .badge {
      justify-self: start;
    }

    .row-main p {
      margin: 0.25rem 0 0;
    }
  `,
  template: `
    <section class="card" [attr.aria-label]="i18n.t('ownAgreements.title')">
      <h2>{{ i18n.t('ownAgreements.title') }}</h2>
      <p class="small muted">{{ i18n.t('ownAgreements.intro') }}</p>
      @if (notice(); as notice) {
        <p
          class="notice"
          tabindex="-1"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <ul class="rows">
        @for (one of agreements(); track one.id) {
          <li class="row" [attr.data-own-agreement]="one.number ?? one.title">
            <div class="row-main">
              <span class="row-title">{{ one.title }}</span>
              <span class="badge" [attr.data-state]="state(one)">{{ i18n.t(stateKey(one)) }}</span>
              <span class="row-meta">{{ meta(one) }}</span>
              @for (line of lines(one); track line) {
                <p class="small">{{ line }}</p>
              }
            </div>
            <div class="row-actions">
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="i18n.t('ownAgreements.removeOne', { title: one.title })"
                (click)="remove(one)"
              >
                {{ i18n.t('ownAgreements.remove') }}
              </button>
            </div>
          </li>
        } @empty {
          @if (loaded()) {
            <li class="small muted">{{ i18n.t('ownAgreements.none') }}</li>
          }
        }
      </ul>
      <details>
        <summary>{{ i18n.t('ownAgreements.add') }}</summary>
        <form class="form" novalidate (submit)="$event.preventDefault(); add()">
          <div class="field">
            <label class="field-label" for="own-agreement-title">{{
              i18n.t('ownAgreements.name')
            }}</label>
            <input
              id="own-agreement-title"
              name="title"
              maxlength="160"
              [value]="typed().title"
              (input)="type('title', $event)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="own-agreement-number">{{
              i18n.t('ownAgreements.number')
            }}</label>
            <input
              id="own-agreement-number"
              name="number"
              maxlength="40"
              [value]="typed().number"
              (input)="type('number', $event)"
            />
          </div>
          @for (day of days; track day) {
            <div class="field">
              <label class="field-label" [for]="'own-agreement-' + day">{{
                i18n.t(dayKey(day))
              }}</label>
              <input
                type="date"
                [id]="'own-agreement-' + day"
                [name]="day"
                [value]="typed()[day]"
                (input)="type(day, $event)"
              />
            </div>
          }
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('ownAgreements.record') }}
          </button>
        </form>
      </details>
    </section>
  `,
})
export class OwnAgreements {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly profile = inject(CompanyProfile);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly days = DAYS;
  protected readonly agreements = signal<readonly OwnAgreement[]>([]);
  /** Until the list has been read, an empty one says nothing. */
  protected readonly loaded = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly typed = signal<Typed>(EMPTY);
  private readonly today = computed(() => localToday(this.profile.timeZone()));

  constructor() {
    void this.load();
  }

  protected type(field: keyof Typed, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.typed.update((typed) => ({ ...typed, [field]: value }));
  }

  protected dayKey(day: DayField): MessageKey {
    return `ownAgreements.${day}`;
  }

  protected state(one: OwnAgreement): string {
    return agreementState(datesOf(one), this.today());
  }

  protected stateKey(one: OwnAgreement): MessageKey {
    return `agreements.state.${agreementState(datesOf(one), this.today())}`;
  }

  protected meta(one: OwnAgreement): string {
    const date = agreementDay(this.i18n, one.concludedOn);
    return one.number === null
      ? this.i18n.t('ownAgreements.concluded', { date })
      : this.i18n.t('ownAgreements.numbered', { number: one.number, date });
  }

  protected lines(one: OwnAgreement): string[] {
    return ownAgreementLines(this.i18n, datesOf(one), this.today());
  }

  protected async add(): Promise<void> {
    const typed = this.typed();
    const added = await this.run(async () => {
      await this.api.send('POST', '/company-agreements', {
        id: crypto.randomUUID(),
        title: typed.title,
        number: typed.number,
        ...Object.fromEntries(DAYS.map((day) => [day, typed[day] === '' ? null : typed[day]])),
      });
      return this.i18n.t('ownAgreements.recorded', { title: typed.title.trim() });
    });
    if (added) this.typed.set(EMPTY);
  }

  protected async remove(one: OwnAgreement): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/company-agreements/${one.id}`);
      return this.i18n.t('ownAgreements.removed', { title: one.title });
    });
  }

  private async run(action: () => Promise<string>): Promise<boolean> {
    const restore = holdFocus(() => this.host.nativeElement.querySelector<HTMLElement>('.notice'));
    this.busy.set(true);
    let done = false;
    try {
      this.notice.set({ text: await action(), error: false });
      done = true;
    } catch (error: unknown) {
      this.fail(error);
    }
    await this.load();
    this.busy.set(false);
    restore();
    return done;
  }

  private async load(): Promise<void> {
    try {
      const { agreements } = await this.api.get<{ agreements: OwnAgreement[] }>(
        '/company-agreements',
      );
      this.agreements.set(agreements);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    const known =
      error instanceof ApiError
        ? (REFUSALS[error.reason ?? ''] ?? REFUSALS[error.field ?? ''])
        : null;
    const key = known ?? (error instanceof ApiError ? error.messageKey() : 'error.generic');
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
