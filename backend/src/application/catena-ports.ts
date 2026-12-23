/**
 * What Flie reads from RSZ's Catena (BC33, ADR 0043, first step). Only the facts an administrator
 * compares with the chain typed in Flie: no contact persons, coordinators or addresses of people.
 */
import type { LocalDate } from '../domain/dates';

export type CatenaMode = 'mock' | 'simulation' | 'production';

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

/** Why nothing could be read. `code` is the last part of RSZ's problem type, never its text. */
export type CatenaFailure =
  | { readonly kind: 'refused'; readonly code: string }
  | {
      readonly kind: 'unavailable';
      readonly note: 'no-token' | 'timeout' | 'transport-error' | 'server-error';
    }
  | { readonly kind: 'unreadable' };

export type CatenaAnswer<T> = { readonly kind: 'read'; readonly value: T } | CatenaFailure;

export interface CatenaChain {
  readonly declaration: CatenaDeclaration;
  readonly contracts: CatenaPage<CatenaContract>;
  readonly relationships: CatenaPage<CatenaRelationship>;
}

/** Reads only: every operation here is a search, which creates and changes nothing. */
export interface CatenaReader {
  readonly mode: CatenaMode;
  /** The first declarations in which the company takes part, in any role. */
  declarationsOf(companyNumber: string): Promise<CatenaAnswer<CatenaPage<CatenaDeclaration>>>;
  /** One declaration with its contracts and relationships; null when Catena does not show it. */
  chainOf(reference: string): Promise<CatenaAnswer<CatenaChain | null>>;
}
