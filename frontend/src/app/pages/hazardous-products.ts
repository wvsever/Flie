import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { ProductSheetLinks } from './product-sheet-links';
import {
  DIISOCYANATES,
  SHEET_LANGUAGES,
  SHEET_MAX_BYTES,
  productNotes,
  type Diisocyanates,
  type HazardousProduct,
  type SheetLanguage,
} from './product-rules';

interface Draft {
  name: string;
  supplier: string;
  sheetUrl: string;
  sheetOn: string;
  sheetLanguage: string;
  diisocyanates: string;
  transportLine: string;
}
const EMPTY: Draft = {
  name: '',
  supplier: '',
  sheetUrl: '',
  sheetOn: '',
  sheetLanguage: '',
  diisocyanates: 'unknown',
  transportLine: '',
};

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  https: 'products.refused.https',
  'not-after-today': 'products.refused.future',
  size: 'products.refused.size',
  type: 'products.refused.type',
  'storage-budget': 'products.refused.budget',
  'no-photo-storage': 'products.refused.noStorage',
  'demo-disabled': 'products.refused.demo',
  'too-many-records': 'products.refused.tooMany',
  'stale-version': 'products.refused.stale',
};

/**
 * The company's hazardous products with their safety data sheets (BC49, ADR 0114), for
 * administrators: a link to the supplier's sheet, the sheet itself as a PDF, or both, and what a
 * person read on the label about diisocyanates. Which site uses a product is said on the site's
 * page. Flie ships no catalogue and reads nothing from the sheet.
 */
@Component({
  selector: 'flie-hazardous-products',
  imports: [RouterLink, ProductSheetLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('products.title') }}</h1>
        <p class="muted">{{ i18n.t('products.hint') }}</p>
        <p>
          <a routerLink="/vehicle-loads">{{ i18n.t('loads.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      <section class="card" aria-labelledby="product-form">
        <h2 id="product-form">
          {{
            editing() === null
              ? i18n.t('products.add')
              : i18n.t('products.editing', { name: editing()?.name ?? '' })
          }}
        </h2>
        <form class="form" (submit)="save($event)">
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="product-name">{{ i18n.t('products.name') }}</label>
              <input
                id="product-name"
                required
                maxlength="80"
                [value]="draft().name"
                (input)="set('name', $any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="product-supplier">{{
                i18n.t('products.supplier')
              }}</label>
              <input
                id="product-supplier"
                maxlength="80"
                [value]="draft().supplier"
                (input)="set('supplier', $any($event.target).value)"
              />
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="product-diisocyanates">{{
              i18n.t('products.diisocyanates')
            }}</label>
            <select
              id="product-diisocyanates"
              aria-describedby="product-diisocyanates-hint"
              (change)="set('diisocyanates', $any($event.target).value)"
            >
              @for (choice of diisocyanates; track choice) {
                <option [value]="choice" [selected]="choice === draft().diisocyanates">
                  {{ i18n.t(answerKey(choice)) }}
                </option>
              }
            </select>
            <span id="product-diisocyanates-hint" class="muted small">{{
              i18n.t('products.diisocyanatesHint')
            }}</span>
          </div>
          <div class="field">
            <label class="field-label" for="product-transport">{{
              i18n.t('products.transport')
            }}</label>
            <input
              id="product-transport"
              maxlength="160"
              aria-describedby="product-transport-hint"
              [value]="draft().transportLine"
              (input)="set('transportLine', $any($event.target).value)"
            />
            <span id="product-transport-hint" class="muted small">{{
              i18n.t('products.transportHint')
            }}</span>
          </div>
          <div class="field">
            <label class="field-label" for="product-url">{{ i18n.t('products.url') }}</label>
            <input
              id="product-url"
              type="url"
              maxlength="500"
              spellcheck="false"
              placeholder="https://"
              [value]="draft().sheetUrl"
              (input)="set('sheetUrl', $any($event.target).value)"
            />
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="product-dated">{{ i18n.t('products.dated') }}</label>
              <input
                id="product-dated"
                type="date"
                [max]="today()"
                [value]="draft().sheetOn"
                (input)="set('sheetOn', $any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="product-language">{{
                i18n.t('products.language')
              }}</label>
              <select
                id="product-language"
                (change)="set('sheetLanguage', $any($event.target).value)"
              >
                <option value="" [selected]="draft().sheetLanguage === ''">
                  {{ i18n.t('products.notRecorded') }}
                </option>
                @for (language of languages; track language) {
                  <option [value]="language" [selected]="language === draft().sheetLanguage">
                    {{ i18n.t(languageKey(language)) }}
                  </option>
                }
              </select>
            </div>
          </div>
          <div class="row-actions">
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="busy() || draft().name.trim() === ''"
            >
              {{ i18n.t(editing() === null ? 'products.save' : 'common.save') }}
            </button>
            @if (editing() !== null) {
              <button type="button" class="btn btn-secondary" (click)="reset()">
                {{ i18n.t('common.cancel') }}
              </button>
            }
          </div>
        </form>
      </section>

      <section class="card" aria-labelledby="product-list">
        <h2 id="product-list">{{ i18n.t('products.list') }}</h2>
        <ul class="rows">
          @for (product of products(); track product.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-title">
                  {{ product.name }}
                  @if (product.diisocyanates === 'yes') {
                    <span class="badge" data-status="pending">{{ i18n.t('products.badge') }}</span>
                  }
                </span>
                @if (product.supplier !== null) {
                  <span class="row-meta">{{ product.supplier }}</span>
                }
                <flie-product-sheet-links [product]="product" />
                @for (note of notes(product); track note) {
                  <span class="row-meta">{{ i18n.t(note) }}</span>
                }
                <label class="small">
                  {{ i18n.t(product.hasFile ? 'products.replaceFile' : 'products.addFile') }}
                  <input
                    type="file"
                    accept="application/pdf"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('products.fileFor', { name: product.name })"
                    (change)="upload(product, $any($event.target))"
                  />
                </label>
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('products.changeOne', { name: product.name })"
                  (click)="edit(product)"
                >
                  {{ i18n.t('products.change') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('products.removeOne', { name: product.name })"
                  (click)="remove(product)"
                >
                  {{ i18n.t('products.remove') }}
                </button>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('products.none') }}</li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('products.unchecked') }}</p>
      </section>
    </div>
  `,
})
export class HazardousProducts implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly diisocyanates = DIISOCYANATES;
  protected readonly languages = SHEET_LANGUAGES;
  protected readonly products = signal<readonly HazardousProduct[]>([]);
  protected readonly editing = signal<HazardousProduct | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly notes = productNotes;
  /** Kept until the product is saved or edited, so sending the same one again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run(() => Promise.resolve(null));
  }

  protected answerKey(answer: Diisocyanates): MessageKey {
    return `products.diisocyanates.${answer}`;
  }

  protected languageKey(language: SheetLanguage): MessageKey {
    return `products.language.${language}`;
  }

  protected set(field: keyof Draft, value: string): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected edit(product: HazardousProduct): void {
    this.editing.set(product);
    this.draft.set({
      name: product.name,
      supplier: product.supplier ?? '',
      sheetUrl: product.sheetUrl ?? '',
      sheetOn: product.sheetOn ?? '',
      sheetLanguage: product.sheetLanguage ?? '',
      diisocyanates: product.diisocyanates,
      transportLine: product.transportLine ?? '',
    });
    document.getElementById('product-name')?.focus();
  }

  protected reset(): void {
    this.sendId = crypto.randomUUID();
    this.editing.set(null);
    this.draft.set(EMPTY);
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const optional = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    const draft = this.draft();
    const fields = {
      name: draft.name.trim(),
      supplier: optional(draft.supplier),
      sheetUrl: optional(draft.sheetUrl),
      sheetOn: optional(draft.sheetOn),
      sheetLanguage: optional(draft.sheetLanguage),
      diisocyanates: draft.diisocyanates,
      transportLine: optional(draft.transportLine),
    };
    const editing = this.editing();
    await this.run(async () => {
      if (editing === null)
        await this.api.send('POST', '/hazardous-products', { id: this.sendId, ...fields });
      else
        await this.api.send('PUT', `/hazardous-products/${editing.id}`, {
          ...fields,
          version: editing.version,
        });
      this.reset();
      return 'products.saved';
    });
  }

  protected async upload(product: HazardousProduct, input: HTMLInputElement): Promise<void> {
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    if (file.size > SHEET_MAX_BYTES) {
      this.message.set({ text: this.i18n.t('products.refused.size'), error: true });
      return;
    }
    await this.run(async () => {
      await this.api.send(
        'PUT',
        `/hazardous-products/${product.id}/sheet`,
        new Blob([file], { type: 'application/pdf' }),
      );
      return 'products.fileSaved';
    });
  }

  protected async remove(product: HazardousProduct): Promise<void> {
    if (!window.confirm(this.i18n.t('products.confirmRemove', { name: product.name }))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/hazardous-products/${product.id}`);
      if (this.editing()?.id === product.id) this.reset();
      return 'products.removed';
    });
  }

  private async run(action: () => Promise<MessageKey | null>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const done = await action();
      if (done !== null) this.message.set({ text: this.i18n.t(done), error: false });
      const { products } = await this.api.get<{ products: HazardousProduct[] }>(
        '/hazardous-products',
      );
      this.products.set(products);
    } catch (error: unknown) {
      const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
      this.message.set({
        text: this.i18n.t(
          refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
