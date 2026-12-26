import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { FormField } from '../shared/form-field';
import { cubicMetres, thousandths } from './cubic-metres';
import { SiteLogHead } from './site-log-head';
import { SiteLogPage } from './site-log-page';
import {
  firstReadingDays,
  lowerReadings,
  capacityUnknown,
  mayNeedReturn,
  needsConsent,
  outsideRhythm,
  PUMPING_ROUTES,
  readingAsked,
  type PumpingJob,
  type PumpingPage,
  type PumpingReading,
  type Shown,
} from './site-log-rules';

const JOBS = /^\/worksites\/([^/]+)\/pumping-jobs$/;
const READINGS = /^\/pumping-jobs\/([^/]+)\/readings$/;

const JOB = {
  label: '',
  reference: '',
  acknowledgedOn: '',
  holder: '',
  driller: '',
  startedOn: '',
  stoppedOn: '',
  capacity: '',
  route: '',
  consentOn: '',
  consentReference: '',
  returnCheckedYear: '',
};
const READING = { meter: '', readOn: '', volume: '' };
const DAYS = [
  'acknowledgedOn',
  'startedOn',
  'stoppedOn',
  'consentOn',
] as const satisfies readonly (keyof typeof JOB)[];

/**
 * Pumping groundwater on a site (BC88, ADR 0152): the notification, the pumps, where the water
 * goes and the meter readings, with when a reading is asked as advice under the Flemish rules.
 * Flie files nothing, works out no levy and asks who files.
 */
@Component({
  selector: 'flie-site-pumping',
  imports: [FormField, RouterLink, SiteLogHead],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-site-log-head
        heading="pumping.title"
        hint="pumping.hint"
        [siteId]="id()"
        [page]="data()"
        [run]="run"
        [offline]="offline()"
        [refused]="refused()"
        [admin]="admin()"
      />
      @if (data(); as page) {
        @if (page.enabled) {
          @if (page.region !== 'flanders') {
            <p class="notice small" role="note" data-region>
              {{ i18n.t(page.region === null ? 'pumping.regionUnknown' : 'pumping.otherRegion') }}
            </p>
          }
          @if (admin()) {
            <p>
              <a routerLink="/pumping-years">{{ i18n.t('pumping.yearLink') }}</a>
            </p>
          }
          @for (job of jobs(); track job.id) {
            <section class="card" [attr.aria-labelledby]="'job-' + job.id" data-job>
              <h2 [id]="'job-' + job.id">{{ job.label }}</h2>
              <p class="small muted">
                {{ i18n.t('siteCondition.takenBy', { name: job.recordedByName }) }}
                @if (job.waiting) {
                  · {{ i18n.t('siteCondition.waiting') }}
                }
              </p>
              <p>{{ facts(job) }}</p>
              @for (note of notes(job); track note) {
                <p class="notice small" role="note" data-note>{{ note }}</p>
              }
              <h3>{{ i18n.t('pumping.readings') }}</h3>
              <ul class="rows">
                @for (reading of readingsOf(job.id); track reading.id) {
                  <li class="row" data-reading>
                    <span class="row-main">
                      {{ readingLine(reading) }}
                      @if (reading.waiting) {
                        · {{ i18n.t('siteCondition.waiting') }}
                      }
                      @if (lower().has(reading.id)) {
                        <span class="notice small" data-lower>{{ i18n.t('pumping.lower') }}</span>
                      }
                    </span>
                    @if (mayRemove(reading)) {
                      <button
                        type="button"
                        class="link-button"
                        [attr.aria-label]="i18n.t('photos.remove') + ': ' + readingLine(reading)"
                        (click)="removeAt('/pumping-readings/' + reading.id)"
                      >
                        {{ i18n.t('photos.remove') }}
                      </button>
                    }
                  </li>
                } @empty {
                  <li class="muted">{{ i18n.t('pumping.noReadings') }}</li>
                }
              </ul>
              @if (open() === job.id) {
                <form class="form" (submit)="saveReading($event, job.id)">
                  <flie-form-field
                    name="meter"
                    [label]="i18n.t('pumping.meter')"
                    [hint]="i18n.t('pumping.meterHint')"
                    [required]="true"
                    [max]="40"
                    [value]="reading().meter"
                    (valueChange)="setReading('meter', $event)"
                  />
                  <flie-form-field
                    name="read-on"
                    kind="date"
                    [label]="i18n.t('pumping.readOn')"
                    [required]="true"
                    [max]="today()"
                    [value]="reading().readOn || today()"
                    (valueChange)="setReading('readOn', $event)"
                  />
                  <flie-form-field
                    name="volume"
                    mode="decimal"
                    [label]="i18n.t('pumping.volume')"
                    [required]="true"
                    [value]="reading().volume"
                    (valueChange)="setReading('volume', $event)"
                  />
                  <p>
                    <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                      {{ i18n.t('common.save') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="open.set(null)">
                      {{ i18n.t('common.cancel') }}
                    </button>
                  </p>
                </form>
              }
              <p>
                @if (open() !== job.id) {
                  <button
                    type="button"
                    class="btn btn-primary"
                    [attr.aria-label]="i18n.t('pumping.addReading') + ': ' + job.label"
                    (click)="startReading(job.id)"
                  >
                    {{ i18n.t('pumping.addReading') }}
                  </button>
                }
                @if (!job.waiting) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('siteCondition.change') + ': ' + job.label"
                    (click)="edit(job)"
                  >
                    {{ i18n.t('siteCondition.change') }}
                  </button>
                }
                @if (mayRemove(job)) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('photos.remove') + ': ' + job.label"
                    (click)="removeAt('/pumping-jobs/' + job.id)"
                  >
                    {{ i18n.t('photos.remove') }}
                  </button>
                }
              </p>
            </section>
          } @empty {
            <p class="muted">{{ i18n.t('pumping.none') }}</p>
          }

          <section class="card" aria-labelledby="pumping-form">
            <h2 id="pumping-form">
              {{ i18n.t(editing() === null ? 'pumping.add' : 'pumping.change') }}
            </h2>
            <p class="muted small">{{ i18n.t('pumping.formHint') }}</p>
            <form class="form" (submit)="save($event)">
              <flie-form-field
                name="label"
                [label]="i18n.t('pumping.label')"
                [required]="true"
                [max]="80"
                [value]="draft().label"
                (valueChange)="set('label', $event)"
              />
              @for (field of texts; track field) {
                <flie-form-field
                  [name]="field"
                  [label]="i18n.t(fieldKey(field))"
                  [max]="field === 'reference' ? 80 : 120"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <flie-form-field
                name="capacity"
                mode="decimal"
                [label]="i18n.t('pumping.capacity')"
                [hint]="i18n.t('pumping.capacityHint')"
                [value]="draft().capacity"
                (valueChange)="set('capacity', $event)"
              />
              <flie-form-field
                name="route"
                kind="select"
                [label]="i18n.t('pumping.route')"
                [options]="options(routes, 'pumping.route', 'records.unknown')"
                [value]="draft().route"
                (valueChange)="set('route', $event)"
              />
              <flie-form-field
                name="consentReference"
                [label]="i18n.t('pumping.consentReference')"
                [max]="80"
                [value]="draft().consentReference"
                (valueChange)="set('consentReference', $event)"
              />
              @for (field of days; track field) {
                <flie-form-field
                  [name]="field"
                  kind="date"
                  [label]="i18n.t(fieldKey(field))"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <p>
                <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
                @if (editing() !== null) {
                  <button type="button" class="btn btn-secondary" (click)="cancel()">
                    {{ i18n.t('common.cancel') }}
                  </button>
                }
              </p>
            </form>
          </section>
          <p class="muted small">{{ i18n.t('pumping.law') }}</p>
        }
      }
    </div>
  `,
})
export default class SitePumping extends SiteLogPage<PumpingPage> {
  protected readonly part = 'pumping';
  protected readonly paths = [JOBS, READINGS];
  protected readonly routes = PUMPING_ROUTES;
  protected readonly days = DAYS;
  protected readonly texts = ['reference', 'holder', 'driller'] as const;

  protected readonly draft = signal(JOB);
  protected readonly editing = signal<PumpingJob | null>(null);
  protected readonly reading = signal(READING);
  /** The job a reading is being typed for. */
  protected readonly open = signal<string | null>(null);

  protected readonly jobs = computed(() => this.merged<PumpingJob>(this.data()?.jobs, JOBS));
  private readonly readings = computed(() =>
    this.merged<PumpingReading>(this.data()?.readings, READINGS, (jobId) => ({ jobId })),
  );
  protected readonly lower = computed(
    () => new Set(this.jobs().flatMap(({ id }) => [...lowerReadings(this.readingsOf(id))])),
  );

  protected readingsOf(jobId: string): Shown<PumpingReading>[] {
    return this.readings()
      .filter((reading) => reading.jobId === jobId)
      .sort((a, b) => a.readOn.localeCompare(b.readOn));
  }

  protected fieldKey(field: string): MessageKey {
    return `pumping.${field}` as MessageKey;
  }

  protected facts(job: PumpingJob): string {
    const day = (key: MessageKey, value: string | null): string | null =>
      value === null ? null : `${this.i18n.t(key)} ${this.i18n.formatLocalDate(value)}`;
    return [
      job.reference,
      job.holder && `${this.i18n.t('pumping.holder')}: ${job.holder}`,
      job.driller && `${this.i18n.t('pumping.driller')}: ${job.driller}`,
      day('pumping.acknowledgedOn', job.acknowledgedOn),
      day('pumping.startedOn', job.startedOn),
      day('pumping.stoppedOn', job.stoppedOn),
      job.litresPerHour === null
        ? null
        : this.i18n.t('pumping.perHour', { volume: this.volume(job.litresPerHour) }),
      job.route && this.i18n.t(`pumping.route.${job.route}`),
    ]
      .filter(Boolean)
      .join(' · ');
  }

  private volume(litres: number): string {
    return cubicMetres(litres, this.i18n.locale());
  }
  protected readingLine(reading: PumpingReading): string {
    return `${this.i18n.formatLocalDate(reading.readOn)} · ${reading.meter} · ${this.volume(reading.litres)} m³`;
  }

  /** Advice for a site in Flanders, or where nobody recorded the region. */
  protected notes(job: PumpingJob): string[] {
    const region = this.data()?.region ?? null;
    if (region !== null && region !== 'flanders') return [];
    const asked = readingAsked(job, this.readingsOf(job.id), this.today());
    const day = (date: string): string => this.i18n.formatLocalDate(date);
    const next =
      job.startedOn !== null && job.startedOn >= this.today() && !outsideRhythm(job)
        ? firstReadingDays(job.startedOn)
        : [];
    return [
      ...(asked === null ? [] : [this.i18n.t(`pumping.asked.${asked}`)]),
      ...(next.length === 0
        ? []
        : [this.i18n.t('pumping.firstDays', { days: next.map(day).join(', ') })]),
      ...(outsideRhythm(job) ? [this.i18n.t('pumping.outsideRhythm')] : []),
      ...(needsConsent(job)
        ? [
            job.consentOn === null
              ? this.i18n.t('pumping.consentMissing')
              : this.i18n.t('pumping.consentOf', {
                  date: day(job.consentOn),
                  reference: job.consentReference ?? '—',
                }),
          ]
        : []),
      ...(mayNeedReturn(job) ? [this.i18n.t('pumping.return')] : []),
      ...(capacityUnknown(job) ? [this.i18n.t('pumping.capacityUnknown')] : []),
    ];
  }

  protected set(field: keyof typeof JOB, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
  protected setReading(field: keyof typeof READING, value: string): void {
    this.reading.update((draft) => ({ ...draft, [field]: value }));
  }
  /** Starts with the meter read last. */
  protected startReading(jobId: string): void {
    this.open.set(jobId);
    this.reading.set({ ...READING, meter: this.readingsOf(jobId).at(-1)?.meter ?? '' });
  }

  protected edit(job: PumpingJob): void {
    this.editing.set(job);
    this.draft.set({
      label: job.label,
      reference: job.reference ?? '',
      acknowledgedOn: job.acknowledgedOn ?? '',
      holder: job.holder ?? '',
      driller: job.driller ?? '',
      startedOn: job.startedOn ?? '',
      stoppedOn: job.stoppedOn ?? '',
      capacity:
        job.litresPerHour === null ? '' : String(job.litresPerHour / 1000).replace('.', ','),
      route: job.route ?? '',
      consentOn: job.consentOn ?? '',
      consentReference: job.consentReference ?? '',
      returnCheckedYear: job.returnCheckedYear === null ? '' : String(job.returnCheckedYear),
    });
    document.getElementById('pumping-form')?.scrollIntoView();
  }
  protected cancel(): void {
    this.editing.set(null);
    this.draft.set(JOB);
  }

  private notANumber(): void {
    this.run.message.set({ text: this.i18n.t('pumping.error.number'), error: true });
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const { capacity, returnCheckedYear, ...draft } = this.draft();
    const litresPerHour = capacity.trim() === '' ? null : thousandths(capacity);
    if (litresPerHour === undefined) {
      this.notANumber();
      return;
    }
    const editing = this.editing();
    const body = {
      ...Object.fromEntries(
        Object.entries(draft).map(([field, value]) => [field, value.trim() || null]),
      ),
      litresPerHour,
      returnCheckedYear: returnCheckedYear === '' ? null : Number(returnCheckedYear),
    };
    const done =
      editing === null
        ? await this.add(`/worksites/${this.id()}/pumping-jobs`, body)
        : await this.run.do(
            () =>
              this.api.send('PUT', `/pumping-jobs/${editing.id}`, {
                ...body,
                version: editing.version,
              }),
            'records.saved',
          );
    if (done) this.cancel();
  }

  protected async saveReading(event: Event, jobId: string): Promise<void> {
    event.preventDefault();
    const draft = this.reading();
    const litres = thousandths(draft.volume);
    if (litres === undefined) {
      this.notANumber();
      return;
    }
    const done = await this.add(`/pumping-jobs/${jobId}/readings`, {
      meter: draft.meter.trim(),
      readOn: draft.readOn || this.today(),
      litres,
    });
    if (done) this.open.set(null);
  }
}
