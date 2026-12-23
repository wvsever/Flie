/**
 * The Catena `enterpriseWorkContractChain` contract, as far as Flie reads it (BC33, ADR 0043):
 * building the searches and reading the answers. Pure functions, no network. From the published
 * OpenAPI 1.2.0 (`catena-openapi.zip`, SHA-256 d70c72e2…fcde, see docs/belgium-sources.md) and the
 * enterprise manual (SHA-256 ebc6bb93…7983).
 *
 * Nothing here has been exercised against RSZ. An answer that departs from the contract is
 * unreadable; Flie never fills in what is missing.
 */
import type {
  CatenaCompany,
  CatenaContract,
  CatenaDeclaration,
  CatenaPage,
  CatenaRelationship,
} from '../../application/catena-ports';
import { isLocalDate, type LocalDate } from '../../domain/dates';

export type CatenaEnvironment = 'simulation' | 'production';

/** The servers the OpenAPI file names. */
export const CATENA_BASE_URL: Readonly<Record<CatenaEnvironment, string>> = {
  simulation: 'https://services-sim.socialsecurity.be/REST/enterpriseWorkContractChain/v1',
  production: 'https://services.socialsecurity.be/REST/enterpriseWorkContractChain/v1',
};

/** The one scope every operation requires. */
export const CATENA_SCOPE = 'scope:rsz-onss:management:catena:enterprise';
/** The largest page the contract allows. */
export const CATENA_PAGE_SIZE = 50;

export const DECLARATION_REFERENCE = /^[A-HJ-NP-Z0-9]{13}$/;
const CONTRACT_REFERENCE = /^[A-HJ-NP-Z0-9]{13}\/\d+$/;
const RELATIONSHIP_REFERENCE = /^[a-z0-9]+(\.[a-z0-9]+)*$/;
const ENTERPRISE_NUMBER = /^[01]\d{9}$/;
const CODE = /^[A-Za-z0-9_]{1,50}$/;

/** Every declaration a company takes part in, whatever its role. */
export function declarationsOfBody(companyNumber: string): unknown {
  return {
    criteria: {
      actor: [
        {
          type: 'organization',
          identifier: { type: 'enterpriseNumber', value: companyNumber },
          role: 'any',
        },
      ],
    },
  };
}

export const declarationBody = (reference: string): unknown => ({ criteria: { id: reference } });

/** The same criterion finds a declaration's contracts and its subcontracting relationships. */
export const underDeclarationBody = (reference: string): unknown => ({
  criteria: { declaration: { id: reference } },
});

type Fields = Readonly<Record<string, unknown>>;
const isRecord = (value: unknown): value is Fields =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const text = (value: unknown, max: number): string | null => {
  if (typeof value !== 'string') return null;
  const line = value.trim().replace(/\s+/g, ' ');
  return line === '' ? null : line.slice(0, max);
};
const code = (value: unknown): string | null =>
  typeof value === 'string' && CODE.test(value) ? value : null;
const day = (value: unknown): LocalDate | null => (isLocalDate(value) ? value : null);

function company(value: unknown): CatenaCompany | null {
  if (!isRecord(value)) return null;
  const identifier = isRecord(value['identifier']) ? value['identifier'] : {};
  const number = text(identifier['value'], 40);
  const belgian =
    identifier['type'] === 'enterpriseNumber' && number !== null && ENTERPRISE_NUMBER.test(number);
  return {
    name: text(value['name'], 160),
    companyNumber: belgian ? number : null,
    foreignNumber: belgian ? null : number,
  };
}

/** "Harbour Lane 12, 9000 Gent"; null when the declaration gives no address. */
function place(value: unknown): string | null {
  if (!isRecord(value)) return null;
  // The manual's examples write house numbers as numbers, the contract as text.
  const part = (key: string): string | null => {
    const raw = value[key];
    return text(typeof raw === 'number' ? String(raw) : raw, 80);
  };
  const join = (parts: readonly (string | null)[], by: string): string =>
    parts.filter((item) => item !== null && item !== '').join(by);
  const line = join(
    [
      join([part('street'), part('houseNumber')], ' '),
      join([part('postCode'), part('municipality')], ' '),
    ],
    ', ',
  );
  return line === '' ? null : line;
}

export function readDeclaration(value: unknown): CatenaDeclaration | null {
  if (!isRecord(value)) return null;
  const reference = value['id'];
  if (typeof reference !== 'string' || !DECLARATION_REFERENCE.test(reference)) return null;
  return {
    reference,
    status: code(value['status']),
    sector: code(value['activitySector']),
    place: place(value['mainPlaceOfWork']),
    client: company(value['orderer']),
    startsOn: day(value['startDate']),
    endsOn: day(value['endDate']),
  };
}

export function readContract(value: unknown): CatenaContract | null {
  if (!isRecord(value)) return null;
  const reference = value['id'];
  if (typeof reference !== 'string' || !CONTRACT_REFERENCE.test(reference)) return null;
  const amount = value['amount'];
  return {
    reference,
    status: code(value['status']),
    contractor: company(value['contractor']),
    startsOn: day(value['workStartDate']),
    endsOn: day(value['workEndDate']),
    amountCents:
      typeof amount === 'number' && Number.isSafeInteger(amount) && amount >= 0 ? amount : null,
  };
}

export function readRelationship(value: unknown): CatenaRelationship | null {
  if (!isRecord(value)) return null;
  const id = value['id'];
  if (typeof id !== 'string' || !RELATIONSHIP_REFERENCE.test(id)) return null;
  const parent = isRecord(value['parent']) ? value['parent']['id'] : null;
  const contract = value['contractId'];
  return {
    id,
    parentId: typeof parent === 'string' && RELATIONSHIP_REFERENCE.test(parent) ? parent : null,
    contractReference:
      typeof contract === 'string' && CONTRACT_REFERENCE.test(contract) ? contract : null,
    company: company(value['subContractor']),
    startsOn: day(value['startDate']),
    endsOn: day(value['endDate']),
  };
}

/** A search page. Null, for unreadable, when one item has no reference in the contract's form. */
export function readPage<T>(
  body: unknown,
  read: (item: unknown) => T | null,
): CatenaPage<T> | null {
  if (!isRecord(body) || !Array.isArray(body['items'])) return null;
  const items: T[] = [];
  for (const raw of body['items'] as readonly unknown[]) {
    const item = read(raw);
    if (item === null) return null;
    items.push(item);
  }
  const total = body['total'];
  return {
    items,
    total: typeof total === 'number' && Number.isSafeInteger(total) && total >= 0 ? total : null,
  };
}
