import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { preparedDocument } from '../shared/file-upload';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import type { CompanyPaper } from './office-rules';

export interface PaperFile {
  readonly id: string;
  readonly paperId: string;
  readonly contentType: string;
  readonly sizeBytes: number;
  readonly addedAt: string;
}
export interface PaperFiles {
  readonly files: readonly PaperFile[];
  /** Whether the installation has the key files are encrypted with. */
  readonly ready: boolean;
}
const FILES_PER_PAPER = 5;

/**
 * The paper itself with a company paper (BC67, ADR 0137): each file to download or remove, and a
 * field to add one. The page that holds it reads the files again after a change.
 */
@Component({
  selector: 'flie-paper-files',
  imports: [RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    details > * {
      display: block;
      margin-top: 0.25rem;
    }
    summary {
      display: list-item;
    }
    input {
      max-width: 100%;
    }
  `,
  template: `
    @for (one of shown(); track one.id) {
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
    @if (stored().ready && shown().length < most) {
      <details>
        <summary class="small">
          {{ i18n.t('paperFiles.add') }}<span class="visually-hidden">: {{ paper().name }}</span>
        </summary>
        <label class="field-label" [for]="'paper-file-' + paper().id">{{
          i18n.t('paperFiles.choose', { name: paper().name })
        }}</label>
        <input
          [id]="'paper-file-' + paper().id"
          type="file"
          accept="application/pdf,image/*"
          [disabled]="run.busy()"
          [attr.aria-describedby]="'paper-file-hint-' + paper().id"
          (change)="pick($any($event.target))"
        />
        <span [id]="'paper-file-hint-' + paper().id" class="small muted">{{
          i18n.t('documents.fileHint')
        }}</span>
      </details>
    }
  `,
})
export class PaperFileList {
  readonly paper = input.required<CompanyPaper>();
  readonly stored = input.required<PaperFiles>();
  readonly changed = output();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly most = FILES_PER_PAPER;
  protected readonly shown = computed(() =>
    this.stored().files.filter(({ paperId }) => paperId === this.paper().id),
  );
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
    return `/company-papers/${this.paper().id}/files/${id}`;
  }

  protected details(one: PaperFile): string {
    const kind = one.contentType === 'application/pdf' ? 'PDF' : this.i18n.t('documents.photo');
    const size = Math.max(1, Math.round(one.sizeBytes / 1024)).toLocaleString(this.i18n.locale());
    const day = localToday(this.company.timeZone(), new Date(one.addedAt));
    return `${kind}, ${size} kB · ${this.i18n.formatLocalDate(day)}`;
  }
  protected named(one: PaperFile): { file: string; name: string } {
    return { file: this.details(one), name: this.paper().name };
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

  protected async remove(one: PaperFile): Promise<void> {
    if (!window.confirm(this.i18n.t('paperFiles.confirmRemove', this.named(one)))) return;
    await this.run.do(() => this.api.send('DELETE', this.at(one.id)), 'records.removed');
  }
}
