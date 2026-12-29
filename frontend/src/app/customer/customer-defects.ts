import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { CustomerApi } from '../api/customers';
import type { CustomerDefectReport, CustomerDefects as Defects } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { resizeForUpload } from '../shared/photo-resize';

const PROGRESS: Readonly<Record<CustomerDefectReport['progress'], MessageKey>> = {
  received: 'customerDefects.received',
  'in-progress': 'customerDefects.inProgress',
  done: 'customerDefects.done',
  'not-taken-on': 'customerDefects.notTakenOn',
};

/**
 * A defect the customer reports to the office, and how far each is (BC64, ADR 0193). Without the
 * company's choices nothing is shown. What was typed stays until the office has it.
 */
@Component({
  selector: 'flie-customer-defects',
  imports: [FormField, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    section {
      padding: 1rem;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--border);
      overflow-wrap: anywhere;
    }
    .file-button {
      display: flex;
      width: fit-content;
      margin-top: 0.5rem;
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
    @if (defects(); as found) {
      @if (found.enabled) {
        <section class="card stack" [attr.aria-labelledby]="'defects-' + projectId()">
          <h3 [id]="'defects-' + projectId()">{{ i18n.t('customerDefects.title') }}</h3>
          @if (found.reports.length > 0) {
            <ul>
              @for (report of found.reports; track report.id) {
                <li [attr.data-defect]="report.progress">
                  {{ report.note }}<br />
                  <span class="muted small">
                    {{ about(report) }}
                    · {{ i18n.t(progress[report.progress], { company: company.name() }) }}
                    @if ((report.photos ?? 0) > 0) {
                      · {{ i18n.t('customerDefects.photos', { count: report.photos ?? 0 }) }}
                    }
                  </span>
                  @if ((report.photosLeft ?? 0) > 0) {
                    <label class="btn btn-secondary file-button">
                      {{ i18n.t('photos.add') }}
                      <span class="visually-hidden">: {{ report.note }}</span>
                      <input
                        type="file"
                        accept="image/*"
                        [disabled]="run.busy()"
                        (change)="addPhoto(report, $event)"
                      />
                    </label>
                  }
                </li>
              }
            </ul>
            @if (mayAddPhoto()) {
              <p class="muted small">
                {{ i18n.t('customerDefects.photoHint', { company: company.name() }) }}
              </p>
            }
          }
          @if (found.sites.length > 0) {
            <form class="form" (submit)="send($event)">
              @if (found.sites.length > 1) {
                <flie-form-field
                  [name]="'defect-site-' + projectId()"
                  kind="select"
                  [label]="i18n.t('customerDefects.where')"
                  [required]="true"
                  [options]="sites()"
                  [value]="site()"
                  (valueChange)="edit(note(), $event)"
                />
              }
              <flie-form-field
                [name]="'defect-note-' + projectId()"
                kind="area"
                [label]="i18n.t('customerDefects.note')"
                [hint]="i18n.t('customerDefects.hint', { company: company.name() })"
                [required]="true"
                [max]="1000"
                [value]="note()"
                (valueChange)="edit($event, site())"
              />
              <button
                type="submit"
                class="btn btn-secondary"
                [disabled]="run.busy() || note().trim() === '' || site() === ''"
              >
                {{ i18n.t('customerDefects.send') }}
              </button>
            </form>
          }
        </section>
      }
    }
    <flie-run-message [run]="run" />
  `,
})
export class CustomerDefects implements OnInit {
  readonly projectId = input.required<string>();
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(CustomerApi);
  protected readonly progress = PROGRESS;
  protected readonly defects = signal<Defects | null>(null);
  protected readonly note = signal('');
  private readonly chosen = signal('');
  /** The only site needs no question. */
  protected readonly site = computed(() => {
    const sites = this.defects()?.sites ?? [];
    return sites.length === 1 ? (sites[0]?.id ?? '') : this.chosen();
  });
  protected readonly sites = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('customerDefects.choose') },
    ...(this.defects()?.sites ?? []).map((site) => ({ value: site.id, label: site.label })),
  ]);
  protected readonly mayAddPhoto = computed(() =>
    (this.defects()?.reports ?? []).some(({ photosLeft }) => (photosLeft ?? 0) > 0),
  );
  protected readonly run = new PageRun(this.i18n, async () => {
    this.defects.set(await this.api.customerDefects(this.projectId()));
  });
  /** Kept until the report is stored or changed, so a retry after a lost answer is the same one. */
  private id: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run.refresh();
  }

  protected about(report: CustomerDefectReport): string {
    const date = this.i18n.formatLocalDate(report.reportedOn);
    return report.siteLabel === null ? date : `${report.siteLabel} · ${date}`;
  }

  /** The same photo picked again after a lost answer goes under the same id. */
  private photo: { readonly key: string; readonly id: string } | null = null;

  protected async addPhoto(report: CustomerDefectReport, event: Event): Promise<void> {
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
    const key = [report.id, picked.name, picked.size, picked.lastModified].join(':');
    if (this.photo?.key !== key) this.photo = { key, id: crypto.randomUUID() };
    const { id } = this.photo;
    const sent = await this.run.do(
      () => this.api.addDefectPhoto(this.projectId(), report.id, id, image),
      'customerDefects.photoSent',
    );
    if (sent) this.photo = null;
  }

  protected edit(note: string, site: string): void {
    this.note.set(note);
    this.chosen.set(site);
    this.id = crypto.randomUUID();
  }

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    const input = { id: this.id, worksiteId: this.site(), note: this.note().trim() };
    if (input.note === '' || input.worksiteId === '') return;
    const sent = await this.run.do(
      () => this.api.reportDefect(this.projectId(), input),
      'customerDefects.sent',
    );
    if (sent) this.edit('', '');
  }
}
