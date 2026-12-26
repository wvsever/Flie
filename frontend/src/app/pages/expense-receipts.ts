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
import { Api, ApiError } from '../api/api';
import {
  EXPENSE_CATEGORIES,
  type ExpenseCategory,
  type ExpenseReceipt,
  type MyDay,
  type ReceiptRejection,
  type ReceiptSites,
  type WorkOrder,
} from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { Session } from '../session/session.service';
import { formatEuro, parseEuroCents, resubmissionPath, sitesOn } from '../shared/expense-receipts';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday, shiftDays } from '../shared/today';
import { RECEIPTS_PATH } from './receipt-card';
import { ReceiptReview, rejectionLine } from './receipt-review';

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
  'not-rejected',
  'version-mismatch',
  'too-many-resubmissions',
];

/**
 * Expense receipts (BC14, ADR 0037). A worker photographs a receipt, types the amount, picks the
 * day they paid and a site they worked on that day, optionally one of their work orders there. The
 * receipt waits on the phone with its photo, resized here, and goes with the person's other
 * actions when there is a signal; resending it is a replay, so it is counted once. Their own
 * receipts show each decision and its reason, and a rejected one can be corrected and sent again
 * with its history kept (ADR 0037 amendment). Supervisors and administrators also review their
 * sites' receipts below.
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
        @if ((canFile() && filesNew()) || correcting() !== null) {
          <section class="card" aria-labelledby="receipt-new-heading">
            <h2 id="receipt-new-heading">
              {{
                i18n.t(
                  correcting() === null ? 'expenseReceipts.new' : 'expenseReceipts.correctTitle'
                )
              }}
            </h2>
            @if (correcting(); as receipt) {
              <p class="small">
                {{
                  i18n.t('expenseReceipts.correctHint', { reason: receipt.decisionReason ?? '' })
                }}
              </p>
            }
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
                    [min]="earliest()"
                    [max]="today()"
                    [value]="spentOn()"
                    (input)="pickDay(value($event))"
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
                <select
                  id="receipt-site"
                  [disabled]="sites().length === 0"
                  (change)="pickSite(value($event))"
                >
                  @for (site of sites(); track site.id) {
                    <option [value]="site.id" [selected]="site.id === siteId()">
                      {{ site.label }}
                    </option>
                  }
                </select>
                @if (sites().length === 0) {
                  <span class="small" role="status">{{
                    i18n.t('expenseReceipts.noSiteThatDay')
                  }}</span>
                }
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
              @if (askInvoiceFields()) {
                <!-- Only when the company switched it on under Company choices (off by default). -->
                <div class="form-row">
                  <div class="field grow">
                    <label class="field-label" for="receipt-supplier">{{
                      i18n.t('expenseReceipts.supplier')
                    }}</label>
                    <input
                      id="receipt-supplier"
                      maxlength="120"
                      autocomplete="off"
                      [value]="supplierName()"
                      (input)="supplierName.set(value($event))"
                    />
                  </div>
                  <div class="field grow">
                    <label class="field-label" for="receipt-invoice">{{
                      i18n.t('expenseReceipts.invoiceNumber')
                    }}</label>
                    <input
                      id="receipt-invoice"
                      maxlength="60"
                      autocomplete="off"
                      [value]="invoiceNumber()"
                      (input)="invoiceNumber.set(value($event))"
                    />
                  </div>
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
              <div class="row-actions">
                <button
                  id="receipt-submit"
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="busy()"
                >
                  {{
                    i18n.t(
                      correcting() === null ? 'expenseReceipts.submit' : 'expenseReceipts.resubmit'
                    )
                  }}
                </button>
                @if (correcting() !== null) {
                  <button type="button" class="btn btn-secondary" (click)="stopCorrecting()">
                    {{ i18n.t('expenseReceipts.cancel') }}
                  </button>
                }
              </div>
            </form>
            @if (message(); as message) {
              <p class="notice" [class.notice-error]="message.error" role="status">
                {{ message.text }}
              </p>
            }
          </section>
        } @else if (dayKnown() && filesNew()) {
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
                    <span class="row-title">
                      @if (action.path !== receiptsPath) {
                        {{ i18n.t('expenseReceipts.correction') }} ·
                      }
                      {{ describe(action) }}
                    </span>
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
                    @if (receipt.repaymentNotNeeded) {
                      · {{ i18n.t('expenseReceipts.repay.notNeeded') }}
                    }
                    @if (receipt.repaidOn) {
                      ·
                      {{
                        i18n.t('expenseReceipts.repaidOn', {
                          date: i18n.formatLocalDate(receipt.repaidOn),
                        })
                      }}
                    }
                    @if (receipt.submittedAt) {
                      ·
                      {{ i18n.t('expenseReceipts.sentAt', { date: sentOn(receipt.submittedAt) }) }}
                    }
                  </span>
                  @for (rejection of receipt.rejections; track rejection.round) {
                    <span class="row-meta">{{ history(rejection) }}</span>
                  }
                </div>
                @if (withdrawable(receipt)) {
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('expenseReceipts.withdraw') + ': ' + shortLine(receipt)
                      "
                      (click)="withdraw(receipt)"
                    >
                      {{ i18n.t('expenseReceipts.withdraw') }}
                    </button>
                  </div>
                }
                @if (receipt.state === 'rejected' && !correctionWaiting(receipt.id)) {
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.id]="'receipt-correct-' + receipt.id"
                      (click)="startCorrecting(receipt)"
                    >
                      {{ i18n.t('expenseReceipts.correct') }}
                    </button>
                  </div>
                }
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
  protected readonly receiptsPath = RECEIPTS_PATH;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  private readonly day = signal<MyDay | null>(null);
  /** The person's assignment periods over the last year, from the server or this phone's copy. */
  private readonly periods = signal<ReceiptSites | null>(null);
  /** The rejected receipt being corrected, or null for a new one. */
  protected readonly correcting = signal<ExpenseReceipt | null>(null);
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
  protected readonly supplierName = signal('');
  protected readonly invoiceNumber = signal('');
  /** Whether the company asks workers for the supplier and invoice number; off by default. */
  protected readonly askInvoiceFields = computed(() => this.periods()?.askInvoiceFields === true);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  protected readonly reviewer = computed(() => {
    const role = this.session.user()?.role;
    return role === 'admin' || role === 'supervisor';
  });
  /** Today's sites, from the server or this device's last copy; a worker record is needed. */
  private readonly todaySites = computed(() => {
    const day = this.day();
    if (day?.worker === null || day === null) return [];
    const seen = new Map<string, string>();
    for (const assignment of day.assignments)
      seen.set(assignment.worksite.id, assignment.worksite.label);
    return [...seen].map(([id, label]) => ({ id, label }));
  });
  /**
   * The sites of the chosen day: from the person's assignment periods when known, else today's
   * sites for today. The server checks the day again when the receipt arrives.
   */
  protected readonly sites = computed(() => {
    const periods = this.periods();
    if (periods !== null) return sitesOn(periods.periods, this.spentOn());
    return this.spentOn() === this.today() ? this.todaySites() : [];
  });
  /**
   * Whether a new receipt may be started here: always for supervisors and administrators; for a
   * worker while the company lets workers hand in receipts. With the choice off, the worker still
   * sees and corrects receipts already handed in (decision of 6 December 2026).
   */
  protected readonly filesNew = computed(
    () => this.reviewer() || this.day()?.workerScreens?.expenseReceipts === true,
  );
  /** Whether the person worked on any site in the days a receipt may cover. */
  protected readonly canFile = computed(
    () => (this.periods()?.periods.length ?? 0) > 0 || this.todaySites().length > 0,
  );
  protected readonly earliest = computed(
    () => this.periods()?.from ?? shiftDays(this.today(), -366),
  );
  protected readonly siteId = computed(() => {
    const chosen = this.chosenSite();
    const sites = this.sites();
    return sites.some((site) => site.id === chosen) ? chosen : (sites[0]?.id ?? null);
  });
  protected readonly siteOrders = computed(() =>
    this.orders().filter((order) => order.worksiteId === this.siteId()),
  );
  /** Receipts and corrections still on this phone, waiting or refused. */
  protected readonly waiting = computed(() =>
    this.outbox.actions().filter((action) => action.path.startsWith(RECEIPTS_PATH)),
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
    void this.loadSites();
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

  private async loadSites(): Promise<void> {
    try {
      const sites = await this.api.get<ReceiptSites>(`${RECEIPTS_PATH}/sites`);
      this.periods.set(sites);
      await this.cache.put('receipt-sites', sites);
    } catch {
      this.periods.set((await this.cache.get<ReceiptSites>('receipt-sites')) ?? null);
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

  protected sentOn(iso: string): string {
    return this.i18n.formatDate(iso, this.company.timeZone(), 'short');
  }

  protected history(rejection: ReceiptRejection): string {
    return rejectionLine(this.i18n, rejection);
  }

  /** A correction of this receipt already waits on the phone: it is not offered twice. */
  protected correctionWaiting(id: string): boolean {
    return this.waiting().some((action) => action.path === resubmissionPath(id));
  }

  /**
   * Waiting and never decided about. Not while the phone may still send it again: a repeat would
   * bring it back.
   */
  protected withdrawable(receipt: ExpenseReceipt): boolean {
    return (
      receipt.state === 'submitted' &&
      receipt.rejections.length === 0 &&
      !this.waiting().some(({ id }) => id === receipt.id)
    );
  }

  protected shortLine(receipt: ExpenseReceipt): string {
    return `${this.i18n.formatLocalDate(receipt.spentOn)} · ${this.euro(receipt.amountCents)}`;
  }

  /** Takes back a receipt sent by mistake; needs a connection. */
  protected async withdraw(receipt: ExpenseReceipt): Promise<void> {
    const line = this.shortLine(receipt);
    if (!window.confirm(this.i18n.t('expenseReceipts.withdrawConfirm', { receipt: line }))) return;
    this.busy.set(true);
    try {
      await this.api.send('POST', `${RECEIPTS_PATH}/${receipt.id}/withdrawal`, {
        version: receipt.version,
      });
      this.message.set({ text: this.i18n.t('expenseReceipts.withdrawn'), error: false });
    } catch (error: unknown) {
      const key =
        !(error instanceof ApiError) || error.status === 409
          ? 'expenseReceipts.withdrawLate'
          : error.messageKey();
      this.message.set({ text: this.i18n.t(key), error: true });
    } finally {
      this.busy.set(false);
    }
    await this.loadMine();
  }

  protected pickDay(day: string): void {
    this.spentOn.set(day);
    this.workOrderId.set(null);
  }

  /** Fills the form with the rejected receipt, so the person changes only what was wrong. */
  protected startCorrecting(receipt: ExpenseReceipt): void {
    this.correcting.set(receipt);
    this.photo.set(null);
    this.amount.set((receipt.amountCents / 100).toFixed(2).replace('.', ','));
    this.spentOn.set(receipt.spentOn);
    this.category.set(receipt.category);
    this.chosenSite.set(receipt.worksiteId);
    this.workOrderId.set(receipt.workOrderId);
    this.note.set(receipt.note ?? '');
    this.supplierName.set(receipt.supplierName ?? '');
    this.invoiceNumber.set(receipt.invoiceNumber ?? '');
    this.message.set(null);
    setTimeout(() => document.getElementById('receipt-amount')?.focus(), 0);
  }

  protected stopCorrecting(): void {
    this.correcting.set(null);
    this.photo.set(null);
    this.amount.set('');
    this.note.set('');
    this.supplierName.set('');
    this.invoiceNumber.set('');
    this.spentOn.set(this.today());
    this.workOrderId.set(null);
    this.message.set(null);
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
    const correcting = this.correcting();
    const photo = this.photo();
    const amountCents = parseEuroCents(this.amount());
    const siteId = this.siteId();
    const problem: MessageKey | null =
      photo === null && correcting === null
        ? 'expenseReceipts.photoMissing'
        : amountCents === null
          ? 'expenseReceipts.amountInvalid'
          : this.spentOn() === '' ||
              this.spentOn() > this.today() ||
              this.spentOn() < this.earliest()
            ? 'expenseReceipts.dateInvalid'
            : siteId === null
              ? 'expenseReceipts.noSiteThatDay'
              : this.waiting().length >= RECEIPTS_WAITING_MAX
                ? 'expenseReceipts.phoneFull'
                : null;
    if (
      problem !== null ||
      amountCents === null ||
      siteId === null ||
      (correcting === null && photo === null)
    ) {
      this.message.set({
        text: this.i18n.t(problem ?? 'expenseReceipts.photoMissing'),
        error: true,
      });
      return;
    }
    this.busy.set(true);
    try {
      const site = this.sites().find((candidate) => candidate.id === siteId);
      const details = {
        worksiteId: siteId,
        workOrderId: this.workOrderId(),
        spentOn: this.spentOn(),
        amountCents,
        category: this.category(),
        note: this.note().trim() === '' ? null : this.note().trim(),
        ...this.invoiceFields(correcting),
      };
      // A correction keeps the photo already sent unless a new one was taken.
      await (correcting === null
        ? this.outbox.add(
            RECEIPTS_PATH,
            { id: crypto.randomUUID(), ...details, image: photo },
            { siteLabel: site?.label ?? '' },
          )
        : this.outbox.add(
            resubmissionPath(correcting.id),
            {
              mutationId: crypto.randomUUID(),
              version: correcting.version,
              ...details,
              ...(photo === null ? {} : { image: photo }),
            },
            { siteLabel: site?.label ?? '' },
          ));
      this.correcting.set(null);
      this.photo.set(null);
      this.amount.set('');
      this.note.set('');
      this.supplierName.set('');
      this.invoiceNumber.set('');
      this.workOrderId.set(null);
      this.message.set({
        text: this.i18n.t(
          correcting === null ? 'expenseReceipts.saved' : 'expenseReceipts.correctSaved',
        ),
        error: false,
      });
      void this.outbox.sync();
    } finally {
      this.busy.set(false);
    }
  }

  /**
   * The supplier and invoice number to send: typed when the company asks for them; otherwise none
   * on a new receipt, and on a correction the ones it already had, so nothing typed earlier is lost.
   */
  private invoiceFields(correcting: ExpenseReceipt | null): {
    supplierName?: string | null;
    invoiceNumber?: string | null;
  } {
    const typed = (text: string): string | null => (text.trim() === '' ? null : text.trim());
    if (this.askInvoiceFields())
      return {
        supplierName: typed(this.supplierName()),
        invoiceNumber: typed(this.invoiceNumber()),
      };
    if (correcting === null) return {};
    return {
      supplierName: correcting.supplierName ?? null,
      invoiceNumber: correcting.invoiceNumber ?? null,
    };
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

  /** Sends a refused receipt or correction again under a new id, once the reason was dealt with. */
  protected async retry(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
    await this.outbox.add(
      action.path,
      'mutationId' in action.body
        ? { ...action.body, mutationId: crypto.randomUUID() }
        : { ...action.body, id: crypto.randomUUID() },
      { ...action.meta },
    );
    void this.outbox.sync();
  }

  protected async discard(action: OutboxAction): Promise<void> {
    await this.outbox.discard(action.id);
  }
}
