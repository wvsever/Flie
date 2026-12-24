/**
 * Private-customer contract checks on a quotation (BC24, ADR 0087): the facts the office types
 * about the contract a quotation leads to, and the company's ten-year liability insurance. The
 * browser works out the advice; here the values are only read and compared. No rule lives here.
 * Pure functions, no I/O.
 */
import { isLocalDate, type LocalDate } from './dates';

export const ANSWERS = ['yes', 'no', 'adviser'] as const;
export type Answer = (typeof ANSWERS)[number];

/** What a housing contract must hold (Breyne Act, art. 7), in the article's order. */
export const BREYNE_ITEMS = [
  'owner',
  'permit',
  'financing',
  'description',
  'plans',
  'price',
  'subsidies',
  'term',
  'acceptance',
  'fifteen-days',
  'nullity',
] as const;
export type BreyneItem = (typeof BREYNE_ITEMS)[number];
export type ItemState = 'present' | 'missing';

export const GUARANTEES = ['deposit', 'completion'] as const;
export type Guarantee = (typeof GUARANTEES)[number];

export const FACT_KEYS = [
  'breyne',
  'architectRequired',
  'offPremises',
  'newOrConverted',
  // The customer called for an urgent repair (BC79, ADR 0145).
  'urgentRepair',
] as const;
export const AMOUNT_KEYS = ['depositCents', 'worksDoneCents', 'askedCents'] as const;
export const DATE_KEYS = [
  'certificateGivenOn',
  'signedOn',
  'conditionMetOn',
  'guaranteeProofOn',
  'provisionalOn',
  'firstReleaseOn',
  'finalOn',
  'secondReleaseOn',
  // Work ordered at a customer's home (BC79, ADR 0145).
  'withdrawalInfoOn',
  'earlyStartAskedOn',
  'withdrawnOn',
] as const;

export type ContractFacts = Readonly<Record<(typeof FACT_KEYS)[number], Answer | null>> &
  Readonly<Record<(typeof AMOUNT_KEYS)[number], number | null>> &
  Readonly<Record<(typeof DATE_KEYS)[number], LocalDate | null>> & {
    /** An item not named here is not recorded. */
    readonly breyneItems: Readonly<Partial<Record<BreyneItem, ItemState>>>;
    readonly guarantee: Guarantee | null;
    /** The share of the work done when the customer withdrew, in whole percent (BC79). */
    readonly donePercent: number | null;
  };

export interface ContractChecks extends ContractFacts {
  /** 0 when nothing was ever saved. */
  readonly version: number;
}

export interface LiabilityInsurance {
  readonly insurerName: string;
  readonly insurerNumber: string;
  readonly policyNumber: string;
  readonly version: number;
}

export type Problem = { readonly field: string; readonly reason: string };
type Body = Readonly<Record<string, unknown>>;

/** €100,000,000, the cap of a quotation line. */
const MAX_CENTS = 10_000_000_000;

export const EMPTY_CONTRACT_CHECKS: ContractChecks = {
  breyne: null,
  architectRequired: null,
  offPremises: null,
  newOrConverted: null,
  urgentRepair: null,
  breyneItems: {},
  depositCents: null,
  worksDoneCents: null,
  askedCents: null,
  guarantee: null,
  certificateGivenOn: null,
  signedOn: null,
  conditionMetOn: null,
  guaranteeProofOn: null,
  provisionalOn: null,
  firstReleaseOn: null,
  finalOn: null,
  secondReleaseOn: null,
  withdrawalInfoOn: null,
  earlyStartAskedOn: null,
  withdrawnOn: null,
  donePercent: null,
  version: 0,
};

function oneOf<T extends string>(raw: unknown, allowed: readonly T[]): T | null | undefined {
  if (raw === null || raw === undefined) return null;
  return allowed.find((each) => each === raw);
}

function readItems(raw: unknown): ContractFacts['breyneItems'] | undefined {
  if (raw === null || raw === undefined) return {};
  if (typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const given = raw as Body;
  if (Object.keys(given).some((key) => !(BREYNE_ITEMS as readonly string[]).includes(key)))
    return undefined;
  const items: Partial<Record<BreyneItem, ItemState>> = {};
  // Always in the article's order, so the same answers are stored and compared as the same text.
  for (const item of BREYNE_ITEMS) {
    const state = oneOf(given[item], ['present', 'missing'] as const);
    if (state === undefined) return undefined;
    if (state !== null) items[item] = state;
  }
  return items;
}

/** Reads the whole form; a field left out is not recorded. The first field at fault otherwise. */
export function readContractFacts(body: Body): ContractFacts | Problem {
  const read: Record<string, unknown> = {};
  for (const key of FACT_KEYS) {
    const value = oneOf(body[key], ANSWERS);
    if (value === undefined) return { field: key, reason: 'unknown' };
    read[key] = value;
  }
  for (const key of AMOUNT_KEYS) {
    const value = body[key] ?? null;
    if (
      value !== null &&
      (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0 || value > MAX_CENTS)
    )
      return { field: key, reason: 'range' };
    read[key] = value;
  }
  for (const key of DATE_KEYS) {
    const value = body[key] ?? null;
    if (value !== null && !isLocalDate(value)) return { field: key, reason: 'date' };
    read[key] = value;
  }
  const guarantee = oneOf(body['guarantee'], GUARANTEES);
  if (guarantee === undefined) return { field: 'guarantee', reason: 'unknown' };
  const breyneItems = readItems(body['breyneItems']);
  if (breyneItems === undefined) return { field: 'breyneItems', reason: 'unknown' };
  const donePercent = body['donePercent'] ?? null;
  if (
    donePercent !== null &&
    (typeof donePercent !== 'number' ||
      !Number.isInteger(donePercent) ||
      donePercent < 0 ||
      donePercent > 100)
  )
    return { field: 'donePercent', reason: 'range' };
  return { ...(read as unknown as ContractFacts), guarantee, breyneItems, donePercent };
}

export function sameContractFacts(a: ContractFacts, b: ContractFacts): boolean {
  return (
    [
      ...FACT_KEYS,
      ...AMOUNT_KEYS,
      ...DATE_KEYS,
      'guarantee' as const,
      'donePercent' as const,
    ].every((key) => a[key] === b[key]) &&
    BREYNE_ITEMS.every((item) => a.breyneItems[item] === b.breyneItems[item])
  );
}

/** Reads the insurance as printed: all three, each one line of text. */
export function readLiabilityInsurance(body: Body): Omit<LiabilityInsurance, 'version'> | Problem {
  const text = (key: string, max: number): string | null => {
    const raw = body[key];
    if (typeof raw !== 'string') return null;
    const value = raw.trim().replace(/\s+/g, ' ');
    return value === '' || value.length > max ? null : value;
  };
  const insurerName = text('insurerName', 120);
  if (insurerName === null) return { field: 'insurerName', reason: 'required' };
  const insurerNumber = text('insurerNumber', 30);
  if (insurerNumber === null) return { field: 'insurerNumber', reason: 'required' };
  const policyNumber = text('policyNumber', 60);
  if (policyNumber === null) return { field: 'policyNumber', reason: 'required' };
  return { insurerName, insurerNumber, policyNumber };
}
