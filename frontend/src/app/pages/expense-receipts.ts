import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import {
  EXPENSE_CATEGORIES,
  type ExpenseCategory,
  type ExpenseReceipt,
  type MyDay,
  type WorkOrder,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { Session } from '../session/session.service';
import { formatEuro, parseEuroCents } from '../shared/expense-receipts';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday } from '../shared/today';
import { RECEIPTS_PATH } from './receipt-card';
import { ReceiptReview } from './receipt-review';

/** Receipts that may wait on one phone, photos included, so a phone without signal stays light. */
export const RECEIPTS_WAITING_MAX = 10;

/** Refusals the page explains in its own words; any other shows a general sentence. */
const KNOWN_REFUSALS = [
  'worker-inactive',
  'storage-budget',
  'too-many-receipts',
  'demo-disabled',
  'no-photo-storage',
  'mutation-reused',
  'http-404',
];

/**
 * Expense receipts (BC14, ADR 0036). A worker photographs a receipt, types the amount and picks a
 * site they work on today, optionally one of their work orders there. The receipt waits on the
 * phone with its photo, resized here, and goes with the person's other actions when there is a
 * signal; resending it is a replay, so it is counted once. Their own receipts show each decision
 * and its reason. Supervisors and administrators also review their sites' receipts below.
 */
@Component({
  selector: 'flie-expense-receipts',
  imports: [ReceiptReview, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .file-button input {
      position: absolute;
      width: 1px;
      height: 1px;
      opacity: 0;
    }
    .file-button:focus-within {
      outline: 3px solid var(--focus, #1d4ed8);
      outline-offset: 2px;
    }
    .receipts {
      list-style: none;
      padding: 0;
      margin: 0;
    }
  `,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('expenseReceipts.title') }}</h1>
        <p class="muted">{{ i18n.t('expenseReceipts.intro') }}</p>
        <p>
          <a routerLink="/">{{ i18n.t('expenseReceipts.back') }}</a>
        </p>
      </header>

      <div class="col col-side">
        @if (sites().length > 0) {
          <section class="card" aria-labelledby="receipt-new-heading">
            <h2 id="receipt-new-heading">{{ i18n.t('expenseReceipts.new') }}</h2>
            <form class="form" (submit)="submit($event)">
              <div class="field">
                <span class="field-label">{{ i18n.t('expenseReceipts.photo') }}</span>
                <label class="btn btn-secondary file-button">
                  {{
                    i18n.t(
                      photo() === null ? 'expenseReceipts.takePhoto' : 'expenseReceipts.retakePhoto'
                    )
                  }}
                  <input
                    id="receipt-photo"
                    type="file"
                    accept="image/*"
                    capture="environment"
                    (change)="picked($event)"
                  />
                </label>
                @if (photo(); as photo) {
                  <span class="small" role="status">{{
                    i18n.t('expenseReceipts.photoReady', { size: kilobytes(photo.size) })
                  }}</span>
                }
              </div>
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="receipt-amount">{{
                    i18n.t('expenseReceipts.amount')
                  }}</label>
                  <input
                    id="receipt-amount"
                    inputmode="decimal"
                    autocomplete="off"
                    required
                    [value]="amount()"
                    (input)="amount.set(value($event))"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="receipt-date">{{
                    i18n.t('expenseReceipts.date')
                  }}</label>
                  <input
                    id="receipt-date"
                    type="date"
                    required
                    [max]="today()"
                    [value]="spentOn()"
                    (input)="spentOn.set(value($event))"
                  />
                </div>
              </div>
              <div class="field">
                <label class="field-label" for="receipt-category">{{
                  i18n.t('expenseReceipts.category')
                }}</label>
                <select id="receipt-category" (change)="category.set(asCategory($event))">
                  @for (choice of categories; track choice) {
                    <option [value]="choice" [selected]="choice === category()">
                      {{ i18n.t(categoryKey(choice)) }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="receipt-site">{{
                  i18n.t('expenseReceipts.site')
                }}</label>
                <select id="receipt-site" (change)="pickSite(value($event))">
                  @for (site of sites(); track site.id) {
                    <option [value]="site.id" [selected]="site.id === siteId()">
                      {{ site.label }}
                    </option>
                  }
                </select>
              </div>
              @if (siteOrders().length > 0) {
                <div class="field">
                  <label class="field-label" for="receipt-order">{{
                    i18n.t('expenseReceipts.workOrder')
                  }}</label>
                  <select id="receipt-order" (change)="workOrderId.set(value($event) || null)">
                    <option value="" [selected]="workOrderId() === null">
                      {{ i18n.t('expenseReceipts.noWorkOrder') }}
                    </option>
                    @for (order of siteOrders(); track order.id) {
                      <option [value]="order.id" [selected]="order.id === workOrderId()">
                        {{ order.title }}
                      </option>
                    }
                  </select>
                </div>
              }
              <div class="field">
                <label class="field-label" for="receipt-note">{{
                  i18n.t('expenseReceipts.note')
                }}</label>
                <input
                  id="receipt-note"
                  maxlength="200"
                  [value]="note()"
                  (input)="note.set(value($event))"
                />
              </div>
              <button id="receipt-submit" type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('expenseReceipts.submit') }}
              </button>
            </form>
            @if (message(); as message) {
              <p class="notice" [class.notice-error]="message.error" role="status">
                {{ message.text }}
              </p>
            }
          </section>
        } @else if (dayKnown()) {
          <section class="card">
            <p class="muted">{{ i18n.t('expenseReceipts.noSite') }}</p>
          </section>
        }

        @if (waiting().length > 0) {
          <section class="card" aria-labelledby="receipt-waiting-heading">
            <h2 id="receipt-waiting-heading">{{ i18n.t('expenseReceipts.waitingTitle') }}</h2>
            <ul class="rows">
              @for (action of waiting(); track action.id) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ describe(action) }}</span>
                    <span class="row-meta">
                      @if (action.state === 'rejected') {
                        <span class="badge">{{ i18n.t('expenseReceipts.refused') }}</span>
                        {{ refusal(action) }}
                      } @else {
                        {{ i18n.t('expenseReceipts.waiting') }}
                      }
                    </span>
                  </div>
                  @if (action.state === 'rejected') {
                    <div class="row-actions">
                      <button type="button" class="btn btn-secondary" (click)="retry(action)">
                        {{ i18n.t('expenseReceipts.retry') }}
                      </button>
                      <button type="button" class="btn btn-secondary" (click)="discard(action)">
                        {{ i18n.t('expenseReceipts.discard') }}
                      </button>
                    </div>
                  }
                </li>
              }
            </ul>
          </section>
        }
      </div>

      <div class="col col-main">
        <section class="card" aria-labelledby="receipt-mine-heading">
          <h2 id="receipt-mine-heading">{{ i18n.t('expenseReceipts.mine') }}</h2>
          @if (mine().length === 0) {
            <p class="muted">{{ i18n.t('expenseReceipts.noneYet') }}</p>
          }
          <ul class="rows receipts">
            @for (receipt of mine(); track receipt.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ i18n.formatLocalDate(receipt.spentOn) }} · {{ euro(receipt.amountCents) }} ·
                    {{ i18n.t(categoryKey(receipt.category)) }}
                  </span>
                  <span class="row-meta">
                    {{ receipt.worksiteLabel }}
                    @if (receipt.workOrderTitle) {
                      · {{ receipt.workOrderTitle }}
                    }
                    @if (receipt.note) {
                      · {{ receipt.note }}
                    }
                  </span>
                  <span class="row-meta">
                    <span class="badge">{{ i18n.t(stateKey(receipt.state)) }}</span>
                    @if (receipt.state === 'rejected') {
                      {{
                        i18n.t('expenseReceipts.reasonWas', {
                          reason: receipt.decisionReason ?? '',
                        })
                      }}
                    }
                  </span>
                </div>
              </li>
            }
          </ul>
        </section>
        @if (reviewer()) {
          <flie-receipt-review />
        }
      </div>
    </div>
  `,
})
export default class ExpenseReceipts implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  private readonly outbox = inject(Outbox);

  protected readonly categories = EXPENSE_CATEGORIES;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  private readonly day = signal<MyDay | null>(null);
  protected readonly dayKnown = signal(false);
  private readonly orders = signal<readonly WorkOrder[]>([]);
  protected readonly mine = signal<readonly ExpenseReceipt[]>([]);
  protected readonly photo = signal<Blob | null>(null);
  protected readonly amount = signal('');
  protected readonly spentOn = signal(localToday(this.company.timeZone()));
  protected readonly category = signal<ExpenseCategory>('parking');
  private readonly chosenSite = signal<string | null>(null);
  protected readonly workOrderId = signal<string | null>(null);
  protected readonly note = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  protected readonly reviewer = computed(() => {
    const role = this.session.user()?.role;
    return role === 'admin' || role === 'supervisor';
  });
  /** Today's sites, from the server or this device's last copy; a worker record is needed. */
  protected readonly sites = computed(() => {
    const day = this.day();
    if (day?.worker === null || day === null) return [];
    const seen = new Map<string, string>();
    for (const assignment of day.assignments)
      seen.set(assignment.worksite.id, assignment.worksite.label);
    return [...seen].map(([id, label]) => ({ id, label }));
  });
  protected readonly siteId = computed(() => this.chosenSite() ?? this.sites()[0]?.id ?? null);
  protected readonly siteOrders = computed(() =>
    this.orders().filter((order) => order.worksiteId === this.siteId()),
  );
  /** Receipts still on this phone, waiting or refused. */
  protected readonly waiting = computed(() =>
    this.outbox.actions().filter((action) => action.path === RECEIPTS_PATH),
  );

  constructor() {
    // Read the person's receipts again once one that was waiting has been sent.
    let before = 0;
    effect(() => {
      const pending = this.waiting().filter((action) => action.state === 'pending').length;
      if (pending < before) void untracked(() => this.loadMine());
      before = pending;
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.loadDay();
    void this.loadMine();
    void this.outbox.sync();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  /**
   * The connection often returns in steps, so a send that still fails just after reconnecting
   * is tried a few more times, as on the work orders.
   */
  private readonly onOnline = (): void => {
    void this.sendAfterReconnect(3);
  };

  private async sendAfterReconnect(attemptsLeft: number): Promise<void> {
    const outcome = await this.outbox.sync();
    if (outcome === 'offline' && attemptsLeft > 0) {
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(
        () => void this.sendAfterReconnect(attemptsLeft - 1),
        (4 - attemptsLeft) * 3000,
      );
    }
  }

  private async loadDay(): Promise<void> {
    try {
      const day = await this.api.get<MyDay>('/me/day');
      this.day.set(day);
      await this.cache.put('day', day);
    } catch {
      this.day.set((await this.cache.get<MyDay>('day')) ?? null);
    } finally {
      this.dayKnown.set(true);
    }
    try {
      this.orders.set(
        (await this.api.get<{ workOrders: WorkOrder[] }>('/me/work-orders')).workOrders,
      );
    } catch {
      this.orders.set((await this.cache.get<WorkOrder[]>('work-orders')) ?? []);
    }
  }

  async loadMine(): Promise<void> {
    try {
      this.mine.set(
        (await this.api.get<{ receipts: ExpenseReceipt[] }>(`${RECEIPTS_PATH}/mine`)).receipts,
      );
    } catch {
      // Offline: keep what was shown; receipts on the phone stay listed above.
    }
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected asCategory(event: Event): ExpenseCategory {
    const chosen = (event.target as HTMLSelectElement).value;
    return EXPENSE_CATEGORIES.find((choice) => choice === chosen) ?? 'other';
  }

  protected categoryKey(category: ExpenseCategory): MessageKey {
    return `expenseReceipts.category.${category}` as MessageKey;
  }

  protected stateKey(state: ExpenseReceipt['state']): MessageKey {
    return `expenseReceipts.state.${state}` as MessageKey;
  }

  protected euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }

  protected kilobytes(bytes: number): string {
    return String(Math.max(1, Math.round(bytes / 1024)));
  }

  protected pickSite(id: string): void {
    this.chosenSite.set(id);
    this.workOrderId.set(null);
  }

  /** Resizes the photo here, as for work-order photos, before it waits on the phone. */
  protected async picked(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    try {
      this.photo.set(await resizeForUpload(file));
      this.message.set(null);
    } catch {
      this.message.set({ text: this.i18n.t('expenseReceipts.photoUnreadable'), error: true });
    }
  }

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    const photo = this.photo();
    const amountCents = parseEuroCents(this.amount());
    const siteId = this.siteId();
    const problem: MessageKey | null =
      photo === null
        ? 'expenseReceipts.photoMissing'
        : amountCents === null
          ? 'expenseReceipts.amountInvalid'
          : this.spentOn() === '' || this.spentOn() > this.today()
            ? 'expenseReceipts.dateInvalid'
            : siteId === null
              ? 'expenseReceipts.noSite'
              : this.waiting().length >= RECEIPTS_WAITING_MAX
                ? 'expenseReceipts.phoneFull'
                : null;
    if (problem !== null || photo === null || amountCents === null || siteId === null) {
      this.message.set({
        text: this.i18n.t(problem ?? 'expenseReceipts.photoMissing'),
        error: true,
      });
      return;
    }
    this.busy.set(true);
    try {
      const site = this.sites().find((candidate) => candidate.id === siteId);
      await this.outbox.add(
        RECEIPTS_PATH,
        {
          id: crypto.randomUUID(),
          worksiteId: siteId,
          workOrderId: this.workOrderId(),
          spentOn: this.spentOn(),
          amountCents,
          category: this.category(),
          note: this.note().trim() === '' ? null : this.note().trim(),
          image: photo,
        },
        { siteLabel: site?.label ?? '' },
      );
      this.photo.set(null);
      this.amount.set('');
      this.note.set('');
      this.workOrderId.set(null);
      this.message.set({ text: this.i18n.t('expenseReceipts.saved'), error: false });
      void this.outbox.sync();
    } finally {
      this.busy.set(false);
    }
  }

  protected describe(action: OutboxAction): string {
    const cents = action.body['amountCents'];
    const spentOn = action.body['spentOn'];
    const parts = [
      typeof spentOn === 'string' ? this.i18n.formatLocalDate(spentOn) : '',
      typeof cents === 'number' ? this.euro(cents) : '',
      action.meta['siteLabel'] ?? '',
    ];
    return parts.filter((part) => part !== '').join(' · ');
  }

  protected refusal(action: OutboxAction): string {
    const reason = action.reason ?? '';
    return KNOWN_REFUSALS.includes(reason)
      ? this.i18n.t(`expenseReceipts.refused.${reason}` as MessageKey)
      : this.i18n.t('expenseReceipts.refused.other');
  }

  /** Sends a refused receipt again as a new one, once the reason was dealt with. */
  protected async retry(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
    await this.outbox.add(
      RECEIPTS_PATH,
      { ...action.body, id: crypto.randomUUID() },
      {
        ...action.meta,
      },
    );
    void this.outbox.sync();
  }

  protected async discard(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
  }
}
