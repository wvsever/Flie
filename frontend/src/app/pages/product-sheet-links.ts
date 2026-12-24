import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { hasSheet, sheetFile, type ProductSheet } from './product-rules';

/** Where one product's safety data sheet can be opened, with its date and language (BC49). */
@Component({
  selector: 'flie-product-sheet-links',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (known()) {
      <span class="row-meta">
        @if (product().hasFile) {
          <a [href]="file()" download [attr.aria-label]="label('products.fileOf')">{{
            i18n.t('products.file')
          }}</a>
        }
        @if (product().sheetUrl; as url) {
          <a
            [href]="url"
            target="_blank"
            rel="noopener noreferrer"
            [attr.aria-label]="label('products.linkOf')"
            >{{ i18n.t('products.link') }}</a
          >
        }
        {{ details() }}
      </span>
    }
  `,
  styles: `
    a {
      display: inline-block;
      margin-inline-end: 0.75rem;
      padding-block: 0.5rem;
    }
  `,
})
export class ProductSheetLinks {
  protected readonly i18n = inject(I18n);
  readonly product = input.required<ProductSheet>();

  protected known(): boolean {
    return hasSheet(this.product());
  }

  protected file(): string {
    return sheetFile(this.product());
  }

  protected label(key: 'products.fileOf' | 'products.linkOf'): string {
    return this.i18n.t(key, { name: this.product().name });
  }

  protected details(): string {
    const { sheetOn, sheetLanguage } = this.product();
    return [
      sheetOn === null
        ? ''
        : this.i18n.t('products.sheetDated', { date: this.i18n.formatLocalDate(sheetOn) }),
      sheetLanguage === null ? '' : this.i18n.t(`products.language.${sheetLanguage}`),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }
}
