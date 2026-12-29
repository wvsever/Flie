/**
 * Files attached to a record (ADRs 0188 and 0189): photos with an event on public works (BC43),
 * the photo of a signed fire permission (BC61) and a project's documents (BC40, BC62). Pure
 * functions, no I/O.
 */
import { ENERGY_PARTS, type EnergyPart } from './energy-evidence';
import { isPdf } from './hazardous-products';
import { isPhotoType, PHOTO_MAX_BYTES, sniffPhotoType, type PhotoType } from './photos';
import {
  oneOf,
  reading,
  refuse,
  required,
  text,
  uuid,
  type Body,
  type Read,
} from './record-fields';

/**
 * What a document is: of a product, of the work as built, how to maintain it, the safety
 * coordinator's post-intervention file (ADR 0198), or another one.
 */
export const DOCUMENT_KINDS = [
  'product',
  'as-built',
  'manual',
  'post-intervention',
  'other',
] as const;
export type DocumentKind = (typeof DOCUMENT_KINDS)[number];
export type FileType = PhotoType | 'application/pdf';

export const DOCUMENT_TITLE_MAX = 120;
/** 5 MiB, as for a permit or a safety data sheet. */
export const DOCUMENT_MAX_BYTES = 5 * 1024 * 1024;
export const DOCUMENTS_PER_PROJECT = 100;
export const PHOTOS_PER_EVENT = 10;
/** The files of one company paper (BC67): a certificate and what came with it. */
export const FILES_PER_RECORD = 5;
/** A signed paper has a few pages. */
export const PHOTOS_PER_PERMISSION = 4;
/** How long the photo of a signed paper stays while the company set no period for ended records. */
export const SIGNED_COPY_YEARS = 5;

/** Who on the project's sites may open a document, beside the administrators (ADR 0188). */
export const SITE_ACCESS = ['supervisors', 'crew'] as const;
export type SiteAccess = (typeof SITE_ACCESS)[number];

export interface DocumentFields {
  readonly kind: DocumentKind;
  readonly title: string;
  /** The part of the energy evidence it shows; only for a product. */
  readonly part: EnergyPart | null;
  /** The document of the same project that this one replaces, such as an older drawing. */
  readonly replacesId: string | null;
}

export function readDocument(body: Body): Read<DocumentFields & { readonly id: string }> {
  return reading(() => {
    const id = required('id', uuid(body, 'id'));
    const kind = required('kind', oneOf(body, 'kind', DOCUMENT_KINDS));
    const title = required('title', text(body, 'title', DOCUMENT_TITLE_MAX));
    const part = oneOf(body, 'part', ENERGY_PARTS);
    const replacesId = uuid(body, 'replacesId');
    if (part !== null && kind !== 'product') return refuse('part', 'not-allowed');
    return replacesId === id
      ? refuse('replacesId', 'not-allowed')
      : { id, kind, title, part, replacesId };
  });
}

/**
 * The new access of a document; null closes it to the sites again. The one site it is for: null for
 * every site of the project, undefined to leave that as it is.
 */
export function readSiteAccess(body: Body): Read<{
  readonly siteAccess: SiteAccess | null;
  readonly onlyWorksiteId: string | null | undefined;
}> {
  return reading(() =>
    body['siteAccess'] === undefined
      ? refuse('siteAccess', 'required')
      : {
          siteAccess: oneOf(body, 'siteAccess', SITE_ACCESS),
          onlyWorksiteId:
            body['onlyWorksiteId'] === undefined ? undefined : uuid(body, 'onlyWorksiteId'),
        },
  );
}

/** What the bytes are, whatever was declared; null for anything Flie does not keep. */
export const sniffFileType = (bytes: Uint8Array): FileType | null =>
  isPdf(bytes) ? 'application/pdf' : sniffPhotoType(bytes);

/** A photo's type from its bytes, or why it is refused (the rules of ADR 0010). */
export function readPhoto(bytes: Uint8Array, declared: string | null): Read<PhotoType> {
  if (bytes.byteLength === 0 || bytes.byteLength > PHOTO_MAX_BYTES)
    return { ok: false, field: 'body', reason: 'size' };
  const type = sniffPhotoType(bytes);
  return type === null || !isPhotoType(declared) || declared !== type
    ? { ok: false, field: 'contentType', reason: 'type' }
    : { ok: true, fields: type };
}

const EXTENSIONS: Readonly<Record<FileType, string>> = {
  'application/pdf': 'pdf',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};
/** A name for the download that holds only plain letters, digits and dashes. */
export function downloadName(title: string, type: FileType): string {
  const plain = title
    .normalize('NFD')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${plain === '' ? 'document' : plain}.${EXTENSIONS[type]}`;
}
