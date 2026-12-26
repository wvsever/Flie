/**
 * What Flie reads from RSZ's Catena (BC33, ADR 0043, first step). Only the facts an administrator
 * compares with the chain typed in Flie: no contact persons, coordinators or addresses of people.
 */
import type { LocalDate } from '../domain/dates';
import type { RszAnswer, RszFailure, RszMode } from './rsz-ports';

export type CatenaMode = RszMode;

export interface CatenaCompany {
  /** As Catena gives it; null when it gives none. */
  readonly name: string | null;
  /** The Belgian company number, or null for a foreign company or a person. */
  readonly companyNumber: string | null;
  /** A foreign company's VAT number or other identifier, as given. */
  readonly foreignNumber: string | null;
}

export interface CatenaDeclaration {
  /** 13 digits and capitals. */
  readonly reference: string;
  /** RSZ's own codes: the published contract names no closed list. */
  readonly status: string | null;
  readonly sector: string | null;
  /** For works with an end, or without one; null when Catena does not say. */
  readonly purpose: 'specific' | 'continuous' | null;
  /** The main place of work on one line. */
  readonly place: string | null;
  readonly client: CatenaCompany | null;
  readonly startsOn: LocalDate | null;
  readonly endsOn: LocalDate | null;
}

export interface CatenaContract {
  /** The declaration's reference, `/` and an index. */
  readonly reference: string;
  readonly status: string | null;
  readonly contractor: CatenaCompany | null;
  readonly startsOn: LocalDate | null;
  readonly endsOn: LocalDate | null;
  /** Euro cents. The contract does not say whether VAT is included. */
  readonly amountCents: number | null;
}

export interface CatenaRelationship {
  readonly id: string;
  /** Null for the contractor of the contract itself. */
  readonly parentId: string | null;
  readonly contractReference: string | null;
  readonly company: CatenaCompany | null;
  readonly startsOn: LocalDate | null;
  readonly endsOn: LocalDate | null;
}

export interface CatenaPage<T> {
  readonly items: readonly T[];
  /** How many there are in all, which can be more than were read; null when not said. */
  readonly total: number | null;
}

export type CatenaFailure = RszFailure;
export type CatenaAnswer<T> = RszAnswer<T>;

export interface CatenaChain {
  readonly declaration: CatenaDeclaration;
  readonly contracts: CatenaPage<CatenaContract>;
  readonly relationships: CatenaPage<CatenaRelationship>;
}

/** One entry of a list of codes in Catena's reference data. */
export interface CatenaCode {
  readonly code: string;
  readonly labels: Readonly<Record<'nl' | 'fr' | 'de' | 'en', string | null>>;
}

export interface CatenaCodes {
  readonly activities: readonly CatenaCode[];
  readonly risks: readonly CatenaCode[];
}

/** Where a subcontractor stands: under one contract, hired by one company in its chain. */
export interface CatenaHiring {
  readonly contractReference: string;
  readonly parentId: string;
  /** The subcontractor's Belgian company number. */
  readonly companyNumber: string;
}

/** What Flie declares of a subcontractor. Everything in it was recorded or chosen by a person. */
export interface SubcontractorFacts extends CatenaHiring {
  readonly startsOn: LocalDate;
  readonly endsOn: LocalDate | null;
  readonly activities: readonly string[];
  readonly risks: readonly string[];
}

export type DeclareAnswer =
  | { readonly kind: 'declared'; readonly relationshipId: string }
  /** Nothing was declared: RSZ refused it, or there was no access and nothing was sent. */
  | { readonly kind: 'refused'; readonly code: string }
  /** It may or may not have been declared. Never send it again without looking first. */
  | {
      readonly kind: 'unknown';
      readonly note: 'timeout' | 'transport-error' | 'server-error' | 'unreadable';
    };

/** Declares subcontractors in Catena, and reads what must be known before and after (ADR 0187). */
export interface CatenaDeclarer {
  codes(): Promise<CatenaAnswer<CatenaCodes>>;
  /** Null when Catena does not show it; so for the next two. */
  declaration(reference: string): Promise<CatenaAnswer<CatenaDeclaration | null>>;
  contract(reference: string): Promise<CatenaAnswer<CatenaContract | null>>;
  relationship(id: string): Promise<CatenaAnswer<CatenaRelationship | null>>;
  /** The lines Catena already has for this company, hired by this one under this contract. */
  hired(hiring: CatenaHiring): Promise<CatenaAnswer<readonly CatenaRelationship[]>>;
  /** Sends one request, once. */
  declare(facts: SubcontractorFacts): Promise<DeclareAnswer>;
}

/** Reads only: every operation here is a search, which creates and changes nothing. */
export interface CatenaReader {
  readonly mode: CatenaMode;
  /** The first declarations in which the company takes part, in any role. */
  declarationsOf(companyNumber: string): Promise<CatenaAnswer<CatenaPage<CatenaDeclaration>>>;
  /** One declaration with its contracts and relationships; null when Catena does not show it. */
  chainOf(reference: string): Promise<CatenaAnswer<CatenaChain | null>>;
}
