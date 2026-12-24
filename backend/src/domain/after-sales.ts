/**
 * A complaint after handover and its repair (BC64, ADR 0130), as the office types it. Whether a
 * guarantee applies is what the office decided or left undecided; nothing here judges it.
 */
import type { LocalDate } from './dates';
import {
  day,
  longText,
  oneOf,
  pastDay,
  reading,
  refuse,
  required,
  text,
  uuid,
  type Body,
  type Read,
} from './record-fields';

export const AFTER_SALES_BASES = ['undecided', 'guarantee', 'paid'] as const;
export type AfterSalesBasis = (typeof AFTER_SALES_BASES)[number];
export const AFTER_SALES_STATES = ['new', 'planned', 'waiting', 'done', 'refused'] as const;
export type AfterSalesState = (typeof AFTER_SALES_STATES)[number];

/** They only bound the listing and the storage of one file. */
export const AFTER_SALES_MAX = 2000;
export const PHOTOS_PER_FILE = 10;

export interface AfterSalesFields {
  readonly worksiteId: string | null;
  readonly place: string | null;
  readonly reportedOn: LocalDate;
  readonly reportedBy: string | null;
  readonly description: string;
  readonly basis: AfterSalesBasis;
  readonly state: AfterSalesState;
  readonly nextStep: string | null;
  readonly nextBy: LocalDate | null;
  readonly refusal: string | null;
  readonly closedOn: LocalDate | null;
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
}

export function readAfterSales(body: Body, today: LocalDate): Read<AfterSalesFields> {
  return reading(() => {
    const worksiteId = uuid(body, 'worksiteId');
    const place = text(body, 'place', 200);
    if (worksiteId === null && place === null) return refuse('place', 'required');
    if (worksiteId !== null && place !== null) return refuse('place', 'not-allowed');
    const reportedOn = required('reportedOn', pastDay(body, 'reportedOn', today));
    const state = required('state', oneOf(body, 'state', AFTER_SALES_STATES));
    const closed = state === 'done' || state === 'refused';
    const closedOn = pastDay(body, 'closedOn', today);
    if (closed !== (closedOn !== null))
      return refuse('closedOn', closed ? 'required' : 'not-allowed');
    if (closedOn !== null && closedOn < reportedOn) return refuse('closedOn', 'order');
    const refusal = text(body, 'refusal', 300);
    if (state === 'refused' && refusal === null) return refuse('refusal', 'required');
    const supplier = text(body, 'supplier', 120);
    const supplierReference = text(body, 'supplierReference', 60);
    if (supplierReference !== null && supplier === null) return refuse('supplier', 'required');
    return {
      worksiteId,
      place,
      reportedOn,
      reportedBy: text(body, 'reportedBy', 120),
      description: required('description', longText(body, 'description', 1000)),
      basis: required('basis', oneOf(body, 'basis', AFTER_SALES_BASES)),
      state,
      nextStep: text(body, 'nextStep', 200),
      nextBy: day(body, 'nextBy'),
      refusal,
      closedOn,
      repeatOf: uuid(body, 'repeatOf'),
      employerId: uuid(body, 'employerId'),
      supplier,
      supplierReference,
      visitId: uuid(body, 'visitId'),
      workOrderId: uuid(body, 'workOrderId'),
      snagId: uuid(body, 'snagId'),
    };
  });
}
