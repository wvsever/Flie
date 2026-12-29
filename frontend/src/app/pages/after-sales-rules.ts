/**
 * Complaints and repairs after handover (BC64, ADR 0130) as the pages show them. Flie does not say
 * whether a guarantee applies: it only puts the day of the report next to the days the office
 * recorded. Pure functions.
 */
import { addMonths } from './maintenance-rules';

export const BASES = ['undecided', 'guarantee', 'paid'] as const;
export type Basis = (typeof BASES)[number];
export const STATES = ['new', 'planned', 'waiting', 'done', 'refused'] as const;
export type State = (typeof STATES)[number];

/** How a technician left a repair (ADR 0176); the office decides about the file. */
export const REPAIR_OUTCOMES = ['repaired', 'come-back', 'not-done'] as const;
export type RepairOutcome = (typeof REPAIR_OUTCOMES)[number];
export interface AfterSalesRepair {
  readonly id: string;
  readonly doneOn: string;
  readonly outcome: RepairOutcome;
  readonly note: string;
  readonly recordedByName: string;
}

export interface AfterSalesFields {
  readonly worksiteId: string | null;
  readonly place: string | null;
  readonly reportedOn: string;
  readonly reportedBy: string | null;
  readonly description: string;
  readonly basis: Basis;
  readonly state: State;
  readonly nextStep: string | null;
  readonly nextBy: string | null;
  readonly refusal: string | null;
  readonly closedOn: string | null;
  readonly repeatOf: string | null;
  readonly employerId: string | null;
  readonly supplier: string | null;
  readonly supplierReference: string | null;
  readonly visitId: string | null;
  readonly workOrderId: string | null;
  readonly snagId: string | null;
}
export interface AfterSalesFile extends AfterSalesFields {
  readonly id: string;
  readonly version: number;
  /** The customer who reported it from their own area (ADR 0193); absent from an older server. */
  readonly customerName?: string | null;
  readonly siteLabel: string | null;
  readonly siteAddress: string | null;
  readonly siteArchived: boolean;
  readonly projectId: string | null;
  readonly projectLabel: string | null;
  readonly provisionalOn: string | null;
  readonly finalOn: string | null;
  readonly guaranteeEndsOn: string | null;
  readonly employerName: string | null;
  readonly photos: readonly {
    readonly id: string;
    readonly receivedAt: string;
    /** Added by the customer to their own report; absent from an older server. */
    readonly byCustomer?: boolean;
  }[];
  /** Latest first; absent from an older server. */
  readonly repairs?: readonly AfterSalesRepair[];
}
export interface AfterSalesList {
  readonly enabled: boolean;
  readonly years: number;
  readonly files: readonly AfterSalesFile[];
}

/** The fields as the server takes them, with the changes. */
export function fieldsOf(
  file: AfterSalesFields,
  changes: Partial<AfterSalesFields> = {},
): AfterSalesFields {
  const { worksiteId, place, reportedOn, reportedBy, description, basis, state } = file;
  const { nextStep, nextBy, refusal, closedOn, repeatOf, employerId, supplier } = file;
  const { supplierReference, visitId, workOrderId, snagId } = file;
  return {
    worksiteId,
    place,
    reportedOn,
    reportedBy,
    description,
    basis,
    state,
    nextStep,
    nextBy,
    refusal,
    closedOn,
    repeatOf,
    employerId,
    supplier,
    supplierReference,
    visitId,
    workOrderId,
    snagId,
    ...changes,
  };
}

export const isClosed = (state: State): boolean => state === 'done' || state === 'refused';
/** An open file whose next step was due before today. */
export const isLate = (file: Pick<AfterSalesFields, 'state' | 'nextBy'>, today: string): boolean =>
  !isClosed(file.state) && file.nextBy !== null && file.nextBy < today;

export interface GuaranteeFact {
  readonly kind: 'contract-within' | 'contract-after' | 'ten-within' | 'ten-after' | 'nothing';
  readonly date: string | null;
}
/**
 * The day of the report next to the end of the contract's guarantee, and to ten years after the
 * last acceptance recorded: the longest of the readings the texts leave open (BC65).
 */
export function guaranteeFacts(
  file: Pick<AfterSalesFile, 'reportedOn' | 'provisionalOn' | 'finalOn' | 'guaranteeEndsOn'>,
): GuaranteeFact[] {
  const { reportedOn, guaranteeEndsOn } = file;
  const accepted = file.finalOn ?? file.provisionalOn;
  const facts: GuaranteeFact[] = [];
  if (guaranteeEndsOn !== null)
    facts.push({
      kind: reportedOn <= guaranteeEndsOn ? 'contract-within' : 'contract-after',
      date: guaranteeEndsOn,
    });
  if (accepted !== null) {
    const until = addMonths(accepted, 120);
    facts.push({ kind: reportedOn <= until ? 'ten-within' : 'ten-after', date: until });
  }
  return facts.length === 0 ? [{ kind: 'nothing', date: null }] : facts;
}

/** Open files first, the earliest next step first; then closed ones, latest first. */
export function inOrder(files: readonly AfterSalesFile[]): AfterSalesFile[] {
  const open = files.filter((file) => !isClosed(file.state));
  const closed = files.filter((file) => isClosed(file.state));
  return [
    ...open.sort(
      (a, b) =>
        (a.nextBy ?? '9').localeCompare(b.nextBy ?? '9') ||
        a.reportedOn.localeCompare(b.reportedOn),
    ),
    ...closed.sort((a, b) => (b.closedOn ?? '').localeCompare(a.closedOn ?? '')),
  ];
}

/** The first line of a description, short enough for a list or a title. */
export function shortText(text: string, max = 80): string {
  const line = text.split('\n')[0]?.trim() ?? '';
  return line.length <= max ? line : `${line.slice(0, max - 1).trimEnd()}…`;
}
