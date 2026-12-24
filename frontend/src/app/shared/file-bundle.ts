import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Api, ApiError, PERSONA_VERSION_HEADER } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { csvField } from './trip-csv';
import { zipBlob, type ZipEntry } from './zip';

/** The most file bytes one download holds in this device's memory. */
export const BUNDLE_MAX_BYTES = 500_000_000;
/** Files fetched at the same time, as the invoice export does. */
const PARALLEL_FETCHES = 4;

/** A file of the download: read from Flie, or made on the device. */
export type BundleFile = {
  /** The part it belongs to, as the index and its folder name it. */
  readonly section: string;
  /** A folder inside the part's own, such as the work order. */
  readonly folder?: string;
  readonly name: string;
} & ({ readonly url: string } | { readonly text: string; readonly extension: string });

export interface Bundle {
  /** What the archive starts with, such as the dossier as CSV. */
  readonly csv: { readonly name: string; readonly text: string };
  readonly files: readonly BundleFile[];
}
export interface IndexedFile {
  readonly path: string;
  readonly section: string;
  readonly name: string;
  readonly included: boolean;
}

const EXTENSIONS: Readonly<Record<string, string>> = {
  'application/pdf': 'pdf',
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
};

/** A name every system can write: no path, no reserved signs, not too long. */
export function fileNamePart(name: string): string {
  const text = name
    .normalize('NFC')
    // eslint-disable-next-line no-control-regex -- control signs are what must go
    .replace(/[\u0000-\u001f\u007f\\/:*?"<>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^(.{80}).*$/u, '$1')
    .replace(/^[. ]+|[. ]+$/g, '');
  return text === '' ? 'file' : text;
}

/** Paths that differ also where capitals do not count; the second of a name gets a number. */
export function uniquePaths(): (path: string, extension: string) => string {
  const used = new Set<string>();
  return (path, extension) => {
    const end = extension === '' ? '' : `.${extension}`;
    for (let n = 1; ; n += 1) {
      const full = `${path}${n === 1 ? '' : ` (${String(n)})`}${end}`;
      if (used.has(full.toLowerCase())) continue;
      used.add(full.toLowerCase());
      return full;
    }
  };
}

/** Which file of the archive is what, and which one could not be read; stable English codes. */
export function indexCsv(files: readonly IndexedFile[]): string {
  const rows = files.map(({ path, section, name, included }) =>
    [included ? path : '', section, name, included ? 'included' : 'missing']
      .map(csvField)
      .join(','),
  );
  return `${[['path', 'section', 'name', 'state'].map(csvField).join(','), ...rows].join('\r\n')}\r\n`;
}

/**
 * One download of many files (BC40, ADR 0195): fetches each a few at a time and builds a ZIP on
 * the device. A file Flie no longer has is named on screen and in `files.csv`, never left out
 * silently; any other failure saves nothing.
 */
@Component({
  selector: 'flie-file-bundle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p>
      <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="build()">
        {{ i18n.t('bundle.download') }}
      </button>
    </p>
    <p role="status" class="small" data-bundle-status>
      @if (progress(); as progress) {
        {{ i18n.t('bundle.working', progress) }}
      } @else if (outcome(); as outcome) {
        {{ i18n.t('bundle.done', { name: outcome.name, count: outcome.count }) }}
      }
    </p>
    @if (error(); as error) {
      <p class="notice notice-error" role="alert">{{ error }}</p>
    }
    @if (outcome()?.missing; as missing) {
      @if (missing.length > 0) {
        <div class="notice notice-error" role="alert" data-bundle-missing>
          <p>{{ i18n.t('bundle.missing', { count: missing.length }) }}</p>
          <ul>
            @for (name of missing; track $index) {
              <li>{{ name }}</li>
            }
          </ul>
        </div>
      }
    }
  `,
})
export class FileBundle {
  /** The name of the file to save, with `.zip`. */
  readonly fileName = input.required<string>();
  /** Reads which files go in; runs when the person asks for the download. */
  readonly gather = input.required<() => Promise<Bundle>>();

  protected readonly i18n = inject(I18n);
  private readonly http = inject(HttpClient);
  private readonly api = inject(Api);
  protected readonly busy = signal(false);
  protected readonly progress = signal<{ done: number; total: number } | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly outcome = signal<{
    readonly name: string;
    readonly count: number;
    readonly missing: readonly string[];
  } | null>(null);

  protected async build(): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set(null);
    this.outcome.set(null);
    this.progress.set({ done: 0, total: 0 });
    try {
      const { csv, files } = await this.gather()();
      const read = await this.readAll(files);
      if (read === null) {
        this.error.set(
          this.i18n.t('bundle.tooLarge', { max: Math.floor(BUNDLE_MAX_BYTES / 1_000_000) }),
        );
        return;
      }
      const modified = new Date();
      const entries: ZipEntry[] = [];
      const index: IndexedFile[] = [];
      const pathFor = uniquePaths();
      for (const [at, file] of files.entries()) {
        const found = read[at] ?? null;
        const folder = [file.section, file.folder, file.name]
          .filter((part) => part !== undefined)
          .map(fileNamePart)
          .join('/');
        const path = found === null ? '' : pathFor(folder, found.extension);
        const name = file.folder === undefined ? file.name : `${file.folder}: ${file.name}`;
        index.push({ path, section: file.section, name, included: found !== null });
        if (found !== null) entries.push({ name: path, data: found.data, modified });
      }
      const text = (name: string, content: string): ZipEntry => ({
        name,
        data: new TextEncoder().encode(content),
        modified,
      });
      const name = this.fileName();
      save(
        zipBlob([text(csv.name, csv.text), text('files.csv', indexCsv(index)), ...entries]),
        name,
      );
      this.outcome.set({
        name,
        count: entries.length,
        missing: index.filter(({ included }) => !included).map((file) => file.name),
      });
    } catch (error: unknown) {
      this.error.set(this.i18n.t(failure(error)));
    } finally {
      this.busy.set(false);
      this.progress.set(null);
    }
  }

  /** Every file in the given order, null for one that is gone; null for all when it is too much. */
  private async readAll(
    files: readonly BundleFile[],
  ): Promise<({ readonly data: Uint8Array; readonly extension: string } | null)[] | null> {
    const read = files.map((): { data: Uint8Array; extension: string } | null => null);
    let next = 0;
    let done = 0;
    let bytes = 0;
    let stopped = false;
    this.progress.set({ done, total: files.length });
    const worker = async (): Promise<void> => {
      while (!stopped && next < files.length) {
        const at = next++;
        const file = files[at];
        if (file === undefined) continue;
        try {
          const one =
            'url' in file
              ? await this.fetched(file.url)
              : { data: new TextEncoder().encode(file.text), extension: file.extension };
          bytes += one?.data.byteLength ?? 0;
          if (bytes > BUNDLE_MAX_BYTES) stopped = true;
          read[at] = one;
        } catch (error: unknown) {
          stopped = true;
          throw error;
        }
        done += 1;
        this.progress.set({ done, total: files.length });
      }
    };
    await Promise.all(Array.from({ length: PARALLEL_FETCHES }, worker));
    return bytes > BUNDLE_MAX_BYTES ? null : read;
  }

  /** The file exactly as stored; null when Flie no longer has it. */
  private async fetched(url: string): Promise<{ data: Uint8Array; extension: string } | null> {
    const persona = this.api.personaVersion;
    try {
      const response = await firstValueFrom(
        this.http.get(url, {
          observe: 'response',
          responseType: 'arraybuffer',
          headers: persona === null ? {} : { [PERSONA_VERSION_HEADER]: String(persona) },
        }),
      );
      const type = (response.headers.get('content-type') ?? '').split(';')[0]?.trim() ?? '';
      return {
        data: new Uint8Array(response.body ?? new ArrayBuffer(0)),
        extension: EXTENSIONS[type] ?? '',
      };
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse && error.status === 404) return null;
      throw error;
    }
  }
}

function failure(error: unknown): 'bundle.offline' | 'bundle.failed' {
  const status =
    error instanceof ApiError || error instanceof HttpErrorResponse ? error.status : null;
  return status === 0 ? 'bundle.offline' : 'bundle.failed';
}

function save(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 0);
}
