import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { preparedDocument } from '../shared/file-upload';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';

export interface RecordFile {
  readonly id: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly addedAt: string;
}
/** The files of every record of a kind, each naming its record under `O`. */
export interface RecordFiles<O extends string> {
  readonly files: readonly (RecordFile & Readonly<Record<O, string>>)[];
  /** Whether the installation has the key files are encrypted with. */
  readonly ready: boolean;
}
export type PaperFiles = RecordFiles<'paperId'>;
export type VisitFiles = RecordFiles<'visitId'>;
export type InspectionFiles = RecordFiles<'inspectionId'>;
export type RemovalFiles = RecordFiles<'removalId'>;
export type SupplierInvoiceFiles = RecordFiles<'invoiceId'>;
export type DamagePapers = RecordFiles<'damageId'>;
export type RecycledFiles = RecordFiles<'deliveryId'>;
export type FirePartFiles = RecordFiles<'partId'>;
const FILES_PER_RECORD = 5;

/**
 * The paper itself with a company paper (BC67, ADR 0137), a maintenance visit (BC57, ADR 0116),
 * an equipment inspection (BC37, ADR 0111), a vehicle's paper (BC45, ADR 0049), a waste removal
 * (BC52, ADR 0115), a supplier invoice (BC38, ADR 0080), a damage file (BC73, ADR 0139), a sent
 * quotation (BC69, ADR 0067), recycled material (BC104, ADR 0229) or a part of a fire file (BC120,
 * ADR 0233): each file to download or remove, and a field to add one. The page that holds it reads
 * the files again after a change.
 */
@Component({
  selector: 'flie-record-files',
  imports: [RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    details > * {
      display: block;
      margin-top: 0.25rem;
    }
    /* 24px high for a finger, also right above a row of buttons. */
    summary {
      display: list-item;
      min-height: 24px;
      padding-block: 0.25rem;
    }
    input {
      max-width: 100%;
    }
    /* A finger needs 24px, also where the line wraps on a phone. */
    [data-paper-file] > * {
      display: inline-block;
      min-height: 24px;
      min-width: 24px;
      padding-block: 0.25rem;
    }
  `,
  template: `
    @for (one of files(); track one.id) {
      <span class="row-meta" data-paper-file>
        <a
          [href]="path(one.id)"
          download
          [attr.aria-label]="i18n.t('paperFiles.open', named(one))"
          >{{ details(one) }}</a
        >
        <button
          type="button"
          class="link-button"
          [disabled]="run.busy()"
          [attr.aria-label]="i18n.t('paperFiles.removeOne', named(one))"
          (click)="remove(one)"
        >
          {{ i18n.t('office.remove') }}
        </button>
      </span>
    }
    <flie-run-message [run]="run" />
    @if (ready() && files().length < most) {
      <details>
        <summary class="small">
          {{ i18n.t(add()) }}<span class="visually-hidden">: {{ name() }}</span>
        </summary>
        <label class="field-label" [for]="'paper-file-' + record()">{{
          i18n.t('paperFiles.choose', { name: name() })
        }}</label>
        <input
          [id]="'paper-file-' + record()"
          type="file"
          accept="application/pdf,image/*"
          [disabled]="run.busy()"
          [attr.aria-describedby]="'paper-file-hint-' + record()"
          (change)="pick($any($event.target))"
        />
        <span [id]="'paper-file-hint-' + record()" class="small muted">{{
          i18n.t('documents.fileHint')
        }}</span>
      </details>
    }
  `,
})
export class RecordFileList {
  /** Where the records are, such as `/company-papers`. */
  readonly base = input.required<string>();
  readonly record = input.required<string>();
  /** The record in words, for the labels. */
  readonly name = input.required<string>();
  readonly add = input.required<MessageKey>();
  readonly files = input.required<readonly RecordFile[]>();
  readonly ready = input.required<boolean>();
  readonly changed = output();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly most = FILES_PER_RECORD;
  protected readonly run = new PageRun(this.i18n, () => {
    this.changed.emit();
    return Promise.resolve();
  });
  /** Kept until the file is stored, so choosing it again after a lost answer adds it once. */
  private request: { readonly id: string; readonly facts: string } | null = null;

  protected path(id: string): string {
    return `/api/v1${this.at(id)}`;
  }
  private at(id: string): string {
    return `${this.base()}/${this.record()}/files/${id}`;
  }

  protected details(one: RecordFile): string {
    const kind = one.contentType === 'application/pdf' ? 'PDF' : this.i18n.t('documents.photo');
    const size = Math.max(1, Math.round(one.sizeBytes / 1024)).toLocaleString(this.i18n.locale());
    const day = localToday(this.company.timeZone(), new Date(one.addedAt));
    return `${kind}, ${size} kB · ${this.i18n.formatLocalDate(day)}`;
  }
  protected named(one: RecordFile): { file: string; name: string } {
    return { file: this.details(one), name: this.name() };
  }

  protected async pick(chooser: HTMLInputElement): Promise<void> {
    const file = chooser.files?.[0];
    if (file === undefined || this.run.busy()) return;
    const bytes = await preparedDocument(file);
    // Emptied, so the same file can be chosen again after a failure.
    chooser.value = '';
    if (typeof bytes === 'string') {
      this.run.message.set({ text: this.i18n.t(bytes), error: true });
      return;
    }
    const facts = JSON.stringify([file.name, file.size, file.lastModified]);
    if (this.request?.facts !== facts) this.request = { id: crypto.randomUUID(), facts };
    const { id } = this.request;
    if (await this.run.do(() => this.api.send('PUT', this.at(id), bytes), 'paperFiles.added'))
      this.request = null;
  }

  protected async remove(one: RecordFile): Promise<void> {
    if (!window.confirm(this.i18n.t('paperFiles.confirmRemove', this.named(one)))) return;
    await this.run.do(() => this.api.send('DELETE', this.at(one.id)), 'records.removed');
  }
}
