import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { DaySession, EventType, MyDay, MyTime, SiteLabel } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';

interface PendingAction {
  readonly id: string;
  readonly type: EventType;
  readonly occurredAt: string;
  readonly worksiteId: string | null;
}

/**
 * One-tap internal timekeeping. Each action gets a client-generated id once,
 * and a retry resends exactly the same request, so it can never be recorded
 * twice. This is internal working time, never an official registration.
 */
@Component({
  selector: 'flie-time-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card card-accent time-card" aria-labelledby="time-heading">
      <h2 id="time-heading">{{ i18n.t('time.title') }}</h2>

      <p class="time-status" role="status" aria-live="polite">
        @switch (state()) {
          @case ('working') {
            <span class="dot dot-working" aria-hidden="true"></span
            >{{ i18n.t('time.working', { time: clock(open()?.startedAt) }) }}
          }
          @case ('on-break') {
            <span class="dot dot-break" aria-hidden="true"></span
            >{{ i18n.t('time.onBreak', { time: clock(lastEventAt()) }) }}
          }
          @default {
            {{ i18n.t('time.off') }}
          }
        }
      </p>

      @if (noWorker()) {
        <p>{{ i18n.t('error.no-worker') }}</p>
      } @else if (state() === 'off') {
        <p class="time-site">
          @if (chosenSite(); as site) {
            {{ i18n.t('time.at', { site: site.label }) }}
          } @else {
            {{ i18n.t('time.sitePending') }}
          }
          <button type="button" class="link-button" (click)="openChooser('start')">
            {{ i18n.t('time.changeSite') }}
          </button>
        </p>
        <button
          type="button"
          class="btn btn-primary btn-block btn-huge"
          [disabled]="busy()"
          (click)="act('start')"
        >
          {{ i18n.t('time.start') }}
        </button>
      } @else {
        @if (open(); as session) {
          <p class="time-site">
            @if (session.worksiteLabel) {
              {{ i18n.t('time.at', { site: session.worksiteLabel }) }}
              @if (session.siteLinked) {
                <span class="muted small">({{ i18n.t('time.linkedAfter') }})</span>
              }
            } @else {
              <span class="badge" data-status="pending">{{ i18n.t('time.sitePending') }}</span>
              <button type="button" class="link-button" (click)="openChooser('link')">
                {{ i18n.t('time.chooseSite') }}
              </button>
            }
          </p>
        }
        <div class="time-actions">
          @if (state() === 'working') {
            <button
              type="button"
              class="btn btn-secondary btn-large"
              [disabled]="busy()"
              (click)="act('break')"
            >
              {{ i18n.t('time.break') }}
            </button>
          } @else {
            <button
              type="button"
              class="btn btn-secondary btn-large"
              [disabled]="busy()"
              (click)="act('resume')"
            >
              {{ i18n.t('time.resume') }}
            </button>
          }
          <button
            type="button"
            class="btn btn-primary btn-large"
            [disabled]="busy()"
            (click)="act('stop')"
          >
            {{ i18n.t('time.stop') }}
          </button>
        </div>
      }

      @if (chooser(); as purpose) {
        <fieldset class="chooser">
          <legend>{{ i18n.t('time.chooserTitle') }}</legend>
          @if (plannedSites().length > 0) {
            <p class="chooser-group">{{ i18n.t('time.plannedSites') }}</p>
            @for (site of plannedSites(); track site.id) {
              <label class="choice"
                ><input
                  type="radio"
                  name="site"
                  [value]="site.id"
                  [checked]="pick() === site.id"
                  (change)="pick.set(site.id)"
                />
                {{ site.label }}</label
              >
            }
          }
          @if (otherSites().length > 0) {
            <p class="chooser-group">{{ i18n.t('time.otherSites') }}</p>
            @for (site of otherSites(); track site.id) {
              <label class="choice"
                ><input
                  type="radio"
                  name="site"
                  [value]="site.id"
                  [checked]="pick() === site.id"
                  (change)="pick.set(site.id)"
                />
                {{ site.label }}</label
              >
            }
          }
          @if (purpose === 'start') {
            <label class="choice"
              ><input
                type="radio"
                name="site"
                value=""
                [checked]="pick() === ''"
                (change)="pick.set('')"
              />
              {{ i18n.t('time.pendingOption') }}</label
            >
          }
          <div class="form-row">
            <button
              type="button"
              class="btn btn-primary"
              [disabled]="busy() || (purpose === 'link' && pick() === '')"
              (click)="confirmChooser(purpose)"
            >
              {{ i18n.t('time.useSite') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="chooser.set(null)">
              {{ i18n.t('common.cancel') }}
            </button>
          </div>
        </fieldset>
      }

      @if (notice(); as notice) {
        <div class="notice" [class.notice-error]="notice.error" role="alert">
          <p>{{ notice.text }}</p>
          @if (retry()) {
            <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="send()">
              {{ i18n.t('time.retry') }}
            </button>
          }
        </div>
      }

      @if (time(); as time) {
        @if (time.sessions.length > 0) {
          <p class="time-total">
            {{ i18n.t('time.workedToday', { duration: duration(workedToday()) }) }}
          </p>
          <ul class="rows small">
            @for (session of time.sessions; track session.startEventId) {
              <li class="row">{{ sessionLine(session) }}</li>
            }
          </ul>
        }
      }
      <p class="muted small">{{ i18n.t('time.internalNote') }}</p>
    </section>
  `,
})
export class TimeCard implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  /** Today's planned assignments, from GET /me/day. */
  readonly day = input<MyDay | null>(null);

  protected readonly time = signal<MyTime | null>(null);
  protected readonly busy = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly retry = signal(false);
  protected readonly chooser = signal<'start' | 'link' | null>(null);
  protected readonly pick = signal('');
  /** The member has no worker record, so there is nothing to start. */
  protected readonly noWorker = signal(false);
  private readonly labels = signal<SiteLabel[]>([]);
  /** '' means "site pending"; undefined means "use the default". */
  private readonly chosenId = signal<string | undefined>(undefined);
  private readonly now = signal(Date.now());
  private pending: PendingAction | null = null;
  private timer: ReturnType<typeof setInterval> | undefined;

  protected readonly state = computed(() => this.time()?.state ?? 'off');
  protected readonly open = computed(
    () => this.time()?.sessions.find((session) => session.endedAt === null) ?? null,
  );
  protected readonly lastEventAt = computed(() => this.time()?.events.at(-1)?.occurredAt);
  protected readonly plannedSites = computed<SiteLabel[]>(
    () =>
      this.day()?.assignments.map((a) => ({ id: a.worksite.id, label: a.worksite.label })) ?? [],
  );
  protected readonly otherSites = computed(() => {
    const planned = new Set(this.plannedSites().map((site) => site.id));
    return this.labels().filter((site) => !planned.has(site.id));
  });
  /** One planned site is the default; with none or several the worker chooses, or starts with the site pending. */
  protected readonly chosenSite = computed<SiteLabel | null>(() => {
    const chosen = this.chosenId();
    const all = [...this.plannedSites(), ...this.labels()];
    if (chosen !== undefined) return all.find((site) => site.id === chosen) ?? null;
    const planned = this.plannedSites();
    return planned.length === 1 ? (planned[0] ?? null) : null;
  });
  /** Includes the running part of an open session, refreshed every 30 seconds. */
  protected readonly workedToday = computed(() => {
    const time = this.time();
    if (time === null) return 0;
    const open = this.open();
    const running =
      open !== null && time.state === 'working' ? Math.max(0, this.now() - this.loadedAt) : 0;
    return time.workedTodayMs + running;
  });
  private loadedAt = Date.now();

  ngOnInit(): void {
    void this.refresh();
    this.timer = setInterval(() => {
      this.now.set(Date.now());
    }, 30_000);
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  private async refresh(): Promise<void> {
    try {
      this.time.set(await this.api.get<MyTime>('/me/time'));
      this.loadedAt = Date.now();
      this.now.set(this.loadedAt);
    } catch (error: unknown) {
      if (error instanceof ApiError && error.reason === 'no-worker') {
        this.time.set(null);
        this.noWorker.set(true);
      }
    }
  }

  protected async openChooser(purpose: 'start' | 'link'): Promise<void> {
    this.pick.set(purpose === 'start' ? (this.chosenSite()?.id ?? '') : '');
    this.chooser.set(purpose);
    if (this.labels().length === 0) {
      try {
        this.labels.set((await this.api.get<{ sites: SiteLabel[] }>('/site-labels')).sites);
      } catch {
        // Offline: planned sites and "choose later" remain available.
      }
    }
  }

  protected async confirmChooser(purpose: 'start' | 'link'): Promise<void> {
    if (purpose === 'start') {
      this.chosenId.set(this.pick());
      this.chooser.set(null);
      return;
    }
    const open = this.open();
    if (open === null || this.pick() === '') return;
    this.busy.set(true);
    try {
      await this.api.send('POST', `/me/time-events/${open.startEventId}/site`, {
        id: crypto.randomUUID(),
        worksiteId: this.pick(),
      });
      this.chooser.set(null);
      await this.refresh();
    } catch (error: unknown) {
      this.notice.set({ text: this.message(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  protected async act(type: EventType): Promise<void> {
    this.pending = {
      id: crypto.randomUUID(),
      type,
      occurredAt: new Date().toISOString(),
      worksiteId: type === 'start' ? (this.chosenSite()?.id ?? null) : null,
    };
    await this.send();
  }

  /** Sends the pending action; a retry reuses its id and time, so the server sees a replay. */
  protected async send(): Promise<void> {
    const action = this.pending;
    if (action === null) return;
    this.busy.set(true);
    this.notice.set(null);
    this.retry.set(false);
    try {
      await this.api.send('POST', '/me/time-events', action);
      this.pending = null;
      this.notice.set({
        text: this.i18n.t('time.recorded', { time: this.clock(action.occurredAt) }),
        error: false,
      });
    } catch (error: unknown) {
      const offline = error instanceof ApiError && error.status === 0;
      // Network failures may or may not have reached the server: keep the action for an identical retry.
      this.retry.set(offline || (error instanceof ApiError && error.status >= 500));
      if (!this.retry()) this.pending = null;
      this.notice.set({
        text: offline ? this.i18n.t('time.offline') : this.message(error),
        error: true,
      });
    } finally {
      this.busy.set(false);
      await this.refresh();
    }
  }

  private message(error: unknown): string {
    return this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic');
  }

  protected clock(iso: string | undefined): string {
    if (iso === undefined) return '';
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected duration(ms: number): string {
    const minutes = Math.floor(ms / 60_000);
    return this.i18n.t('time.duration', { h: Math.floor(minutes / 60), m: minutes % 60 });
  }

  protected sessionLine(session: DaySession): string {
    return this.i18n.t('time.sessionLine', {
      from: this.clock(session.startedAt),
      to: session.endedAt === null ? this.i18n.t('time.now') : this.clock(session.endedAt),
      site: session.worksiteLabel ?? this.i18n.t('time.sitePending'),
      duration: this.duration(session.workedMs),
    });
  }
}
