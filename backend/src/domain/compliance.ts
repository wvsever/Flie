/**
 * Compliance engine, first slice (BC1, ADR 0025): versioned rules that each record their legal
 * instrument, jurisdiction and the dates they are validated for, and an evaluation of one
 * obligation for one site, date and party as required, not applicable or unknown.
 *
 * Unknown is never resolved by a guess: a missing fact, a rule without a recorded instrument or
 * a date outside the validated period stays unknown, with the next action a person can take.
 * The attendance rules reuse the official attendance resolver (ADR 0017), so the two never
 * disagree. Pure functions, no I/O.
 */
import type { SubcontractorCounting } from './company-choices';
import type { LocalDate } from './dates';
import type { ContractRole } from './sites';
import {
  CIAO_CLEANING_SINCE,
  resolveProvider,
  type OfficialActivity,
  type OfficialProviderId,
} from './official-attendance';

/** Federal rules apply everywhere; a regional rule only where the site's region is known. */
export type Jurisdiction = 'federal' | 'flanders' | 'brussels' | 'wallonia';
export type Region = Exclude<Jurisdiction, 'federal'>;

export type ObligationId =
  | 'attendance-ciaw'
  | 'attendance-ciao-construction'
  | 'attendance-ciao-cleaning'
  | 'declaration-of-works';

export type ComplianceState = 'required' | 'not-applicable' | 'unknown';

/** Whose duty is asked about: the company (employer or contractor) or each person on the site. */
export type Party = 'company' | 'person-on-site';

export type NextAction =
  | 'register-ciaw-before-work'
  | 'provide-registration-means'
  | 'register-arrival-departure'
  | 'register-start-end-breaks'
  | 'record-declaration'
  | 'record-region'
  | 'configure-ciao-start'
  | 'declare-works-before-start'
  | 'inform-contractor-before-subcontracting'
  | 'record-contract-and-chain'
  | 'ask-adviser';

/**
 * When a duty is due, as the register records it (ADR 0025, deadlines amendment). A duty
 * without a recorded deadline has none. The declaration of works is due before the works start
 * (Act of 27 June 1969, art. 30bis, § 7); the 15 calendar days of the royal decree of 25 January
 * 2001, arts. 46 and 47, apply only to the prior notice of its art. 45, so the value does not name
 * them (Fable review, 7 December 2026; formerly 'fifteen-days-before-works-start').
 */
export type Timing = 'before-work-each-day' | 'in-real-time' | 'before-works-start';

export type ComplianceReason =
  // required
  | 'threshold-reached'
  | 'several-subcontractors'
  | 'engaged-subcontractor'
  | 'subcontractors-every-level'
  // not applicable
  | 'activity-not-covered'
  | 'below-threshold'
  /** The declaration of works: the works entrusted to the company, not the site's total. */
  | 'below-declaration-threshold'
  | 'before-cleaning-start'
  | 'before-ciao-start'
  | 'from-ciao-start'
  | 'not-in-force'
  | 'other-region'
  | 'no-duty-for-party'
  | 'no-subcontractor'
  | 'below-threshold-direct-only'
  // unknown
  | 'activity-unknown'
  | 'activity-not-modelled'
  | 'declaration-unknown'
  | 'start-date-unknown'
  | 'concrete-before-ciao-start'
  | 'cleaning-before-decree'
  | 'ciao-in-law-before-configured-start'
  | 'region-unknown'
  | 'rule-not-validated'
  | 'period-not-validated'
  | 'contract-role-unknown'
  | 'contract-role-conflict'
  | 'contract-value-unknown'
  | 'subcontractors-unknown'
  | 'subcontractor-count-unclear'
  | 'prior-notice-unknown'
  // required until the owner's decision of 8 December 2026 (D-470ba215-7ab8-42d4-859a-212bd28412c4)
  | 'prior-notice-works';

/**
 * The subcontractors the company engaged on the project, as far as the facts tell (ADR 0042):
 * none, exactly one, several direct ones, or at least one where the count is unclear (one direct
 * subcontractor with its own, or only the project's levels recorded).
 */
export type Subcontractors = 'none' | 'one' | 'several' | 'unclear';

export interface LegalSource {
  readonly citation: string;
  readonly url: string;
}

/** The facts a rule reads for one site and day. Every one of them may be missing. */
export interface SiteFacts {
  readonly date: LocalDate;
  /** The site's region; null until an administrator records it (ADR 0025, second amendment). */
  readonly region: Region | null;
  readonly activity: OfficialActivity | null;
  readonly declarationReference: string | null;
  readonly amountExclVatEur: number | null;
  /** 0 without subcontractor, 1 with one, 2 or more; null when the chain is not recorded. */
  readonly subcontractingLevels: number | null;
  /** The configured CIaO start for construction (ADR 0017); null when not configured. */
  readonly ciaoStartDate: LocalDate | null;
  /**
   * The site's project scope (BC2's inputs, ADR 0025 second amendment): its contract value
   * excluding VAT, the company's place in the chain and the levels below it. No rule reads
   * them yet; each is null when the site has no project or the project does not record it.
   */
  readonly contractValueExclVatEur: number | null;
  readonly contractRole: ContractRole | null;
  readonly projectSubcontractingLevels: number | null;
  /** From the project's chain, or its levels when no chain is recorded; null when neither is. */
  readonly subcontractors: Subcontractors | null;
  /** Whether the project's works need a prior notice under the Welfare Act; null unrecorded. */
  readonly priorNotice: boolean | null;
  /** The company's own role in the project's chain; null when the chain does not record it. */
  readonly chainRole: ContractRole | 'client' | null;
  /**
   * The company's choice for the "one single subcontractor" exemption (ADR 0045); every level,
   * the careful reading, when absent. Read from version 3 of the declaration of works.
   */
  readonly subcontractorCounting?: SubcontractorCounting;
}

export type Decision =
  | {
      readonly state: 'required';
      readonly reason: ComplianceReason;
      /** The duty when it is not the rule's duty for the party (a subcontractor's, ADR 0042). */
      readonly duty?: NextAction;
      /** Its timing; none when the duty overrides the rule's and gives none. */
      readonly timing?: Timing | null;
    }
  | { readonly state: 'not-applicable'; readonly reason: ComplianceReason }
  | { readonly state: 'unknown'; readonly reason: ComplianceReason };

/** One version of one rule. A new version never changes the dates an older one decides. */
export interface RuleVersion {
  readonly obligation: ObligationId;
  readonly version: number;
  readonly jurisdiction: Jurisdiction;
  /** The binding instruments as recorded in the register; empty when none is recorded. */
  readonly instruments: readonly LegalSource[];
  /** The register entry that holds the research and its evidence. */
  readonly register: string;
  /**
   * The first day this version decides, inclusive: the instrument's effective date when it is
   * recorded, otherwise the day the rule was checked against its sources. Earlier days are
   * unknown, never assumed.
   */
  readonly validFrom: LocalDate;
  /** The day a later version takes over, exclusive; null while this version is current. */
  readonly validUntil: LocalDate | null;
  /** False when the instrument or effective date is not recorded: evaluated only as unknown. */
  readonly validated: boolean;
  /** The duty each party has where the obligation is required. A party without one has none. */
  readonly duties: Readonly<Partial<Record<Party, NextAction>>>;
  /** When each party's duty is due, where the register records it. */
  readonly timing?: Readonly<Partial<Record<Party, Timing>>>;
  readonly decide: (facts: SiteFacts) => Decision;
}

/** What a rule decided, with the version and the inputs it read, so it can be checked later. */
export interface Evaluation {
  readonly obligation: ObligationId;
  /** Null when no version covers the date. */
  readonly ruleVersion: number | null;
  readonly party: Party;
  readonly state: ComplianceState;
  readonly reason: ComplianceReason;
  readonly nextAction: NextAction | null;
  /** When the duty is due; only on a required evaluation whose rule records it. */
  readonly timing?: Timing;
}

const WELFARE_ACT: LegalSource = {
  citation: 'Welfare Act of 4 August 1996, arts. 31bis to 31octies',
  url: 'https://www.ejustice.just.fgov.be/eli/wet/1996/08/04/1996012650/justel',
};
const PROGRAMME_ACT_2026: LegalSource = {
  citation: 'Programme Act of 30 May 2026, arts. 124 to 131',
  url: 'https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel',
};
const ROYAL_DECREE_2014_PRESENCE: LegalSource = {
  citation: 'Royal decree of 11 February 2014 on the electronic registration of presence',
  url: 'https://www.ejustice.just.fgov.be/eli/besluit/2014/02/11/2014201196/justel',
};
const ROYAL_DECREE_2026_09_16: LegalSource = {
  citation: 'Royal decree of 16 September 2026, art. 8 (in force 1 January 2027)',
  url: 'https://www.ejustice.just.fgov.be/mopdf/2026/09/25_1.pdf#Page37',
};
const ROYAL_DECREE_2024_CLEANING: LegalSource = {
  citation: 'Royal decree of 15 May 2024 on the registration of presence in cleaning',
  url: 'https://www.ejustice.just.fgov.be/eli/besluit/2024/05/15/2024200512/justel',
};
const PROGRAMME_ACT_2022: LegalSource = {
  citation: 'Programme Act of 26 December 2022, arts. 22 to 48 (cleaning)',
  url: 'https://www.ejustice.just.fgov.be/eli/wet/2022/12/26/2022043127/justel',
};

const SOCIAL_SECURITY_ACT_30BIS: LegalSource = {
  citation: 'Act of 27 June 1969, art. 30bis, §§ 1, 7, 9 and 10',
  url: 'https://www.ejustice.just.fgov.be/eli/wet/1969/06/27/1969062710/justel',
};
const ROYAL_DECREE_2007_ART_31: LegalSource = {
  citation: 'Royal decree of 27 December 2007, art. 31, as amended from 1 January 2014',
  url: 'https://www.ejustice.just.fgov.be/eli/besluit/2007/12/27/2007003609/justel',
};

const ATTENDANCE_REGISTER = 'REG-2c4bad74-a7af-4510-89b3-81d0c6065a48';
const DECLARATION_REGISTER = 'REG-8bdcdf61-234c-4ec6-9741-8523cefe7819';
/** The day the attendance rules were last checked against their sources (docs/belgium.md). */
const ATTENDANCE_CHECKED_ON: LocalDate = '2026-11-29';
/**
 * Arrival and departure are registered in law from this day: the Programme Act of 30 May 2026,
 * arts. 124 to 127, amends Welfare Act arts. 31ter, § 2, 6°, and 31sexies, § 1, and its title 6,
 * chapter 1, is in force on 1 January 2027 by the royal decree of 16 September 2026, art. 8, which
 * also ends registration in advance (arts. 2, 5 and 6). The obligations follow this date, not the
 * installation's configured CIaO start, which only says which service Flie sends to (rule check,
 * 6 December 2026). An installation that starts CIaO later leaves the days between unknown: how
 * RSZ takes registrations then is not settled (Fable review, 6 December 2026).
 */
export const CIAO_IN_LAW_FROM: LocalDate = '2027-01-01';
/** The cleaning rule decides from the day its royal decree entered into force (art. 13). */
const CIAO_CLEANING_FROM: LocalDate = CIAO_CLEANING_SINCE;
/** The day version 2 of the declaration of works shipped (ADR 0042); it does not reach back. */
const DECLARATION_V2_FROM: LocalDate = '2026-12-03';
/** The day version 3, which follows the company's counting choice, shipped (ADR 0045). */
const DECLARATION_V3_FROM: LocalDate = '2026-12-06';
/**
 * Art. 31 of the royal decree of 27 December 2007, as amended by the royal decree of 21 December
 * 2013, art. 3, from 1 January 2014: "lager is dan" these amounts is exempt, so the amount itself
 * is not.
 */
const DECLARATION_WITHOUT_SUBCONTRACTOR_EUR = 30_000;
const DECLARATION_ONE_SUBCONTRACTOR_EUR = 5_000;

const unknown = (reason: ComplianceReason): Decision => ({ state: 'unknown', reason });
const notApplicable = (reason: ComplianceReason): Decision => ({ state: 'not-applicable', reason });
const required: Decision = { state: 'required', reason: 'threshold-reached' };

/**
 * Projects the attendance resolver onto one provider's obligation: required where it picks that
 * provider and registration model, not applicable where it picks another or none, unknown where
 * it asks for review. The resolver is asked with the law's start for construction, 1 January 2027,
 * so the duty does not wait for, or run ahead of, the date an installation configured.
 */
function attendance(
  activities: readonly OfficialActivity[],
  provider: OfficialProviderId,
): (facts: SiteFacts) => Decision {
  return (facts) => {
    if (facts.activity === null) return unknown('activity-unknown');
    if (!activities.includes(facts.activity)) return notApplicable('activity-not-covered');
    const decision = resolveProvider({ ...facts, ciaoStartDate: CIAO_IN_LAW_FROM });
    switch (decision.kind) {
      case 'review':
        return unknown(decision.reason);
      case 'none':
        return notApplicable(decision.reason);
      case 'provider':
        // The law registers arrival and departure, but this installation starts CIaO later.
        if (
          decision.provider === 'ciao' &&
          facts.activity !== 'cleaning' &&
          facts.ciaoStartDate !== null &&
          facts.date < facts.ciaoStartDate
        )
          return unknown('ciao-in-law-before-configured-start');
        if (decision.provider === provider) return required;
        return notApplicable(provider === 'ciaw' ? 'from-ciao-start' : 'before-ciao-start');
    }
  };
}

/**
 * The declaration of works for the company on the site's project (ADR 0042). Each step wins
 * over the ones below it; a missing fact stays unknown wherever it could change the result.
 */
function declarationOfWorks(facts: SiteFacts): Decision {
  if (facts.activity === null) return unknown('activity-unknown');
  // Other works in immovable property that the VAT definition covers are not modelled.
  if (facts.activity !== 'construction' && facts.activity !== 'ready-mixed-concrete')
    return unknown('activity-not-modelled');
  // The chain, where it records the company, must agree with the project's recorded role.
  const role = facts.chainRole ?? facts.contractRole;
  if (role === null) return unknown('contract-role-unknown');
  if (
    role === 'client' ||
    (facts.chainRole !== null &&
      facts.contractRole !== null &&
      facts.chainRole !== facts.contractRole)
  )
    return unknown('contract-role-conflict');
  const count = facts.subcontractors;

  if (role === 'subcontractor') {
    // Art. 30bis, § 7: a subcontractor tells its contractor in writing before engaging another.
    if (count === null) return unknown('subcontractors-unknown');
    if (count === 'none') return notApplicable('no-subcontractor');
    return {
      state: 'required',
      reason: 'engaged-subcontractor',
      duty: 'inform-contractor-before-subcontracting',
      timing: null,
    };
  }

  // Main contractor. § 9 allows no exemption with two or more subcontractors.
  if (count === 'several') return { state: 'required', reason: 'several-subcontractors' };
  const value = facts.contractValueExclVatEur;
  if (value === null) return unknown('contract-value-unknown');
  if (value >= DECLARATION_WITHOUT_SUBCONTRACTOR_EUR) return required;
  if (count === null) return unknown('subcontractors-unknown');
  if (count !== 'none' && value >= DECLARATION_ONE_SUBCONTRACTOR_EUR) return required;
  // Below €5,000 one direct subcontractor with its own may count as one or as two (Q-411eada9).
  if (count === 'unclear') return unknown('subcontractor-count-unclear');
  // Below the exemption amount. Act of 27 June 1969 (social-security-act-1969), art. 30bis, § 9,
  // third paragraph, removes the exemption for the works of § 1, 1°, b) that need a prior notice
  // under the Welfare Act, the "other works" than those of a). Every activity this rule reaches
  // (construction, ready-mixed concrete) is a work of a), and the explanatory memorandum
  // (Chamber DOC 53 3053/001, pp. 9-11, not law) reads the paragraph more widely, so the saved
  // texts do not settle whether a recorded prior notice ends the exemption here: unknown, ask the
  // adviser (owner's decision, 8 December 2026, D-470ba215-7ab8-42d4-859a-212bd28412c4, replacing
  // the careful-side reading D-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed; ADR 0042).
  if (facts.priorNotice === null) return unknown('prior-notice-unknown');
  if (facts.priorNotice) return unknown('prior-notice-works');
  // Art. 31 of the royal decree of 27 December 2007 reads the works "die aan hen zijn
  // toevertrouwd", the company's own contract, not the site's total as attendance does.
  return notApplicable('below-declaration-threshold');
}

/**
 * Version 3 of the declaration of works (ADR 0045): as version 2, but one direct subcontractor
 * with subcontractors of its own is decided by the company's choice instead of staying unknown.
 * Counting every level, as art. 30bis, § 1, 4°, defines a subcontractor (the default), it is two
 * or more and the declaration is required. Counting direct subcontractors only, as art. 31 of the
 * royal decree of 27 December 2007 can be read, it is one; where that leaves the works exempt,
 * the reason says the careful reading would require the declaration. With only the project's
 * levels recorded, two levels are at least two subcontractors at every level; one level stays
 * unknown under either reading, as it may hold one subcontractor or several.
 */
function declarationOfWorksByChoice(facts: SiteFacts): Decision {
  const decided = declarationOfWorks(facts);
  if (decided.state !== 'unknown' || decided.reason !== 'subcontractor-count-unclear')
    return decided;
  const everyLevel = (facts.subcontractorCounting ?? 'every-level') === 'every-level';
  if (facts.chainRole === null) {
    // Only the project's levels speak: two or more are two subcontractors at every level.
    return everyLevel && (facts.projectSubcontractingLevels ?? 0) >= 2
      ? { state: 'required', reason: 'subcontractors-every-level' }
      : decided;
  }
  if (everyLevel) return { state: 'required', reason: 'subcontractors-every-level' };
  // Direct subcontractors only: one subcontractor below €5,000, as the version 2 tail decides.
  const asOne = declarationOfWorks({ ...facts, subcontractors: 'one' });
  return asOne.state === 'not-applicable' && asOne.reason === 'below-declaration-threshold'
    ? notApplicable('below-threshold-direct-only')
    : asOne;
}

/** The rules of this slice. Each obligation keeps every version, oldest first. */
export const RULES: readonly RuleVersion[] = [
  {
    obligation: 'attendance-ciaw',
    version: 1,
    jurisdiction: 'federal',
    instruments: [WELFARE_ACT, ROYAL_DECREE_2014_PRESENCE],
    register: ATTENDANCE_REGISTER,
    validFrom: ATTENDANCE_CHECKED_ON,
    validUntil: null,
    validated: true,
    // Act of 8 December 2013 (presence-registration-act-2013-12-08), art. 10, inserting art.
    // 31quinquies, third paragraph, in the Welfare Act, until 31 December 2026: each contractor
    // makes sure every person entering the site on its instruction is registered before entering.
    // Each person's own duty to register presence immediately and daily (art. 31sexies, § 1;
    // not where registration is made elsewhere than on the site, § 3) is not a duty Flie asks of
    // a worker: the office registers in Checkinatwork, and the office pages say so.
    duties: { company: 'register-ciaw-before-work' },
    timing: { company: 'before-work-each-day' },
    decide: attendance(['construction', 'ready-mixed-concrete'], 'ciaw'),
  },
  {
    obligation: 'attendance-ciao-construction',
    version: 1,
    jurisdiction: 'federal',
    instruments: [WELFARE_ACT, PROGRAMME_ACT_2026, ROYAL_DECREE_2026_09_16],
    register: ATTENDANCE_REGISTER,
    validFrom: ATTENDANCE_CHECKED_ON,
    validUntil: null,
    validated: true,
    duties: {
      company: 'provide-registration-means',
      'person-on-site': 'register-arrival-departure',
    },
    timing: { 'person-on-site': 'in-real-time' },
    decide: attendance(['construction', 'ready-mixed-concrete'], 'ciao'),
  },
  {
    obligation: 'attendance-ciao-cleaning',
    version: 1,
    jurisdiction: 'federal',
    // Programme Act 2022, art. 47: the Welfare Act's section on registration does not apply here.
    instruments: [PROGRAMME_ACT_2022, ROYAL_DECREE_2024_CLEANING],
    register: ATTENDANCE_REGISTER,
    validFrom: CIAO_CLEANING_FROM,
    validUntil: null,
    validated: true,
    duties: {
      company: 'provide-registration-means',
      'person-on-site': 'register-start-end-breaks',
    },
    timing: { 'person-on-site': 'in-real-time' },
    decide: attendance(['cleaning'], 'ciao'),
  },
  {
    // Version 1 was checked before the instrument and its date were recorded: unknown only.
    obligation: 'declaration-of-works',
    version: 1,
    jurisdiction: 'federal',
    instruments: [],
    register: DECLARATION_REGISTER,
    validFrom: ATTENDANCE_CHECKED_ON,
    validUntil: DECLARATION_V2_FROM,
    validated: false,
    duties: { company: 'ask-adviser' },
    decide: () => unknown('rule-not-validated'),
  },
  {
    // ADR 0042: art. 30bis, §§ 1, 7, 9 and 10, of the Act of 27 June 1969 and art. 31 of the
    // royal decree of 27 December 2007 as amended from 1 January 2014.
    obligation: 'declaration-of-works',
    version: 2,
    jurisdiction: 'federal',
    instruments: [SOCIAL_SECURITY_ACT_30BIS, ROYAL_DECREE_2007_ART_31],
    register: DECLARATION_REGISTER,
    validFrom: DECLARATION_V2_FROM,
    validUntil: DECLARATION_V3_FROM,
    validated: true,
    duties: { company: 'declare-works-before-start' },
    timing: { company: 'before-works-start' },
    decide: declarationOfWorks,
  },
  {
    // ADR 0045: version 2, with the company's choice for counting subcontractors.
    obligation: 'declaration-of-works',
    version: 3,
    jurisdiction: 'federal',
    instruments: [SOCIAL_SECURITY_ACT_30BIS, ROYAL_DECREE_2007_ART_31],
    register: DECLARATION_REGISTER,
    validFrom: DECLARATION_V3_FROM,
    validUntil: null,
    validated: true,
    duties: { company: 'declare-works-before-start' },
    timing: { company: 'before-works-start' },
    decide: declarationOfWorksByChoice,
  },
];

export const OBLIGATIONS: readonly ObligationId[] = [
  ...new Set(RULES.map((rule) => rule.obligation)),
];

/** The version of an obligation that decides a day, if any. */
export function versionOn(
  rules: readonly RuleVersion[],
  obligation: ObligationId,
  date: LocalDate,
): RuleVersion | null {
  return (
    rules.find(
      (rule) =>
        rule.obligation === obligation &&
        rule.validFrom <= date &&
        (rule.validUntil === null || date < rule.validUntil),
    ) ?? null
  );
}

/** What a person does next about an unknown, so it can become known. */
function nextForUnknown(reason: ComplianceReason): NextAction {
  if (reason === 'activity-unknown' || reason === 'declaration-unknown')
    return 'record-declaration';
  if (reason === 'start-date-unknown') return 'configure-ciao-start';
  if (reason === 'region-unknown') return 'record-region';
  if (
    reason === 'contract-role-unknown' ||
    reason === 'contract-role-conflict' ||
    reason === 'contract-value-unknown' ||
    reason === 'subcontractors-unknown' ||
    reason === 'prior-notice-unknown'
  )
    return 'record-contract-and-chain';
  // A modelling gap, an unvalidated rule or period: only a person with legal advice settles it.
  return 'ask-adviser';
}

/** Evaluates one obligation for one site, day and party. Never returns a guess. */
export function evaluate(
  rules: readonly RuleVersion[],
  obligation: ObligationId,
  facts: SiteFacts,
  party: Party,
): Evaluation {
  const rule = versionOn(rules, obligation, facts.date);
  const result = (
    ruleVersion: number | null,
    decision: Decision,
    nextAction: NextAction | null,
  ): Evaluation => ({
    obligation,
    ruleVersion,
    party,
    state: decision.state,
    reason: decision.reason,
    nextAction,
  });

  if (rule === null) {
    const versions = rules.filter((candidate) => candidate.obligation === obligation);
    // After a version that ended without a successor the rule is no longer in force; before the
    // first validated day nothing is known.
    const ended = versions.some(
      (candidate) => candidate.validUntil !== null && candidate.validUntil <= facts.date,
    );
    return ended && !versions.some((candidate) => candidate.validFrom > facts.date)
      ? result(null, notApplicable('not-in-force'), null)
      : result(null, unknown('period-not-validated'), 'ask-adviser');
  }
  if (!rule.validated) return result(rule.version, unknown('rule-not-validated'), 'ask-adviser');
  // A validated version that gives the party no duty gives it none whatever the facts, so a
  // person is not told that CIAW, a company's duty, is unknown where a declaration is missing.
  const duty = rule.duties[party];
  if (duty === undefined) return result(rule.version, notApplicable('no-duty-for-party'), null);
  if (rule.jurisdiction !== 'federal') {
    if (facts.region === null)
      return result(rule.version, unknown('region-unknown'), 'record-region');
    if (facts.region !== rule.jurisdiction)
      return result(rule.version, notApplicable('other-region'), null);
  }
  const decision = rule.decide(facts);
  if (decision.state === 'unknown')
    return result(rule.version, decision, nextForUnknown(decision.reason));
  if (decision.state === 'not-applicable') return result(rule.version, decision, null);
  // A decision may name the party's duty itself, as for a subcontractor's (ADR 0042).
  const own = decision.duty !== undefined;
  const timing = own ? (decision.timing ?? undefined) : rule.timing?.[party];
  const required = result(rule.version, decision, decision.duty ?? duty);
  return timing === undefined ? required : { ...required, timing };
}

/** Every obligation for one site, day and party, in catalogue order. */
export function evaluateAll(
  rules: readonly RuleVersion[],
  facts: SiteFacts,
  party: Party,
): Evaluation[] {
  const obligations = [...new Set(rules.map((rule) => rule.obligation))];
  return obligations.map((obligation) => evaluate(rules, obligation, facts, party));
}

/**
 * Kept evaluations (BC1, ADR 0025 amendment): what a person recorded about an obligation the
 * evaluation required. Flie never sets these itself and none of them states what an authority
 * decided: each one says who recorded it, when, and with what reference.
 */
export type EvidenceStatus = 'pending' | 'confirmed' | 'remarks' | 'refused';

const STATUS_NEXT: Readonly<Record<EvidenceStatus, readonly EvidenceStatus[]>> = {
  pending: ['confirmed', 'remarks', 'refused'],
  // Remarks are answered: the matter is then confirmed or refused.
  remarks: ['confirmed', 'refused'],
  confirmed: [],
  refused: [],
};

export function statusAllowed(from: EvidenceStatus, to: EvidenceStatus): boolean {
  return STATUS_NEXT[from].includes(to);
}

export const EVIDENCE_STATUSES: readonly EvidenceStatus[] = [
  'pending',
  'confirmed',
  'remarks',
  'refused',
];

/** A receipt or case number as a person copies it: 1 to 64 printable characters, one line. */
const REFERENCE = /^[\p{L}\p{N}][\p{L}\p{N} ./:#_-]{0,63}$/u;

/** The trimmed reference, null when none was given; not valid when it breaks the pattern. */
export function readReference(
  raw: unknown,
): { readonly valid: true; readonly reference: string | null } | { readonly valid: false } {
  if (raw === undefined || raw === null) return { valid: true, reference: null };
  if (typeof raw !== 'string') return { valid: false };
  const trimmed = raw.trim();
  if (trimmed === '') return { valid: true, reference: null };
  return REFERENCE.test(trimmed) ? { valid: true, reference: trimmed } : { valid: false };
}

/**
 * The facts a kept evaluation read; compared with today's to tell whether it is stale. The
 * site and project facts of the second amendment are absent from a record kept before they
 * were read (migration 0031); an absent fact was not part of that evaluation and is not
 * compared, so such a record goes stale only when its own facts or result change.
 */
export interface EvaluationInputs {
  readonly declarationId: string | null;
  readonly declarationVersion: number | null;
  readonly activity: OfficialActivity | null;
  readonly amountExclVatCents: number | null;
  readonly subcontractingLevels: number | null;
  readonly ciaoStartDate: LocalDate | null;
  readonly region?: Region | null;
  readonly projectId?: string | null;
  readonly contractValueExclVatCents?: number | null;
  readonly contractRole?: ContractRole | null;
  readonly projectSubcontractingLevels?: number | null;
  /** Read from the project's chain or levels since ADR 0042; absent from older records. */
  readonly subcontractors?: Subcontractors | null;
  readonly priorNotice?: boolean | null;
  readonly chainRole?: ContractRole | 'client' | null;
  /** The company's counting choice since ADR 0045; absent from older records. */
  readonly subcontractorCounting?: SubcontractorCounting;
}

/** The facts compared for staleness, in the order a person would read them. */
const COMPARED: readonly (keyof EvaluationInputs)[] = [
  'declarationId',
  'declarationVersion',
  'activity',
  'amountExclVatCents',
  'subcontractingLevels',
  'ciaoStartDate',
  'region',
  'projectId',
  'contractValueExclVatCents',
  'contractRole',
  'projectSubcontractingLevels',
  'subcontractors',
  'priorNotice',
  'chainRole',
  'subcontractorCounting',
];

/** The facts that differ between a kept evaluation and today's; absent kept facts are skipped. */
export function changedFacts(
  kept: EvaluationInputs,
  current: EvaluationInputs,
): (keyof EvaluationInputs)[] {
  return COMPARED.filter((key) => kept[key] !== undefined && kept[key] !== current[key]);
}

/**
 * True when evaluating the same day again would not give what was kept: the stored facts
 * changed, or another rule version or result decides it now. A stale record is never changed;
 * it is shown as stale so a person can keep a new one.
 */
export function isStale(
  kept: { readonly inputs: EvaluationInputs; readonly evaluation: Evaluation },
  current: { readonly inputs: EvaluationInputs; readonly evaluation: Evaluation },
): boolean {
  const e = kept.evaluation;
  const f = current.evaluation;
  return (
    changedFacts(kept.inputs, current.inputs).length > 0 ||
    e.ruleVersion !== f.ruleVersion ||
    e.state !== f.state ||
    e.reason !== f.reason ||
    e.nextAction !== f.nextAction
  );
}

/**
 * Choices each company makes for itself (ADR 0025, third amendment). Both are off until an
 * administrator turns them on: supervisors then see no project contract value, and a person's
 * data export lists no kept evaluations.
 */
export interface CompliancePolicy {
  /** Whether supervisors see the contract value among the facts their sites were evaluated with. */
  readonly supervisorsSeeContractValue: boolean;
  /** Whether a person's data export lists the kept evaluations they kept or recorded a status on. */
  readonly exportIncludesEvidence: boolean;
  /** 0 while the company has not saved a choice. */
  readonly version: number;
}

export const DEFAULT_COMPLIANCE_POLICY: CompliancePolicy = {
  supervisorsSeeContractValue: false,
  exportIncludesEvidence: false,
  version: 0,
};

/** The inputs without the contract value, for a reader the company does not show it to. */
export function withoutContractValue(inputs: EvaluationInputs): EvaluationInputs {
  const rest: { -readonly [K in keyof EvaluationInputs]: EvaluationInputs[K] } = { ...inputs };
  delete rest.contractValueExclVatCents;
  return rest;
}
