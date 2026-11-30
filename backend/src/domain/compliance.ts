/**
 * The compliance engine's first slice (BC1, ADR 0025): versioned rules that record their legal
 * instrument, effective dates and region, and an evaluation that answers required, not
 * applicable or unknown for one site on one day. Never a guess: a rule whose instrument or
 * effective date is not recorded, or input that is missing, is unknown. Pure; no I/O.
 */
import type { LocalDate } from './dates';
import {
  resolveProvider,
  type ApplicabilityInput,
  type OfficialProviderId,
} from './official-attendance';

export type ObligationId = 'official-attendance' | 'declaration-of-works';

/** Where a rule applies. Only federal Belgian rules exist so far; regions come later. */
export type Region = 'BE';

export interface RuleVersion {
  readonly obligation: ObligationId;
  /** Stable, never reused: a change to a rule is a new version from a new date. */
  readonly version: string;
  readonly region: Region;
  /** The binding legal instrument, as recorded in the regulatory register; null when not recorded. */
  readonly instrument: string | null;
  /** Where the instrument and the rule were read. */
  readonly source: string;
  /** The day the version applies from; null when the effective date is not recorded. */
  readonly effectiveFrom: LocalDate | null;
  readonly effectiveUntil: LocalDate | null;
  /**
   * True only when the instrument, effective date and official contract are recorded and the
   * rule is modelled from them; otherwise every evaluation under it is unknown.
   */
  readonly validated: boolean;
}

/**
 * The recorded rule versions. Adding a version never changes how an earlier day was evaluated:
 * a day is evaluated under the version in force on that day.
 */
export const RULES: readonly RuleVersion[] = [
  {
    obligation: 'official-attendance',
    version: 'official-attendance/2024-09-01',
    region: 'BE',
    instrument:
      'Welfare Act of 4 August 1996, arts. 31bis to 31octies; Programme Act of 26 December 2022 (cleaning); Programme Act of 30 May 2026, arts. 124 to 131 (construction and ready-mixed concrete, from the configured CIaO start date)',
    source: 'docs/belgium.md#what-the-regulation-says',
    effectiveFrom: '2024-09-01',
    effectiveUntil: null,
    validated: true,
  },
  {
    obligation: 'declaration-of-works',
    version: 'declaration-of-works/unrecorded',
    region: 'BE',
    // REG-8bdcdf61: thresholds and sources are recorded, the instrument and effective date are not.
    instrument: null,
    source: 'docs/regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819',
    effectiveFrom: null,
    effectiveUntil: null,
    validated: false,
  },
];

/** The version of an obligation in force on a day, if one is recorded. */
export function ruleOn(
  obligation: ObligationId,
  date: LocalDate,
  rules: readonly RuleVersion[] = RULES,
): RuleVersion | null {
  const versions = rules.filter((rule) => rule.obligation === obligation);
  const dated = versions.find(
    (rule) =>
      rule.effectiveFrom !== null &&
      rule.effectiveFrom <= date &&
      (rule.effectiveUntil === null || rule.effectiveUntil >= date),
  );
  // An unvalidated version without a date still answers, so the obligation shows as unknown.
  return dated ?? versions.find((rule) => rule.effectiveFrom === null) ?? null;
}

export type ComplianceState = 'required' | 'not-applicable' | 'unknown';

/** What the office should do next; the page words it. */
export type NextAction =
  | 'register-through-provider'
  | 'register-in-checkinatwork'
  /** CIaO without an enabled provider: each worker registers personally through an official route. */
  | 'workers-register-in-ciao'
  | 'record-declaration'
  | 'configure-ciao-start'
  | 'review'
  | 'none';

export interface Evaluation {
  readonly obligation: ObligationId;
  /** The rule version used, so the result can be traced; null when none is recorded for the day. */
  readonly ruleVersion: string | null;
  readonly state: ComplianceState;
  /** Why, in a stable code the page words. */
  readonly reason: string;
  readonly provider: OfficialProviderId | null;
  readonly nextAction: NextAction;
}

export interface SiteFacts {
  readonly date: LocalDate;
  /** The site's declaration of works in force that day, as the resolver reads it; null if none. */
  readonly declaration: Omit<ApplicabilityInput, 'date' | 'ciaoStartDate'> | null;
  readonly ciaoStartDate: LocalDate | null;
  /** Whether a provider for the decided service is enabled in this installation. */
  readonly providerEnabled: (provider: OfficialProviderId) => boolean;
}

function attendance(facts: SiteFacts, rule: RuleVersion): Evaluation {
  const decision = resolveProvider({
    activity: facts.declaration?.activity ?? null,
    declarationReference: facts.declaration?.declarationReference ?? null,
    amountExclVatEur: facts.declaration?.amountExclVatEur ?? null,
    subcontractingLevels: facts.declaration?.subcontractingLevels ?? null,
    date: facts.date,
    ciaoStartDate: facts.ciaoStartDate,
  });
  const base = { obligation: 'official-attendance' as const, ruleVersion: rule.version };
  if (decision.kind === 'none')
    return {
      ...base,
      state: 'not-applicable',
      reason: decision.reason,
      provider: null,
      nextAction: 'none',
    };
  if (decision.kind === 'review')
    return {
      ...base,
      state: 'unknown',
      reason: decision.reason,
      provider: null,
      nextAction:
        decision.reason === 'activity-unknown' || decision.reason === 'declaration-unknown'
          ? 'record-declaration'
          : decision.reason === 'start-date-unknown'
            ? 'configure-ciao-start'
            : 'review',
    };
  return {
    ...base,
    state: 'required',
    reason: decision.provider,
    provider: decision.provider,
    nextAction: facts.providerEnabled(decision.provider)
      ? 'register-through-provider'
      : decision.provider === 'ciaw'
        ? 'register-in-checkinatwork'
        : 'workers-register-in-ciao',
  };
}

/** Every recorded obligation for one site on one day. */
export function evaluateSite(
  facts: SiteFacts,
  rules: readonly RuleVersion[] = RULES,
): readonly Evaluation[] {
  const obligations: readonly ObligationId[] = ['official-attendance', 'declaration-of-works'];
  return obligations.map((obligation): Evaluation => {
    const rule = ruleOn(obligation, facts.date, rules);
    // No version recorded for the day is not "no duty": it is unknown.
    if (rule === null)
      return {
        obligation,
        ruleVersion: null,
        state: 'unknown',
        reason: 'no-rule-recorded',
        provider: null,
        nextAction: 'review',
      };
    if (!rule.validated || rule.instrument === null || rule.effectiveFrom === null)
      return {
        obligation,
        ruleVersion: rule.version,
        state: 'unknown',
        reason: 'rule-not-validated',
        provider: null,
        nextAction: 'review',
      };
    if (obligation === 'official-attendance') return attendance(facts, rule);
    return {
      obligation,
      ruleVersion: rule.version,
      state: 'unknown',
      reason: 'not-modelled',
      provider: null,
      nextAction: 'review',
    };
  });
}
