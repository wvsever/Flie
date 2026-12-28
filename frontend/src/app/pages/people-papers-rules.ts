/**
 * Papers beside an engagement (ADR 0202) and people at a company (ADR 0203), as the dossier shows
 * them: what each form asks and what is worth a note. Everything here is advice from what the office
 * typed. Flie declares nothing, asks no government service and blocks nobody.
 *
 * - Dimona: the start is declared "uiterlijk op het tijdstip waarop de werknemer zijn prestaties
 *   aanvat" (royal decree of 5 November 2002, art. 8; legal-sources/dimona-royal-decree-2002-recopy-2026-12).
 * - Working partners and helpers: registered in the KBO before the activity starts, its end "ten
 *   laatste binnen vijftien dagen volgend op de datum van dit einde" (royal decree no. 38, arts.
 *   23bis/1 and 23bis/2; legal-sources/royal-decree-38-1967).
 * - The liaison person of a posting employer is named before the work starts (Act of 5 March 2002,
 *   art. 7/2, § 1; legal-sources/posting-act-2002).
 */
import { shiftDays } from '../shared/today';
import type { Stored } from './people-register-page';

export interface DimonaReference {
  readonly workerId: string;
  readonly engagementId: string;
  readonly reference: string;
  readonly declaredOn: string | null;
}
export interface PermitRenewal {
  readonly workerId: string;
  readonly engagementId: string;
  readonly askedOn: string;
  readonly temporaryUntil: string | null;
}
export const FITNESS_OUTCOMES = ['fit', 'adapted', 'not-fit'] as const;
/** The outcome of a health assessment (ADR 0210): health data, so nothing but these fields. */
export interface FitnessDecision {
  readonly workerId: string;
  readonly engagementId: string;
  readonly outcome: (typeof FITNESS_OUTCOMES)[number];
  readonly decidedOn: string;
  readonly nextOn: string | null;
}
export interface WorkingPartner {
  readonly employerId: string;
  readonly name: string;
  readonly role: 'partner' | 'helper';
  readonly startsOn: string | null;
  readonly endsOn: string | null;
  readonly registeredOn: string | null;
}
export interface CompanyContact {
  readonly employerId: string;
  readonly name: string;
  readonly task: string | null;
  readonly phone: string | null;
  readonly email: string | null;
  readonly forPosting: boolean;
}

/** The registers of the dossier page; a register the company keeps switched off is null. */
export interface PeoplePapers {
  readonly dimona: readonly Stored<DimonaReference>[] | null;
  readonly renewals: readonly Stored<PermitRenewal>[] | null;
  readonly fitness: readonly Stored<FitnessDecision>[] | null;
  readonly partners: readonly Stored<WorkingPartner>[] | null;
  readonly contacts: readonly Stored<CompanyContact>[] | null;
}
export const NO_PAPERS: PeoplePapers = {
  dimona: null,
  renewals: null,
  fitness: null,
  partners: null,
  contacts: null,
};
/** Per register its setting and its path. */
export const PAPER_REGISTERS = [
  { list: 'dimona', choice: 'dimonaReferences', path: '/dimona-references' },
  { list: 'renewals', choice: 'permitRenewals', path: '/permit-renewals' },
  { list: 'fitness', choice: 'fitnessDecisions', path: '/fitness-decisions' },
  { list: 'partners', choice: 'workingPartners', path: '/working-partners' },
  { list: 'contacts', choice: 'companyContacts', path: '/company-contacts' },
] as const satisfies readonly {
  readonly list: keyof PeoplePapers;
  readonly choice: string;
  readonly path: string;
}[];

/** One input of a register's form. */
export interface PaperField {
  readonly name: string;
  readonly kind: 'text' | 'date' | 'check' | 'role' | 'outcome';
  readonly required?: true;
  readonly max?: number;
  /** For a day that cannot lie ahead. */
  readonly past?: true;
  readonly hint?: 'temporaryUntil' | 'registeredOn' | 'outcome' | 'nextOn';
}
export const DIMONA_FIELDS = [
  { name: 'reference', kind: 'text', required: true, max: 40 },
  { name: 'declaredOn', kind: 'date', past: true },
] as const satisfies readonly PaperField[];
export const RENEWAL_FIELDS = [
  { name: 'askedOn', kind: 'date', required: true, past: true },
  { name: 'temporaryUntil', kind: 'date', hint: 'temporaryUntil' },
] as const satisfies readonly PaperField[];
export const FITNESS_FIELDS = [
  { name: 'outcome', kind: 'outcome', required: true, hint: 'outcome' },
  { name: 'decidedOn', kind: 'date', required: true, past: true },
  { name: 'nextOn', kind: 'date', hint: 'nextOn' },
] as const satisfies readonly PaperField[];
export const PARTNER_FIELDS = [
  { name: 'name', kind: 'text', required: true, max: 80 },
  { name: 'role', kind: 'role' },
  { name: 'startsOn', kind: 'date' },
  { name: 'registeredOn', kind: 'date', past: true, hint: 'registeredOn' },
  { name: 'endsOn', kind: 'date' },
] as const satisfies readonly PaperField[];
export const CONTACT_FIELDS = [
  { name: 'name', kind: 'text', required: true, max: 80 },
  { name: 'task', kind: 'text', max: 60 },
  { name: 'phone', kind: 'text', max: 30 },
  { name: 'email', kind: 'text', max: 254 },
  { name: 'forPosting', kind: 'check' },
] as const satisfies readonly PaperField[];
export type PaperFieldName =
  | (typeof DIMONA_FIELDS)[number]['name']
  | (typeof RENEWAL_FIELDS)[number]['name']
  | (typeof FITNESS_FIELDS)[number]['name']
  | (typeof PARTNER_FIELDS)[number]['name']
  | (typeof CONTACT_FIELDS)[number]['name'];

/** Whether the declaration was made after the first day of the engagement. */
export const declaredLate = (record: DimonaReference, startsOn: string): boolean =>
  record.declaredOn !== null && record.declaredOn > startsOn;

export type FitnessNote = 'left' | 'passed' | 'adapted' | 'not-fit';

/** What to look at beside a decision; a record of somebody who left comes first, to remove it. */
export function fitnessNote(
  record: FitnessDecision,
  endsOn: string | null,
  today: string,
): FitnessNote | null {
  if (endsOn !== null && endsOn < today) return 'left';
  if (record.nextOn !== null && record.nextOn < today) return 'passed';
  return record.outcome === 'fit' ? null : record.outcome;
}

export type PartnerNote = 'not-registered' | 'registered-late' | 'report-end';

/** What to look at for a working partner or helper; `by` is the last day to report the end. */
export function partnerNote(
  partner: WorkingPartner,
  today: string,
): { readonly note: PartnerNote; readonly by?: string } | null {
  if (partner.registeredOn === null) return { note: 'not-registered' };
  // On the day itself Flie does not know which came first.
  if (partner.startsOn !== null && partner.registeredOn > partner.startsOn)
    return { note: 'registered-late' };
  if (partner.endsOn === null) return null;
  const by = shiftDays(partner.endsOn, 15);
  return partner.endsOn <= today && today <= by ? { note: 'report-end', by } : null;
}

/** Whether to ask who the liaison person is: somebody is posted and nobody is marked as one. */
export const asksLiaison = (
  contacts: readonly CompanyContact[],
  workers: readonly { readonly postingStatus: string }[],
): boolean =>
  workers.some((engagement) => engagement.postingStatus === 'posted') &&
  !contacts.some((contact) => contact.forPosting);
