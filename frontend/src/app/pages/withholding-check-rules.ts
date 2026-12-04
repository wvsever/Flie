/**
 * Reading counterparty withholding checks (BC3, ADR 0041) in the browser: per counterparty its
 * latest check, how old it is and whether it is older than the company's stale period. The
 * server keeps the records; this only arranges them. Nothing here says a payment may be made:
 * a fresh check is a record of what a person read, not a clearance.
 */

export type CheckOutcome = 'obligation' | 'no-obligation' | 'unavailable';
export const CHECK_OUTCOMES: readonly CheckOutcome[] = [
  'obligation',
  'no-obligation',
  'unavailable',
];

export interface WithholdingCheck {
  readonly id: string;
  readonly companyNumber: string;
  readonly counterpartyName: string | null;
  readonly checkedAt: string;
  readonly outcome: CheckOutcome;
  readonly evidenceReference: string | null;
  readonly checkedBy: string;
  readonly checkedByName: string;
  readonly recordedAt: string;
}

export interface WithholdingListing {
  readonly checks: readonly WithholdingCheck[];
  readonly counterparties: readonly { readonly companyNumber: string; readonly name: string }[];
  readonly staleAfterDays: number;
  readonly settingsVersion: number;
}

/** No check recorded, a check within the stale period, or one older than it. */
export type Freshness = 'unknown' | 'fresh' | 'stale';

export interface CounterpartyLine {
  readonly companyNumber: string;
  readonly name: string | null;
  readonly latest: WithholdingCheck | null;
  /** Whole days since the latest check; null without one. */
  readonly ageDays: number | null;
  readonly freshness: Freshness;
}

const DAY_MS = 86_400_000;

/** Whole days between a check and now; a check a little ahead of this clock counts as 0. */
export function ageInDays(checkedAt: string, now: Date): number {
  return Math.max(0, Math.floor((now.getTime() - Date.parse(checkedAt)) / DAY_MS));
}

/** Stale once more than `staleAfterDays` full days have passed since the check. */
export function freshness(
  check: WithholdingCheck | null,
  now: Date,
  staleAfterDays: number,
): Freshness {
  if (check === null) return 'unknown';
  return now.getTime() - Date.parse(check.checkedAt) > staleAfterDays * DAY_MS ? 'stale' : 'fresh';
}

/**
 * One line per counterparty: every company hired in a chain and every company with a check,
 * named after the chain or else the latest check. Unknown first, then stale, then fresh; by name
 * within each.
 */
export function counterpartyLines(listing: WithholdingListing, now: Date): CounterpartyLine[] {
  const latest = new Map<string, WithholdingCheck>();
  for (const check of listing.checks) {
    const current = latest.get(check.companyNumber);
    if (
      current === undefined ||
      check.checkedAt > current.checkedAt ||
      (check.checkedAt === current.checkedAt && check.recordedAt > current.recordedAt)
    )
      latest.set(check.companyNumber, check);
  }
  const names = new Map(listing.counterparties.map((c) => [c.companyNumber, c.name]));
  const numbers = new Set([...names.keys(), ...latest.keys()]);
  const order: Readonly<Record<Freshness, number>> = { unknown: 0, stale: 1, fresh: 2 };
  return [...numbers]
    .map((companyNumber): CounterpartyLine => {
      const check = latest.get(companyNumber) ?? null;
      return {
        companyNumber,
        name: names.get(companyNumber) ?? check?.counterpartyName ?? null,
        latest: check,
        ageDays: check === null ? null : ageInDays(check.checkedAt, now),
        freshness: freshness(check, now, listing.staleAfterDays),
      };
    })
    .sort(
      (a, b) =>
        order[a.freshness] - order[b.freshness] ||
        (a.name ?? '').localeCompare(b.name ?? '') ||
        a.companyNumber.localeCompare(b.companyNumber),
    );
}

/**
 * A company number as typed, as its 10 digits, or null. The same mod-97 rule the server applies;
 * the server's check is the one that counts.
 */
export function readCompanyNumber(raw: string): string | null {
  const digits = raw.replace(/^\s*BE/i, '').replace(/[\s.]/g, '');
  if (!/^[01]\d{9}$/.test(digits)) return null;
  return 97 - (Number(digits.slice(0, 8)) % 97) === Number(digits.slice(8)) ? digits : null;
}

/** A `datetime-local` value for an instant, in this browser's zone. */
export function localInputValue(at: Date): string {
  return new Date(at.getTime() - at.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

const comparable = (name: string): string =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

/**
 * The counterparty whose name is the given one, ignoring case, accents and spacing, so a
 * company number already recorded in a chain need not be typed again (ADR 0019 and ADR 0041
 * amendments of 4 December 2026). Null when none or several match.
 */
export function counterpartyNamed<C extends { readonly name: string }>(
  name: string,
  counterparties: readonly C[],
): C | null {
  const wanted = comparable(name);
  if (wanted === '') return null;
  const found = counterparties.filter((candidate) => comparable(candidate.name) === wanted);
  return found.length === 1 ? (found[0] ?? null) : null;
}
