/**
 * Letters by which a creditor claims what the company owes to another company (BC82, ADR 0158),
 * for administrators only, while the company choice `paymentHolds` is on. The facts are stored
 * encrypted (ADR 0153): without a key nothing is read or saved, but a letter can be removed. While
 * the choice is off nothing is added or changed; what is there is still shown, so that it can be
 * removed. Flie blocks no payment and sends no declaration.
 */
import {
  PAYMENT_HOLDS_MAX,
  readPaymentHold,
  type PaymentHoldFields,
} from '../domain/payment-holds';
import type { LocalDate } from '../domain/dates';
import { UUID } from '../domain/record-fields';
import { currentChoices, type CompanyChoicesDeps } from './company-choices';
import type { Actor } from './identity-ports';
import { addRecord, administrator, updateRecord, type Recorded, type RecordStore } from './records';
import { fail, ok, type Result } from './result';
import { NO_RECORD_KEY, UnreadableRecord } from './sealed-records';
import { today, type SiteDeps } from './sites';

export type PaymentHold = Recorded<PaymentHoldFields>;

export interface PaymentHoldStore extends RecordStore<PaymentHoldFields> {
  /** Whether the installation has the key the letters are encrypted with. */
  readonly unlocked: boolean;
  list(open: boolean): Promise<PaymentHold[]>;
  /** Records that somebody read the letters; written before they are returned. */
  viewed(actorId: string, at: string, records: number): Promise<void>;
}

export interface PaymentHoldDeps extends SiteDeps, Pick<CompanyChoicesDeps, 'choices'> {
  readonly paymentHolds: PaymentHoldStore;
}

const nowIn = (deps: PaymentHoldDeps): string => new Date(deps.clock.now()).toISOString();
const noKey = fail({ kind: 'unavailable', reason: NO_RECORD_KEY });

/** An administrator, while the company keeps these letters and they can be encrypted. */
async function writer(deps: PaymentHoldDeps, actor: Actor | null): Promise<Result<Actor>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).paymentHolds)
    return fail({ kind: 'conflict', reason: 'switched-off' });
  return deps.paymentHolds.unlocked ? allowed : noKey;
}

export async function listPaymentHolds(
  deps: PaymentHoldDeps,
  actor: Actor | null,
): Promise<
  Result<{
    readonly enabled: boolean;
    /** Years after the year it was closed a letter is kept. */
    readonly years: number;
    readonly holds: readonly PaymentHold[];
  }>
> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { paymentHolds: enabled, paymentHoldYears: years } = await currentChoices(deps.choices);
  if (!enabled && (await deps.paymentHolds.count()) === 0) return ok({ enabled, years, holds: [] });
  if (!deps.paymentHolds.unlocked) return noKey;
  const holds = await deps.paymentHolds.list(false);
  if (holds.length > 0)
    await deps.paymentHolds.viewed(allowed.value.userId, nowIn(deps), holds.length);
  return ok({ enabled, years, holds });
}

/**
 * The companies with an open claim, for the warning before a payment: the number and how many
 * claims, nothing else of a letter. Empty while the choice is off.
 */
export async function claimedCompanies(
  deps: PaymentHoldDeps,
  actor: Actor | null,
): Promise<Result<{ readonly companies: readonly { companyNumber: string; claims: number }[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  if (!(await currentChoices(deps.choices)).paymentHolds) return ok({ companies: [] });
  if (!deps.paymentHolds.unlocked) return noKey;
  const counts = new Map<string, number>();
  for (const { companyNumber } of await deps.paymentHolds.list(true))
    counts.set(companyNumber, (counts.get(companyNumber) ?? 0) + 1);
  return ok({
    companies: [...counts].map(([companyNumber, claims]) => ({ companyNumber, claims })),
  });
}

/**
 * For the Overview: the days the letters came for which a declaration is still open, without
 * whose debt or how much. The browser works out the last day. None without the right key.
 */
export async function undeclaredSince(
  store: Pick<PaymentHoldStore, 'unlocked' | 'list'>,
): Promise<LocalDate[]> {
  if (!store.unlocked) return [];
  try {
    return (await store.list(true))
      .filter(({ kind, declaredOn }) => kind !== 'other' && declaredOn === null)
      .map(({ receivedOn }) => receivedOn)
      .sort();
  } catch (error: unknown) {
    if (error instanceof UnreadableRecord) return [];
    throw error;
  }
}

const nothingToCheck = (): Promise<null> => Promise.resolve(null);

export async function addPaymentHold(
  deps: PaymentHoldDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly hold: PaymentHold; readonly replayed: boolean }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const added = await addRecord(
    deps.paymentHolds,
    raw,
    (body) => readPaymentHold(body, day),
    nothingToCheck,
    PAYMENT_HOLDS_MAX,
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return added.ok ? ok({ hold: added.value.record, replayed: added.value.replayed }) : added;
}

export async function updatePaymentHold(
  deps: PaymentHoldDeps,
  actor: Actor | null,
  id: string,
  raw: unknown,
): Promise<Result<{ readonly hold: PaymentHold }>> {
  const allowed = await writer(deps, actor);
  if (!allowed.ok) return allowed;
  const day = await today(deps);
  const saved = await updateRecord(
    deps.paymentHolds,
    id,
    raw,
    (body) => readPaymentHold(body, day),
    nothingToCheck,
    { actorId: allowed.value.userId, at: nowIn(deps) },
  );
  return saved.ok ? ok({ hold: saved.value.record }) : saved;
}

/** Removes a letter, also while the choice is off or the key is missing. */
export async function removePaymentHold(
  deps: PaymentHoldDeps,
  actor: Actor | null,
  id: string,
): Promise<Result<{ readonly removed: true }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  return UUID.test(id) && (await deps.paymentHolds.remove(id, allowed.value.userId, nowIn(deps)))
    ? ok({ removed: true })
    : fail({ kind: 'not-found' });
}
