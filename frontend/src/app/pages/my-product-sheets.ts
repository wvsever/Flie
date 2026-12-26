import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { SheetFiles } from '../offline/sheet-files';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';
import { ProductSheetLinks } from './product-sheet-links';
import { sheetFile, type ProductSheet } from './product-rules';

type MySheet = ProductSheet & {
  /** Null for a product on board of the reader's vehicle. */
  readonly worksiteLabel: string | null;
  readonly onBoard?: {
    readonly id: string;
    readonly vehicleLabel: string;
    readonly packages: number;
    readonly amountThousandths: number;
    readonly unit: 'l' | 'kg';
    readonly countedOn: string;
    readonly transportLine: string | null;
  };
};

/**
 * The safety data sheets of the sites the signed-in person is assigned to today (BC49, ADR 0114), and
 * of what the office recorded on board of the vehicle they drive today (BC78, ADR 0140), while the company shows them on the phone. Hidden while there are none. The list and
 * its PDFs stay on the phone, so they also open without a signal (ADR 0175).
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
        @if (offline()) {
          <p class="notice small">{{ i18n.t('mySheets.offline') }}</p>
        }
        <ul class="rows">
          @for (sheet of sheets(); track sheet.onBoard?.id ?? sheet.id + sheet.worksiteLabel) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">{{ sheet.name }}</span>
                @if (sheet.onBoard; as load) {
                  <span class="row-meta"
                    >{{ load.vehicleLabel }} · {{ load.packages }} ×
                    {{ quantity(load.amountThousandths) }} {{ load.unit }} ·
                    {{
                      i18n.t('loads.countedShown', { date: i18n.formatLocalDate(load.countedOn) })
                    }}</span
                  >
                  <span class="row-meta">{{
                    load.transportLine ?? i18n.t('loads.noTransport')
                  }}</span>
                } @else {
                  <span class="row-meta">{{ sheet.worksiteLabel }}</span>
                }
                <flie-product-sheet-links
                  [product]="sheet"
                  [kept]="files().get(sheet.id) ?? null"
                />
                @if (!sheet.hasFile && sheet.sheetUrl === null) {
                  <span class="row-meta">{{ i18n.t('mySheets.none') }}</span>
                }
              </div>
            </li>
          }
        </ul>
        @if (inVan()) {
          <p class="muted small">{{ i18n.t('loads.sheetNote') }}</p>
        }
      </section>
    }
  `,
})
export class MyProductSheets implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly kept = inject(SheetFiles);
  protected readonly sheets = signal<readonly MySheet[]>([]);
  protected readonly inVan = computed(() => this.sheets().some(({ onBoard }) => onBoard));
  protected readonly offline = signal(false);
  /** Addresses of the files on this phone, by product. */
  protected readonly files = signal<ReadonlyMap<string, string>>(new Map());
  private urls: string[] = [];
  private gone = false;
  private readonly onOnline = (): void => {
    void this.load();
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.load();
  }

  ngOnDestroy(): void {
    this.gone = true;
    window.removeEventListener('online', this.onOnline);
    this.release();
  }

  protected quantity(thousandths: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 3 }).format(
      thousandths / 1000,
    );
  }

  private async load(): Promise<void> {
    let sheets: readonly MySheet[];
    try {
      sheets = (await this.api.get<{ products: MySheet[] }>('/me/product-sheets')).products;
      this.offline.set(false);
    } catch (error: unknown) {
      // Refused: the card stays hidden. Without a signal: what this phone read last.
      if (!(error instanceof ApiError) || error.status !== 0) return;
      this.offline.set(true);
      this.sheets.set((await this.cache.get<readonly MySheet[]>('product-sheets')) ?? []);
      await this.show();
      return;
    }
    this.sheets.set(sheets);
    await this.cache.put('product-sheets', sheets);
    await this.show();
    await this.kept.keep(
      sheets.filter(({ hasFile }) => hasFile),
      sheetFile,
    );
    await this.show();
  }

  private release(): void {
    for (const url of this.urls) URL.revokeObjectURL(url);
    this.urls = [];
  }

  /** Gives each kept file an address that only this page can open. */
  private async show(): Promise<void> {
    const blobs = new Map<string, Blob>();
    for (const sheet of this.sheets()) {
      const blob = sheet.hasFile ? await this.kept.read(sheet) : null;
      if (blob !== null) blobs.set(sheet.id, blob);
    }
    if (this.gone) return;
    this.release();
    this.files.set(
      new Map(
        [...blobs].map(([id, blob]) => {
          const url = URL.createObjectURL(blob);
          this.urls.push(url);
          return [id, url];
        }),
      ),
    );
  }
}
