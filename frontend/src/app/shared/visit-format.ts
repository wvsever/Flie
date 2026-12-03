/**
 * A visit's YYYY-MM-DD date written out in a locale, e.g. "Thursday 10 December 2026". The date is
 * already the worksite's local date, so it is formatted as a calendar day, never shifted by the
 * browser's time zone.
 */
export function formatVisitDate(
  date: string,
  locale: string,
  options: { readonly year?: boolean } = {},
): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    ...(options.year === false ? {} : { year: 'numeric' }),
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, day ?? 1)));
}
