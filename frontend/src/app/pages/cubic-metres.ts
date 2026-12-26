/** Cubic metres as typed, with a comma or a point, in litres; undefined when it is no number. */
export function thousandths(typed: string): number | undefined {
  const text = typed.trim().replace(',', '.');
  return /^\d{1,9}(\.\d{1,3})?$/.test(text) ? Math.round(Number(text) * 1000) : undefined;
}

/** Litres shown as cubic metres, such as 1.234,5. */
export const cubicMetres = (litres: number, locale: string): string =>
  new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(litres / 1000);
