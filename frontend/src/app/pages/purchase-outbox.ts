import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  untracked,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { damagedDelivery, damagePath, deliveredOrder, REQUESTS_PATH } from '../shared/purchases';

/** Refusals explained in their own words; any other shows a general sentence. */
const KNOWN_REFUSALS = [
  'delivery-already-recorded',
  'order-cancelled',
  'storage-budget',
  'demo-disabled',
  'no-photo-storage',
  'site-archived',
  'too-many-requests',
  'too-many-deliveries',
  'mutation-reused',
  'already-recorded',
  'http-404',
];

/** The person's purchase requests or deliveries still on this phone, waiting or refused (BC13). */
@Component({
  selector: 'flie-purchase-outbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (waiting().length > 0) {
      <section class="card" aria-labelledby="purchase-waiting-heading">
        <h2 id="purchase-waiting-heading">{{ i18n.t('expenseReceipts.waitingTitle') }}</h2>
        <ul class="rows">
          @for (action of waiting(); track action.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ action.meta['label'] }}</span>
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
  `,
})
export class PurchaseOutbox implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly outbox = inject(Outbox);
  readonly kind = input.required<'requests' | 'deliveries'>();
  /** One that was waiting has been answered: the page reads its lists again. */
  readonly settled = output();

  protected readonly waiting = computed(() =>
    this.outbox
      .actions()
      .filter((action) =>
        this.kind() === 'requests'
          ? action.path === REQUESTS_PATH
          : deliveredOrder(action.path) !== null || damagedDelivery(action.path) !== null,
      ),
  );

  constructor() {
    let before = 0;
    effect(() => {
      const pending = this.waiting().filter((action) => action.state === 'pending').length;
      if (pending < before)
        untracked(() => {
          this.settled.emit();
        });
      before = pending;
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.outbox.sync();
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  /** The connection often returns in steps, so a failed send is tried again a few times. */
  private readonly onOnline = (): void => {
    void this.send(3);
  };

  private async send(attemptsLeft: number): Promise<void> {
    if ((await this.outbox.sync()) !== 'offline' || attemptsLeft === 0) return;
    clearTimeout(this.retryTimer);
    this.retryTimer = setTimeout(() => void this.send(attemptsLeft - 1), (4 - attemptsLeft) * 3000);
  }

  protected refusal(action: OutboxAction): string {
    const reason = action.reason ?? '';
    return this.i18n.t(
      `purchases.refused.${KNOWN_REFUSALS.includes(reason) ? reason : 'other'}` as MessageKey,
    );
  }

  /** Sends a refused one again as a new one, after the reason was dealt with. */
  protected async retry(action: OutboxAction): Promise<void> {
    const id = crypto.randomUUID();
    const damage = this.damageOf(action);
    await this.outbox.discard(action.id);
    await this.outbox.add(action.path, { ...action.body, id }, { ...action.meta });
    // The damage found at that delivery follows it under its new id.
    for (const each of damage) {
      await this.outbox.discard(each.id);
      await this.outbox.add(
        damagePath(id),
        { ...each.body, id: crypto.randomUUID() },
        { ...each.meta },
      );
    }
    void this.outbox.sync();
  }

  /** The damage reported with a delivery that is still on this phone (BC116). */
  private damageOf(action: OutboxAction): readonly OutboxAction[] {
    if (deliveredOrder(action.path) === null) return [];
    return this.waiting().filter((each) => damagedDelivery(each.path) === action.body['id']);
  }

  protected async discard(action: OutboxAction): Promise<void> {
    for (const each of [action, ...this.damageOf(action)]) await this.outbox.discard(each.id);
  }
}
