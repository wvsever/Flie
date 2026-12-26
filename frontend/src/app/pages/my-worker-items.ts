import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';

interface OwnItem {
  readonly id: string;
  readonly kind: 'protective' | 'clothing' | 'key' | 'phone' | 'tool' | 'badge' | 'other';
  readonly name: string;
  readonly identifier: string | null;
  readonly quantity: number;
  readonly givenOn: string;
}

/**
 * What the company handed to the signed-in worker and is not back yet (BC72, ADR 0138 amendment of
 * 26 December 2026), while the company shows it. For reading only: the office keeps the list.
 * Hidden while there is nothing, and offline.
 */
@Component({
  selector: 'flie-my-worker-items',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [CARD_HEAD_STYLES],
  template: `
    @if (items().length > 0) {
      <section class="card" aria-labelledby="my-items-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="workers" /></span>
          <h2 id="my-items-heading">{{ i18n.t('myItems.title') }}</h2>
        </div>
        <ul class="rows">
          @for (item of items(); track item.id) {
            <li class="row" data-item>
              <div class="row-main">
                <span class="row-title">{{ title(item) }}</span>
                <span class="row-meta">{{ meta(item) }}</span>
              </div>
            </li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('myItems.hint') }}</p>
      </section>
    }
  `,
})
export class MyWorkerItems implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly items = signal<readonly OwnItem[]>([]);

  ngOnInit(): void {
    void this.load();
  }

  protected title({ name, quantity }: OwnItem): string {
    return quantity === 1 ? name : `${String(quantity)} × ${name}`;
  }

  protected meta({ kind, identifier, givenOn }: OwnItem): string {
    return [
      this.i18n.t(`workerItems.kind.${kind}` satisfies MessageKey),
      ...(identifier === null ? [] : [this.i18n.t('myItems.number', { number: identifier })]),
      this.i18n.t('workerItems.givenShown', { date: this.i18n.formatLocalDate(givenOn) }),
    ].join(' · ');
  }

  private async load(): Promise<void> {
    try {
      this.items.set((await this.api.get<{ items: readonly OwnItem[] }>('/me/worker-items')).items);
    } catch {
      // Offline or refused: the card stays hidden.
    }
  }
}
