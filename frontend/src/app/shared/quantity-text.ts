/**
 * Quantities, units and rates in words, apart from the quotation rules so that the customer area
 * reads them without loading an office page.
 */
import type { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

/** Thousandths as a plain decimal for an input field: 2500 → "2.5". */
export function quantityText(thousandths: number): string {
  const whole = Math.trunc(thousandths / 1000);
  const fraction = String(thousandths % 1000)
    .padStart(3, '0')
    .replace(/0+$/, '');
  return fraction === '' ? String(whole) : `${String(whole)}.${fraction}`;
}

export function formatRate(basisPoints: number, locale: string): string {
  return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2 }).format(
    basisPoints / 10_000,
  );
}

/** A quotation's quantity with its unit, as every page writes it. */
export function quantityWithUnit(i18n: I18n, thousandths: number, unit: string): string {
  const own = unit === 'hour' || unit === 'day' || unit === 'lump-sum';
  const word = i18n.t(`${own ? 'quotes' : 'materials'}.unit.${unit}` as MessageKey);
  const number = new Intl.NumberFormat(i18n.locale(), { maximumFractionDigits: 3 });
  return `${number.format(thousandths / 1000)} ${word}`;
}
