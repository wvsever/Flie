/**
 * The facts behind the Flemish premium for an asbestos roof replaced under solar panels, on a
 * building that is not a home (BC111, ADR 0218). The amount and the last days are worked out in the
 * browser, as advice. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { answer, day, reading, refuse, whole, type Body, type Read } from './record-fields';

export const ROOF_ANSWERS = ['home', 'heated', 'before2006', 'rebuilt'] as const;
/** Whole numbers: areas in square decimetres, prices in cents without VAT. */
export const ROOF_NUMBERS = [
  'clearedDm2',
  'underlayDm2',
  'slatesDm2',
  'corrugatedDm2',
  'panelCount',
  'panelDm2',
  'removalCents',
  'disposalCents',
] as const;
/** A day may be planned, so it may lie ahead. */
export const ROOF_DAYS = [
  'quoteSignedOn',
  'firstInvoiceOn',
  'activationOn',
  'serviceOn',
  'notifiedOn',
  'paymentAskedOn',
] as const;
/** What the signed certificate, the invoices and the application must state (art. 6.4.1/5/2, § 3). */
export const ROOF_PAPERS = [
  'removalPrice',
  'disposalPrice',
  'areaPerKind',
  'worksDeclaration',
  'fullyRemoved',
  'roofRenewed',
  'notHeated',
  'handlingCertificate',
  'goodPractice',
  'ownSite',
  'installerCertificate',
] as const;
export type RoofPaper = (typeof ROOF_PAPERS)[number];

export type RoofPremiumFields = Readonly<
  Record<(typeof ROOF_ANSWERS)[number], boolean | null> &
    Record<(typeof ROOF_NUMBERS)[number], number | null> &
    Record<(typeof ROOF_DAYS)[number], LocalDate | null>
> & { readonly papers: readonly RoofPaper[] };

const LARGEST = 1_000_000_000;

export function readRoofPremium(body: Body): Read<RoofPremiumFields> {
  return reading(() => {
    const seen: unknown = body['papers'] ?? [];
    if (!Array.isArray(seen) || seen.some((one) => !ROOF_PAPERS.some((known) => known === one)))
      return refuse('papers', 'unknown');
    const facts = Object.fromEntries([
      ...ROOF_ANSWERS.map((field) => [field, answer(body, field)] as const),
      ...ROOF_NUMBERS.map((field) => [field, whole(body, field, 0, LARGEST)] as const),
      ...ROOF_DAYS.map((field) => [field, day(body, field)] as const),
    ]) as Omit<RoofPremiumFields, 'papers'>;
    return { ...facts, papers: ROOF_PAPERS.filter((paper) => seen.includes(paper)) };
  });
}
