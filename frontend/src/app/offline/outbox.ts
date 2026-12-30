import { Injectable, computed, inject, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import { Session } from '../session/session.service';
import { DEVICE_STORE } from './device-store.token';
import { PhotoQueue } from './photo-queue';
import { queuedAction, workOrderIdOf } from './work-order-queue';

export type OutboxState = 'pending' | 'rejected';

/** A change made on this device that the server has not confirmed yet. */
export interface OutboxAction {
  /** The client mutation id; the server treats a resend as a replay. */
  readonly id: string;
  readonly userId: string;
  /** PUT for a record that is written whole, such as a day of the site diary; POST otherwise. */
  readonly method?: 'PUT';
  readonly path: string;
  readonly body: Readonly<Record<string, unknown>>;
  /** When the person tapped, on this device. */
  readonly capturedAt: string;
  /** Position in this device's queue; capture times can tie within a millisecond. */
  readonly order: number;
  readonly state: OutboxState;
  /** For rejected actions: the server's reason, to show and act on. */
  readonly reason: string | null;
  readonly attempts: number;
  /** Display-only details for the local view (never sent), e.g. the chosen site's label. */
  readonly meta: Readonly<Record<string, string>>;
}

/**
 * A send that has not answered by then is treated as offline: the action stays
 * on the device and can be sent again (a replay if the server got it).
 */
export const SEND_TIMEOUT_MS = 10_000;

/** For this long after the signal came back, a send that failed is tried again every second. */
const JUST_BACK_MS = 5_000;
const AGAIN_MS = 1_000;

export type SyncOutcome = 'idle' | 'synced' | 'offline' | 'signed-out' | 'rejected' | 'throttled';

/** When the server asks the phone to slow down without saying for how long. */
export const DEFAULT_RETRY_AFTER_SECONDS = 60;
/** Never wait longer than this before trying a throttled queue again. */
const MAX_RETRY_AFTER_SECONDS = 300;

const PREFIX = 'outbox:';

/** A form carries a photo; on a weak signal it may need longer than a tap to arrive. */
export const FORM_TIMEOUT_MS = 60_000;

/**
 * An action whose body holds a file (an expense receipt's photo, ADR 0037) is sent as multipart
 * form data: the file under its own name, the other fields as JSON in a part named `receipt`.
 * Null for an ordinary JSON action.
 */
export function formBody(body: Readonly<Record<string, unknown>>): FormData | null {
  const form = new FormData();
  const fields: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(body))
    if (value instanceof Blob) form.set(name, value);
    else fields[name] = value;
  if ([...form.keys()].length === 0) return null;
  form.set('receipt', JSON.stringify(fields));
  return form;
}

/**
 * Durable, account-scoped queue of time actions. Actions are sent one by one
 * in the order they were captured. A network failure stops the run and keeps
 * everything; a confirmed or replayed action is removed; a refused action is
 * kept as rejected so the person can see it and discard it.
 */
@Injectable({ providedIn: 'root' })
export class Outbox {
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  private readonly device = inject(DEVICE_STORE);
  private readonly photos = inject(PhotoQueue);

  private readonly items = signal<OutboxAction[]>([]);
  private running: Promise<SyncOutcome> | null = null;
  private again: Promise<SyncOutcome> | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private backAt = 0;

  constructor() {
    window.addEventListener('online', () => (this.backAt = Date.now()));
  }

  /** Only the signed-in member's actions; other accounts' drafts stay hidden. */
  readonly actions = computed(() => {
    const userId = this.session.user()?.id;
    return userId === undefined ? [] : this.items().filter((action) => action.userId === userId);
  });
  readonly pending = computed(() => this.actions().filter((action) => action.state === 'pending'));
  readonly rejected = computed(() =>
    this.actions().filter((action) => action.state === 'rejected'),
  );
  /**
   * Confirmed actions the local view should still show until it has fetched
   * fresh server state; without this the screen briefly falls back to stale data.
   */
  readonly confirmed = signal<OutboxAction[]>([]);

  /**
   * Call after loading server state, with the actions that were confirmed when its request was
   * sent: the state includes those. An action confirmed while the request was on its way may be
   * missing from it, so it stays applied on top until a later refresh.
   */
  clearConfirmed(included: readonly OutboxAction[] = this.confirmed()): void {
    const done = new Set(included.map((action) => action.id));
    this.confirmed.update((confirmed) => confirmed.filter((action) => !done.has(action.id)));
  }
  readonly lastOutcome = signal<SyncOutcome>('idle');
  /**
   * Counts work-order actions the server has answered, confirmed or refused. Views that show
   * work orders reload when it changes; a count cannot be missed the way a passing state can.
   */
  readonly workOrdersSettled = signal(0);

  async persistent(): Promise<boolean> {
    return (await this.device).persistent;
  }

  async load(): Promise<void> {
    const device = await this.device;
    const keys = await device.keys(PREFIX);
    const loaded: OutboxAction[] = [];
    for (const key of keys) {
      const action = await device.get<OutboxAction>(key);
      if (action !== undefined) loaded.push(action);
    }
    this.items.set(loaded.sort((a, b) => a.order - b.order));
  }

  /**
   * Stores the action before any network attempt, so a crash or closed tab loses nothing.
   * Its client mutation id is the body's `id` (time events) or `mutationId` (work orders).
   */
  async add(
    path: string,
    body: Record<string, unknown> & ({ id: string } | { mutationId: string }),
    meta: Record<string, string> = {},
  ): Promise<OutboxAction> {
    return this.store(
      'mutationId' in body
        ? (body as { mutationId: string }).mutationId
        : (body as { id: string }).id,
      path,
      body,
      meta,
    );
  }

  /**
   * Stores a record that is written whole against the version the person saw. The server answers a
   * repeat of what it holds as a replay, so the id only names the action on this device.
   */
  async put(path: string, body: Record<string, unknown>): Promise<OutboxAction> {
    return this.store(crypto.randomUUID(), path, body, {}, 'PUT');
  }

  private async store(
    id: string,
    path: string,
    body: Record<string, unknown>,
    meta: Record<string, string>,
    method?: 'PUT',
  ): Promise<OutboxAction> {
    const userId = this.session.user()?.id;
    if (userId === undefined) throw new Error('No signed-in member');
    const action: OutboxAction = {
      id,
      userId,
      ...(method === undefined ? {} : { method }),
      path,
      body,
      capturedAt: new Date().toISOString(),
      order: Math.max(0, ...this.items().map((item) => item.order)) + 1,
      state: 'pending',
      reason: null,
      attempts: 0,
      meta,
    };
    await this.save(action);
    return action;
  }

  async discard(id: string): Promise<void> {
    await (await this.device).delete(PREFIX + id);
    this.items.update((items) => items.filter((item) => item.id !== id));
  }

  /**
   * Sends pending actions. A call made while a run is sending gets one more run after it: the
   * current run may already have tried an action before this call (for example while the device
   * was offline, just before it reconnected), and would end without trying it again. Calls made
   * meanwhile share that follow-up run, so a burst of calls costs at most two runs.
   */
  sync(): Promise<SyncOutcome> {
    if (this.running === null) {
      this.running = this.runUntilBack().finally(() => {
        this.running = null;
      });
      return this.running;
    }
    // The caller hears what happened to its actions: the follow-up's outcome, or the current
    // run's when the follow-up found nothing left to send.
    this.again ??= this.running.then(async (first) => {
      this.again = null;
      const second = await this.sync();
      return second === 'idle' ? first : second;
    });
    return this.again;
  }

  /**
   * A browser says that the signal is back a moment before its network answers. A send that fails
   * in that moment would wait until somebody opens the page again.
   */
  private async runUntilBack(): Promise<SyncOutcome> {
    for (;;) {
      const outcome = await this.run();
      if (outcome !== 'offline' || Date.now() - this.backAt > JUST_BACK_MS) return outcome;
      await new Promise((resolve) => setTimeout(resolve, AGAIN_MS));
    }
  }

  private async run(): Promise<SyncOutcome> {
    let outcome: SyncOutcome = 'idle';
    // A tap made while this run is sending joins it, so look for waiting actions again after each
    // send rather than only those waiting when the run began; each is tried once per run, in order.
    const tried = new Set<string>();
    // Work orders whose next action waits for a photo taken before it: the server takes photos
    // only while an order is in progress, so a completion goes after the photos that preceded it.
    const held = new Set<string>();
    for (;;) {
      const action = this.pending().find((candidate) => !tried.has(candidate.id));
      if (action === undefined) break;
      tried.add(action.id);
      const orderId = workOrderIdOf(action);
      if (orderId !== null) {
        if (held.has(orderId)) continue;
        if (
          queuedAction(action) === 'complete' &&
          this.photos.waitingFor(orderId, action.capturedAt)
        ) {
          held.add(orderId);
          continue;
        }
      }
      try {
        const form = formBody(action.body);
        await this.api.send(action.method ?? 'POST', action.path, form ?? action.body, {
          timeoutMs: form === null ? SEND_TIMEOUT_MS : FORM_TIMEOUT_MS,
        });
        await this.remove(action.id);
        this.confirmed.update((done) => [...done, action]);
        if (orderId !== null) this.workOrdersSettled.update((count) => count + 1);
        if (outcome === 'idle') outcome = 'synced';
      } catch (error: unknown) {
        if (error instanceof ApiError && error.status === 429) {
          // Too many requests at once: nothing was recorded. Keep it and send again once the
          // server's wait has passed, without waiting for a reconnect or another tap.
          await this.keep({ ...action, attempts: action.attempts + 1 });
          this.retryLater(error.retryAfterSeconds ?? DEFAULT_RETRY_AFTER_SECONDS);
          outcome = 'throttled';
          break;
        }
        // Unreachable or a server error: keep it and try again later.
        if (!(error instanceof ApiError) || error.status === 0 || error.status >= 500) {
          await this.keep({ ...action, attempts: action.attempts + 1 });
          outcome = 'offline';
          break;
        }
        if (error.status === 401) {
          // The session ended; keep the action for the same member to send after signing in again.
          outcome = 'signed-out';
          break;
        }
        await this.keep({
          ...action,
          state: 'rejected',
          reason: error.reason ?? `http-${String(error.status)}`,
          attempts: action.attempts + 1,
        });
        if (orderId !== null) this.workOrdersSettled.update((count) => count + 1);
        outcome = 'rejected';
      }
    }
    this.lastOutcome.set(outcome);
    return outcome;
  }

  /** Schedules one more run once the server's wait has passed. */
  private retryLater(seconds: number): void {
    if (this.retryTimer !== null) return;
    const wait = Math.min(Math.max(seconds, 1), MAX_RETRY_AFTER_SECONDS) * 1000;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      void this.sync();
    }, wait);
  }

  /** Saves what became of a send, unless the person replaced the action while it was on its way. */
  private async keep(action: OutboxAction): Promise<void> {
    if (this.items().some(({ id }) => id === action.id)) await this.save(action);
  }

  private async save(action: OutboxAction): Promise<void> {
    await (await this.device).set(PREFIX + action.id, action);
    this.items.update((items) => {
      const others = items.filter((item) => item.id !== action.id);
      return [...others, action].sort((a, b) => a.order - b.order);
    });
  }

  private async remove(id: string): Promise<void> {
    await (await this.device).delete(PREFIX + id);
    this.items.update((items) => items.filter((item) => item.id !== id));
  }
}
