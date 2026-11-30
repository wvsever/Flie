/**
 * The CIaO presenceRegistration contract, as far as Flie uses it (BE2, ADR 0018): building a
 * registration and a search from a submission, and reading the answers. Pure functions, no
 * network. From the published OpenAPI 1.4.1 (`services-rest-presenceregistration-1.4.1-backend-
 * openapi.yaml`, SHA-256 513f2227…9d13, see docs/belgium-sources.md) and release note 1.7.
 *
 * Nothing here has been exercised against RSZ; that is BE3.
 */
import type {
  DispatchOutcome,
  LookupOutcome,
  OfficialRegistrationContext,
  Submission,
} from '../../application/official-attendance-ports';
import { addDays } from '../../domain/timesheets';

export type CiaoEnvironment = 'simulation' | 'production';

/** Base URLs from the REST user manual 1.4, p. 7. */
export const CIAO_BASE_URL: Readonly<Record<CiaoEnvironment, string>> = {
  simulation: 'https://services-sim.socialsecurity.be/REST/presenceRegistration/v1',
  production: 'https://services.socialsecurity.be/REST/presenceRegistration/v1',
};

/** OAuth always uses production, also for simulation calls (manual p. 7; REST developer guide). */
export const CIAO_TOKEN_ENDPOINT = 'https://services.socialsecurity.be/REST/oauth/v5/token';
/** The scope `registerInBulk` requires (OpenAPI 1.4.1). */
export const CIAO_SCOPE = 'scope:rsz-onss:gestion:check-in-and-out-work-rest:enterprise';

/** One registration as the contract's `PresenceRegistration`, write-only fields only. */
export interface CiaoRegistration {
  readonly registrationDate: string;
  readonly ssin: string;
  readonly type: 'in' | 'out';
  readonly employer: { readonly enterpriseNumber: string } | { readonly foreignVatNumber: string };
  readonly placeOfWork:
    | { readonly coordinates: { readonly latitude: number; readonly longitude: number } }
    | {
        readonly address: {
          readonly postCode: string;
          readonly municipalityName: string;
          readonly streetName: string;
          readonly houseNumber?: string;
          readonly boxNumber?: string;
        };
      };
  readonly contractualRelationshipReference: string;
  /** The submission id, so a lost answer can be found again by search. */
  readonly customReference: string;
}

const SSIN = /^\d{11}$/;
const ENTERPRISE = /^[01]\d{9}$/;
const POST_CODE = /^\d{4}$/;
const REFERENCE = /^[A-HJ-NP-Z0-9]{13}$/;

/** Why a submission cannot be sent at all; checked before any request. */
export type ContractProblem =
  | 'not-arrival-or-departure'
  | 'national-number-format'
  | 'enterprise-number-format'
  | 'post-code-format'
  | 'declaration-reference-format';

/** The body of `POST /presenceRegistrations/registerInBulk` for one submission. */
export function registrationBody(
  submission: Submission,
  context: OfficialRegistrationContext,
): { readonly items: readonly [CiaoRegistration] } | { readonly problem: ContractProblem } {
  if (submission.action !== 'in' && submission.action !== 'out')
    return { problem: 'not-arrival-or-departure' };
  if (!SSIN.test(context.nationalNumber)) return { problem: 'national-number-format' };
  if (context.employer.kind === 'enterprise' && !ENTERPRISE.test(context.employer.number))
    return { problem: 'enterprise-number-format' };
  if (!REFERENCE.test(submission.declarationReference))
    return { problem: 'declaration-reference-format' };
  const place = context.placeOfWork;
  if (place.kind === 'address' && !POST_CODE.test(place.postCode))
    return { problem: 'post-code-format' };
  return {
    items: [
      {
        registrationDate: submission.occurredAt,
        ssin: context.nationalNumber,
        type: submission.action,
        employer:
          context.employer.kind === 'enterprise'
            ? { enterpriseNumber: context.employer.number }
            : { foreignVatNumber: context.employer.number },
        placeOfWork:
          place.kind === 'coordinates'
            ? { coordinates: { latitude: place.latitude, longitude: place.longitude } }
            : {
                address: {
                  postCode: place.postCode,
                  municipalityName: place.municipalityName,
                  streetName: place.streetName,
                  ...(place.houseNumber === null ? {} : { houseNumber: place.houseNumber }),
                  ...(place.boxNumber === null ? {} : { boxNumber: place.boxNumber }),
                },
              },
        contractualRelationshipReference: submission.declarationReference,
        customReference: submission.id,
      },
    ],
  };
}

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** The last segment of an RFC 9457 problem type, e.g. `badRequest`; never the problem's values. */
export function problemCode(body: unknown, status: number): string {
  const type = isRecord(body) && typeof body['type'] === 'string' ? body['type'] : '';
  const code = /[:/]([A-Za-z][A-Za-z0-9-]{0,63})$/.exec(type)?.[1];
  return code ?? `http-${String(status)}`;
}

/** The registration id the provider gave, as Flie's receipt reference. */
function registrationId(value: unknown): string | null {
  if (typeof value === 'number' && Number.isSafeInteger(value) && value > 0) return String(value);
  if (typeof value === 'string' && /^\d{1,19}$/.test(value)) return value;
  return null;
}

/**
 * Reads the answer to one registration. A created registration with an id is received; one
 * not created is rejected with its error codes. A 4xx problem means nothing was created
 * (manual p. 9 to 11). Anything else, a 5xx included, leaves the outcome unknown.
 */
export function readCreation(status: number, body: unknown): DispatchOutcome {
  if (status === 200 || status === 201) {
    const items = isRecord(body) && Array.isArray(body['items']) ? body['items'] : null;
    const item: unknown = items?.length === 1 ? items[0] : null;
    if (!isRecord(item)) return { kind: 'unknown', note: 'malformed-answer' };
    const created = item['createdPresenceRegistration'];
    if (isRecord(created)) {
      const id = registrationId(created['id']);
      return id === null
        ? { kind: 'unknown', note: 'no-registration-id' }
        : { kind: 'received', receiptReference: id };
    }
    const notCreated = item['notCreatedPresenceRegistration'];
    if (isRecord(notCreated)) {
      const errors = Array.isArray(notCreated['errorList']) ? notCreated['errorList'] : [];
      const codes = errors
        .map((error: unknown) =>
          isRecord(error) && typeof error['errorCode'] === 'string' ? error['errorCode'] : null,
        )
        .filter((code): code is string => code !== null && code.length <= 200);
      return { kind: 'rejected', problems: codes.length > 0 ? codes : ['not-created'] };
    }
    return { kind: 'unknown', note: 'malformed-answer' };
  }
  if (status >= 400 && status < 500)
    return { kind: 'rejected', problems: [problemCode(body, status)] };
  return { kind: 'unknown', note: `http-${String(status)}` };
}

/**
 * The body of `POST /presenceRegistrations/search` that finds one submission again by its
 * custom reference. The period covers the day before too, as the provider's day boundary is
 * not documented.
 */
export function searchBody(submission: Submission, context: OfficialRegistrationContext): unknown {
  return {
    criteria: {
      registrationDate: {
        startDate: addDays(submission.registrationDate, -1),
        endDate: submission.registrationDate,
      },
      ssin: context.nationalNumber,
      customReference: submission.id,
    },
  };
}

/** Reads a search page: found only when an item carries this submission's custom reference. */
export function readSearch(status: number, body: unknown, submissionId: string): LookupOutcome {
  if (status !== 200) return { kind: 'unavailable' };
  const items = isRecord(body) && Array.isArray(body['items']) ? body['items'] : null;
  if (items === null) return { kind: 'unavailable' };
  for (const item of items) {
    if (!isRecord(item) || item['customReference'] !== submissionId) continue;
    const id = registrationId(item['id']);
    if (id !== null) return { kind: 'found', receiptReference: id };
  }
  return { kind: 'not-found' };
}
