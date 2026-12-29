import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { FileAddresses, SheetFiles } from '../offline/sheet-files';
import { localToday } from '../shared/today';
import type { SiteDocument } from './project-document-rules';

/** The list as this phone read it last, for a day without a signal. */
interface KeptList {
  readonly readAt: string;
  readonly documents: readonly SiteDocument[];
}
const KEPT_LIST = 'site-documents';
const KEPT_FILE = 'site-document:';
const EXTENSIONS: Readonly<Record<string, string>> = {
  'application/pdf': 'pdf',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

/**
 * The project's documents, such as drawings, that the office opened to the site (BC40, ADR 0188
 * amendment). With `siteId` those of one site, on its page; without it those of every site the
 * reader is assigned to today. Hidden while there are none, or when they cannot be read. While the
 * company chose it, the reader's phone keeps the list and the files of today, so they also open
 * without a signal; the page then says when it read them.
 */
@Component({
  selector: 'flie-site-documents',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    a {
      display: inline-block;
      padding-block: 0.625rem;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    @if (documents().length > 0) {
      <section class="card" aria-labelledby="site-documents-heading">
        <h2 id="site-documents-heading">{{ i18n.t('siteDocuments.title') }}</h2>
        @if (readAt(); as readAt) {
          <p class="notice small">{{ i18n.t('siteDocuments.offline', moment(readAt)) }}</p>
        } @else {
          <p class="muted small">
            {{ i18n.t(keeps() ? 'siteDocuments.hintKept' : 'siteDocuments.hint') }}
          </p>
        }
        <ul class="rows">
          @for (one of documents(); track one.worksiteId + one.id) {
            <li class="row">
              <div class="row-main">
                @if (files().get(one.id); as kept) {
                  <a class="row-title" [href]="kept" [attr.download]="fileName(one)">{{
                    one.title
                  }}</a>
                } @else if (readAt() === null) {
                  <a class="row-title" [href]="address(one)" download>{{ one.title }}</a>
                } @else {
                  <span class="row-title">{{ one.title }}</span>
                }
                <span class="row-meta">{{ details(one) }}</span>
                @if (files().has(one.id)) {
                  <span class="row-meta" data-kept>{{ i18n.t('mySheets.kept') }}</span>
                } @else if (keeps() && settled()) {
                  <span class="row-meta">{{ i18n.t('siteDocuments.needsSignal') }}</span>
                }
              </div>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class SiteDocuments implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly cache = inject(AccountCache);
  private readonly kept = inject(SheetFiles);
  readonly siteId = input<string | null>(null);
  protected readonly documents = signal<readonly SiteDocument[]>([]);
  /** When the kept list on screen was read; null for one the server just gave. */
  protected readonly readAt = signal<string | null>(null);
  protected readonly keeps = signal(false);
  /** Whether fetching the files ended, so a document without one says that it needs a signal. */
  protected readonly settled = signal(false);
  /** Addresses of the files on this phone, by document. */
  protected readonly files = signal<ReadonlyMap<string, string>>(new Map());
  private readonly addresses = new FileAddresses();
  private gone = false;
  private readonly onOnline = (): void => {
    if (this.readAt() !== null) void this.loadMine();
  };

  constructor() {
    effect(() => {
      const site = this.siteId();
      this.documents.set([]);
      if (site === null) {
        void this.loadMine();
        return;
      }
      this.api
        .get<{ documents: SiteDocument[] }>(`/worksites/${site}/documents`)
        .then(({ documents }) => {
          if (site === this.siteId()) this.documents.set(documents);
        })
        .catch(() => undefined);
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
  }

  ngOnDestroy(): void {
    this.gone = true;
    window.removeEventListener('online', this.onOnline);
    this.addresses.release();
  }

  private async loadMine(): Promise<void> {
    let answer: { documents: SiteDocument[]; keepOnPhone: boolean };
    try {
      answer = await this.api.get('/me/site-documents');
    } catch (error: unknown) {
      // Refused: the card stays hidden. Without a signal: what this phone read last.
      if (!(error instanceof ApiError) || error.status !== 0) return;
      const list = await this.cache.get<KeptList>(KEPT_LIST);
      if (list === undefined) return;
      this.keeps.set(true);
      this.settled.set(true);
      this.readAt.set(list.readAt);
      this.documents.set(list.documents);
      await this.show();
      return;
    }
    const { documents, keepOnPhone } = answer;
    this.readAt.set(null);
    this.keeps.set(keepOnPhone);
    this.documents.set(documents);
    if (keepOnPhone && documents.length > 0)
      await this.cache.put(KEPT_LIST, { readAt: new Date().toISOString(), documents });
    else await this.cache.drop(KEPT_LIST);
    await this.show();
    // Also drops what was replaced or closed, is of another day's site, or may not be kept.
    await this.kept.keep(
      keepOnPhone ? documents.map((one) => ({ ...one, fileStoredAt: one.addedAt })) : [],
      (one) => this.address(one),
      KEPT_FILE,
    );
    await this.show();
    this.settled.set(true);
  }

  private async show(): Promise<void> {
    const blobs = new Map<string, Blob>();
    if (this.keeps())
      for (const { id, addedAt } of this.documents()) {
        const blob = await this.kept.read({ id, fileStoredAt: addedAt }, KEPT_FILE);
        if (blob !== null) blobs.set(id, blob);
      }
    if (!this.gone) this.files.set(this.addresses.of(blobs));
  }

  protected address(one: Pick<SiteDocument, 'id' | 'worksiteId'>): string {
    return `/api/v1/worksites/${one.worksiteId}/documents/${one.id}`;
  }

  protected fileName(one: SiteDocument): string {
    return `${one.title}.${EXTENSIONS[one.contentType] ?? 'bin'}`;
  }

  protected moment(iso: string): { date: string; time: string } {
    const timeZone = this.company.timeZone();
    const at = new Date(iso);
    return {
      date: this.i18n.formatLocalDate(localToday(timeZone, at)),
      time: at.toLocaleTimeString(this.i18n.locale(), { timeZone, timeStyle: 'short' }),
    };
  }

  protected details(one: SiteDocument): string {
    const kilobytes = Math.max(1, Math.round(one.sizeBytes / 1024));
    const added = localToday(this.company.timeZone(), new Date(one.addedAt));
    return [
      ...(this.siteId() === null ? [one.worksiteLabel] : []),
      this.i18n.t(`documents.kind.${one.kind}`),
      `${one.contentType === 'application/pdf' ? 'PDF' : this.i18n.t('documents.photo')}, ${kilobytes.toLocaleString(this.i18n.locale())} kB`,
      ...(one.newVersion === true ? [this.i18n.t('siteDocuments.newVersion')] : []),
      this.i18n.t('siteDocuments.added', { date: this.i18n.formatLocalDate(added) }),
    ].join(' · ');
  }
}
