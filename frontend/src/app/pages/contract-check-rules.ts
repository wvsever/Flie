/**
 * Advice on a contract with a private customer (BC24, ADR 0087), worked out in the browser from
 * what the office typed. Advice only: Flie decides no applicability and stops nothing. What is not
 * recorded, or marked "ask the adviser", is said to be unknown and never guessed. Pure functions.
 *
 * Rules version 1, read on 23 December 2026 in the texts saved in `legal-sources/`:
 *
 * - `breyne-act-1971` (text to 21 March 2024) and `breyne-royal-decree-1971` (to 28 September 2012);
 * - `ten-year-liability-insurance-act-2017` (to 21 March 2024);
 * - `economic-law-code-2013`, Book VI (to 4 August 2026).
 *
 * Version 2, 24 December 2026: a withdrawal period that ends on a Saturday, Sunday or public holiday
 * runs to the next working day (`regulation-1182-71-time-limits`, art. 3 (4)).
 *
 * Version 3, 24 December 2026 (BC79, ADR 0145): an urgent repair the customer called for has no right
 * of withdrawal (art. VI.73, 8°); information given after signing starts fourteen new days (art.
 * VI.68); the written request to start early (art. VI.65, § 2); what is due after a withdrawal
 * (arts. VI.70 and VI.71).
 *
 * Version 5, 29 December 2026: the twelve months more without the information (art. VI.68) also run to
 * the next working day.
 *
 * The Law of 22 July 2026, from 1 September 2027, changes none of the articles cited here (its
 * arts. 38 to 42).
 */
import { lastDayAfter, workingDay } from '../shared/last-day';
import { shiftDays } from '../shared/today';

export const CONTRACT_RULES_VERSION = 5;

export type Answer = 'yes' | 'no' | 'adviser';
export const ANSWERS: readonly Answer[] = ['yes', 'no', 'adviser'];

/** Breyne Act, art. 7, in the article's order. */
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

/** Where in art. 7 each item stands. */
export const ITEM_ARTICLES: Readonly<Record<BreyneItem, string>> = {
  owner: '7, a',
  permit: '7, b',
  financing: '7, bbis',
  description: '7, c',
  plans: '7, d',
  price: '7, e',
  subsidies: '7, ebis',
  term: '7, f',
  acceptance: '7, g',
  'fifteen-days': '7, h',
  nullity: '7',
};

export interface ContractChecks {
  readonly breyne: Answer | null;
  readonly architectRequired: Answer | null;
  readonly offPremises: Answer | null;
  readonly newOrConverted: Answer | null;
  readonly urgentRepair: Answer | null;
  readonly breyneItems: Readonly<Partial<Record<BreyneItem, ItemState | undefined>>>;
  readonly depositCents: number | null;
  readonly worksDoneCents: number | null;
  readonly askedCents: number | null;
  readonly guarantee: 'deposit' | 'completion' | null;
  readonly certificateGivenOn: string | null;
  readonly signedOn: string | null;
  readonly conditionMetOn: string | null;
  readonly guaranteeProofOn: string | null;
  readonly provisionalOn: string | null;
  readonly firstReleaseOn: string | null;
  readonly finalOn: string | null;
  readonly secondReleaseOn: string | null;
  readonly withdrawalInfoOn: string | null;
  readonly earlyStartAskedOn: string | null;
  readonly withdrawnOn: string | null;
  /** The share of the work done that day, in whole percent. */
  readonly donePercent: number | null;
  readonly version: number;
}

export interface LiabilityInsurance {
  readonly insurerName: string;
  readonly insurerNumber: string;
  readonly policyNumber: string;
  readonly version: number;
}

export interface Seller {
  readonly name: string;
  readonly address: string;
}

/** `GET /quotations/{id}/contract-checks`. */
export interface ContractRecord {
  readonly checks: ContractChecks;
  readonly insurance: LiabilityInsurance | null;
  readonly seller: Seller | null;
}

export type NoteId =
  | 'architect-ask'
  | 'architect-no'
  | 'insurance-missing'
  | 'insurance-mention'
  | 'certificate-due'
  | 'certificate-given'
  | 'breyne-ask'
  | 'breyne-no'
  | 'items-missing'
  | 'items-unknown'
  | 'items-complete'
  | 'deposit-high'
  | 'deposit-ok'
  | 'deposit-unknown'
  | 'claim-high'
  | 'claim-ok'
  | 'claim-unknown'
  | 'guarantee-ask'
  | 'guarantee-deposit'
  | 'guarantee-completion'
  | 'proof-unknown'
  | 'proof-due'
  | 'proof-overdue'
  | 'proof-given'
  | 'proof-late'
  | 'acceptance-deed'
  | 'final-from'
  | 'final-early'
  | 'release-first'
  | 'release-second'
  | 'completion-ends'
  | 'premises-ask'
  | 'premises-no'
  | 'withdrawal-ask'
  | 'withdrawal-none'
  | 'withdrawal-applies'
  | 'withdrawal-until'
  | 'withdrawal-moved'
  | 'withdrawal-urgent'
  | 'withdrawal-urgent-ask'
  | 'info-missing'
  | 'early-ask'
  | 'early-asked'
  | 'early-asked-uninformed'
  | 'withdrawn'
  | 'withdrawn-done'
  | 'withdrawn-late';

/** warn: look at this; ask: not known; ok: recorded and in order; info: what the text says. */
export type Tone = 'warn' | 'ask' | 'ok' | 'info';
export type SourceId = 'insurance' | 'breyne' | 'breyne-decree' | 'consumer';

export interface ContractNote {
  readonly id: NoteId;
  readonly tone: Tone;
  readonly source: SourceId;
  readonly article: string;
  /** Euro cents by placeholder. */
  readonly amounts?: Readonly<Record<string, number>>;
  /** Dates by placeholder. */
  readonly dates?: Readonly<Record<string, string>>;
  /** Items of art. 7 the note names. */
  readonly items?: readonly BreyneItem[];
}

/** Art. 10: a deposit of at most 5% of the total price. */
const DEPOSIT_PERCENT = 5;
/** Royal decree of 21 October 1971, arts. 3 and 4: proof within thirty days of signing. */
const PROOF_DAYS = 30;
/** Its art. 3: release within fifteen days of the request. */
const RELEASE_DAYS = 15;
/** Economic Law Code, art. VI.67. */
export const WITHDRAWAL_DAYS = 14;

/** The same day a year later; 29 February becomes 1 March, so never earlier than a full year. */
export function yearLater(date: string): string {
  const next = `${String(Number(date.slice(0, 4)) + 1).padStart(4, '0')}${date.slice(4)}`;
  return date.endsWith('-02-29') ? `${next.slice(0, 4)}-03-01` : next;
}

/** The highest deposit art. 10 allows, in whole cents. */
export function depositLimit(priceCents: number): number {
  return Math.floor((priceCents * DEPOSIT_PERCENT) / 100);
}

/** Whether the contract text should name the insurance, and Flie knows it. */
export function printsInsurance(record: ContractRecord): boolean {
  return record.checks.architectRequired === 'yes' && record.insurance !== null;
}

/** Whether the withdrawal information belongs with this quotation (arts. VI.64, VI.67, VI.73). */
export function withdrawalApplies(checks: ContractChecks): boolean {
  return (
    checks.offPremises === 'yes' && checks.newOrConverted === 'no' && checks.urgentRepair !== 'yes'
  );
}

/** The days a withdrawal period is counted from. */
export interface WithdrawalDays {
  readonly signedOn: string;
  readonly withdrawalInfoOn: string | null;
}

/**
 * The last day to withdraw from a contract for services, and the fourteenth day it was counted
 * from. Information given after signing starts fourteen new days, within a year (art. VI.68);
 * after that year the period has ended by itself. While no day is recorded for the information,
 * this is the shortest period: {@link longestWithdrawal} is the longest.
 */
export function withdrawalEnd(days: WithdrawalDays): {
  readonly date: string;
  readonly counted: string;
} {
  const { signedOn, withdrawalInfoOn: informed } = days;
  if (informed !== null && informed > yearLater(signedOn)) {
    const date = longestWithdrawal(signedOn);
    return { date, counted: date };
  }
  const from = informed !== null && informed > signedOn ? informed : signedOn;
  return {
    date: lastDayAfter(from, WITHDRAWAL_DAYS),
    counted: shiftDays(from, WITHDRAWAL_DAYS),
  };
}

/**
 * Art. VI.68: without the information, twelve months after the end of the first period. An end on a
 * Saturday, Sunday or public holiday moves to the next working day, as the first period's does.
 */
export const longestWithdrawal = (signedOn: string): string =>
  workingDay(yearLater(lastDayAfter(signedOn, WITHDRAWAL_DAYS)), 1);

/** Why Flie names no amount for the work done before a withdrawal. */
export type NoAmount = 'request' | 'information' | 'share';

/** Why the customer may no longer withdraw: only an adviser can say. */
export type WithdrawalDoubt = 'late' | 'done';

/**
 * `late`: the company heard of it after the last day; a customer who sent it in time is in time (art.
 * VI.69, § 2). `done`: everything was done after the customer's own request (art. VI.73, 1°).
 */
export function withdrawalDoubt(checks: ContractChecks): WithdrawalDoubt | null {
  const { signedOn, withdrawalInfoOn, earlyStartAskedOn: asked, withdrawnOn, donePercent } = checks;
  if (withdrawnOn === null) return null;
  if (signedOn !== null) {
    const last =
      withdrawalInfoOn === null
        ? longestWithdrawal(signedOn)
        : withdrawalEnd({ signedOn, withdrawalInfoOn }).date;
    if (withdrawnOn > last) return 'late';
  }
  return donePercent === 100 && asked !== null && asked <= withdrawnOn ? 'done' : null;
}

export interface Settlement {
  /** Art. VI.70, § 1: fourteen days after the company was told; never moved to a later day. */
  readonly refundBy: string;
  /** Art. VI.71, § 3: the share of the total price, in cents. */
  readonly amountCents: number | null;
  readonly without: NoAmount | null;
  /** Set: ask the adviser before anything is paid back. */
  readonly doubt: WithdrawalDoubt | null;
}

/** What follows from a withdrawal; null while none is recorded. */
export function settlement(checks: ContractChecks, priceCents: number): Settlement | null {
  const { withdrawnOn, earlyStartAskedOn: asked, withdrawalInfoOn: informed } = checks;
  if (withdrawnOn === null) return null;
  const refundBy = shiftDays(withdrawnOn, WITHDRAWAL_DAYS);
  const doubt = withdrawalDoubt(checks);
  const none = (without: NoAmount): Settlement => ({ refundBy, amountCents: null, without, doubt });
  if (asked === null || asked > withdrawnOn) return none('request');
  // Art. VI.71, § 4, 1°, a: without the information the customer bears no cost either.
  if (informed === null || informed > withdrawnOn) return none('information');
  if (checks.donePercent === null) return none('share');
  return {
    refundBy,
    amountCents: Math.round((priceCents * checks.donePercent) / 100),
    without: null,
    doubt,
  };
}

function insuranceNotes(checks: ContractChecks, insured: boolean): ContractNote[] {
  const source = 'insurance';
  if (checks.architectRequired === 'no')
    return [{ id: 'architect-no', tone: 'info', source, article: '2' }];
  if (checks.architectRequired !== 'yes')
    return [{ id: 'architect-ask', tone: 'ask', source, article: '2' }];
  const given = checks.certificateGivenOn;
  return [
    insured
      ? { id: 'insurance-mention', tone: 'ok', source, article: '12, § 1/1' }
      : { id: 'insurance-missing', tone: 'warn', source, article: '12, § 1/1' },
    given === null
      ? { id: 'certificate-due', tone: 'warn', source, article: '12, § 1' }
      : { id: 'certificate-given', tone: 'ok', source, article: '12, § 1', dates: { date: given } },
  ];
}

function moneyNotes(checks: ContractChecks, priceCents: number): ContractNote[] {
  const source = 'breyne';
  const article = '10';
  const notes: ContractNote[] = [];
  const { depositCents: deposit, askedCents: asked, worksDoneCents: done } = checks;
  const limit = depositLimit(priceCents);
  // An empty draft has no price to compare with yet.
  if (deposit === null || priceCents === 0)
    notes.push({ id: 'deposit-unknown', tone: 'ask', source, article, amounts: { limit } });
  else
    notes.push({
      id: deposit > limit ? 'deposit-high' : 'deposit-ok',
      tone: deposit > limit ? 'warn' : 'ok',
      source,
      article,
      amounts: { deposit, limit },
    });
  // The deposit itself is allowed before any work is done, so only what goes past it is compared.
  if (asked !== null && asked > (deposit ?? 0)) {
    if (done === null) notes.push({ id: 'claim-unknown', tone: 'ask', source, article });
    else
      notes.push({
        id: asked > done ? 'claim-high' : 'claim-ok',
        tone: asked > done ? 'warn' : 'ok',
        source,
        article,
        amounts: { asked, done },
      });
  }
  return notes;
}

function guaranteeNotes(checks: ContractChecks, today: string): ContractNote[] {
  const source = 'breyne-decree';
  const { guarantee } = checks;
  const notes: ContractNote[] = [
    guarantee === null
      ? { id: 'guarantee-ask', tone: 'ask', source: 'breyne', article: '12' }
      : guarantee === 'deposit'
        ? { id: 'guarantee-deposit', tone: 'info', source, article: '3' }
        : { id: 'guarantee-completion', tone: 'info', source, article: '4' },
  ];
  const article = guarantee === null ? '3, 4' : guarantee === 'deposit' ? '3' : '4';
  // Under a suspensive condition the days run from when the company learned it was met.
  const from = checks.conditionMetOn ?? checks.signedOn;
  const given = checks.guaranteeProofOn;
  if (from === null) {
    notes.push(
      given === null
        ? { id: 'proof-unknown', tone: 'ask', source, article }
        : { id: 'proof-given', tone: 'ok', source, article, dates: { date: given } },
    );
    return notes;
  }
  const due = shiftDays(from, PROOF_DAYS);
  if (given === null)
    notes.push({
      id: today > due ? 'proof-overdue' : 'proof-due',
      tone: 'warn',
      source,
      article,
      dates: { due },
    });
  else
    notes.push({
      id: given > due ? 'proof-late' : 'proof-given',
      tone: given > due ? 'warn' : 'ok',
      source,
      article,
      dates: { date: given, due },
    });
  return notes;
}

function acceptanceNotes(checks: ContractChecks): ContractNote[] {
  const decree = 'breyne-decree';
  const notes: ContractNote[] = [
    { id: 'acceptance-deed', tone: 'info', source: decree, article: '2' },
  ];
  const { provisionalOn: provisional, finalOn } = checks;
  if (provisional !== null) {
    const from = yearLater(provisional);
    notes.push(
      finalOn !== null && finalOn < from
        ? {
            id: 'final-early',
            tone: 'warn',
            source: 'breyne',
            article: '9',
            dates: { date: finalOn, from },
          }
        : { id: 'final-from', tone: 'info', source: 'breyne', article: '9', dates: { from } },
    );
    if (checks.guarantee === 'completion')
      notes.push({ id: 'completion-ends', tone: 'info', source: decree, article: '4' });
  }
  if (checks.guarantee === 'deposit')
    for (const [id, accepted, asked] of [
      ['release-first', provisional, checks.firstReleaseOn],
      ['release-second', finalOn, checks.secondReleaseOn],
    ] as const)
      if (accepted !== null && asked !== null)
        notes.push({
          id,
          tone: 'info',
          source: decree,
          article: '3',
          dates: { due: shiftDays(asked, RELEASE_DAYS) },
        });
  return notes;
}

function breyneNotes(checks: ContractChecks, priceCents: number, today: string): ContractNote[] {
  const source = 'breyne';
  if (checks.breyne === 'no') return [{ id: 'breyne-no', tone: 'info', source, article: '1' }];
  if (checks.breyne !== 'yes') return [{ id: 'breyne-ask', tone: 'ask', source, article: '1' }];
  const missing = BREYNE_ITEMS.filter((item) => checks.breyneItems[item] === 'missing');
  const unknown = BREYNE_ITEMS.filter((item) => checks.breyneItems[item] === undefined);
  const items: ContractNote[] = [];
  if (missing.length > 0)
    items.push({ id: 'items-missing', tone: 'warn', source, article: '7', items: missing });
  if (unknown.length > 0)
    items.push({ id: 'items-unknown', tone: 'ask', source, article: '7', items: unknown });
  if (items.length === 0) items.push({ id: 'items-complete', tone: 'ok', source, article: '7' });
  return [
    ...items,
    ...moneyNotes(checks, priceCents),
    ...guaranteeNotes(checks, today),
    ...acceptanceNotes(checks),
  ];
}

function withdrawalNotes(checks: ContractChecks): ContractNote[] {
  const source = 'consumer';
  if (checks.offPremises === 'no')
    return [{ id: 'premises-no', tone: 'info', source, article: 'VI.64' }];
  if (checks.offPremises !== 'yes')
    return [{ id: 'premises-ask', tone: 'ask', source, article: 'VI.64' }];
  if (checks.newOrConverted === 'yes')
    return [
      { id: 'withdrawal-none', tone: 'info', source, article: 'VI.73, 14°; VI.64, § 1, 10°' },
    ];
  if (checks.newOrConverted !== 'no')
    return [{ id: 'withdrawal-ask', tone: 'ask', source, article: 'VI.73, 14°' }];
  if (checks.urgentRepair === 'yes')
    return [{ id: 'withdrawal-urgent', tone: 'info', source, article: 'VI.73, 8°' }];
  const notes: ContractNote[] = [
    { id: 'withdrawal-applies', tone: 'info', source, article: 'VI.64, § 1, 7°; VI.67; VI.68' },
  ];
  if (checks.urgentRepair === 'adviser')
    notes.push({ id: 'withdrawal-urgent-ask', tone: 'ask', source, article: 'VI.73, 8°' });
  const { signedOn, withdrawalInfoOn, earlyStartAskedOn, withdrawnOn } = checks;
  if (signedOn === null) return notes;
  const { date, counted } = withdrawalEnd({ signedOn, withdrawalInfoOn });
  notes.push({
    id: date === counted ? 'withdrawal-until' : 'withdrawal-moved',
    tone: 'info',
    source,
    article: 'VI.67, § 2, 1°',
    dates: { date, counted },
  });
  if (withdrawalInfoOn === null)
    notes.push({
      id: 'info-missing',
      tone: 'warn',
      source,
      article: 'VI.68',
      dates: { until: longestWithdrawal(signedOn) },
    });
  if (withdrawnOn !== null) {
    const doubt = withdrawalDoubt(checks);
    notes.push({
      id: doubt === null ? 'withdrawn' : `withdrawn-${doubt}`,
      tone: doubt === null ? 'warn' : 'ask',
      source,
      article: doubt === 'done' ? 'VI.70; VI.73, 1°' : 'VI.69; VI.70',
      dates: { date: withdrawnOn, due: shiftDays(withdrawnOn, WITHDRAWAL_DAYS) },
    });
  } else
    notes.push({
      ...(earlyStartAskedOn === null
        ? { id: 'early-ask', tone: 'info' }
        : withdrawalInfoOn === null
          ? { id: 'early-asked-uninformed', tone: 'warn' }
          : { id: 'early-asked', tone: 'ok' }),
      source,
      article: 'VI.65, § 2; VI.71, § 4',
      dates: { date, asked: earlyStartAskedOn ?? date },
    });
  return notes;
}

/** Every note for a quotation: the insurance, the housing contract and the withdrawal right. */
export function contractNotes(
  checks: ContractChecks,
  insured: boolean,
  priceCents: number,
  today: string,
): ContractNote[] {
  return [
    ...insuranceNotes(checks, insured),
    ...breyneNotes(checks, priceCents, today),
    ...withdrawalNotes(checks),
  ];
}
