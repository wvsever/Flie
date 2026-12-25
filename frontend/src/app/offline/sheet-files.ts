import { Injectable, inject } from '@angular/core';
import { AccountCache } from './account-cache';

/** What the phone keeps of the safety data sheets together; the rest stays on the server. */
export const SHEET_FILES_MAX_BYTES = 25 * 1024 * 1024;
const PREFIX = 'sheet:';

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
 * The PDFs of the safety data sheets of today's sites, kept on the phone so that they open without
 * a signal (BC49, ADR 0175). A file is fetched again when the office stored a newer one, and goes
 * once its product is no longer listed. Nothing is fetched while the person saves data.
 */
@Injectable({ providedIn: 'root' })
export class SheetFiles {
  private readonly cache = inject(AccountCache);

  /** The kept file, as bytes to save: a kept PDF is never shown as a page of Flie itself. */
  async read(sheet: SheetToKeep): Promise<Blob | null> {
    const kept = await this.cache.get<KeptFile>(PREFIX + sheet.id);
    return kept === undefined || kept.storedAt !== sheet.fileStoredAt ? null : kept.blob;
  }

  /** Makes the kept files match the list just read; `url` gives where a file is. */
  async keep(sheets: readonly SheetToKeep[], url: (sheet: SheetToKeep) => string): Promise<void> {
    const wanted = new Map(sheets.map((sheet) => [sheet.id, sheet]));
    let bytes = 0;
    const missing = new Map(wanted);
    for (const name of await this.cache.names(PREFIX)) {
      const id = name.slice(PREFIX.length);
      const sheet = wanted.get(id);
      const blob = sheet === undefined ? null : await this.read(sheet);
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
        await this.cache.put(PREFIX + sheet.id, { storedAt: sheet.fileStoredAt, blob });
      } catch {
        // The signal went: the rest follows the next time the list is read.
        return;
      }
    }
  }
}
