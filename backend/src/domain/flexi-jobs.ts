/**
 * What the office notes about a flexi-job (BC89, ADR 0154): when the framework agreement was signed,
 * the quarters it checked the conditions for with the payroll office, and whether the person is a
 * pensioner, which the sector's agreement asks for work on a site. Pure functions, no I/O.
 */
import type { LocalDate } from './dates';
import { bad, isUuid, oneOf, optionalDate, type Body, type ReadFields } from './office-records';
import { readQuarters } from './quarters';

export const PENSIONER_ANSWERS = ['yes', 'no', 'unknown'] as const;
export type PensionerAnswer = (typeof PENSIONER_ANSWERS)[number];

export interface FlexiJob {
  readonly workerId: string;
  readonly engagementId: string;
  /** The framework agreement of art. 6 of the Act of 16 November 2015. */
  readonly agreementSignedOn: LocalDate | null;
  /** Quarters such as 2027-Q1, in order. */
  readonly checkedQuarters: readonly string[];
  readonly pensioner: PensionerAnswer;
}

export function readFlexiJob(body: Body, today: LocalDate): ReadFields<FlexiJob> {
  const { workerId, engagementId } = body;
  if (!isUuid(workerId)) return bad('workerId', 'uuid');
  if (!isUuid(engagementId)) return bad('engagementId', 'uuid');
  const agreementSignedOn = optionalDate(body['agreementSignedOn']);
  if (agreementSignedOn === undefined) return bad('agreementSignedOn', 'date');
  if (agreementSignedOn !== null && agreementSignedOn > today)
    return bad('agreementSignedOn', 'not-after-today');
  const checkedQuarters = readQuarters(body['checkedQuarters'] ?? []);
  if (checkedQuarters === null) return bad('checkedQuarters', 'quarter');
  const pensioner = oneOf(PENSIONER_ANSWERS, body['pensioner'] ?? 'unknown');
  if (pensioner === undefined) return bad('pensioner', 'unknown');
  return {
    ok: true,
    fields: { workerId, engagementId, agreementSignedOn, checkedQuarters, pensioner },
  };
}
