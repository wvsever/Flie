/**
 * Hazardous products and their safety data sheets (BC49, ADR 0114): the office's own list, with
 * what a person read on the label or sheet about diisocyanates. Flie reads nothing from free text
 * and ships no catalogue. Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';
import { textLine } from './site-safety-records';

export const DIISOCYANATES = ['yes', 'no', 'unknown'] as const;
export type Diisocyanates = (typeof DIISOCYANATES)[number];
export const SHEET_LANGUAGES = ['nl', 'fr', 'de', 'en', 'other'] as const;
export type SheetLanguage = (typeof SHEET_LANGUAGES)[number];
/** It only bounds the listing. */
export const PRODUCTS_MAX = 1000;
export const PRODUCTS_PER_SITE = 200;
/** 5 MiB: a scanned sheet of a dozen pages. */
export const SHEET_MAX_BYTES = 5 * 1024 * 1024;

export interface ProductFields {
  readonly name: string;
  readonly supplier: string | null;
  readonly sheetUrl: string | null;
  readonly sheetOn: LocalDate | null;
  readonly sheetLanguage: SheetLanguage | null;
  readonly diisocyanates: Diisocyanates;
  /** What section 14 of the sheet says about transport, as a person copied it (BC78, ADR 0140). */
  readonly transportLine: string | null;
}

export interface HazardousProduct extends ProductFields {
  readonly id: string;
  /** Whether the sheet is stored as a file; its key stays on the server. */
  readonly hasFile: boolean;
  readonly version: number;
}

/** An https address without a user name or password; anything else is not a link to a sheet. */
export function sheetLink(raw: unknown): string | null | undefined {
  if (raw === undefined || raw === null || raw === '') return null;
  if (typeof raw !== 'string' || raw.length > 500) return undefined;
  try {
    const url = new URL(raw.trim());
    return url.protocol === 'https:' && url.username === '' && url.password === ''
      ? url.href.length <= 500
        ? url.href
        : undefined
      : undefined;
  } catch {
    return undefined;
  }
}

export function readProduct(
  body: Readonly<Record<string, unknown>>,
  today: LocalDate,
):
  | { readonly ok: true; readonly fields: ProductFields }
  | { readonly ok: false; readonly field: string; readonly reason: string } {
  const bad = (field: string, reason: string) => ({ ok: false, field, reason }) as const;
  const name = textLine(body['name'], 80);
  if (name === undefined) return bad('name', 'length');
  if (name === null) return bad('name', 'required');
  const supplier = textLine(body['supplier'], 80);
  if (supplier === undefined) return bad('supplier', 'length');
  const sheetUrl = sheetLink(body['sheetUrl']);
  if (sheetUrl === undefined) return bad('sheetUrl', 'https');
  const sheetOn = body['sheetOn'] ?? null;
  if (sheetOn !== null && !isLocalDate(sheetOn)) return bad('sheetOn', 'date');
  if (sheetOn !== null && sheetOn > today) return bad('sheetOn', 'not-after-today');
  const language = body['sheetLanguage'] ?? null;
  const sheetLanguage = SHEET_LANGUAGES.find((known) => known === language) ?? null;
  if (language !== null && sheetLanguage === null) return bad('sheetLanguage', 'unknown');
  const diisocyanates = DIISOCYANATES.find((known) => known === body['diisocyanates']);
  if (diisocyanates === undefined) return bad('diisocyanates', 'unknown');
  const transportLine = textLine(body['transportLine'], 160);
  if (transportLine === undefined) return bad('transportLine', 'length');
  return {
    ok: true,
    fields: { name, supplier, sheetUrl, sheetOn, sheetLanguage, diisocyanates, transportLine },
  };
}

export const sameProductFields = (a: ProductFields, b: ProductFields): boolean =>
  (
    [
      'name',
      'supplier',
      'sheetUrl',
      'sheetOn',
      'sheetLanguage',
      'diisocyanates',
      'transportLine',
    ] as const
  ).every((key) => a[key] === b[key]);

/** Whether the bytes start as a PDF does; the declared type alone is never trusted. */
export const isPdf = (bytes: Uint8Array): boolean =>
  [0x25, 0x50, 0x44, 0x46, 0x2d].every((value, index) => bytes[index] === value);
