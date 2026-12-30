import { addMonths } from './maintenance-rules';

/** The days an administrator types, in the order the screen asks them (BC101, ADR 0217). */
export const DECLARATION_DAYS = [
  'permitOn',
  'reporterOn',
  'startDeclaredOn',
  'firstUseOn',
  'worksEndedOn',
  'declaredOn',
  'certificateGivenOn',
] as const;
/** The three conditions under which the duty moves to the new owner (art. 11.1.9, § 2). */
export const TRANSFER_DAYS = ['deedClauseOn', 'interimReportOn', 'dataGivenOn'] as const;
export type TransferDay = (typeof TRANSFER_DAYS)[number];
export type DeclarationDay = (typeof DECLARATION_DAYS)[number] | TransferDay;

export type EnergyDeclaration = {
  readonly projectId: string;
  readonly version: number;
  readonly toSell: boolean | null;
  readonly newBuilding: boolean | null;
} & Readonly<Record<DeclarationDay, string | null>>;

export interface EnergyDeclarationPage {
  readonly projectLabel: string;
  readonly declaration: EnergyDeclaration | null;
  readonly inFlanders: boolean;
  readonly breyne: boolean;
}

export type Declarant =
  | { readonly kind: 'company'; readonly missing: readonly TransferDay[] }
  | { readonly kind: 'new-owner'; readonly deedOn: string }
  | { readonly kind: 'client' }
  | { readonly kind: 'unknown' };

/**
 * Who normally owes the declaration in Flanders: "de promotor-bouwheer altijd de aangifteplichtige,
 * tenzij aan de volgende drie voorwaarden is voldaan", also under the Breyne Act (Energy Decree of
 * 8 May 2009, art. 11.1.9, § 2).
 */
export function declarant({ breyne, declaration }: EnergyDeclarationPage): Declarant {
  if (!breyne && declaration?.toSell !== true)
    return { kind: declaration?.toSell === false ? 'client' : 'unknown' };
  const missing = TRANSFER_DAYS.filter((day) => (declaration?.[day] ?? null) === null);
  const deedOn = declaration?.deedClauseOn ?? null;
  return missing.length === 0 && deedOn !== null
    ? { kind: 'new-owner', deedOn }
    : { kind: 'company', missing };
}

/**
 * The last day of the declaration (art. 11.1.8): for a new building twelve months from the first
 * use or the end of the works, whichever came first, and never later than six years after the
 * permit; for other works six years after the permit. Null while no day for it is known; `open`
 * when a missing day can still make it earlier.
 */
export function declareBy(
  declaration: EnergyDeclaration | null,
): { readonly date: string; readonly open: boolean } | null {
  if (declaration === null || declaration.newBuilding === null) return null;
  const { permitOn } = declaration;
  const sixYears = permitOn === null ? null : addMonths(permitOn, 72);
  if (!declaration.newBuilding) return sixYears === null ? null : { date: sixYears, open: false };
  const [first] = [declaration.firstUseOn, declaration.worksEndedOn]
    .filter((day) => day !== null)
    .sort();
  const ends = [sixYears, first === undefined ? null : addMonths(first, 12)]
    .filter((day) => day !== null)
    .sort();
  const [date] = ends;
  return date === undefined ? null : { date, open: ends.length < 2 };
}
