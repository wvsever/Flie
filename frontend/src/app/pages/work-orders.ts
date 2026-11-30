import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { Assignment, WorkOrder, WorkOrderAction, WorkOrderOutcome } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { afterPaint } from '../shared/focus';
import { localToday } from '../shared/today';
import { WorkOrderPhotos } from './work-order-photos';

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

const STYLES = `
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

/** The signed-in worker's work orders on Today: start and complete them. */
@Component({
  selector: 'flie-my-work-orders',
  imports: [WorkOrderNote, WorkOrderPhotos, WorkOrderSummary],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: STYLES,
  template: `
    <section class="card" aria-labelledby="my-wo-heading">
      <h2 id="my-wo-heading">{{ i18n.t('workOrders.title') }}</h2>
      @if (notice(); as notice) {
        <p class="notice" [class.notice-error]="notice.error" role="alert">{{ notice.text }}</p>
      }
      <ul class="rows">
        @for (order of orders(); track order.id) {
          <li class="row wo-row">
            <flie-work-order-summary [order]="order" [today]="today()" />
            @if (order.state !== 'draft') {
              <flie-work-order-photos [order]="order" [canAdd]="order.state === 'in-progress'" />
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
                  (click)="act(order, 'start')"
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
          </li>
        } @empty {
          <li class="muted">{{ i18n.t('workOrders.none') }}</li>
        }
      </ul>
    </section>
  `,
})
export class MyWorkOrders extends WorkOrderList implements OnInit {
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  ngOnInit(): void {
    void this.reload();
  }

  protected async reload(): Promise<void> {
    try {
      const { workOrders } = await this.api.get<{ workOrders: WorkOrder[] }>('/me/work-orders');
      this.orders.set(workOrders);
      await this.cache.put('work-orders', workOrders);
    } catch {
      // Offline: show the last list this device saw. Actions need a connection.
      this.orders.set((await this.cache.get<WorkOrder[]>('work-orders')) ?? []);
    }
  }
}

/** Work orders on the site page: administrators create and assign; reviewers accept or send back. */
@Component({
  selector: 'flie-site-work-orders',
  imports: [WorkOrderNote, WorkOrderPhotos, WorkOrderSummary],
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
              <flie-work-order-photos [order]="order" />
            }
            <p class="small">
              {{
                order.assigneeName
                  ? i18n.t('workOrders.for', { name: order.assigneeName })
                  : i18n.t('workOrders.unassigned')
              }}
            </p>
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
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly title = signal('');
  protected readonly description = signal('');
  protected readonly plannedOn = signal('');
  private readonly choices = signal<ReadonlyMap<string, string>>(new Map());

  ngOnInit(): void {
    this.plannedOn.set(this.today());
    void this.reload();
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
