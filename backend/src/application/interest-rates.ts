/**
 * Official rates of interest on a late payment that this version of Flie does not know yet (BC66,
 * BC68, ADR 0177), typed by an administrator from the official notice. The browser knows the rates
 * published before the release and works out the interest; the server only keeps what was typed.
 */
import { isLocalDate, type LocalDate } from '../domain/dates';
import type { Actor } from './identity-ports';
import { administrator, asBody } from './records';
import { fail, ok, type Result } from './result';

export type RateKind = 'commercial' | 'legal';
export interface InterestRate {
  readonly kind: RateKind;
  /** The first day of the half year (commercial) or year (legal) it holds for. */
  readonly startsOn: LocalDate;
  /** Hundredths of a percent a year. */
  readonly rateBp: number;
}

export interface InterestRateStore {
  /** By kind and day. */
  list(): Promise<InterestRate[]>;
  save(rate: InterestRate, actorId: string, at: string): Promise<void>;
  /** False when there was nothing to remove. */
  remove(rate: Omit<InterestRate, 'rateBp'>, actorId: string, at: string): Promise<boolean>;
}
export interface InterestRateDeps {
  readonly interestRates: InterestRateStore;
  readonly clock: { now(): string };
}

/** The highest rate that is taken: 50%. */
export const RATE_BP_MAX = 5000;

export async function listInterestRates(
  deps: InterestRateDeps,
  actor: Actor | null,
): Promise<Result<{ readonly rates: readonly InterestRate[] }>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok({ rates: await deps.interestRates.list() }) : allowed;
}

/** Stores the rate of one period, or removes it when `rateBp` is null; a repeat changes nothing. */
export async function saveInterestRate(
  deps: InterestRateDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<{ readonly rates: readonly InterestRate[] }>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const { kind, startsOn, rateBp } = asBody(raw);
  if (kind !== 'commercial' && kind !== 'legal')
    return fail({ kind: 'invalid', field: 'kind', reason: 'required' });
  const starts = kind === 'legal' ? /^20\d\d-01-01$/ : /^20\d\d-0[17]-01$/;
  if (!isLocalDate(startsOn) || !starts.test(startsOn))
    return fail({ kind: 'invalid', field: 'startsOn', reason: 'range' });
  const at = new Date(deps.clock.now()).toISOString();
  if (rateBp === null)
    await deps.interestRates.remove({ kind, startsOn }, allowed.value.userId, at);
  else if (
    typeof rateBp !== 'number' ||
    !Number.isSafeInteger(rateBp) ||
    rateBp < 1 ||
    rateBp > RATE_BP_MAX
  )
    return fail({ kind: 'invalid', field: 'rateBp', reason: 'range' });
  else await deps.interestRates.save({ kind, startsOn, rateBp }, allowed.value.userId, at);
  return ok({ rates: await deps.interestRates.list() });
}
