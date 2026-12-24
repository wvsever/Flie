/**
 * The BillRetainment contract as far as Flie reads it (BC34, ADR 0081): `retainmentObligations/
 * search` for one company. Pure functions, no network. From the published OpenAPI
 * (`billretainment_v2.zip`, published as 2.1, SHA-256 18210e15…e4bf, see docs/belgium-sources.md)
 * and RSZ's test scenarios of 13 March 2026.
 *
 * Nothing here has been exercised against RSZ. An answer that departs from the contract is
 * unreadable; Flie never fills in what is missing.
 */
import type { RetainmentPart, RetainmentStatus } from '../../application/bill-retainment-ports';
import { localDateIn, type LocalDate } from '../../domain/dates';

export type BillRetainmentEnvironment = 'simulation' | 'production';

/** The addresses on RSZ's web service page of 23 December 2026. */
export const BILLRETAINMENT_BASE_URL: Readonly<Record<BillRetainmentEnvironment, string>> = {
  simulation: 'https://services-sim.socialsecurity.be/REST/billRetainment/v2',
  production: 'https://services.socialsecurity.be/REST/billRetainment/v2',
};

export const BILLRETAINMENT_SCOPE =
  'scope:rsz-onss:socialdebt:retention:billretainment-rest:post-billretainment';

export const searchBody = (companyNumber: string): unknown => ({
  enterpriseIdentifiers: [companyNumber],
});

type Fields = Readonly<Record<string, unknown>>;
const isRecord = (value: unknown): value is Fields =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const SITUATIONS: Readonly<Record<string, RetainmentPart['situation']>> = {
  obligation: 'obligation',
  noObligation: 'no-obligation',
  notInDomain: 'not-in-domain',
};
const REFERENCE = /^[A-Za-z0-9]{1,40}$/;
const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;

/** The service gives an instant; the day it stands for is Belgium's. */
function belgianDay(value: unknown): LocalDate | null {
  if (typeof value !== 'string' || !INSTANT.test(value)) return null;
  const at = new Date(value);
  return Number.isNaN(at.getTime()) ? null : localDateIn(at, 'Europe/Brussels');
}

function readPart(
  value: unknown,
  percentageKey: string,
  obligations: readonly number[],
): RetainmentPart | null {
  if (!isRecord(value)) return null;
  const raw = value['situation'];
  const situation =
    typeof raw === 'string' && Object.hasOwn(SITUATIONS, raw) ? SITUATIONS[raw] : undefined;
  if (situation === undefined) return null;
  const percentage = value[percentageKey];
  if (situation === 'obligation')
    return typeof percentage === 'number' && obligations.includes(percentage)
      ? { situation, percentage, validUntil: null }
      : null;
  // An amount to withhold beside "no obligation" contradicts itself.
  if (percentage !== undefined && percentage !== 0) return null;
  return {
    situation,
    percentage: 0,
    validUntil: belgianDay(value['nonRetainmentExpirationDate']),
  };
}

/**
 * The status of the company that was asked for. Null, for unreadable, when the answer holds
 * another company, more than one, or a part that is missing or contradicts itself.
 */
export function readStatus(body: unknown, companyNumber: string): RetainmentStatus | null {
  if (!isRecord(body) || !Array.isArray(body['items'])) return null;
  const items = body['items'] as readonly unknown[];
  const item = items[0];
  if (items.length !== 1 || !isRecord(item)) return null;
  const identifiers = item['enterpriseIdentifiers'];
  if (!isRecord(identifiers) || identifiers['enterpriseNumber'] !== companyNumber) return null;
  const social = readPart(item['socialSection'], 'socialWithholdingPercentage', [15, 35, 50]);
  const tax = readPart(item['fiscalSection'], 'fiscalWithholdingPercentage', [15]);
  if (social === null || tax === null) return null;
  const reference = item['retainmentCheckReference'];
  return {
    reference: typeof reference === 'string' && REFERENCE.test(reference) ? reference : null,
    social,
    tax,
  };
}
