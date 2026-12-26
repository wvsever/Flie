/** Hazardous products and their safety data sheets (BC49, ADR 0114), as the pages read them. */
import type { MessageKey } from '../i18n/messages';

export type Diisocyanates = 'yes' | 'no' | 'unknown';
export const DIISOCYANATES: readonly Diisocyanates[] = ['unknown', 'yes', 'no'];
export type SheetLanguage = 'nl' | 'fr' | 'de' | 'en' | 'other';
export const SHEET_LANGUAGES: readonly SheetLanguage[] = ['nl', 'fr', 'de', 'en', 'other'];
/** The server refuses a larger file. */
export const SHEET_MAX_BYTES = 5 * 1024 * 1024;

export interface ProductSheet {
  readonly id: string;
  readonly name: string;
  readonly sheetUrl: string | null;
  readonly sheetOn: string | null;
  readonly sheetLanguage: SheetLanguage | null;
  readonly hasFile: boolean;
  /** When its PDF was stored; absent from an older server. */
  readonly fileStoredAt?: string | null;
}
export interface HazardousProduct extends ProductSheet {
  readonly supplier: string | null;
  /** What a person read on the label or the sheet. */
  readonly diisocyanates: Diisocyanates;
  /** What section 14 of the sheet says about transport, as a person copied it (BC78). */
  readonly transportLine: string | null;
  readonly version: number;
}
export interface SiteProduct extends HazardousProduct {
  readonly workOrderId: string | null;
  readonly workOrderTitle: string | null;
  readonly deliveredOn: string | null;
  readonly inUse: boolean;
}

export const sheetFile = (product: Pick<ProductSheet, 'id'>): string =>
  `/api/v1/hazardous-products/${product.id}/sheet`;
export const hasSheet = (product: ProductSheet): boolean =>
  product.hasFile || product.sheetUrl !== null;

/** What to look at for one product: advice, never a finding. */
export function productNotes(product: HazardousProduct): readonly MessageKey[] {
  return [
    ...(hasSheet(product) ? [] : (['products.note.noSheet'] as const)),
    ...(product.diisocyanates === 'unknown' ? (['products.note.unknown'] as const) : []),
    ...(product.diisocyanates === 'yes' ? (['products.note.training'] as const) : []),
  ];
}
