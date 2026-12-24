import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';
import { ProductSheetLinks } from './product-sheet-links';
import type { ProductSheet } from './product-rules';

type MySheet = ProductSheet & { readonly worksiteLabel: string };

/**
 * The safety data sheets of the sites the signed-in person is assigned to today (BC49, ADR 0114),
 * while the company shows them on the phone. Hidden while there are none, and offline.
 */
@Component({
  selector: 'flie-my-product-sheets',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, ProductSheetLinks],
  styles: [CARD_HEAD_STYLES],
  template: `
    @if (sheets().length > 0) {
      <section class="card" aria-labelledby="my-sheets-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="duties" /></span>
          <h2 id="my-sheets-heading">{{ i18n.t('mySheets.title') }}</h2>
        </div>
        <ul class="rows">
          @for (sheet of sheets(); track sheet.id + sheet.worksiteLabel) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ sheet.name }}</span>
                <span class="row-meta">{{ sheet.worksiteLabel }}</span>
                <flie-product-sheet-links [product]="sheet" />
                @if (!sheet.hasFile && sheet.sheetUrl === null) {
                  <span class="row-meta">{{ i18n.t('mySheets.none') }}</span>
                }
              </div>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class MyProductSheets implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly sheets = signal<readonly MySheet[]>([]);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      this.sheets.set((await this.api.get<{ products: MySheet[] }>('/me/product-sheets')).products);
    } catch {
      // Offline or refused: the card stays hidden.
    }
  }
}
