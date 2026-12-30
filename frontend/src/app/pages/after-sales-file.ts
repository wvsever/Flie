import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Employer, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday } from '../shared/today';
import { AfterSalesForm } from './after-sales-form';
import { AfterSalesPaper } from './after-sales-paper';
import {
  fieldsOf,
  guaranteeFacts,
  shortText,
  type AfterSalesFields,
  type AfterSalesFile,
  type AfterSalesList,
  type AfterSalesRepair,
} from './after-sales-rules';

const MOST_PHOTOS = 10;
type Work = 'visit' | 'order' | 'snag';
const LINKS = { visit: 'visitId', order: 'workOrderId', snag: 'snagId' } as const;

/** One complaint after handover (BC64, ADR 0130): its facts, photos, the repair and the papers. */
@Component({
  selector: 'flie-after-sales-file',
  imports: [AfterSalesForm, AfterSalesPaper, FormField, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .thumbs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      list-style: none;
      padding: 0;
    }
    .thumbs li {
      display: grid;
      gap: 0.25rem;
    }
    .thumbs img {
      width: 96px;
      height: 96px;
      object-fit: cover;
      border-radius: 8px;
      display: block;
    }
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
    <div class="page">
      <a class="back-link" routerLink="/after-sales">← {{ i18n.t('afterSales.title') }}</a>
      <flie-run-message [run]="run" />
      @if (file(); as file) {
        <header class="page-header">
          <h1>{{ title() }}</h1>
          <p class="muted">{{ file.siteLabel ?? file.place }}</p>
          @if (file.projectLabel !== null) {
            <p class="muted">
              <a [routerLink]="['/projects', file.projectId, 'acceptance']">{{
                file.projectLabel
              }}</a>
            </p>
          }
        </header>

        <section class="card" aria-labelledby="after-sales-guarantee">
          <h2 id="after-sales-guarantee">{{ i18n.t('afterSales.guarantee') }}</h2>
          <ul>
            @for (fact of facts(); track fact) {
              <li>{{ fact }}</li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('afterSales.guaranteeHint') }}</p>
          <p>
            <a [routerLink]="['/after-sales', file.id, 'product']">{{
              i18n.t('suppliedProduct.link')
            }}</a>
          </p>
          @if (repeats().length > 0) {
            <h3>{{ i18n.t('afterSales.repeats') }}</h3>
            <ul>
              @for (other of repeats(); track other.id) {
                <li>
                  <a [routerLink]="['/after-sales', other.id]">{{ line(other) }}</a>
                </li>
              }
            </ul>
          }
        </section>

        <section class="card" aria-labelledby="after-sales-facts">
          <h2 id="after-sales-facts">{{ i18n.t('afterSales.facts') }}</h2>
          <flie-after-sales-form
            [file]="file"
            [files]="files()"
            [sites]="sites()"
            [employers]="employers()"
            [today]="today()"
            [busy]="run.busy()"
            (saved)="save(file, $event)"
          />
        </section>

        <section class="card" aria-labelledby="after-sales-photos">
          <h2 id="after-sales-photos">{{ i18n.t('afterSales.photos') }}</h2>
          <p class="muted small">{{ i18n.t('afterSales.photosHint', { count: most }) }}</p>
          <ul class="thumbs">
            @for (photo of file.photos; track photo.id; let n = $index) {
              <li>
                <a [href]="url(file, photo.id)" target="_blank" rel="noopener">
                  <img
                    [src]="url(file, photo.id)"
                    [alt]="i18n.t('afterSales.photoAlt', { number: n + 1 })"
                    loading="lazy"
                  />
                </a>
                @if (photo.byCustomer === true) {
                  <span class="muted small">{{ i18n.t('afterSales.photoByCustomer') }}</span>
                }
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run.busy()"
                  [attr.aria-label]="
                    i18n.t('photos.remove') +
                    ': ' +
                    i18n.t('afterSales.photoAlt', { number: n + 1 })
                  "
                  (click)="removePhoto(file, photo.id)"
                >
                  {{ i18n.t('photos.remove') }}
                </button>
              </li>
            }
          </ul>
          @if (file.photos.length < most) {
            <label class="btn btn-secondary file-button">
              {{ i18n.t('photos.add') }}
              <input
                type="file"
                accept="image/*"
                [disabled]="run.busy()"
                (change)="addPhoto(file, $event)"
              />
            </label>
          }
        </section>

        <section class="card" aria-labelledby="after-sales-repair">
          <h2 id="after-sales-repair">{{ i18n.t('afterSales.repair') }}</h2>
          @if (file.worksiteId === null) {
            <p class="muted">{{ i18n.t('afterSales.repairNoSite') }}</p>
          } @else {
            @if (made().length > 0) {
              <ul>
                @for (work of made(); track work) {
                  <li>
                    <a [routerLink]="['/sites', file.worksiteId]">{{ i18n.t(madeKey(work)) }}</a>
                  </li>
                }
              </ul>
            }
            @if (file.repairs?.length) {
              <h3>{{ i18n.t('serviceJob.repairs') }}</h3>
              <ul class="rows">
                @for (repair of file.repairs; track repair.id) {
                  <li class="row" data-repair>
                    <div class="row-main">
                      <span class="row-title">{{ repairTitle(repair) }}</span>
                      <span class="row-meta">{{ repair.recordedByName }}</span>
                      <span class="paper-lines">{{ repair.note }}</span>
                    </div>
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="run.busy()"
                        [attr.aria-label]="i18n.t('records.remove') + ': ' + repairTitle(repair)"
                        (click)="removeRepair(repair)"
                      >
                        {{ i18n.t('records.remove') }}
                      </button>
                    </div>
                  </li>
                }
              </ul>
            }
            @if (file.siteArchived) {
              <p class="notice small" role="note">{{ i18n.t('afterSales.archived') }}</p>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="run.busy()"
                (click)="restoreSite(file)"
              >
                {{ i18n.t('afterSales.restore') }}
              </button>
            } @else if (choices().length > 0) {
              <form class="form" (submit)="make($event, file)">
                <flie-form-field
                  name="work"
                  kind="select"
                  [label]="i18n.t('afterSales.make')"
                  [options]="choices()"
                  [value]="work()"
                  (valueChange)="picked.set($event)"
                />
                @if (work() !== 'snag') {
                  <flie-form-field
                    name="work-day"
                    kind="date"
                    [label]="i18n.t('afterSales.makeOn')"
                    [required]="true"
                    [min]="work() === 'visit' ? today() : null"
                    [value]="workDay()"
                    (valueChange)="workDay.set($event)"
                  />
                }
                <p>
                  <button type="submit" class="btn btn-secondary" [disabled]="run.busy()">
                    {{ i18n.t('afterSales.makeIt') }}
                  </button>
                </p>
              </form>
            }
          }
        </section>

        <section class="card" aria-labelledby="after-sales-papers">
          <h2 id="after-sales-papers">{{ i18n.t('afterSales.papers') }}</h2>
          <flie-after-sales-paper [file]="file" [today]="today()" />
        </section>

        <section class="card" aria-labelledby="after-sales-remove">
          <h2 id="after-sales-remove">{{ i18n.t('afterSales.removeTitle') }}</h2>
          <p class="muted small">{{ i18n.t('afterSales.removeHint') }}</p>
          <button
            type="button"
            class="btn btn-secondary"
            [disabled]="run.busy()"
            (click)="remove(file)"
          >
            {{ i18n.t('records.remove') }}
          </button>
        </section>
      } @else if (loaded()) {
        <p class="notice" role="note">{{ i18n.t('afterSales.gone') }}</p>
      }
    </div>
  `,
})
export class AfterSalesFilePage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly router = inject(Router);
  private readonly company = inject(CompanyProfile);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly most = MOST_PHOTOS;
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly files = signal<readonly AfterSalesFile[]>([]);
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly employers = signal<readonly Employer[]>([]);
  protected readonly loaded = signal(false);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly file = computed(
    () => this.files().find((file) => file.id === this.id()) ?? null,
  );
  protected readonly title = computed(() => shortText(this.file()?.description ?? ''));
  protected readonly workDay = signal('');
  protected readonly picked = signal('');
  /** Kept per file and kind of work, so a repeated tap makes it once. */
  private readonly ids = new Map<string, string>();

  protected readonly facts = computed(() => {
    const file = this.file();
    return file === null
      ? []
      : guaranteeFacts(file).map(({ kind, date }) =>
          this.i18n.t(`afterSales.fact.${kind}`, {
            date: date === null ? '' : this.i18n.formatLocalDate(date),
          }),
        );
  });
  /** The first file and the other reports of the same defect. */
  protected readonly repeats = computed(() => {
    const file = this.file();
    if (file === null) return [];
    const first = file.repeatOf ?? file.id;
    return this.files().filter(
      (other) => other.id !== file.id && (other.id === first || other.repeatOf === first),
    );
  });
  protected readonly made = computed(() => {
    const file = this.file();
    if (file === null) return [];
    return (['visit', 'order', 'snag'] as const).filter((work) => file[LINKS[work]] !== null);
  });
  protected readonly choices = computed((): FieldOption[] =>
    (['visit', 'order', 'snag'] as const)
      // A customer visit belongs to a project.
      .filter((work) => work !== 'visit' || this.file()?.projectId != null)
      .filter((work) => !this.made().includes(work))
      .map((value) => ({ value, label: this.i18n.t(`afterSales.make.${value}`) })),
  );
  /** What was picked while it can still be made, otherwise the first that can. */
  protected readonly work = computed(
    () =>
      (this.choices().find(({ value }) => value === this.picked()) ?? this.choices()[0])
        ?.value as Work,
  );

  ngOnInit(): void {
    this.workDay.set(this.today());
    void this.run.do(async () => {
      const { employers } = await this.api.get<{ employers: Employer[] }>('/employers');
      this.employers.set(employers);
    });
  }

  protected madeKey(work: Work): MessageKey {
    return `afterSales.made.${work}`;
  }

  protected line(file: AfterSalesFile): string {
    return `${this.i18n.formatLocalDate(file.reportedOn)}: ${shortText(file.description)}`;
  }

  protected url(file: AfterSalesFile, photoId: string): string {
    return `/api/v1/after-sales/${file.id}/photos/${photoId}`;
  }

  protected save(file: AfterSalesFile, fields: AfterSalesFields): void {
    void this.run.do(() => this.store(file, fields), 'records.saved');
  }

  private store(file: AfterSalesFile, fields: AfterSalesFields): Promise<unknown> {
    return this.api.send('PUT', `/after-sales/${file.id}`, { ...fields, version: file.version });
  }

  protected async addPhoto(file: AfterSalesFile, event: Event): Promise<void> {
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
    await this.run.do(() =>
      this.api.send('PUT', `/after-sales/${file.id}/photos/${crypto.randomUUID()}`, image),
    );
  }

  protected removePhoto(file: AfterSalesFile, photoId: string): void {
    if (!window.confirm(this.i18n.t('afterSales.confirmPhoto'))) return;
    void this.run.do(() => this.api.send('DELETE', `/after-sales/${file.id}/photos/${photoId}`));
  }

  protected repairTitle(repair: AfterSalesRepair): string {
    const outcome = this.i18n.t(`serviceJob.outcome.${repair.outcome}`);
    return `${outcome} · ${this.i18n.formatLocalDate(repair.doneOn)}`;
  }

  /** What a technician recorded by mistake. */
  protected removeRepair(repair: AfterSalesRepair): void {
    if (!window.confirm(this.i18n.t('siteLog.confirmRemove'))) return;
    void this.run.do(() => this.api.send('DELETE', `/after-sales-repairs/${repair.id}`));
  }

  /** Makes the work where Flie already keeps it, then notes it on the file. */
  protected make(event: Event, file: AfterSalesFile): void {
    event.preventDefault();
    const work = this.work();
    const site = `/worksites/${file.worksiteId ?? ''}`;
    const key = `${file.id}/${work}`;
    const id = this.ids.get(key) ?? crypto.randomUUID();
    this.ids.set(key, id);
    const title = this.i18n.t('afterSales.workTitle', { text: shortText(file.description) });
    const requests: Record<Work, () => Promise<unknown>> = {
      visit: () =>
        this.api.send('POST', `/projects/${file.projectId ?? ''}/visits`, {
          id,
          worksiteId: file.worksiteId,
          date: this.workDay(),
          window: 'day',
          prepareNote: null,
          state: 'planned',
        }),
      order: () =>
        this.api.send('POST', `${site}/work-orders`, {
          id,
          title: title.slice(0, 120),
          description: file.description,
          plannedOn: this.workDay(),
        }),
      snag: () =>
        this.api.send('POST', `${site}/snags`, {
          id,
          location: this.i18n.t('afterSales.snagPlace'),
          description: file.description,
          responsibleEmployerId: file.employerId,
          workOrderId: file.workOrderId,
        }),
    };
    void this.run.do(async () => {
      try {
        await requests[work]();
      } catch (error: unknown) {
        // Another day may be typed after a refusal: that is other work, under another id.
        this.ids.delete(key);
        throw error;
      }
      const planned = file.state === 'new' && work !== 'snag' ? { state: 'planned' as const } : {};
      await this.store(file, fieldsOf(file, { [LINKS[work]]: id, ...planned }));
    }, `afterSales.made.${work}`);
  }

  protected restoreSite(file: AfterSalesFile): void {
    const site = this.sites().find((one) => one.id === file.worksiteId);
    if (site === undefined || !window.confirm(this.i18n.t('afterSales.confirmRestore'))) return;
    void this.run.do(() =>
      this.api.send('PATCH', `/worksites/${site.id}`, { state: 'active', version: site.version }),
    );
  }

  protected async remove(file: AfterSalesFile): Promise<void> {
    if (!window.confirm(this.i18n.t('afterSales.confirmRemove'))) return;
    if (await this.run.do(() => this.api.send('DELETE', `/after-sales/${file.id}`)))
      await this.router.navigateByUrl('/after-sales');
  }

  private async load(): Promise<void> {
    const [list, { worksites }] = await Promise.all([
      this.api.get<AfterSalesList>('/after-sales'),
      this.api.get<{ worksites: Worksite[] }>('/worksites'),
    ]);
    this.sites.set(worksites);
    this.files.set(list.files);
    this.loaded.set(true);
  }
}
