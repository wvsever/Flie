import { Injectable, inject } from '@angular/core';
import { AccountCache } from './account-cache';

/** What the phone keeps of the safety data sheets together; the rest stays on the server. */
export const SHEET_FILES_MAX_BYTES = 25 * 1024 * 1024;
/** Each kind of file has its own names and its own 25 MB. */
export type KeptKind = 'sheet:' | 'site-document:';

/** A sheet with a PDF, as the server lists it. */
export interface SheetToKeep {
  readonly id: string;
  readonly fileStoredAt?: string | null;
}
interface KeptFile {
  readonly storedAt: string;
  readonly blob: Blob;
}
type Connection = Navigator & { readonly connection?: { readonly saveData?: boolean } };

/**
 * The PDFs of the safety data sheets of today's sites (BC49, ADR 0175) and the documents opened to
 * them (BC40, ADR 0188), kept on the phone so that they open without a signal. A file is fetched again when the office stored a newer one, and goes
 * once its product is no longer listed. Nothing is fetched while the person saves data.
 */
@Injectable({ providedIn: 'root' })
export class SheetFiles {
  private readonly cache = inject(AccountCache);

  /** The kept file, as bytes to save: a kept PDF is never shown as a page of Flie itself. */
  async read(sheet: SheetToKeep, kind: KeptKind = 'sheet:'): Promise<Blob | null> {
    const kept = await this.cache.get<KeptFile>(kind + sheet.id);
    return kept === undefined || kept.storedAt !== sheet.fileStoredAt ? null : kept.blob;
  }

  /** Makes the kept files match the list just read; `url` gives where a file is. */
  async keep<T extends SheetToKeep>(
    sheets: readonly T[],
    url: (sheet: T) => string,
    kind: KeptKind = 'sheet:',
  ): Promise<void> {
    const wanted = new Map(sheets.map((sheet) => [sheet.id, sheet]));
    let bytes = 0;
    const missing = new Map(wanted);
    for (const name of await this.cache.names(kind)) {
      const id = name.slice(kind.length);
      const sheet = wanted.get(id);
      const blob = sheet === undefined ? null : await this.read(sheet, kind);
      if (sheet === undefined) await this.cache.drop(name);
      if (blob === null) continue;
      bytes += blob.size;
      missing.delete(id);
    }
    if ((navigator as Connection).connection?.saveData === true) return;
    for (const sheet of missing.values()) {
      if (typeof sheet.fileStoredAt !== 'string') continue;
      try {
        const response = await fetch(url(sheet), { credentials: 'same-origin' });
        if (!response.ok) continue;
        const blob = new Blob([await response.arrayBuffer()], { type: 'application/octet-stream' });
        if (bytes + blob.size > SHEET_FILES_MAX_BYTES) continue;
        bytes += blob.size;
        await this.cache.put(kind + sheet.id, { storedAt: sheet.fileStoredAt, blob });
      } catch {
        // The signal went: the rest follows the next time the list is read.
        return;
      }
    }
  }
}

/** Addresses of kept files that only the page that made them can open. */
export class FileAddresses {
  private urls: string[] = [];

  /** Replaces the earlier addresses by those of these files, by the same names. */
  of(blobs: ReadonlyMap<string, Blob>): ReadonlyMap<string, string> {
    this.release();
    const addresses = new Map([...blobs].map(([id, blob]) => [id, URL.createObjectURL(blob)]));
    this.urls = [...addresses.values()];
    return addresses;
  }

  release(): void {
    for (const url of this.urls) URL.revokeObjectURL(url);
    this.urls = [];
  }
}
