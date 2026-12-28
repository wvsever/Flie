import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import type { SiteDocument } from './project-document-rules';

/**
 * The project's documents, such as drawings, that the office opened to the site (BC40, ADR 0188
 * amendment). With `siteId` those of one site, on its page; without it those of every site the
 * reader is assigned to today. Hidden while there are none, or when they cannot be read.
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
        <p class="muted small">{{ i18n.t('siteDocuments.hint') }}</p>
        <ul class="rows">
          @for (one of documents(); track one.worksiteId + one.id) {
            <li class="row">
              <div class="row-main">
                <a class="row-title" [href]="address(one)" download>{{ one.title }}</a>
                <span class="row-meta">{{ details(one) }}</span>
              </div>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class SiteDocuments {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly siteId = input<string | null>(null);
  protected readonly documents = signal<readonly SiteDocument[]>([]);

  constructor() {
    effect(() => {
      const site = this.siteId();
      this.documents.set([]);
      this.api
        .get<{ documents: SiteDocument[] }>(
          site === null ? '/me/site-documents' : `/worksites/${site}/documents`,
        )
        .then(({ documents }) => {
          if (site === this.siteId()) this.documents.set(documents);
        })
        .catch(() => undefined);
    });
  }

  protected address(one: SiteDocument): string {
    return `/api/v1/worksites/${one.worksiteId}/documents/${one.id}`;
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
