import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { Outbox } from '../offline/outbox';
import { damagedDelivery, deliveredOrder } from '../shared/purchases';

/**
 * Today's deliveries card (BC13, ADR 0086): a way to the page that records what arrived, and how
 * many deliveries this phone still has to send. A worker sees it when the company lets workers
 * record deliveries, or while one waits on this phone.
 */
@Component({
  selector: 'flie-delivery-card',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shown() || waiting() > 0) {
      <section class="card" aria-labelledby="delivery-card-heading">
        <h2 id="delivery-card-heading">{{ i18n.t('deliveries.title') }}</h2>
        <p class="muted small">{{ i18n.t('deliveries.cardHint') }}</p>
        @if (waiting() > 0) {
          <p role="status">{{ i18n.t('deliveries.cardWaiting', { count: waiting() }) }}</p>
        }
        <a class="btn btn-secondary" routerLink="/deliveries">{{ i18n.t('deliveries.open') }}</a>
      </section>
    }
  `,
})
export class DeliveryCard {
  protected readonly i18n = inject(I18n);
  private readonly outbox = inject(Outbox);
  readonly shown = input(true);
  protected readonly waiting = computed(
    () =>
      this.outbox
        .actions()
        .filter(({ path }) => deliveredOrder(path) !== null || damagedDelivery(path) !== null)
        .length,
  );
}
