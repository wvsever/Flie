/**
 * Acceptance and guarantee dates of a project (BC65, ADR 0129), typed from the contract and the
 * signed record. No legal effect and no end of a period is worked out here: the browser does that,
 * as advice. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import {
  answer,
  day,
  longText,
  pastDay,
  reading,
  refuse,
  type Body,
  type Read,
} from './record-fields';

export interface AcceptanceFields {
  /** The day the contract was concluded: the rules differ from 1 September 2027. */
  readonly contractOn: LocalDate | null;
  /** True with one acceptance, whose day is then `finalOn`; null not known. */
  readonly singleAcceptance: boolean | null;
  readonly provisionalOn: LocalDate | null;
  readonly reserved: boolean | null;
  readonly reservations: string | null;
  readonly finalOn: LocalDate | null;
  /** The end of the guarantee the contract itself gives. */
  readonly guaranteeEndsOn: LocalDate | null;
}

export function readAcceptance(body: Body, today: LocalDate): Read<AcceptanceFields> {
  return reading(() => {
    const singleAcceptance = answer(body, 'singleAcceptance');
    const provisionalOn = pastDay(body, 'provisionalOn', today);
    const finalOn = pastDay(body, 'finalOn', today);
    const contractOn = pastDay(body, 'contractOn', today);
    const guaranteeEndsOn = day(body, 'guaranteeEndsOn');
    const reserved = answer(body, 'reserved');
    const reservations = longText(body, 'reservations', 1000);
    if (singleAcceptance === true && provisionalOn !== null)
      return refuse('provisionalOn', 'not-allowed');
    if (reservations !== null && reserved !== true) return refuse('reservations', 'not-allowed');
    const first = provisionalOn ?? finalOn;
    if (provisionalOn !== null && finalOn !== null && finalOn < provisionalOn)
      return refuse('finalOn', 'order');
    if (contractOn !== null && first !== null && first < contractOn)
      return refuse(provisionalOn === null ? 'finalOn' : 'provisionalOn', 'order');
    if (guaranteeEndsOn !== null && first !== null && guaranteeEndsOn < first)
      return refuse('guaranteeEndsOn', 'order');
    return {
      contractOn,
      singleAcceptance,
      provisionalOn,
      reserved,
      reservations,
      finalOn,
      guaranteeEndsOn,
    };
  });
}
