/** A project's documents as the server gives them (BC40, BC62, ADR 0188). */
import type { EnergyPart } from './energy-rules';

export const DOCUMENT_KINDS = [
  'product',
  'as-built',
  'manual',
  'post-intervention',
  'other',
] as const;
export type DocumentKind = (typeof DOCUMENT_KINDS)[number];
export const DOCUMENT_TITLE_MAX = 120;
/** 5 MiB; the server decides. */

/** Who on the project's sites may open a document, beside the administrators. */
export const SITE_ACCESS = ['supervisors', 'crew'] as const;
export type SiteAccess = (typeof SITE_ACCESS)[number];

/** A document as someone on the site reads it. */
export interface SiteDocument {
  readonly id: string;
  readonly kind: DocumentKind;
  readonly title: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly addedAt: string;
  readonly worksiteId: string;
  readonly worksiteLabel: string;
  /** Whether it replaced an older version. */
  readonly newVersion?: boolean;
}

export interface ProjectDocument {
  readonly id: string;
  readonly kind: DocumentKind;
  readonly title: string;
  /** The part of the energy evidence a product document shows. */
  readonly part: EnergyPart | null;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly addedAt: string;
  readonly siteAccess?: SiteAccess | null;
  /** The site it is for; null: every site of the project. */
  readonly onlyWorksiteId?: string | null;
  /** The further sites it is for beside that one. */
  readonly alsoWorksiteIds?: readonly string[];
  readonly replacesId?: string | null;
  /** Whether a newer document replaces it: the site and the handover file leave it out. */
  readonly replaced?: boolean;
}
export interface ProjectDocuments {
  readonly documents: readonly ProjectDocument[];
  /** Whether the installation has the key files are sealed with. */
  readonly ready: boolean;
}

/** The kinds a dossier names as not recorded while there is none (ADR 0188). */
export const EXPECTED_KINDS = ['product', 'as-built'] as const satisfies readonly DocumentKind[];
/**
 * The safety coordinator's post-intervention file: somebody else draws it up and hands it over, so
 * without one the dossier says "not received" (BC40, ADR 0198).
 */
export const RECEIVED_KIND = 'post-intervention' satisfies DocumentKind;
/** A line of the dossier about a stored document has its id as the key. */
export const isDocumentId = (key: string): boolean => /^[0-9a-f]{8}-/.test(key);
