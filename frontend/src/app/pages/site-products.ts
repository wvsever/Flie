import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { ProductSheetLinks } from './product-sheet-links';
import { productNotes, type HazardousProduct, type SiteProduct } from './product-rules';

interface SiteDelivery {
  readonly id: string;
  readonly deliveredOn: string;
  readonly supplierName: string;
  readonly items: readonly string[];
}
interface Answer {
  readonly products: readonly SiteProduct[];
  readonly deliveries?: readonly SiteDelivery[];
}
interface OrderChoice {
  readonly id: string;
  readonly title: string;
  readonly state: string;
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'site-archived': 'siteProducts.archived',
  'too-many-records': 'siteProducts.tooMany',
};

/**
 * The hazardous products used on a site, with their safety data sheets (BC49, ADR 0114). An
 * administrator says which of the company's products are used here, or for one work order; the
 * site's supervisor opens the sheets. Notes are advice: nothing is refused.
 */
@Component({
  selector: 'flie-site-products',
  imports: [RouterLink, ProductSheetLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (answer(); as answer) {
      <section class="card" aria-labelledby="site-products-heading">
        <h2 id="site-products-heading">{{ i18n.t('siteProducts.title') }}</h2>
        <p class="small muted">{{ i18n.t('siteProducts.hint') }}</p>
        <ul class="rows">
          @for (product of answer.products; track product.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">
                  {{ product.name }}
                  @if (product.diisocyanates === 'yes') {
                    <span class="badge" data-status="pending">{{ i18n.t('products.badge') }}</span>
                  }
                </span>
                @if (details(product); as details) {
                  <span class="row-meta">{{ details }}</span>
                }
                <flie-product-sheet-links [product]="product" />
                @if (product.inUse) {
                  @for (note of notes(product); track note) {
                    <span class="row-meta">{{ i18n.t(note) }}</span>
                  }
                }
              </div>
              @if (canManage()) {
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('siteProducts.removeOne', { name: product.name })"
                    (click)="remove(product)"
                  >
                    {{ i18n.t('siteProducts.remove') }}
                  </button>
                </div>
              }
            </li>
          } @empty {
            <li class="small muted">{{ i18n.t('siteProducts.none') }}</li>
          }
        </ul>
        @if (canManage()) {
          <p class="small">
            <a routerLink="/hazardous-products">{{ i18n.t('siteProducts.toList') }}</a>
          </p>
        }
        @if (canManage() && siteActive()) {
          <details (toggle)="opened($event)">
            <summary>{{ i18n.t('siteProducts.add') }}</summary>
            @if (choices().length === 0) {
              <p class="small muted">{{ i18n.t('siteProducts.nothingToAdd') }}</p>
            } @else {
              <form class="form" (submit)="link($event)">
                <div class="field">
                  <label class="field-label" for="site-product">{{
                    i18n.t('siteProducts.product')
                  }}</label>
                  <select
                    id="site-product"
                    required
                    (change)="productId.set($any($event.target).value)"
                  >
                    <option value="" disabled [selected]="productId() === ''">—</option>
                    @for (product of choices(); track product.id) {
                      <option [value]="product.id" [selected]="product.id === productId()">
                        {{ product.name }}
                      </option>
                    }
                  </select>
                </div>
                <div class="form-row">
                  <div class="field grow">
                    <label class="field-label" for="site-product-order">{{
                      i18n.t('siteProducts.order')
                    }}</label>
                    <select
                      id="site-product-order"
                      (change)="workOrderId.set($any($event.target).value)"
                    >
                      <option value="" [selected]="workOrderId() === ''">
                        {{ i18n.t('siteProducts.wholeSite') }}
                      </option>
                      @for (order of openOrders(); track order.id) {
                        <option [value]="order.id" [selected]="order.id === workOrderId()">
                          {{ order.title }}
                        </option>
                      }
                    </select>
                  </div>
                  @if (answer.deliveries?.length) {
                    <div class="field grow">
                      <label class="field-label" for="site-product-delivery">{{
                        i18n.t('siteProducts.delivery')
                      }}</label>
                      <select
                        id="site-product-delivery"
                        (change)="deliveryId.set($any($event.target).value)"
                      >
                        <option value="" [selected]="deliveryId() === ''">
                          {{ i18n.t('common.none') }}
                        </option>
                        @for (delivery of answer.deliveries; track delivery.id) {
                          <option [value]="delivery.id" [selected]="delivery.id === deliveryId()">
                            {{ deliveryText(delivery) }}
                          </option>
                        }
                      </select>
                    </div>
                  }
                </div>
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="busy() || productId() === ''"
                >
                  {{ i18n.t('siteProducts.save') }}
                </button>
              </form>
            }
          </details>
        }
        @if (message(); as message) {
          <p class="notice" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }
      </section>
    } @else if (message(); as message) {
      <p class="notice notice-error" role="alert">{{ message.text }}</p>
    }
  `,
})
export class SiteProducts {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly siteId = input.required<string>();
  readonly canManage = input(false);
  readonly siteActive = input(true);

  protected readonly answer = signal<Answer | null>(null);
  private readonly products = signal<readonly HazardousProduct[]>([]);
  private readonly orders = signal<readonly OrderChoice[]>([]);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly productId = signal('');
  protected readonly workOrderId = signal('');
  protected readonly deliveryId = signal('');
  protected readonly notes = productNotes;
  /** The company's products not on this site yet. */
  protected readonly choices = computed(() => {
    const here = new Set(this.answer()?.products.map(({ id }) => id));
    return this.products().filter((product) => !here.has(product.id));
  });
  protected readonly openOrders = computed(() =>
    this.orders().filter((order) => order.state !== 'accepted'),
  );

  constructor() {
    effect(() => {
      void this.load(this.siteId());
    });
  }

  protected details(product: SiteProduct): string {
    return [
      product.workOrderTitle === null
        ? ''
        : this.i18n.t(product.inUse ? 'siteProducts.forOrder' : 'siteProducts.orderDone', {
            title: product.workOrderTitle,
          }),
      product.deliveredOn === null
        ? ''
        : this.i18n.t('siteProducts.delivered', {
            date: this.i18n.formatLocalDate(product.deliveredOn),
          }),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected deliveryText(delivery: SiteDelivery): string {
    return `${this.i18n.formatLocalDate(delivery.deliveredOn)} · ${delivery.supplierName}: ${delivery.items.join(', ')}`;
  }

  protected opened(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open) return;
    void this.run(async () => {
      const [{ products }, { workOrders }] = await Promise.all([
        this.api.get<{ products: HazardousProduct[] }>('/hazardous-products'),
        this.api.get<{ workOrders: OrderChoice[] }>(`/worksites/${this.siteId()}/work-orders`),
      ]);
      this.products.set(products);
      this.orders.set(workOrders);
      return null;
    });
  }

  protected async link(event: Event): Promise<void> {
    event.preventDefault();
    const optional = (value: string): string | null => (value === '' ? null : value);
    await this.run(async () => {
      this.answer.set(
        await this.api.send<Answer>(
          'PUT',
          `/worksites/${this.siteId()}/products/${this.productId()}`,
          { workOrderId: optional(this.workOrderId()), deliveryId: optional(this.deliveryId()) },
        ),
      );
      for (const field of [this.productId, this.workOrderId, this.deliveryId]) field.set('');
      return 'siteProducts.saved';
    });
  }

  protected async remove(product: SiteProduct): Promise<void> {
    if (!window.confirm(this.i18n.t('siteProducts.confirmRemove', { name: product.name }))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/worksites/${this.siteId()}/products/${product.id}`);
      await this.load(this.siteId());
      return 'siteProducts.removed';
    });
  }

  private async run(action: () => Promise<MessageKey | null>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const done = await action();
      if (done !== null) this.message.set({ text: this.i18n.t(done), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private async load(siteId: string): Promise<void> {
    try {
      const answer = await this.api.get<Answer>(`/worksites/${siteId}/products`);
      if (siteId === this.siteId()) this.answer.set(answer);
    } catch (error: unknown) {
      // A site the person cannot read shows nothing; the page already says why.
      if (error instanceof ApiError && (error.status === 403 || error.status === 404)) return;
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
    this.message.set({
      text: this.i18n.t(
        refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
      ),
      error: true,
    });
  }
}
