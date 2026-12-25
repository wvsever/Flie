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
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { PhotoQueue } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import {
  FINDING_NOTE_MAX,
  findingBody,
  findingsPath,
  INSTALLATIONS,
  instantOf,
  isFindingFor,
  KLIP_REFERENCE_MAX,
  localNow,
  specialWorks,
  OFFSET_CM_MAX,
  TOLD_WHOM_MAX,
  withQueuedFindings,
  type GroundFinding,
  type GroundWorks,
  type GroundWorksPage,
  type Installation,
  type ShownFinding,
  type Situation,
  type SpecialWorks,
} from '../shared/ground-works';
import { resizeForUpload } from '../shared/photo-resize';
import { shiftDays } from '../shared/today';
import { requestedTooEarly, walloonNotice } from './ground-works-notes';
import { GroundSpecialFields, GroundSpecialSteps, PIPELINE_DAYS } from './ground-works-special';

const KNOWN_REASONS = new Set([
  'stale-version',
  'mutation-reused',
  'too-many-findings',
  'too-many-photos',
  'future',
  'before-request',
  'before-notice',
]);

/** A problem reason as a message: this page's own wording, or the app's. */
function reasonKey(status: number, reason: string | null): MessageKey {
  if (reason !== null && KNOWN_REASONS.has(reason))
    return `groundWorks.error.${reason}` as MessageKey;
  return new ApiError(status, reason, null).messageKey();
}

/**
 * Ground works and utility plans of one work order (BC27, ADR 0066). Records only: the office
 * types the "mechanical ground works" mark, the KLIP request reference and its days by hand; a
 * worker or supervisor records a cable or pipe the plans did not show, or not where they showed
 * it, also offline: it waits in the phone's outbox under its own id and is sent once, and its
 * photos wait in the photo queue until it has reached the server. The office records which
 * organisation it told and when. Nothing here decides whether work may start or blocks anything.
 */
@Component({
  selector: 'flie-ground-works',
  imports: [RouterLink, GroundSpecialFields, GroundSpecialSteps],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .gw-finding {
      display: grid;
      gap: 0.375rem;
      padding: 0.75rem 0;
      border-top: 1px solid var(--border);
    }
    .gw-finding:first-child {
      border-top: 0;
    }
    .gw-finding p {
      margin: 0;
      overflow-wrap: anywhere;
    }
    .gw-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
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
    .thumbs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .thumbs img {
      width: 72px;
      height: 72px;
      object-fit: cover;
      border-radius: 8px;
      display: block;
    }
    textarea {
      width: 100%;
      min-height: 4.5rem;
      padding: 0.75rem;
      font: inherit;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--muted);
      border-radius: 8px;
    }
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
    }
    .gw-dl {
      display: grid;
      grid-template-columns: max-content minmax(0, 1fr);
      gap: 0.25rem 0.75rem;
      margin: 0;
    }
    .gw-dl dd {
      margin: 0;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p>
          <a [routerLink]="backLink()">{{ i18n.t('groundWorks.back') }}</a>
        </p>
        <h1>{{ i18n.t('groundWorks.title') }}</h1>
        @if (page(); as p) {
          <p class="muted">
            {{ p.workOrder.title }} · {{ p.workOrder.worksiteLabel }} ·
            {{
              i18n.t('workOrders.planned', { date: i18n.formatLocalDate(p.workOrder.plannedOn) })
            }}
          </p>
        }
        @if (offline()) {
          <p class="notice" role="status">{{ i18n.t('groundWorks.offline') }}</p>
        }
      </header>

      @if (message(); as m) {
        <p class="notice" [class.notice-error]="m.error" [attr.role]="m.error ? 'alert' : 'status'">
          {{ m.text }}
        </p>
      }

      @if (page(); as p) {
        @if (p.canEdit || p.record?.flagged) {
          <section class="card" aria-labelledby="gw-record-heading">
            <h2 id="gw-record-heading">{{ i18n.t('groundWorks.recordTitle') }}</h2>
            <p class="small muted">{{ i18n.t('groundWorks.recordHint') }}</p>
            @if (p.canEdit) {
              <form class="form" (submit)="save($event)">
                <label class="choice">
                  <input
                    type="checkbox"
                    [checked]="flagged()"
                    (change)="flagged.set($any($event.target).checked)"
                  />
                  {{ i18n.t('groundWorks.flagged') }}
                </label>
                <div class="field">
                  <label class="field-label" for="gw-reference">{{
                    i18n.t('groundWorks.reference')
                  }}</label>
                  <input
                    id="gw-reference"
                    [maxLength]="referenceMax"
                    autocomplete="off"
                    [value]="reference()"
                    (input)="reference.set($any($event.target).value)"
                  />
                </div>
                <div class="form-row">
                  <div class="field grow">
                    <label class="field-label" for="gw-requested">{{
                      i18n.t('groundWorks.requestedOn')
                    }}</label>
                    <input
                      id="gw-requested"
                      type="date"
                      [max]="today()"
                      [value]="requestedOn()"
                      (input)="requestedOn.set($any($event.target).value)"
                    />
                  </div>
                  <div class="field grow">
                    <label class="field-label" for="gw-received">{{
                      i18n.t('groundWorks.plansReceivedOn')
                    }}</label>
                    <input
                      id="gw-received"
                      type="date"
                      [max]="today()"
                      [value]="plansReceivedOn()"
                      (input)="plansReceivedOn.set($any($event.target).value)"
                    />
                  </div>
                </div>
                @if (early()) {
                  <p class="notice small" role="note">{{ i18n.t('groundWorks.early') }}</p>
                }
                @if (p.workOrder.region === 'flanders') {
                  <p class="small muted" data-klip-registration>
                    {{ i18n.t('groundWorks.registration') }}
                  </p>
                }
                <flie-ground-special-fields
                  [value]="special()"
                  (valueChange)="special.set($event)"
                  [today]="today()"
                  [plannedOn]="p.workOrder.plannedOn"
                  [region]="p.workOrder.region ?? null"
                />
                <button type="submit" class="btn btn-primary" [disabled]="busy()">
                  {{ i18n.t('groundWorks.save') }}
                </button>
              </form>
            } @else if (p.record; as r) {
              <dl class="gw-dl">
                <dt>{{ i18n.t('groundWorks.reference') }}</dt>
                <dd>{{ r.klipReference ?? i18n.t('groundWorks.notRecorded') }}</dd>
                <dt>{{ i18n.t('groundWorks.requestedOn') }}</dt>
                <dd>{{ dateOr(r.requestedOn) }}</dd>
                <dt>{{ i18n.t('groundWorks.plansReceivedOn') }}</dt>
                <dd>{{ dateOr(r.plansReceivedOn) }}</dd>
                @if (r.nearPipeline) {
                  @for (day of pipelineDays; track day.field) {
                    <dt>{{ i18n.t(day.label) }}</dt>
                    <dd>{{ dateOr(r[day.field] ?? null) }}</dd>
                  }
                }
              </dl>
            }
            @if (p.record; as r) {
              <p class="small muted">
                {{
                  i18n.t('groundWorks.updated', { name: r.updatedByName, date: day(r.updatedAt) })
                }}
              </p>
            }
          </section>
        }
        @if (p.record?.flagged) {
          <flie-ground-special-steps [works]="recorded()" />
        }
      }

      <section class="card" aria-labelledby="gw-findings-heading">
        <h2 id="gw-findings-heading">{{ i18n.t('groundWorks.findingsTitle') }}</h2>
        <p class="small muted">{{ i18n.t('groundWorks.findingsHint') }}</p>
        @for (action of rejected(); track action.id) {
          <div class="notice notice-error" role="alert">
            <p>{{ i18n.t('groundWorks.notSent', { reason: i18n.t(rejectedKey(action)) }) }}</p>
            <button type="button" class="btn btn-secondary" (click)="discard(action.id)">
              {{ i18n.t('workOrders.discard') }}
            </button>
          </div>
        }
        <ul class="rows" aria-live="polite">
          @for (finding of shown(); track finding.id; let n = $index) {
            <li class="gw-finding" [id]="'gw-finding-' + finding.id">
              <p>
                <strong>{{ i18n.t(installationKey(finding.installation)) }}</strong> ·
                {{ situationText(finding) }}
                @if (finding.damaged) {
                  · <span class="badge">{{ i18n.t('groundWorks.damaged') }}</span>
                }
              </p>
              @if (finding.note) {
                <p>{{ finding.note }}</p>
              }
              <p class="small muted">
                {{
                  i18n.t('groundWorks.recorded', {
                    name: finding.recordedByName,
                    date: moment(finding.recordedAt),
                  })
                }}
              </p>
              @if (finding.waiting) {
                <p class="small" role="status">{{ i18n.t('groundWorks.waiting') }}</p>
              }
              @if (walloon() && !finding.waiting) {
                <div class="notice small" role="note">
                  <p>{{ i18n.t('groundWorks.walloon') }}</p>
                  <p>
                    {{ i18n.t('groundWorks.receivedAt', { date: moment(finding.recordedAt) }) }}
                  </p>
                </div>
              }
              @if (finding.photos.length > 0) {
                <ul class="thumbs">
                  @for (photo of finding.photos; track photo.id; let p = $index) {
                    <li>
                      <a [href]="photoUrl(finding.id, photo.id)" target="_blank" rel="noopener">
                        <img
                          [src]="photoUrl(finding.id, photo.id)"
                          [alt]="i18n.t('groundWorks.photoAlt', { n: p + 1, finding: n + 1 })"
                          loading="lazy"
                          width="72"
                          height="72"
                        />
                      </a>
                    </li>
                  }
                </ul>
              }
              @for (item of queuedFor(finding.id); track item.id) {
                <p class="small">
                  @if (queue.progress().get(item.id); as percent) {
                    {{ i18n.t('photos.uploading', { percent }) }}
                  } @else if (item.state === 'failed') {
                    {{ i18n.t('photos.refused') }}
                  } @else {
                    {{ i18n.t('photos.waiting') }}
                  }
                  <button type="button" class="link-button" (click)="queue.remove(item.id)">
                    {{ i18n.t('photos.remove') }}
                  </button>
                </p>
              }
              @if (finding.toldWhom; as whom) {
                <p class="small">
                  {{
                    i18n.t('groundWorks.told', {
                      whom,
                      date: moment(finding.toldAt ?? ''),
                      name: finding.toldByName ?? '',
                    })
                  }}
                </p>
              } @else if (!finding.waiting) {
                <p class="small">
                  <span class="badge" data-status="pending">{{
                    i18n.t('groundWorks.notTold')
                  }}</span>
                </p>
              }
              <div class="gw-actions">
                <label class="btn btn-secondary file-button">
                  {{ i18n.t('photos.add') }}
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    (change)="photoFor(finding.id, $event)"
                  />
                </label>
                @if (canReport() && !finding.waiting && reporting() !== finding.id) {
                  <button type="button" class="btn btn-secondary" (click)="startReport(finding)">
                    {{
                      finding.toldWhom
                        ? i18n.t('groundWorks.correctTold')
                        : i18n.t('groundWorks.recordTold')
                    }}
                  </button>
                }
              </div>
              @if (reporting() === finding.id) {
                <form class="form" (submit)="report($event, finding)">
                  <div class="field">
                    <label class="field-label" for="gw-whom">{{
                      i18n.t('groundWorks.toldWhom')
                    }}</label>
                    <input
                      id="gw-whom"
                      required
                      [maxLength]="toldWhomMax"
                      [value]="toldWhom()"
                      (input)="toldWhom.set($any($event.target).value)"
                    />
                    <p class="small muted">{{ i18n.t('groundWorks.toldWhomHint') }}</p>
                  </div>
                  <div class="field">
                    <label class="field-label" for="gw-when">{{
                      i18n.t('groundWorks.toldAt')
                    }}</label>
                    <input
                      id="gw-when"
                      type="datetime-local"
                      required
                      [max]="nowLocal()"
                      [value]="toldAt()"
                      (input)="toldAt.set($any($event.target).value)"
                    />
                  </div>
                  <div class="gw-actions">
                    <button
                      type="submit"
                      class="btn btn-primary"
                      [disabled]="busy() || toldWhom().trim() === '' || toldAt() === ''"
                    >
                      {{ i18n.t('groundWorks.save') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="reporting.set(null)">
                      {{ i18n.t('workOrders.cancel') }}
                    </button>
                  </div>
                </form>
              }
            </li>
          } @empty {
            @if (loaded()) {
              <li class="muted">{{ i18n.t('groundWorks.noFindings') }}</li>
            }
          }
        </ul>

        <form class="form" (submit)="record($event)">
          <h3>{{ i18n.t('groundWorks.newFinding') }}</h3>
          <div class="field">
            <label class="field-label" for="gw-installation">{{
              i18n.t('groundWorks.installation')
            }}</label>
            <select id="gw-installation" (change)="installation.set($any($event.target).value)">
              @for (kind of installations; track kind) {
                <option [value]="kind" [selected]="kind === installation()">
                  {{ i18n.t(installationKey(kind)) }}
                </option>
              }
            </select>
          </div>
          <fieldset class="field">
            <legend class="field-label">{{ i18n.t('groundWorks.situation') }}</legend>
            <label class="choice">
              <input
                type="radio"
                name="gw-situation"
                value="not-on-plan"
                [checked]="situation() === 'not-on-plan'"
                (change)="situation.set('not-on-plan')"
              />
              {{ i18n.t('groundWorks.situation.not-on-plan') }}
            </label>
            <label class="choice">
              <input
                type="radio"
                name="gw-situation"
                value="elsewhere"
                [checked]="situation() === 'elsewhere'"
                (change)="situation.set('elsewhere')"
              />
              {{ i18n.t('groundWorks.situation.elsewhere') }}
            </label>
          </fieldset>
          @if (situation() === 'elsewhere') {
            <div class="field">
              <label class="field-label" for="gw-offset">{{ i18n.t('groundWorks.offset') }}</label>
              <input
                id="gw-offset"
                type="number"
                inputmode="numeric"
                min="0"
                [max]="offsetMax"
                step="1"
                [value]="offset()"
                (input)="offset.set($any($event.target).value)"
              />
            </div>
          }
          <label class="choice">
            <input
              type="checkbox"
              [checked]="damaged()"
              (change)="damaged.set($any($event.target).checked)"
            />
            {{ i18n.t('groundWorks.damagedField') }}
          </label>
          <div class="field">
            <label class="field-label" for="gw-note">{{ i18n.t('groundWorks.note') }}</label>
            <textarea
              id="gw-note"
              rows="2"
              [maxLength]="noteMax"
              [value]="note()"
              (input)="note.set($any($event.target).value)"
            ></textarea>
          </div>
          <div class="gw-actions">
            <label class="btn btn-secondary file-button">
              {{
                newPhoto() === null
                  ? i18n.t('groundWorks.withPhoto')
                  : i18n.t('groundWorks.photoChosen')
              }}
              <input
                type="file"
                accept="image/*"
                capture="environment"
                (change)="pickNew($event)"
              />
            </label>
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('groundWorks.recordFinding') }}
            </button>
          </div>
        </form>
      </section>
    </div>
  `,
})
export default class GroundWorksPageComponent implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly queue = inject(PhotoQueue);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly outbox = inject(Outbox);
  private readonly session = inject(Session);

  /** The work order, from the route. */
  readonly id = input.required<string>();

  protected readonly referenceMax = KLIP_REFERENCE_MAX;
  protected readonly noteMax = FINDING_NOTE_MAX;
  protected readonly toldWhomMax = TOLD_WHOM_MAX;
  protected readonly offsetMax = OFFSET_CM_MAX;
  protected readonly installations = INSTALLATIONS;
  protected readonly pipelineDays = PIPELINE_DAYS;

  protected readonly page = signal<GroundWorksPage | null>(null);
  protected readonly loaded = signal(false);
  protected readonly offline = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  // The office's record.
  protected readonly flagged = signal(true);
  protected readonly reference = signal('');
  protected readonly requestedOn = signal('');
  protected readonly plansReceivedOn = signal('');
  /** Near a transport pipeline or a gas pipe (ADR 0090), as typed. */
  protected readonly special = signal<SpecialWorks>(specialWorks(null));
  /** The same as last saved: what the crew reads. */
  protected readonly recorded = computed(() => specialWorks(this.page()?.record ?? null));

  // A new finding.
  protected readonly installation = signal<Installation>('unknown');
  protected readonly situation = signal<Situation>('not-on-plan');
  protected readonly offset = signal('');
  protected readonly damaged = signal(false);
  protected readonly note = signal('');
  protected readonly newPhoto = signal<Blob | null>(null);

  // Whom the office told.
  protected readonly reporting = signal<string | null>(null);
  protected readonly toldWhom = signal('');
  protected readonly toldAt = signal('');
  protected readonly nowLocal = signal(localNow());

  protected readonly today = computed(() =>
    new Intl.DateTimeFormat('en-CA', { timeZone: this.company.timeZone() }).format(new Date()),
  );
  protected readonly canReport = computed(() => this.page()?.canReport ?? false);
  /**
   * ADR 0069 (b): the Walloon 24-hour note on each finding, for the office only. The region comes
   * only to administrators and the site's supervisor, so a worker's page never shows it. The
   * note is the same before and after 24 hours: no countdown, no "late".
   */
  protected readonly walloon = computed(() => {
    const p = this.page();
    return p !== null && p.canReport && walloonNotice(p.workOrder.region);
  });
  /** The company calendar's public holidays around the planned day, for the KLIP count. */
  private readonly holidays = signal<ReadonlySet<string>>(new Set());
  /** ADR 0069 (c): the early-request note on the office's form, on a Flemish site only. */
  protected readonly early = computed(() => {
    const p = this.page();
    return (
      p !== null &&
      p.canEdit &&
      requestedTooEarly(
        p.workOrder.region,
        this.requestedOn(),
        p.workOrder.plannedOn,
        this.holidays(),
      )
    );
  });
  protected readonly backLink = computed(() => {
    const p = this.page();
    return p !== null && (p.canEdit || p.canReport) ? `/sites/${p.workOrder.worksiteId}` : '/';
  });

  private readonly mine = computed(() =>
    this.outbox.actions().filter((action) => isFindingFor(action, this.id())),
  );
  protected readonly shown = computed<ShownFinding[]>(() =>
    withQueuedFindings(
      this.id(),
      this.page()?.findings ?? [],
      this.mine(),
      this.session.user()?.displayName ?? '',
    ),
  );
  protected readonly rejected = computed(() =>
    this.mine().filter((action) => action.state === 'rejected'),
  );

  private readonly onOnline = (): void => {
    void this.refresh();
  };
  private retryTimer: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.queue.load().then(() => this.refresh());
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private cacheKey(): string {
    return `ground-works:${this.id()}`;
  }

  /** Sends what waits in the outbox, then reads the page again. */
  private async refresh(): Promise<void> {
    await this.outbox.sync();
    await this.load();
  }

  /** The server's page, or the copy this phone saw last when offline. */
  private async load(photoAttempts = 3): Promise<void> {
    try {
      const data = await this.api.get<GroundWorksPage>(`/work-orders/${this.id()}/ground-works`);
      this.setPage(data);
      this.offline.set(false);
      await this.cache.put(this.cacheKey(), data);
      const photos = await this.sendPhotos();
      if (photos === 'sent') await this.load(photoAttempts);
      else if (photos === 'retry' && photoAttempts > 0) {
        clearTimeout(this.retryTimer);
        this.retryTimer = setTimeout(
          () => void this.load(photoAttempts - 1),
          (4 - photoAttempts) * 3000,
        );
      }
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status !== 0) {
        this.message.set({ text: this.i18n.t(error.messageKey()), error: true });
      } else {
        const cached = await this.cache.get<GroundWorksPage>(this.cacheKey());
        if (cached !== undefined && this.page() === null) this.setPage(cached);
        this.offline.set(true);
      }
    } finally {
      this.loaded.set(true);
    }
  }

  private setPage(data: GroundWorksPage): void {
    const first = this.page() === null;
    if (first && data.canEdit && data.workOrder.region === 'flanders')
      void this.loadHolidays(data.workOrder.plannedOn);
    this.page.set(data);
    if (first || !this.busy()) this.fillRecord(data.record);
  }

  private fillRecord(record: GroundWorks | null): void {
    this.flagged.set(record?.flagged ?? true);
    this.reference.set(record?.klipReference ?? '');
    this.requestedOn.set(record?.requestedOn ?? '');
    this.plansReceivedOn.set(record?.plansReceivedOn ?? '');
    this.special.set(specialWorks(record));
  }

  /**
   * The company calendar's public holidays in the months before the planned day (administrators
   * read it). Unread, only Saturdays, Sundays and the ten statutory holidays are left out.
   */
  private async loadHolidays(plannedOn: string): Promise<void> {
    try {
      const { entries } = await this.api.get<{
        entries: { kind: string; startsOn: string; endsOn: string }[];
      }>(`/calendar?from=${shiftDays(plannedOn, -120)}&to=${plannedOn}`);
      const days = new Set<string>();
      for (const entry of entries) {
        if (entry.kind !== 'public-holiday') continue;
        for (let day = entry.startsOn; day <= entry.endsOn; day = shiftDays(day, 1)) days.add(day);
      }
      this.holidays.set(days);
    } catch {
      // The note then counts without the company's own holidays.
    }
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.message.set(null);
    this.busy.set(true);
    try {
      const saved = await this.api.send<GroundWorks>(
        'PUT',
        `/work-orders/${this.id()}/ground-works`,
        {
          version: this.page()?.record?.version ?? 0,
          flagged: this.flagged(),
          klipReference: this.reference().trim() === '' ? null : this.reference().trim(),
          requestedOn: this.requestedOn() === '' ? null : this.requestedOn(),
          plansReceivedOn: this.plansReceivedOn() === '' ? null : this.plansReceivedOn(),
          ...this.special(),
        },
      );
      this.page.update((p) => (p === null ? p : { ...p, record: saved }));
      this.fillRecord(saved);
      this.message.set({ text: this.i18n.t('groundWorks.saved'), error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(this.errorKey(error)), error: true });
      if (error instanceof ApiError && error.reason === 'stale-version') await this.load();
    } finally {
      this.busy.set(false);
    }
  }

  /** Records the finding on this phone first, then sends it when there is a connection. */
  protected async record(event: Event): Promise<void> {
    event.preventDefault();
    this.message.set(null);
    const body = findingBody({
      installation: this.installation(),
      situation: this.situation(),
      offsetCm: this.offset(),
      damaged: this.damaged(),
      note: this.note(),
    });
    this.busy.set(true);
    try {
      await this.outbox.add(findingsPath(this.id()), body, {
        title: this.page()?.workOrder.title ?? '',
      });
      const photo = this.newPhoto();
      if (photo !== null && (await this.queue.add('', photo, undefined, body.id)) === 'full')
        this.message.set({ text: this.i18n.t('photos.full'), error: true });
      this.installation.set('unknown');
      this.situation.set('not-on-plan');
      this.offset.set('');
      this.damaged.set(false);
      this.note.set('');
      this.newPhoto.set(null);
      if (this.message() === null)
        this.message.set({ text: this.i18n.t('groundWorks.recordedNotice'), error: false });
    } finally {
      this.busy.set(false);
    }
    await this.refresh();
  }

  protected startReport(finding: GroundFinding): void {
    this.toldWhom.set(finding.toldWhom ?? '');
    this.nowLocal.set(localNow());
    this.toldAt.set(localNow());
    this.reporting.set(finding.id);
  }

  protected async report(event: Event, finding: GroundFinding): Promise<void> {
    event.preventDefault();
    const toldAt = instantOf(this.toldAt());
    if (toldAt === null) return;
    this.message.set(null);
    this.busy.set(true);
    try {
      const updated = await this.api.send<GroundFinding>(
        'POST',
        `/ground-findings/${finding.id}/report`,
        {
          mutationId: crypto.randomUUID(),
          version: finding.version,
          toldWhom: this.toldWhom().trim(),
          toldAt,
        },
      );
      this.page.update((p) =>
        p === null
          ? p
          : { ...p, findings: p.findings.map((f) => (f.id === updated.id ? updated : f)) },
      );
      this.reporting.set(null);
      this.message.set({ text: this.i18n.t('groundWorks.toldSaved'), error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(this.errorKey(error)), error: true });
      if (error instanceof ApiError && error.reason === 'stale-version') await this.load();
    } finally {
      this.busy.set(false);
    }
  }

  protected async discard(id: string): Promise<void> {
    await this.outbox.discard(id);
  }

  protected async pickNew(event: Event): Promise<void> {
    const blob = await this.resized(event);
    if (blob !== null) this.newPhoto.set(blob);
  }

  protected async photoFor(findingId: string, event: Event): Promise<void> {
    const blob = await this.resized(event);
    if (blob === null) return;
    if ((await this.queue.add('', blob, undefined, findingId)) === 'full') {
      this.message.set({ text: this.i18n.t('photos.full'), error: true });
      return;
    }
    await this.refresh();
  }

  private async resized(event: Event): Promise<Blob | null> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return null;
    try {
      return await resizeForUpload(file);
    } catch {
      this.message.set({ text: this.i18n.t('photos.unreadable'), error: true });
      return null;
    }
  }

  /**
   * Uploads waiting photos of findings the server already has; one still in the outbox waits.
   * `sent` when one or more went up, `retry` when one got no answer or was asked to wait.
   */
  private async sendPhotos(): Promise<'sent' | 'retry' | 'none'> {
    const known = new Set(this.page()?.findings.map((finding) => finding.id) ?? []);
    let sent = false;
    for (const item of this.queue.mine()) {
      if (item.findingId === undefined || item.state !== 'waiting' || !known.has(item.findingId))
        continue;
      if (!(await this.queue.upload(item.id))) {
        const failed = this.queue.mine().find((candidate) => candidate.id === item.id);
        if (failed?.state === 'failed') {
          this.message.set({ text: this.i18n.t(reasonKey(409, failed.reason)), error: true });
          continue;
        }
        return 'retry';
      }
      sent = true;
    }
    return sent ? 'sent' : 'none';
  }

  protected queuedFor(findingId: string): readonly { id: string; state: string }[] {
    return this.queue.mine().filter((item) => item.findingId === findingId);
  }

  protected photoUrl(findingId: string, photoId: string): string {
    return `/api/v1/ground-findings/${findingId}/photos/${photoId}`;
  }

  protected installationKey(kind: Installation): MessageKey {
    return `groundWorks.installation.${kind}`;
  }

  protected situationText(finding: GroundFinding): string {
    if (finding.situation === 'elsewhere' && finding.offsetCm !== null)
      return this.i18n.t('groundWorks.elsewhereBy', { cm: finding.offsetCm });
    return this.i18n.t(`groundWorks.situation.${finding.situation}`);
  }

  protected dateOr(date: string | null): string {
    return date === null ? this.i18n.t('groundWorks.notRecorded') : this.i18n.formatLocalDate(date);
  }

  protected day(iso: string): string {
    return this.i18n.formatDate(iso, this.company.timeZone(), 'short');
  }

  /** A day and a time in the company's time zone. */
  protected moment(iso: string): string {
    if (iso === '') return '';
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected rejectedKey(action: OutboxAction): MessageKey {
    return reasonKey(409, action.reason);
  }

  private errorKey(error: unknown): MessageKey {
    if (!(error instanceof ApiError)) return 'error.generic';
    return reasonKey(error.status, error.reason);
  }
}
