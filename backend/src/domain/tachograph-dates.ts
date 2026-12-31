/**
 * How many tachographs and drivers' cards the weekly office e-mail counts (BC119, ADR 0248): the ones
 * the Overview counts, which the browser works out in `tachograph-rules.ts`. The nightly run has no
 * browser, so the rules stand here too; `tachograph-dates.test.ts` compares the two. The articles are
 * named in the browser's file. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { monthsLater } from './maintenance-dates';
import type { DriverCard, VehicleTachograph } from './tachographs';
import { addDays } from './timesheets';

/** Days ahead a download, an inspection or a card's end is named: a choice, no legal period. */
const DOWNLOAD_AHEAD = 7;
const INSPECTION_AHEAD = 30;
const CARD_END_AHEAD = 60;

/** A download or inspection that is due soon, past or never recorded. */
export const tachographDue = (
  { needed, downloadedOn, inspectedOn }: VehicleTachograph,
  today: LocalDate,
): boolean =>
  needed &&
  (downloadedOn === null ||
    monthsLater(downloadedOn, 2) <= addDays(today, DOWNLOAD_AHEAD) ||
    inspectedOn === null ||
    monthsLater(inspectedOn, 24) <= addDays(today, INSPECTION_AHEAD));

/** A card with a download due soon, or that ends soon or ended. */
export const driverCardDue = (
  { downloadedOn, endsOn }: Pick<DriverCard, 'downloadedOn' | 'endsOn'>,
  today: LocalDate,
): boolean =>
  downloadedOn === null ||
  addDays(downloadedOn, 21) <= addDays(today, DOWNLOAD_AHEAD) ||
  (endsOn !== null && endsOn <= addDays(today, CARD_END_AHEAD));
