import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { refusalKey } from '../shared/page-run';
import { RecordFileList, type RecordFiles } from './record-files';

/**
 * The copy of a sent quotation the customer signed (BC69, ADR 0067), kept with the version they
 * signed. Flie does not read it, and adding one accepts nothing: the office does that itself.
 * Made anew for each version.
 */
@Component({
  selector: 'flie-quotation-signed',
  imports: [RecordFileList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" [attr.aria-label]="i18n.t('quotes.signed')">
      <h2>{{ i18n.t('quotes.signed') }}</h2>
      <p class="muted small">{{ i18n.t('quotes.signedHint') }}</p>
      @if (failed(); as key) {
        <p class="notice notice-error" role="alert">{{ i18n.t(key) }}</p>
      }
      @if (stored(); as stored) {
        @if (!stored.ready) {
          <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
        }
        <flie-record-files
          base="/quotation-revisions"
          [record]="revisionId()"
          [name]="name()"
          add="quotes.signedAdd"
          [files]="stored.files"
          [ready]="stored.ready"
          (changed)="load()"
        />
      }
    </section>
  `,
})
export class QuotationSigned implements OnInit {
  readonly revisionId = input.required<string>();
  readonly title = input.required<string>();
  readonly version = input.required<number>();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly stored = signal<RecordFiles<'revisionId'> | null>(null);
  protected readonly failed = signal<MessageKey | null>(null);
  protected readonly name = computed(() => `${this.title()} (${String(this.version())})`);

  ngOnInit(): void {
    void this.load();
  }

  protected async load(): Promise<void> {
    try {
      this.stored.set(await this.api.get(`/quotation-revisions/${this.revisionId()}/files`));
      this.failed.set(null);
    } catch (error: unknown) {
      this.failed.set(refusalKey(error));
    }
  }
}
