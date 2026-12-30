import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  untracked,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Assignment, WorkOrder, WorkOrderAction, WorkOrderOutcome } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { Icon } from '../shared/icon';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { PhotoQueue } from '../offline/photo-queue';
import { refusalError } from '../offline/refusal';
import {
  queuedAction,
  withQueuedActions,
  workOrderActionPath,
  workOrderIdOf,
  type QueuedWorkOrderAction,
} from '../offline/work-order-queue';
import { afterPaint } from '../shared/focus';
import { localToday } from '../shared/today';
import { WorkOrderPhotos } from './work-order-photos';
import { WorkOrderMaterials } from './work-order-materials';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { WorkOrderSignature } from './work-order-signature';

interface Notice {
  readonly text: string;
  readonly error: boolean;
}

/** An action waiting for its note: completing (optional note) or sending back (reason required). */
interface PendingNote {
  readonly orderId: string;
  readonly action: 'complete' | 'return';
}

/**
 * Shared behaviour of the two work-order lists. Every action carries the
 * version the person saw and a fresh mutation id; when someone else changed
 * the order first, the list reloads and says so.
 */
abstract class WorkOrderList {
  protected readonly i18n = inject(I18n);
  protected readonly api = inject(Api);
  protected readonly orders = signal<WorkOrder[]>([]);
  protected readonly notice = signal<Notice | null>(null);
  protected readonly busy = signal(false);
  protected readonly pending = signal<PendingNote | null>(null);
  protected abstract reload(): Promise<void>;

  /**
   * After an action the pressed button is replaced or disabled; move focus to the order's
   * title once the list has re-rendered, so keyboard and screen-reader users stay on it.
   */
  protected focusOrder(id: string): void {
    afterPaint(() => {
      document.getElementById(`wo-${id}`)?.focus();
    });
  }

  protected askNote(order: WorkOrder, action: PendingNote['action']): void {
    this.pending.set({ orderId: order.id, action });
    // The button that asked is replaced by the note form: continue in its field.
    afterPaint(() => {
      document.getElementById(`note-${order.id}`)?.focus();
    });
  }

  protected cancelNote(order: WorkOrder): void {
    this.pending.set(null);
    this.focusOrder(order.id);
  }

  protected isPending(order: WorkOrder, action: PendingNote['action']): boolean {
    const pending = this.pending();
    return pending?.orderId === order.id && pending.action === action;
  }

  protected async act(
    order: WorkOrder,
    action: WorkOrderAction,
    extra: Record<string, string> = {},
  ): Promise<void> {
    this.busy.set(true);
    this.notice.set(null);
    try {
      const outcome = await this.api.send<WorkOrderOutcome>(
        'POST',
        `/work-orders/${order.id}/actions`,
        { mutationId: crypto.randomUUID(), action, version: order.version, ...extra },
      );
      this.orders.update((list) =>
        list.map((candidate) => (candidate.id === order.id ? outcome.workOrder : candidate)),
      );
      this.pending.set(null);
      this.focusOrder(order.id);
    } catch (error: unknown) {
      const reason = error instanceof ApiError ? error.reason : null;
      if (reason === 'stale-version' || reason === 'invalid-transition') {
        this.pending.set(null);
        await this.reload();
        this.notice.set({ text: this.i18n.t('workOrders.changed'), error: true });
      } else {
        this.notice.set({
          text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
          error: true,
        });
      }
    } finally {
      this.busy.set(false);
    }
  }

  protected async sendNote(order: WorkOrder, note: string): Promise<void> {
    const pending = this.pending();
    if (pending === null) return;
    await this.act(order, pending.action, note === '' ? {} : { note });
  }
}

/** Whose photos go to the complaint a work order was made for (ADR 0176). */
const JOB_PHOTOS = /^\/work-orders\/[^/]+\/job$/;

const STYLES = `
  textarea {
    width: 100%;
    min-height: 6rem;
    padding: 0.75rem;
    font: inherit;
    line-height: 1.4;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--muted);
    border-radius: 8px;
    resize: vertical;
  }
  .wo-row {
    flex-wrap: wrap;
  }
  .wo-description {
    margin: 0.25rem 0 0;
    white-space: pre-line;
  }
  .wo-note,
  .wo-assign {
    flex-basis: 100%;
  }
  .wo-new {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
  }
  .wo-new h3 {
    margin: 0 0 0.5rem;
    font-size: 1rem;
  }
  .badge[data-status='assigned'] {
    background: var(--surface-2);
    color: var(--text);
  }
  .badge[data-status='in-progress'] {
    background: var(--accent-soft);
    color: var(--text);
  }
  .badge[data-status='completed'] {
    background: var(--danger-soft);
    color: var(--warn);
  }
  .badge[data-status='accepted'] {
    background: var(--accent-soft);
    color: var(--ok);
  }
  .badge[data-status='draft'] {
    background: var(--surface-2);
    color: var(--muted);
  }
`;

/** A worker's own orders on Today: each one a tile, its parts separated by thin lines. */
const MY_STYLES = `
  .wo-tiles {
    display: grid;
    gap: 0.75rem;
  }
  .wo-tile {
    display: grid;
    gap: 0.75rem;
    padding: 0.875rem 1rem;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--surface);
  }
  .wo-tile:first-child {
    border-top: 1px solid var(--border);
  }
  .wo-tile[data-state='in-progress'] {
    border-left: 4px solid var(--accent);
  }
  .wo-tile > flie-work-order-photos,
  .wo-tile > flie-work-order-materials {
    padding-top: 0.75rem;
    border-top: 1px solid var(--border);
  }
  .wo-tile .row-title {
    font-size: 1.0625rem;
  }
  .wo-tile > .row-actions .btn {
    flex: 1 1 auto;
  }
  .wo-tile > p {
    margin: 0;
  }
  .wo-waiting {
    min-height: 1lh;
  }
`;

/** Title, state, site, date, description and note of one order. */
@Component({
  selector: 'flie-work-order-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: STYLES,
  host: { class: 'row-main' },
  template: `
    <span class="row-title" tabindex="-1" [id]="'wo-' + order().id">{{ order().title }}</span>
    <span class="row-meta">
      <span class="badge" [attr.data-status]="order().state">{{ state() }}</span>
      · {{ order().worksiteLabel }}
      @if (order().plannedOn !== today()) {
        · {{ i18n.t('workOrders.planned', { date: i18n.formatLocalDate(order().plannedOn) }) }}
      }
    </span>
    @if (order().description) {
      <p class="wo-description">{{ order().description }}</p>
    }
    @if (order().completionNote; as note) {
      <p class="small muted">{{ i18n.t('workOrders.note', { note }) }}</p>
    }
  `,
})
export class WorkOrderSummary {
  protected readonly i18n = inject(I18n);
  readonly order = input.required<WorkOrder>();
  readonly today = input.required<string>();
  protected readonly state = computed(() => this.i18n.t(`workOrderState.${this.order().state}`));
}

/** The note asked for when completing (optional) or sending back (a reason is required). */
@Component({
  selector: 'flie-work-order-note',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: STYLES,
  template: `
    <form class="form wo-note" (submit)="$event.preventDefault(); sent.emit(note().trim())">
      <div class="field">
        <label class="field-label" [for]="'note-' + orderId()">{{
          returning() ? i18n.t('workOrders.returnReason') : i18n.t('workOrders.completeNote')
        }}</label>
        <textarea
          [id]="'note-' + orderId()"
          rows="2"
          maxlength="2000"
          [required]="returning()"
          [value]="note()"
          (input)="note.set($any($event.target).value)"
        ></textarea>
      </div>
      <div class="row-actions">
        <button
          type="submit"
          class="btn btn-primary"
          [disabled]="busy() || (returning() && note().trim() === '')"
        >
          {{ i18n.t('workOrders.send') }}
        </button>
        <button type="button" class="btn btn-secondary" (click)="cancelled.emit()">
          {{ i18n.t('workOrders.cancel') }}
        </button>
      </div>
    </form>
  `,
})
export class WorkOrderNote {
  protected readonly i18n = inject(I18n);
  readonly orderId = input.required<string>();
  readonly returning = input(false);
  readonly busy = input(false);
  readonly sent = output<string>();
  readonly cancelled = output();
  protected readonly note = signal('');
}

/**
 * The signed-in worker's work orders on Today: start and complete them, also
 * offline. Both actions wait in the same outbox as time taps, with the version
 * they build on, and show at once; the server checks each when it arrives.
 */
@Component({
  selector: 'flie-my-work-orders',
  imports: [
    Icon,
    RouterLink,
    WorkOrderMaterials,
    WorkOrderNote,
    WorkOrderPhotos,
    WorkOrderSignature,
    WorkOrderSummary,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [CARD_HEAD_STYLES, STYLES, MY_STYLES],
  template: `
    <!-- Hidden while there is nothing to show: no order, no refusal and no notice. -->
    @if (view().length > 0 || refusedElsewhere().length > 0 || notice() !== null) {
      <section class="card" aria-labelledby="my-wo-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="workOrders" /></span>
          <h2 id="my-wo-heading">{{ i18n.t('workOrders.title') }}</h2>
        </div>
        @if (notice(); as notice) {
          <p class="notice" [class.notice-error]="notice.error" role="alert">{{ notice.text }}</p>
        }
        @for (refused of refusedElsewhere(); track refused.id) {
          <div class="notice notice-error" role="alert">
            <p>
              {{ i18n.t('workOrders.notSentGone', { title: refused.meta['title'] ?? '' }) }}
              {{ refusedText(refused) }}
            </p>
            <button type="button" class="btn btn-secondary" (click)="discard(refused)">
              {{ i18n.t('workOrders.discard') }}
            </button>
          </div>
        }
        <ul class="rows wo-tiles">
          @for (order of view(); track order.id) {
            <li class="row wo-row wo-tile" [attr.data-state]="order.state">
              <flie-work-order-summary [order]="order" [today]="today()" />
              @for (refused of refusedFor(order.id); track refused.id) {
                <div class="notice notice-error wo-note" role="alert">
                  <p>
                    {{ refusedText(refused) }}
                    @if (noteOf(refused); as note) {
                      {{ i18n.t('workOrders.note', { note }) }}
                    }
                  </p>
                  <div class="row-actions">
                    <button type="button" class="btn btn-secondary" (click)="tryAgain(refused)">
                      {{ i18n.t('workOrders.tryAgain') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="discard(refused)">
                      {{ i18n.t('workOrders.discard') }}
                    </button>
                  </div>
                </div>
              }
              @if (order.groundWorks) {
                <!-- Only on an order the office marked as ground works (BC27, ADR 0066). -->
                <p class="small">
                  <a [routerLink]="['/work-orders', order.id, 'ground-works']">{{
                    i18n.t('groundWorks.workerLink')
                  }}</a>
                </p>
              }
              @if (order.asbestos) {
                <!-- Only while the company's choice is on (BC48, ADR 0096). -->
                <p class="small">
                  <a [routerLink]="['/work-orders', order.id, 'asbestos']">{{
                    i18n.t('asbestos.workerLink')
                  }}</a>
                </p>
              }
              @if (order.serviceJob) {
                <!-- The appliance or the complaint it was made for (BC57, BC64, ADR 0176). -->
                <p>
                  <a class="btn btn-secondary" [routerLink]="['/work-orders', order.id, 'job']">{{
                    i18n.t('serviceJob.open')
                  }}</a>
                </p>
              }
              @if (
                insulationSites().includes(order.worksiteId) &&
                (order.state === 'assigned' || order.state === 'in-progress')
              ) {
                <p class="small">{{ i18n.t('energy.workerPhoto') }}</p>
              }
              @if (order.state !== 'draft') {
                <flie-work-order-photos [order]="order" [canAdd]="order.state === 'in-progress'" />
              }
              @if (materials() && (order.state === 'in-progress' || order.state === 'completed')) {
                <flie-work-order-materials [order]="order" [canBook]="true" />
              }
              @if (signature() && order.state === 'completed') {
                <flie-work-order-signature [order]="order" />
              }
              @if (isPending(order, 'complete')) {
                <flie-work-order-note
                  [orderId]="order.id"
                  [returning]="isPending(order, 'return')"
                  [busy]="busy()"
                  (sent)="sendNote(order, $event)"
                  (cancelled)="cancelNote(order)"
                />
              } @else if (order.state === 'assigned') {
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="busy()"
                    (click)="queue(order, 'start')"
                  >
                    {{ i18n.t('workOrders.start') }}
                  </button>
                </div>
              } @else if (order.state === 'in-progress') {
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="busy()"
                    (click)="askNote(order, 'complete')"
                  >
                    {{ i18n.t('workOrders.complete') }}
                  </button>
                </div>
              }
              @if (waitingLine().has(order.id)) {
                <!-- Below the buttons, and it keeps its height once shown: the buttons then stay
                     where they are, also at the end of the page, when the server has answered. -->
                <p class="small muted wo-note wo-waiting" role="status">
                  {{ waiting().has(order.id) ? i18n.t('workOrders.waiting') : '' }}
                </p>
              }
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class MyWorkOrders extends WorkOrderList implements OnInit, OnDestroy {
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  private readonly outbox = inject(Outbox);
  private readonly photos = inject(PhotoQueue);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** Material booking on the worker's orders: a company choice for workers, off by default. */
  readonly materials = input(true);
  /** The customer's signature on the worker's phone: a company choice for workers. */
  readonly signature = input(true);
  /** Sites where insulation is photographed before it is covered (BC62): off by default. */
  readonly insulationSites = input<readonly string[]>([]);

  /** This member's work-order actions in the outbox, in the order they were made. */
  private readonly queued = computed(() =>
    this.outbox.actions().filter((action) => workOrderIdOf(action) !== null),
  );
  /** The server's last list with waiting and just-sent actions shown on top. */
  protected readonly view = computed(() =>
    withQueuedActions(this.orders(), [
      ...this.outbox.confirmed().filter((action) => workOrderIdOf(action) !== null),
      ...this.queued().filter((action) => action.state === 'pending'),
    ]),
  );
  /** Refused actions on orders no longer in the worker's list, for example reassigned ones. */
  protected readonly refusedElsewhere = computed(() => {
    const shown = new Set(this.orders().map((order) => order.id));
    return this.queued().filter(
      (action) => action.state === 'rejected' && !shown.has(workOrderIdOf(action) ?? ''),
    );
  });
  protected readonly waiting = computed(
    () =>
      new Set(
        this.queued()
          .filter((action) => action.state === 'pending')
          .map((action) => workOrderIdOf(action)),
      ),
  );
  /** Orders that waited since this list opened: their line stays, empty once the action is sent. */
  protected readonly waitingLine = linkedSignal<Set<string | null>, Set<string | null>>({
    source: this.waiting,
    computation: (waiting, before) => new Set([...(before?.value ?? []), ...waiting]),
  });

  constructor() {
    super();
    // Once the server has answered an action, keep what it confirmed, then fetch the orders as
    // it now has them. Folding first means a reload that fails offline cannot bring back an
    // older state.
    let seen: number | null = null;
    effect(() => {
      const settled = this.outbox.workOrdersSettled();
      if (seen !== null && settled !== seen) void untracked(() => this.keepConfirmedAndReload());
      seen = settled;
    });
  }

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  /**
   * The connection often returns in steps, so a send that still fails just after reconnecting
   * is tried a few more times, as the photo queue does.
   */
  private readonly onOnline = (): void => {
    void this.sendAfterReconnect(3);
    void this.keepJobs(this.orders());
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.reload();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private async sendAfterReconnect(attemptsLeft: number): Promise<void> {
    if (this.waiting().size === 0) return;
    const outcome = await this.outbox.sync();
    if (outcome === 'offline' && attemptsLeft > 0) {
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(
        () => void this.sendAfterReconnect(attemptsLeft - 1),
        (4 - attemptsLeft) * 3000,
      );
    }
  }

  private reloads = 0;

  protected async reload(): Promise<void> {
    // Only the newest request counts: an older answer arriving late, for example one asked for
    // before a completion was confirmed, would put the order back as it was before that action.
    const request = ++this.reloads;
    try {
      const { workOrders } = await this.api.get<{ workOrders: WorkOrder[] }>('/me/work-orders');
      if (request !== this.reloads) return;
      this.orders.set(workOrders);
      await this.cache.put('work-orders', workOrders);
      void this.keepJobs(workOrders);
    } catch {
      if (request !== this.reloads) return;
      // Offline: keep the list on screen, or on first load show the last list this device saw.
      if (this.orders().length === 0)
        this.orders.set((await this.cache.get<WorkOrder[]>('work-orders')) ?? []);
    }
  }

  /**
   * Keeps what a technician needs for each job on this phone before the signal is gone, forgets it
   * once the order is no longer theirs, and sends the photos of a complaint that still wait.
   */
  private async keepJobs(orders: readonly WorkOrder[]): Promise<void> {
    const jobs = orders.filter((order) => order.serviceJob).map(({ id }) => id);
    for (const name of await this.cache.names('job:'))
      if (!jobs.includes(name.slice('job:'.length))) await this.cache.drop(name);
    for (const id of jobs)
      try {
        await this.cache.put(`job:${id}`, await this.api.get(`/work-orders/${id}/job`));
      } catch {
        // No signal, or not theirs any more: what was kept stays until the list says otherwise.
      }
    await this.photos.load();
    for (const { id, owner, state } of this.photos.mine())
      if (state === 'waiting' && owner !== undefined && JOB_PHOTOS.test(owner))
        await this.photos.upload(id);
  }

  private async keepConfirmedAndReload(): Promise<void> {
    // A list asked for earlier may miss this action, so its answer no longer counts, also while the
    // orders are being stored below. It would undo a completion and close the customer's signature.
    this.reloads++;
    const confirmed = this.outbox.confirmed().filter((action) => workOrderIdOf(action) !== null);
    if (confirmed.length > 0) {
      const kept = withQueuedActions(this.orders(), confirmed);
      this.orders.set(kept);
      await this.cache.put('work-orders', kept);
    }
    await this.reload();
  }

  protected refusedFor(orderId: string): OutboxAction[] {
    return this.queued().filter(
      (action) => action.state === 'rejected' && workOrderIdOf(action) === orderId,
    );
  }

  protected noteOf(action: OutboxAction): string | null {
    const note = action.body['note'];
    return typeof note === 'string' && note !== '' ? note : null;
  }

  protected refusedText(action: OutboxAction): string {
    const what = this.i18n.t(
      queuedAction(action) === 'start' ? 'workOrders.start' : 'workOrders.complete',
    );
    const why =
      action.reason === 'stale-version' || action.reason === 'invalid-transition'
        ? this.i18n.t('workOrders.changedMeanwhile')
        : this.i18n.t(refusalError(action.reason).messageKey());
    return this.i18n.t('workOrders.notSent', { action: what, reason: why });
  }

  /** Records the worker's action on this device first, then sends it when there is a connection. */
  protected async queue(order: WorkOrder, action: QueuedWorkOrderAction, note = ''): Promise<void> {
    this.notice.set(null);
    await this.outbox.add(
      workOrderActionPath(order.id),
      {
        mutationId: crypto.randomUUID(),
        action,
        version: order.version,
        ...(note === '' ? {} : { note }),
      },
      // Display only, never sent: names the order if it leaves the list before this is sent.
      { title: order.title },
    );
    this.pending.set(null);
    this.focusOrder(order.id);
    await this.outbox.sync();
  }

  protected override async sendNote(order: WorkOrder, note: string): Promise<void> {
    if (this.pending()?.action !== 'complete') return;
    await this.queue(order, 'complete', note);
  }

  /** Sends the refused action again, with the same note, against the order as it is now. */
  protected async tryAgain(refused: OutboxAction): Promise<void> {
    const orderId = workOrderIdOf(refused);
    const action = queuedAction(refused);
    if (orderId === null || action === null) return;
    await this.reload();
    await this.outbox.discard(refused.id);
    const order = this.view().find((candidate) => candidate.id === orderId);
    if (order === undefined) {
      this.notice.set({ text: this.i18n.t('workOrders.gone'), error: true });
      return;
    }
    await this.queue(order, action, this.noteOf(refused) ?? '');
  }

  protected async discard(refused: OutboxAction): Promise<void> {
    await this.outbox.discard(refused.id);
    const orderId = workOrderIdOf(refused);
    if (orderId !== null) this.focusOrder(orderId);
    await this.reload();
  }
}

/** Work orders on the site page: administrators create and assign; reviewers accept or send back. */
@Component({
  selector: 'flie-site-work-orders',
  imports: [
    RouterLink,
    WorkOrderMaterials,
    WorkOrderNote,
    WorkOrderPhotos,
    WorkOrderSignature,
    WorkOrderSummary,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: STYLES,
  template: `
    <section class="card" aria-labelledby="site-wo-heading">
      <h2 id="site-wo-heading">{{ i18n.t('workOrders.title') }}</h2>
      @if (notice(); as notice) {
        <p
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      <ul class="rows">
        @for (order of orders(); track order.id) {
          <li class="row wo-row">
            <flie-work-order-summary [order]="order" [today]="today()" />
            @if (
              order.state === 'in-progress' ||
              order.state === 'completed' ||
              order.state === 'accepted'
            ) {
              <flie-work-order-photos [order]="order" [canShare]="photosShareable()" />
              <flie-work-order-materials
                [order]="order"
                [reviewer]="true"
                [canBook]="order.state !== 'accepted'"
              />
              @if (order.state === 'completed' || order.state === 'accepted') {
                <flie-work-order-signature [order]="order" [reviewer]="true" />
              }
            }
            <p class="small">
              {{
                order.assigneeName
                  ? i18n.t('workOrders.for', { name: order.assigneeName })
                  : i18n.t('workOrders.unassigned')
              }}
            </p>
            <!-- Ground works and utility plans (BC27, ADR 0066): the order's own page. -->
            <p class="small">
              <a [routerLink]="['/work-orders', order.id, 'ground-works']">{{
                order.groundWorks
                  ? i18n.t('groundWorks.siteLinkMarked')
                  : i18n.t('groundWorks.siteLink')
              }}</a>
              @if (order.groundFindingsOpen) {
                ·
                <span class="badge" data-status="pending">{{
                  i18n.t('groundWorks.openFindings', { count: order.groundFindingsOpen })
                }}</span>
              }
            </p>
            @if (order.asbestos; as asbestos) {
              <p class="small">
                <a [routerLink]="['/work-orders', order.id, 'asbestos']">{{
                  i18n.t(
                    asbestos.answer === null
                      ? 'asbestos.siteLinkOpen'
                      : asbestos.answer === 'doubt'
                        ? 'asbestos.siteLinkDoubt'
                        : 'asbestos.siteLink'
                  )
                }}</a>
                @if (asbestos.findsOpen > 0) {
                  ·
                  <span class="badge" data-status="pending">{{
                    i18n.t('asbestos.openFinds', { count: asbestos.findsOpen })
                  }}</span>
                }
              </p>
            }
            @if (order.riskyWork) {
              <!-- Only while the company's choice is on (BC102, ADR 0237). -->
              <p class="small">
                <a [routerLink]="['/work-orders', order.id, 'risks']">{{ i18n.t('risk.link') }}</a>
              </p>
            }
            <!-- Work in a customer's business (BC61, ADR 0121): the order's own page. -->
            <p class="small">
              <a [routerLink]="['/work-orders', order.id, 'fire-permission']">{{
                i18n.t('fire.siteLink')
              }}</a>
            </p>
            @if (installerNotices()) {
              <!-- Installed devices and their notices (BC56, ADR 0122): administrators only. -->
              <p class="small">
                <a [routerLink]="['/work-orders', order.id, 'installed-devices']">{{
                  i18n.t('installed.siteLink')
                }}</a>
              </p>
            }
            @if (isPending(order, 'return')) {
              <flie-work-order-note
                [orderId]="order.id"
                [returning]="isPending(order, 'return')"
                [busy]="busy()"
                (sent)="sendNote(order, $event)"
                (cancelled)="cancelNote(order)"
              />
            } @else if (canManage() && (order.state === 'draft' || order.state === 'assigned')) {
              <form class="form-row wo-assign" (submit)="$event.preventDefault(); assign(order)">
                <div class="field grow">
                  <label class="field-label" [for]="'assignee-' + order.id">{{
                    i18n.t('workOrders.assignTo')
                  }}</label>
                  <select
                    [id]="'assignee-' + order.id"
                    (change)="choose(order, $any($event.target).value)"
                  >
                    <option value="" [selected]="chosen(order) === ''" disabled>
                      {{ i18n.t('workOrders.chooseWorker') }}
                    </option>
                    @for (worker of crewOn(order.plannedOn); track worker.workerId) {
                      <option
                        [value]="worker.workerId"
                        [selected]="worker.workerId === chosen(order)"
                      >
                        {{ worker.workerName }}
                      </option>
                    }
                  </select>
                </div>
                <button
                  type="submit"
                  class="btn btn-secondary"
                  [disabled]="busy() || chosen(order) === ''"
                >
                  {{
                    order.state === 'draft'
                      ? i18n.t('workOrders.assign')
                      : i18n.t('workOrders.reassign')
                  }}
                </button>
              </form>
            } @else if (order.state === 'completed') {
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-primary"
                  [disabled]="busy()"
                  (click)="act(order, 'accept')"
                >
                  {{ i18n.t('workOrders.accept') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="askNote(order, 'return')"
                >
                  {{ i18n.t('workOrders.return') }}
                </button>
              </div>
            }
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('workOrders.noneSite') }}</li>
        }
      </ul>

      @if (canManage() && siteActive()) {
        <form class="form wo-new" (submit)="$event.preventDefault(); create()">
          <h3>{{ i18n.t('workOrders.new') }}</h3>
          <div class="field">
            <label class="field-label" for="wo-title">{{ i18n.t('workOrders.titleField') }}</label>
            <input
              id="wo-title"
              required
              maxlength="120"
              [value]="title()"
              (input)="title.set($any($event.target).value)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="wo-description">{{
              i18n.t('workOrders.description')
            }}</label>
            <textarea
              id="wo-description"
              rows="2"
              maxlength="2000"
              [value]="description()"
              (input)="description.set($any($event.target).value)"
            ></textarea>
          </div>
          <div class="field">
            <label class="field-label" for="wo-date">{{ i18n.t('workOrders.plannedOn') }}</label>
            <input
              id="wo-date"
              type="date"
              required
              [value]="plannedOn()"
              (input)="plannedOn.set($any($event.target).value)"
            />
          </div>
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="busy() || title().trim() === '' || plannedOn() === ''"
          >
            {{ i18n.t('workOrders.create') }}
          </button>
        </form>
      }
    </section>
  `,
})
export class SiteWorkOrders extends WorkOrderList implements OnInit {
  private readonly company = inject(CompanyProfile);
  readonly siteId = input.required<string>();
  /** The site's assignments, to offer only workers on the site on the planned date. */
  readonly assignments = input<readonly Assignment[]>([]);
  readonly canManage = input(false);
  readonly siteActive = input(true);
  /** Administrators on a site of a project may show its photos to the project's customers. */
  readonly photosShareable = input(false);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  /** Whether the company keeps installed devices (BC56); a failure leaves the links out. */
  protected readonly installerNotices = signal(false);
  protected readonly title = signal('');
  protected readonly description = signal('');
  protected readonly plannedOn = signal('');
  private readonly choices = signal<ReadonlyMap<string, string>>(new Map());

  ngOnInit(): void {
    this.plannedOn.set(this.today());
    void this.reload();
    if (this.canManage())
      void this.api
        .get<{ installerNotices?: boolean }>('/company-choices')
        .then((choices) => {
          this.installerNotices.set(choices.installerNotices === true);
        })
        .catch(() => undefined);
  }

  protected async reload(): Promise<void> {
    try {
      const { workOrders } = await this.api.get<{ workOrders: WorkOrder[] }>(
        `/worksites/${this.siteId()}/work-orders`,
      );
      this.orders.set(workOrders);
    } catch (error: unknown) {
      this.notice.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    }
  }

  protected crewOn(date: string): { workerId: string; workerName: string }[] {
    const seen = new Map<string, string>();
    for (const a of this.assignments()) {
      if (a.startsOn <= date && (a.endsOn === null || a.endsOn >= date))
        seen.set(a.workerId, a.workerName);
    }
    return [...seen].map(([workerId, workerName]) => ({ workerId, workerName }));
  }

  protected chosen(order: WorkOrder): string {
    return this.choices().get(order.id) ?? order.assigneeWorkerId ?? '';
  }

  protected choose(order: WorkOrder, workerId: string): void {
    this.choices.update((map) => new Map(map).set(order.id, workerId));
  }

  protected async assign(order: WorkOrder): Promise<void> {
    const workerId = this.chosen(order);
    if (workerId !== '') await this.act(order, 'assign', { workerId });
  }

  protected async create(): Promise<void> {
    this.busy.set(true);
    this.notice.set(null);
    try {
      const outcome = await this.api.send<WorkOrderOutcome>(
        'POST',
        `/worksites/${this.siteId()}/work-orders`,
        {
          id: crypto.randomUUID(),
          title: this.title().trim(),
          description: this.description().trim(),
          plannedOn: this.plannedOn(),
        },
      );
      this.orders.update((list) => [outcome.workOrder, ...list]);
      this.focusOrder(outcome.workOrder.id);
      this.title.set('');
      this.description.set('');
      this.notice.set({ text: this.i18n.t('workOrders.created'), error: false });
    } catch (error: unknown) {
      this.notice.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
