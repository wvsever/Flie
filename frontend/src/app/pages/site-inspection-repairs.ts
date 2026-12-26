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
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { PageRun, RunMessage } from '../shared/page-run';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday } from '../shared/today';
import type { SiteRepair } from './inspection-visit-rules';
import { dueText } from './inspection-visit-text';

/**
 * What an inspectorate asked to repair at this site (BC92, ADR 0159), for whoever supervises it:
 * a photo and "done", nothing of a letter, a fine or an order. Not shown without a repair, or
 * when it cannot be read; the office sees the whole visit on its own page.
 */
@Component({
  selector: 'flie-site-inspection-repairs',
  imports: [RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .file-button input {
      position: absolute;
      width: 1px;
      height: 1px;
      opacity: 0;
    }
    .file-button:focus-within {
      outline: 3px solid var(--focus, #1d4ed8);
      outline-offset: 2px;
    }
  `,
  template: `
    @if (repairs().length > 0) {
      <section class="card" aria-labelledby="inspection-repairs-heading">
        <h2 id="inspection-repairs-heading">{{ i18n.t('visitsBy.repairs') }}</h2>
        <p class="muted small">{{ i18n.t('visitsBy.repairsHint') }}</p>
        <flie-run-message [run]="run" />
        <ul class="rows">
          @for (repair of repairs(); track repair.lineId) {
            <li class="row" data-repair>
              <div class="row-main">
                <span class="row-title">{{ repair.text }}</span>
                <span class="row-meta">{{ meta(repair) }}</span>
                @for (photo of repair.photoIds; track photo; let n = $index) {
                  <a [href]="url(repair, photo)" target="_blank" rel="noopener">{{
                    i18n.t('visitsBy.photo', { number: n + 1 })
                  }}</a>
                }
              </div>
              @if (repair.doneOn === null) {
                <div class="row-actions">
                  <label class="btn btn-secondary file-button">
                    {{ i18n.t('photos.add') }}
                    <input
                      type="file"
                      accept="image/*"
                      [disabled]="run.busy()"
                      [attr.aria-label]="i18n.t('visitsBy.addPhotoNamed', { text: repair.text })"
                      (change)="addPhoto(repair, $event)"
                    />
                  </label>
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="run.busy()"
                    [attr.aria-label]="i18n.t('visitsBy.finishNamed', { text: repair.text })"
                    (click)="finish(repair)"
                  >
                    {{ i18n.t('visitsBy.finish') }}
                  </button>
                </div>
              }
            </li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('visitsBy.photoPrivacy') }}</p>
      </section>
    }
  `,
})
export class SiteInspectionRepairs implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly siteId = input.required<string>();

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly repairs = signal<readonly SiteRepair[]>([]);
  private readonly today = computed(() => localToday(this.company.timeZone()));

  ngOnInit(): void {
    this.load().catch(() => undefined);
  }

  protected meta(repair: SiteRepair): string {
    const asked = this.i18n.t(repair.ordered ? 'visitsBy.ordered.yes' : 'visitsBy.ordered.no');
    return `${asked}, ${dueText(repair, this.today(), this.i18n)}`;
  }

  protected url(repair: SiteRepair, photoId: string): string {
    return `/api/v1/inspection-visits/${repair.visitId}/photos/${photoId}`;
  }

  protected finish(repair: SiteRepair): void {
    void this.run.do(
      () =>
        this.api.send(
          'POST',
          `/inspection-visits/${repair.visitId}/repairs/${repair.lineId}/finish`,
        ),
      'records.saved',
    );
  }

  protected async addPhoto(repair: SiteRepair, event: Event): Promise<void> {
    const field = event.target as HTMLInputElement;
    const picked = field.files?.[0];
    field.value = '';
    if (picked === undefined) return;
    let image: Blob;
    try {
      image = await resizeForUpload(picked);
    } catch {
      this.run.message.set({ text: this.i18n.t('photos.unreadable'), error: true });
      return;
    }
    const path = `/inspection-visits/${repair.visitId}/photos/${crypto.randomUUID()}`;
    await this.run.do(
      () => this.api.send('PUT', `${path}?line=${repair.lineId}`, image),
      'records.saved',
    );
  }

  private async load(): Promise<void> {
    const path = `/worksites/${this.siteId()}/inspection-repairs`;
    this.repairs.set((await this.api.get<{ repairs: SiteRepair[] }>(path)).repairs);
  }
}
