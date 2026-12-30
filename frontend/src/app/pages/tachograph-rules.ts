/**
 * When a tachograph and a driver's card are downloaded again (BC119, ADR 0248), counted from the day
 * the office typed: the vehicle every two months, the card every 21 days, an inspection every two
 * years (royal decree of 17 October 2016, arts. 27 and 34; AI review, no lawyer). Pure functions.
 */
import { shiftDays } from '../shared/today';
import { addMonths } from './maintenance-rules';

export interface Tachograph {
  readonly needed: boolean;
  readonly downloadedOn: string | null;
  readonly inspectedOn: string | null;
  readonly version: number;
}
export interface TachographLine {
  readonly vehicleId: string;
  readonly label: string;
  readonly plate: string | null;
  readonly tachograph: Tachograph | null;
}
export interface TachographList {
  readonly today: string;
  readonly vehicles: readonly TachographLine[];
}
export interface DriverCard {
  readonly workerId: string;
  readonly engagementId: string;
  readonly endsOn: string | null;
  readonly downloadedOn: string | null;
}

export const nextDownload = (downloadedOn: string): string => addMonths(downloadedOn, 2);
export const nextInspection = (inspectedOn: string): string => addMonths(inspectedOn, 24);
export const nextCardDownload = (downloadedOn: string): string => shiftDays(downloadedOn, 21);

/** Days ahead on which a coming day is shown as near: a download, an inspection or a card's end. */
const NEAR = { download: 7, inspection: 30, cardEnd: 60 } as const;
export type DueState = 'past' | 'near' | 'later';
export function dueState(day: string, kind: keyof typeof NEAR, today: string): DueState {
  if (day < today) return 'past';
  return day <= shiftDays(today, NEAR[kind]) ? 'near' : 'later';
}

/** The vehicles to look at: a download or inspection that is due soon, past or never recorded. */
export const vehiclesDue = ({ today, vehicles }: TachographList): TachographLine[] =>
  vehicles.filter(({ tachograph }) => {
    if (tachograph?.needed !== true) return false;
    const { downloadedOn, inspectedOn } = tachograph;
    return (
      downloadedOn === null ||
      dueState(nextDownload(downloadedOn), 'download', today) !== 'later' ||
      (inspectedOn !== null &&
        dueState(nextInspection(inspectedOn), 'inspection', today) !== 'later')
    );
  });

/** The cards to look at: a download due within the week, or a card that ends soon. */
export const cardsDue = <C extends DriverCard>(cards: readonly C[], today: string): C[] =>
  cards.filter(
    ({ downloadedOn, endsOn }) =>
      downloadedOn === null ||
      dueState(nextCardDownload(downloadedOn), 'download', today) !== 'later' ||
      (endsOn !== null && dueState(endsOn, 'cardEnd', today) !== 'later'),
  );

/** A vehicle leaves the company: its tachograph is downloaded first (art. 34). A question only. */
export const downloadFirst = (tachograph: Tachograph | null | undefined, today: string): boolean =>
  tachograph?.needed === true && tachograph.downloadedOn !== today;
