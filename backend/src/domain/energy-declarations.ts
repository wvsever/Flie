/**
 * The Flemish energy performance declaration of a project the company builds to sell, or under the
 * Breyne Act (BC101, ADR 0217): the days the office types. Who owes it and by when is worked out in
 * the browser, as advice. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { answer, pastDay, reading, refuse, type Body, type Read } from './record-fields';

export const DECLARATION_DAYS = [
  'reporterOn',
  'startDeclaredOn',
  'permitOn',
  'firstUseOn',
  'worksEndedOn',
  'declaredOn',
  'deedClauseOn',
  'interimReportOn',
  'dataGivenOn',
  'certificateGivenOn',
] as const;
export type DeclarationDay = (typeof DECLARATION_DAYS)[number];

export type EnergyDeclarationFields = {
  /** Whether the company builds this to sell; null not known. */
  readonly toSell: boolean | null;
  /** The last day differs for a new building; null not known. */
  readonly newBuilding: boolean | null;
} & Readonly<Record<DeclarationDay, LocalDate | null>>;

export function readEnergyDeclaration(body: Body, today: LocalDate): Read<EnergyDeclarationFields> {
  return reading(() => {
    const days = Object.fromEntries(
      DECLARATION_DAYS.map((field) => [field, pastDay(body, field, today)]),
    ) as Record<DeclarationDay, LocalDate | null>;
    const { permitOn } = days;
    if (permitOn !== null)
      for (const field of ['firstUseOn', 'worksEndedOn', 'declaredOn'] as const) {
        const value = days[field];
        if (value !== null && value < permitOn) return refuse(field, 'order');
      }
    return { toSell: answer(body, 'toSell'), newBuilding: answer(body, 'newBuilding'), ...days };
  });
}
