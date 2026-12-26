import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { PhotoQueue } from '../offline/photo-queue';
import { sendOwnedPhotos } from '../offline/send-owned-photos';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import type { SiteRepair } from './inspection-visit-rules';
import { dueText } from './inspection-visit-text';
import { SiteLogPhotos } from './site-log-photos';

/**
 * What an inspectorate asked to repair at this site (BC92, ADR 0159), for whoever supervises it:
 * a photo and "done", nothing of a letter, a fine or an order. A photo taken without a signal waits
 * on the phone until this card opens again with one; the list itself is not kept there. Not shown without a repair, or
 * when it cannot be read; the office sees the whole visit on its own page.
 */
@Component({
  selector: 'flie-site-inspection-repairs',
  imports: [RunMessage, SiteLogPhotos],
  changeDetection: ChangeDetectionStrategy.OnPush,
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
                <flie-site-log-photos
                  [owner]="owner(repair)"
                  [name]="repair.text"
                  [photos]="repair.photoIds"
                  [most]="repair.doneOn === null ? 30 : 0"
                  [removable]="false"
                  [camera]="false"
                  (changed)="refresh()"
                />
              </div>
              @if (repair.doneOn === null) {
                <div class="row-actions">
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
export class SiteInspectionRepairs implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly queue = inject(PhotoQueue);
  readonly siteId = input.required<string>();

  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly repairs = signal<readonly SiteRepair[]>([]);
  private readonly today = computed(() => localToday(this.company.timeZone()));

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  private readonly onOnline = (): void => {
    this.refresh();
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    // Opened directly, for example after a restart, nothing else has read what waits here.
    void this.queue.load().then(this.onOnline);
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  protected meta(repair: SiteRepair): string {
    const asked = this.i18n.t(repair.ordered ? 'visitsBy.ordered.yes' : 'visitsBy.ordered.no');
    return `${asked}, ${dueText(repair, this.today(), this.i18n)}`;
  }

  /** Where a photo of this repair goes: the server needs the line as well as the visit. */
  protected owner({ visitId, lineId }: SiteRepair): string {
    return `/inspection-visits/${visitId}?line=${lineId}`;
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

  /** Reads the list again and sends the photos that wait for it on this phone. */
  protected refresh(): void {
    this.load().catch(() => undefined);
  }

  private async load(attempts = 3): Promise<void> {
    const path = `/worksites/${this.siteId()}/inspection-repairs`;
    const { repairs } = await this.api.get<{ repairs: SiteRepair[] }>(path);
    this.repairs.set(repairs);
    const photos = await sendOwnedPhotos(
      this.queue,
      new Set(repairs.map((one) => this.owner(one))),
    );
    if (photos === 'sent') await this.load(attempts);
    else if (photos === 'retry' && attempts > 0) {
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(
        () => void this.load(attempts - 1).catch(() => undefined),
        (4 - attempts) * 3000,
      );
    }
  }
}
