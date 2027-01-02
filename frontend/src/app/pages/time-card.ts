import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  type ElementRef,
  inject,
  input,
  signal,
  viewChild,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { DaySession, EventType, MyDay, MyTime, SiteLabel } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Outbox } from '../offline/outbox';
import { workOrderIdOf } from '../offline/work-order-queue';
import { formatDistance, rankByDistance } from '../shared/geo';
import { matchesSearch } from '../shared/site-search';
import { Icon } from '../shared/icon';
import { mondayOf, shiftDays } from '../shared/today';
import { CARD_HEAD_STYLES, PILL_STYLES } from '../shared/card-styles';

const EVENTS_PATH = '/me/time-events';
/** The chooser offers a search field once it lists more sites than this. */
export const SEARCH_THRESHOLD = 8;

/** The local view of the day: server state with this device's unconfirmed actions applied. */
/**
 * Whether Today offers "Hand in this week" (decision of 6 December 2026): from the worker's last
 * planned day of the week, or Friday without a plan, until the week is handed in. A copy saved
 * before the server sent the week keeps the button, as before.
 */
export function handInDue(time: Pick<MyTime, 'date' | 'handIn'>): boolean {
  const week = time.handIn;
  if (week === undefined) return true;
  const monday = mondayOf(time.date);
  // A copy from an earlier week: this week has not been handed in yet.
  if (week.weekStart !== monday) return time.date >= shiftDays(monday, 4);
  if (week.state !== 'draft') return false;
  return time.date >= (week.lastPlannedDay ?? shiftDays(monday, 4));
}

interface Overlay {
  readonly state: 'off' | 'working' | 'on-break';
  readonly since: string | undefined;
  readonly openStart: {
    readonly eventId: string;
    readonly startedAt: string;
    /** The site of the open session, also when its start or link still waits in the outbox. */
    readonly worksiteId: string | null;
    readonly label: string | null;
    readonly linked: boolean;
  } | null;
}

/**
 * One-tap internal timekeeping that works offline. Each tap is stored in the
 * device outbox with a client-generated id before it is sent, and a resend is
 * a replay on the server, so nothing is lost or recorded twice. This is
 * internal working time, never an official registration.
 */
@Component({
  selector: 'flie-time-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [
    CARD_HEAD_STYLES,
    PILL_STYLES,
    `
      .time-card {
        display: grid;
        gap: 1rem;
        border-top: 4px solid var(--accent);
      }
      .time-card > * {
        margin: 0;
      }
      .time-card .card-head {
        margin: 0;
      }
      .time-card[data-state='on-break'] {
        border-top-color: var(--warn);
      }
      .time-status {
        justify-self: start;
        font-size: 1rem;
      }
      .btn-huge {
        min-height: 64px;
        font-size: 1.25rem;
      }
      .time-status:focus-visible {
        outline-offset: 3px;
      }
      .place {
        display: grid;
        gap: 0.125rem;
      }
      .place p {
        margin: 0;
      }
      .time-site {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem 0.75rem;
        font-size: 1.1875rem;
        font-weight: 700;
      }
      .time-site .link-button {
        font-size: 0.9375rem;
      }
      .time-site .muted {
        font-weight: 400;
      }
      /* Two buttons side by side on a phone: one line each, even in longer languages. */
      .time-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;
      }
      .time-actions .btn {
        padding-inline: 0.5rem;
        white-space: nowrap;
      }
      .official {
        display: grid;
        gap: 0.25rem;
      }
      .official p {
        margin: 0;
      }
      .worked {
        display: grid;
        gap: 0.5rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border);
      }
      .worked p {
        margin: 0;
      }
      .time-total {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.5rem;
        font-weight: 600;
      }
      .sessions .row {
        padding: 0.375rem 0;
        font-variant-numeric: tabular-nums;
      }
      .hand-in {
        justify-self: start;
      }
      .chooser {
        margin: 0;
      }
      .chooser-group {
        margin: 0.75rem 0 0.25rem;
        color: var(--muted);
        font-size: 0.875rem;
        font-weight: 600;
      }
      .site-search {
        margin: 0.75rem 0 0;
      }
      .locate {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        align-items: center;
      }
      .notice > :last-child {
        margin-bottom: 0;
      }
      .internal-note {
        font-size: 0.8125rem;
      }
    `,
  ],
  template: `
    <section
      class="card time-card"
      [attr.data-state]="ready() ? state() : null"
      aria-labelledby="time-heading"
    >
      <div class="card-head">
        <span class="card-icon"><flie-icon name="today" /></span>
        <h2 id="time-heading">{{ i18n.t('time.title') }}</h2>
      </div>

      <!-- An account without a worker record has no working time: only the explanation below. -->
      <p
        #status
        class="pill time-status"
        [hidden]="noWorker()"
        [attr.data-tone]="statusTone()"
        role="status"
        aria-live="polite"
        tabindex="-1"
      >
        @if (!ready()) {
          {{ i18n.t('common.loading') }}
        } @else {
          @switch (state()) {
            @case ('working') {
              {{ i18n.t('time.working', { time: clock(overlay().openStart?.startedAt) }) }}
            }
            @case ('on-break') {
              {{ i18n.t('time.onBreak', { time: clock(overlay().since) }) }}
            }
            @default {
              {{ i18n.t('time.off') }}
            }
          }
        }
      </p>

      @if (noWorker()) {
        <p>{{ i18n.t('error.no-worker') }}</p>
      } @else if (!ready()) {
        <!-- Nothing to tap until the day is known: an unlinked member must never see Start work. -->
      } @else {
        <!-- The main action sits straight under the status, above anything whose height varies,
             so Start work and Stop work stay in the same place (decision of 6 December 2026). -->
        @if (state() === 'off') {
          <button type="button" class="btn btn-primary btn-block btn-huge" (click)="act('start')">
            {{ i18n.t('time.start') }}
          </button>
        } @else {
          <div class="time-actions">
            @if (state() === 'working') {
              <button type="button" class="btn btn-secondary btn-large" (click)="act('break')">
                {{ i18n.t('time.break') }}
              </button>
            } @else {
              <button type="button" class="btn btn-secondary btn-large" (click)="act('resume')">
                {{ i18n.t('time.resume') }}
              </button>
            }
            <button type="button" class="btn btn-primary btn-large" (click)="act('stop')">
              {{ i18n.t('time.stop') }}
            </button>
          </div>
        }

        <div class="place">
          @if (state() === 'off') {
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
          } @else if (overlay().openStart; as session) {
            <p class="time-site">
              @if (session.label) {
                {{ i18n.t('time.at', { site: session.label }) }}
                @if (session.linked) {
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
          @if (siteAddress(); as address) {
            <p class="muted time-address">{{ address }}</p>
          }
          @if (plannedElsewhere(); as planned) {
            <p class="muted small">{{ i18n.t('time.plannedToday', { site: planned }) }}</p>
          }
        </div>

        @if (officialLink(); as link) {
          <div class="official">
            <a
              class="btn btn-secondary btn-block"
              [href]="link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <flie-icon name="official" />
              {{ i18n.t('time.officialRegister') }}
            </a>
            <p class="small muted">
              {{ online() ? i18n.t('time.officialNote') : i18n.t('time.officialOffline') }}
            </p>
          </div>
        }
      }

      @if (chooser(); as purpose) {
        <fieldset class="chooser">
          <legend>{{ i18n.t('time.chooserTitle') }}</legend>
          @if (canLocate) {
            <p class="locate">
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="locating()"
                (click)="useLocation()"
              >
                {{ locating() ? i18n.t('time.locating') : i18n.t('time.useLocation') }}
              </button>
              @if (locationNote(); as note) {
                <span class="small" role="status">{{ note }}</span>
              }
            </p>
          }
          @if (searchable()) {
            <div class="field site-search">
              <label class="field-label" for="site-search">{{ i18n.t('time.searchSites') }}</label>
              <input
                id="site-search"
                type="search"
                autocomplete="off"
                enterkeyhint="search"
                aria-describedby="site-search-hint"
                [value]="query()"
                (input)="query.set($any($event.target).value)"
                (keydown.enter)="$event.preventDefault()"
              />
              <span id="site-search-hint" class="muted small">{{ i18n.t('time.searchHint') }}</span>
            </div>
            <p class="small" role="status" aria-live="polite">
              @if (query().trim() !== '') {
                @if (matchCount() === 0) {
                  {{ i18n.t('time.searchNone', { query: query().trim() }) }}
                } @else {
                  {{
                    i18n.t('time.searchCount', { count: matchCount(), total: otherSites().length })
                  }}
                }
              }
            </p>
          }
          @if (plannedSites().length > 0) {
            <p class="chooser-group">{{ i18n.t('time.plannedSites') }}</p>
            @for (site of plannedSites(); track site.id) {
              <label class="choice">
                <input
                  type="radio"
                  name="site"
                  [value]="site.id"
                  [checked]="pick() === site.id"
                  (change)="pick.set(site.id)"
                />
                {{ site.label }}
                @if (distanceText(site.id); as distance) {
                  <span class="muted small">{{ distance }}</span>
                }
              </label>
            }
          }
          @if (visibleOtherSites().length > 0) {
            <p class="chooser-group">{{ i18n.t('time.otherSites') }}</p>
            @for (site of visibleOtherSites(); track site.id) {
              <label class="choice">
                <input
                  type="radio"
                  name="site"
                  [value]="site.id"
                  [checked]="pick() === site.id"
                  (change)="pick.set(site.id)"
                />
                {{ site.label }}
                @if (distanceText(site.id); as distance) {
                  <span class="muted small">{{ distance }}</span>
                }
              </label>
            }
          }
          @if (purpose === 'start') {
            <label class="choice">
              <input
                type="radio"
                name="site"
                value=""
                [checked]="pick() === ''"
                (change)="pick.set('')"
              />
              {{ i18n.t('time.pendingOption') }}
            </label>
          }
          <div class="form-row">
            <button
              type="button"
              class="btn btn-primary"
              [disabled]="purpose === 'link' && pick() === ''"
              (click)="confirmChooser(purpose)"
            >
              {{ i18n.t('time.useSite') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="closeChooser()">
              {{ i18n.t('common.cancel') }}
            </button>
          </div>
        </fieldset>
      }

      @if (notice(); as notice) {
        <div class="notice" [class.notice-error]="notice.error" role="alert">
          <p>{{ notice.text }}</p>
        </div>
      }
      @if (unsent().length > 0) {
        <div class="notice notice-pending">
          <p>{{ i18n.t('time.waiting', { count: unsent().length }) }}</p>
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="syncing()"
            (click)="syncNow()"
          >
            {{ i18n.t('time.syncNow') }}
          </button>
        </div>
      }
      @for (action of rejectedTimeActions(); track action.id) {
        <div class="notice notice-error" role="alert">
          <p>
            {{
              i18n.t('time.rejected', {
                action: actionLabel(action.body['type']),
                time: clock(action.body['occurredAt'] ?? action.capturedAt),
              })
            }}
            {{ reasonText(action.reason) }}
          </p>
          <button type="button" class="btn btn-secondary" (click)="discard(action.id)">
            {{ i18n.t('time.discard') }}
          </button>
        </div>
      }
      @if (!storageOk()) {
        <p class="notice notice-error">{{ i18n.t('time.noStorage') }}</p>
      }

      @if (time(); as time) {
        @if (time.sessions.length > 0) {
          <div class="worked">
            <p class="time-total">
              {{ i18n.t('time.workedToday', { duration: duration(workedToday()) }) }}
            </p>
            <ul class="rows small sessions">
              @for (session of time.sessions; track session.startEventId) {
                <li class="row">{{ sessionLine(session) }}</li>
              }
            </ul>
            <!-- Once a week, after the day's hours: kept away from the start and stop buttons. -->
            @if (state() === 'off' && !unsentTimes() && handInShown()) {
              <button type="button" class="btn btn-secondary hand-in" (click)="handIn()">
                {{ i18n.t('time.handIn') }}
              </button>
            }
          </div>
        }
      }
      <p class="muted internal-note">{{ i18n.t('time.internalNote') }}</p>
    </section>
  `,
})
export class TimeCard implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly outbox = inject(Outbox);
  private readonly cache = inject(AccountCache);
  private readonly status = viewChild<ElementRef<HTMLElement>>('status');

  /** Today's planned assignments, from GET /me/day (or its cached copy). */
  readonly day = input<MyDay | null>(null);
  /** A site id from a scanned site QR code (/?site=…); preselects it for explicit confirmation. */
  readonly scannedSiteId = input<string | null>(null);
  /**
   * False while the page is still asking for today's plan. The card waits for that answer
   * before asking for the day's time, so an account without a worker record is not sent a
   * request that can only be refused. Standalone, the card does not wait.
   */
  readonly dayKnown = input(true);
  private resolveDayKnown: () => void = () => undefined;
  private readonly dayAnswered = new Promise<void>((resolve) => {
    this.resolveDayKnown = resolve;
  });
  private readonly watchDay = effect(() => {
    if (this.dayKnown()) this.resolveDayKnown();
  });
  protected readonly canLocate = typeof navigator !== 'undefined' && 'geolocation' in navigator;
  protected readonly locating = signal(false);
  protected readonly locationNote = signal<string | null>(null);
  /** Distances from the last position request; the position itself is never kept. */
  private readonly distances = signal<ReadonlyMap<string, number>>(new Map());

  protected readonly time = signal<MyTime | null>(null);
  protected readonly handInShown = computed(() => {
    const time = this.time();
    return time !== null && handInDue(time);
  });
  protected readonly syncing = signal(false);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly chooser = signal<'start' | 'link' | null>(null);
  protected readonly pick = signal('');
  /** The server answered that the member has no worker record, so there is nothing to start. */
  private readonly serverNoWorker = signal(false);
  /** The member has no worker record, as the server said or as today's plan shows. */
  protected readonly noWorker = computed(
    () => this.serverNoWorker() || this.day()?.worker === null,
  );
  /** False until the day is known from this device, its waiting actions or the server. */
  protected readonly ready = signal(false);
  protected readonly storageOk = signal(true);
  private readonly labels = signal<SiteLabel[]>([]);
  /** '' means "site pending"; undefined means "use the default". */
  private readonly chosenId = signal<string | undefined>(undefined);
  private readonly now = signal(Date.now());
  private loadedAt = Date.now();
  /** Numbers each refresh, so an answer that arrives after a newer request was sent is ignored. */
  private refreshes = 0;
  private timer: ReturnType<typeof setInterval> | undefined;
  private readonly onOnline = (): void => {
    this.online.set(true);
    void this.syncNow();
  };
  private readonly onOffline = (): void => {
    this.online.set(false);
  };

  /** Whether something other than a work-order action still waits, such as a tap on this card. */
  protected readonly unsentTimes = computed(() =>
    this.outbox.pending().some((action) => workOrderIdOf(action) === null),
  );
  /**
   * What the card says is waiting. A work-order action on its first try says so on its own order:
   * a line here would appear and go above the order's button, and move it under a finger.
   */
  protected readonly unsent = computed(() => {
    const pending = this.outbox.pending();
    return this.unsentTimes() || pending.some(({ attempts }) => attempts > 0) ? pending : [];
  });

  /** Refused time actions; a refused work-order action is shown on its order instead. */
  protected readonly rejectedTimeActions = computed(() =>
    this.outbox.rejected().filter((action) => action.path.startsWith(EVENTS_PATH)),
  );
  protected readonly open = computed(
    () => this.time()?.sessions.find((session) => session.endedAt === null) ?? null,
  );
  protected readonly overlay = computed<Overlay>(() => {
    const time = this.time();
    const open = this.open();
    let state: Overlay['state'] = time?.state ?? 'off';
    let since = time?.events.at(-1)?.occurredAt;
    let openStart: Overlay['openStart'] =
      open === null
        ? null
        : {
            eventId: open.startEventId,
            startedAt: open.startedAt,
            worksiteId: open.worksiteId,
            label: open.worksiteLabel,
            linked: open.siteLinked,
          };
    for (const action of [...this.outbox.confirmed(), ...this.outbox.pending()]) {
      if (action.path === EVENTS_PATH) {
        const type = action.body['type'] as EventType;
        const at = action.body['occurredAt'] as string;
        since = at;
        if (type === 'start') {
          state = 'working';
          openStart = {
            eventId: action.id,
            startedAt: at,
            worksiteId: (action.body['worksiteId'] as string | null | undefined) ?? null,
            label: action.meta['label'] ?? null,
            linked: false,
          };
        } else if (type === 'break') {
          state = 'on-break';
        } else if (type === 'resume') {
          state = 'working';
        } else {
          state = 'off';
          openStart = null;
        }
      } else if (openStart !== null && action.path.includes(openStart.eventId)) {
        openStart = {
          ...openStart,
          worksiteId:
            (action.body['worksiteId'] as string | null | undefined) ?? openStart.worksiteId,
          label: action.meta['label'] ?? openStart.label,
          linked: true,
        };
      }
    }
    return { state, since, openStart };
  });
  protected readonly state = computed(() => this.overlay().state);
  /** The status pill's colour, which only repeats what its words say. */
  protected readonly statusTone = computed(() => {
    if (!this.ready()) return null;
    const state = this.state();
    return state === 'working' ? 'ok' : state === 'on-break' ? 'warn' : null;
  });
  protected readonly plannedSites = computed<SiteLabel[]>(
    () =>
      this.day()?.assignments.map((a) => ({
        id: a.worksite.id,
        label: a.worksite.label,
        latitude: a.worksite.latitude ?? null,
        longitude: a.worksite.longitude ?? null,
      })) ?? [],
  );
  protected readonly otherSites = computed(() => {
    const planned = new Set(this.plannedSites().map((site) => site.id));
    const others = this.labels().filter((site) => !planned.has(site.id));
    const distances = this.distances();
    if (distances.size === 0) return others;
    // Nearest first after a location request; sites without coordinates keep their order at the end.
    return [...others].sort(
      (a, b) => (distances.get(a.id) ?? Infinity) - (distances.get(b.id) ?? Infinity),
    );
  });
  /** What the worker typed in the chooser's search field; kept on the device only. */
  protected readonly query = signal('');
  /** Long lists get a search field; short ones stay a plain list. */
  protected readonly searchable = computed(
    () => this.plannedSites().length + this.otherSites().length > SEARCH_THRESHOLD,
  );
  /**
   * Other sites whose name matches the search. Planned sites and "choose later" are always
   * listed separately. Addresses of unplanned sites never reach the device (ADR 0005), so
   * the search matches names.
   */
  private readonly matchingOtherSites = computed(() => {
    const query = this.searchable() ? this.query() : '';
    return this.otherSites().filter((site) => matchesSearch(query, [site.label]));
  });
  protected readonly matchCount = computed(() => this.matchingOtherSites().length);
  /** The matches, plus the selected site so a choice never disappears while typing. */
  protected readonly visibleOtherSites = computed(() => {
    const matching = new Set(this.matchingOtherSites().map((site) => site.id));
    const picked = this.pick();
    return this.otherSites().filter((site) => matching.has(site.id) || site.id === picked);
  });
  /** One planned site is the default; with none or several the worker chooses, or starts with the site pending. */
  protected readonly chosenSite = computed<SiteLabel | null>(() => {
    const chosen = this.chosenId();
    const all = [...this.plannedSites(), ...this.labels()];
    if (chosen !== undefined) return all.find((site) => site.id === chosen) ?? null;
    const planned = this.plannedSites();
    return planned.length === 1 ? (planned[0] ?? null) : null;
  });
  /** The site shown on the card: the one the worker is at, or about to start at. */
  private readonly shownSiteId = computed<string | null>(() =>
    this.state() === 'off'
      ? (this.chosenSite()?.id ?? null)
      : // The overlay knows a start that still waits offline; the server's copy does not yet.
        (this.overlay().openStart?.worksiteId ?? null),
  );
  /** The address of the site shown on the card, when it is planned today. */
  protected readonly siteAddress = computed<string | null>(() => {
    const siteId = this.shownSiteId();
    if (siteId === null) return null;
    const site = this.day()?.assignments.find((a) => a.worksite.id === siteId)?.worksite;
    return site?.address ?? null;
  });
  /**
   * The one site planned today, when the card shows another one or none: Today has no separate
   * site card for a worker with one site, so the plan must stay visible here.
   */
  protected readonly plannedElsewhere = computed<string | null>(() => {
    const assignments = this.day()?.assignments ?? [];
    const planned = assignments.length === 1 ? assignments[0]?.worksite : undefined;
    if (planned === undefined || planned.id === this.shownSiteId()) return null;
    return planned.address ? `${planned.label}, ${planned.address}` : planned.label;
  });
  /** Whether the browser reports a connection; the official service cannot open without one. */
  protected readonly online = signal(navigator.onLine);
  /**
   * The official Check In and Out at Work link of the site the worker is at or about to start
   * at, when it is one of their planned sites today: links come with the address (ADR 0005).
   * Opening it registers nothing by itself; the worker registers in the government service.
   */
  protected readonly officialLink = computed<string | null>(() => {
    const siteId = this.shownSiteId();
    if (siteId === null) return null;
    const site = this.day()?.assignments.find((a) => a.worksite.id === siteId)?.worksite;
    return site?.officialAttendanceUrl ?? null;
  });
  /** Includes the running part of an open session, refreshed every 30 seconds. */
  protected readonly workedToday = computed(() => {
    const time = this.time();
    if (time === null) return 0;
    const running = time.state === 'working' ? Math.max(0, this.now() - this.loadedAt) : 0;
    return time.workedTodayMs + running;
  });

  ngOnInit(): void {
    void this.startUp();
    this.timer = setInterval(() => {
      this.now.set(Date.now());
    }, 30_000);
    window.addEventListener('online', this.onOnline);
    window.addEventListener('offline', this.onOffline);
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
    window.removeEventListener('online', this.onOnline);
    window.removeEventListener('offline', this.onOffline);
  }

  private async startUp(): Promise<void> {
    this.storageOk.set(await this.outbox.persistent());
    await this.outbox.load();
    const cached = await this.cache.get<MyTime>('time');
    if (cached !== undefined && this.time() === null) this.time.set(cached);
    // A saved day or a waiting tap shows at once, so the card works offline without waiting.
    if (cached !== undefined || this.outbox.pending().length > 0) this.ready.set(true);
    await this.dayAnswered;
    try {
      await this.syncNow();
    } finally {
      // Answered, refused or offline: show the card either way, as before.
      this.ready.set(true);
    }
    await this.applyScannedSite();
  }

  /** A scanned code only preselects a site; nothing is recorded until the worker taps Start work. */
  private async applyScannedSite(): Promise<void> {
    const scanned = this.scannedSiteId();
    if (scanned === null) return;
    await this.loadLabels();
    const site = [...this.plannedSites(), ...this.labels()].find(
      (candidate) => candidate.id === scanned,
    );
    if (site === undefined) {
      this.notice.set({ text: this.i18n.t('time.scanUnknown'), error: true });
      return;
    }
    this.chosenId.set(site.id);
    this.notice.set({ text: this.i18n.t('time.scanned', { site: site.label }), error: false });
  }

  private async loadLabels(): Promise<void> {
    if (this.labels().length > 0) return;
    try {
      const sites = (await this.api.get<{ sites: SiteLabel[] }>('/site-labels')).sites;
      this.labels.set(sites);
      await this.cache.put('site-labels', sites);
    } catch {
      // Offline: use the last list this device saw, plus planned sites and "choose later".
      this.labels.set((await this.cache.get<SiteLabel[]>('site-labels')) ?? []);
    }
  }

  /**
   * One foreground position request, only when the worker asks. Sites are
   * ranked on the device; the position is neither stored nor sent anywhere.
   */
  protected useLocation(): void {
    this.locating.set(true);
    this.locationNote.set(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const here = { latitude: position.coords.latitude, longitude: position.coords.longitude };
        const ranked = rankByDistance([...this.plannedSites(), ...this.labels()], here);
        this.distances.set(new Map(ranked.map((entry) => [entry.site.id, entry.meters])));
        const nearest = ranked[0];
        if (nearest === undefined) {
          this.locationNote.set(this.i18n.t('time.locationNoSites'));
        } else {
          this.pick.set(nearest.site.id);
          this.locationNote.set(this.i18n.t('time.locationNearest', { site: nearest.site.label }));
        }
        this.locating.set(false);
      },
      (error) => {
        const key =
          error.code === error.PERMISSION_DENIED ? 'time.locationDenied' : 'time.locationFailed';
        this.locationNote.set(this.i18n.t(key));
        this.locating.set(false);
      },
      { enableHighAccuracy: false, timeout: 15_000, maximumAge: 300_000 },
    );
  }

  protected distanceText(siteId: string): string | null {
    const meters = this.distances().get(siteId);
    return meters === undefined ? null : formatDistance(meters, this.i18n.locale());
  }

  /** Sends waiting actions (start-up, reconnect, a new tap or the button), then refreshes. */
  protected async syncNow(): Promise<void> {
    this.syncing.set(true);
    try {
      const outcome = await this.outbox.sync();
      if (outcome === 'signed-out')
        this.notice.set({ text: this.i18n.t('time.signInAgain'), error: true });
      if (outcome === 'throttled')
        this.notice.set({ text: this.i18n.t('time.throttled'), error: false });
    } finally {
      this.syncing.set(false);
    }
    await this.refresh();
  }

  private async refresh(): Promise<void> {
    // No worker record, as today's plan says: there is no working time to ask for.
    if (this.day()?.worker === null) {
      this.time.set(null);
      return;
    }
    const request = ++this.refreshes;
    // A tap confirmed while this request is on its way may be missing from its answer.
    const included = this.outbox.confirmed();
    try {
      const time = await this.api.get<MyTime>('/me/time');
      // An older answer arriving late would show the day as it was before a tap.
      if (request !== this.refreshes) return;
      this.time.set(time);
      this.outbox.clearConfirmed(included);
      this.serverNoWorker.set(false);
      this.loadedAt = Date.now();
      this.now.set(this.loadedAt);
      await this.cache.put('time', time);
    } catch (error: unknown) {
      if (error instanceof ApiError && error.reason === 'no-worker') {
        this.time.set(null);
        this.serverNoWorker.set(true);
      }
      // Offline: keep the cached view with this device's actions applied.
    }
  }

  protected async openChooser(purpose: 'start' | 'link'): Promise<void> {
    this.pick.set(purpose === 'start' ? (this.chosenSite()?.id ?? '') : '');
    this.chooser.set(purpose);
    await this.loadLabels();
  }

  protected async confirmChooser(purpose: 'start' | 'link'): Promise<void> {
    if (purpose === 'start') {
      this.chosenId.set(this.pick());
      this.closeChooser();
      return;
    }
    const open = this.overlay().openStart;
    if (open === null || this.pick() === '') return;
    const label =
      [...this.plannedSites(), ...this.labels()].find((site) => site.id === this.pick())?.label ??
      '';
    // The start may itself still be in the outbox; its id is known, so the link can queue behind it.
    await this.outbox.add(
      `${EVENTS_PATH}/${open.eventId}/site`,
      { id: crypto.randomUUID(), worksiteId: this.pick() },
      { label },
    );
    this.closeChooser();
    await this.syncNow();
  }

  protected closeChooser(): void {
    this.chooser.set(null);
    this.query.set('');
    // The chooser and its buttons go away; focus the state line instead of losing focus to the page.
    this.focusStatus();
  }

  private focusStatus(): void {
    this.status()?.nativeElement.focus({ preventScroll: false });
  }

  /** Stores the tap first, shows it at once, then tries to send it. */
  protected async act(type: EventType): Promise<void> {
    const site = type === 'start' ? this.chosenSite() : null;
    const occurredAt = new Date().toISOString();
    try {
      await this.outbox.add(
        EVENTS_PATH,
        { id: crypto.randomUUID(), type, occurredAt, worksiteId: site?.id ?? null },
        site === null ? {} : { label: site.label },
      );
    } catch {
      this.notice.set({ text: this.i18n.t('error.generic'), error: true });
      return;
    }
    this.notice.set({
      text: this.i18n.t('time.recorded', { time: this.clock(occurredAt) }),
      error: false,
    });
    // The button just pressed is replaced; keep keyboard and screen-reader users on the new state.
    this.focusStatus();
    await this.syncNow();
  }

  /** Hands in this week for review; time recorded later in the week still counts until approval. */
  protected async handIn(): Promise<void> {
    const date = this.time()?.date;
    if (date === undefined) return;
    try {
      await this.api.send('POST', '/me/timesheets/submit', { week: mondayOf(date) });
      this.notice.set({ text: this.i18n.t('time.handedIn'), error: false });
      // Handed in: the button goes until next week; the server says so on the next refresh.
      this.time.update((time) =>
        time === null
          ? null
          : {
              ...time,
              handIn: {
                weekStart: mondayOf(date),
                lastPlannedDay: time.handIn?.lastPlannedDay ?? null,
                state: 'submitted',
              },
            },
      );
    } catch (error: unknown) {
      this.notice.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    }
  }

  protected async discard(id: string): Promise<void> {
    await this.outbox.discard(id);
  }

  protected actionLabel(type: unknown): string {
    const labels: Record<string, string> = {
      start: this.i18n.t('time.start'),
      break: this.i18n.t('time.break'),
      resume: this.i18n.t('time.resume'),
      stop: this.i18n.t('time.stop'),
    };
    return typeof type === 'string'
      ? (labels[type] ?? this.i18n.t('time.chooseSite'))
      : this.i18n.t('time.chooseSite');
  }

  protected reasonText(reason: string | null): string {
    return this.i18n.t(new ApiError(409, reason, null).messageKey());
  }

  protected clock(iso: unknown): string {
    if (typeof iso !== 'string') return '';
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
