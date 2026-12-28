import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  ViewEncapsulation,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { PhotoQueue } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday } from '../shared/today';
import { scrollToHash } from '../shared/scroll-to-hash';
import {
  availableActions,
  bySite,
  countSnags,
  DESCRIPTION_MAX,
  forCompany,
  isLate,
  isSnagAction,
  LOCATION_MAX,
  responsibleCompanies,
  snagActionPath,
  snagLetter,
  snagsPath,
  withQueuedSnags,
  type ShownSnag,
  type SiteSnags as SiteSnagsData,
  type Snag,
  type SnagAction,
  type SnagState,
} from '../shared/snags';
import { LetterMail } from './letter-mail';

const KNOWN_REASONS = new Set([
  'site-archived',
  'too-many-snags',
  'snag-accepted',
  'too-many-photos',
  'stale-version',
  'invalid-transition',
]);

/** A problem reason as a message: the snag list's own wording, or the app's. */
function reasonKey(status: number, reason: string | null): MessageKey {
  if (reason !== null && KNOWN_REASONS.has(reason)) return `snags.error.${reason}` as MessageKey;
  return new ApiError(status, reason, null).messageKey();
}

/**
 * The snag list of one site at handover (BC19, ADR 0040). Anyone assigned to the site today
 * records snags, names who must fix one and reports it fixed, also offline: each change waits in
 * the phone's outbox under its own id and is sent once. Photos are resized on the phone and wait
 * in the photo queue until their snag has reached the server. Managers accept and reopen. The
 * handover list is built and printed in the browser from what the server returned.
 */
@Component({
  selector: 'flie-site-snags',
  imports: [LetterMail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .snags .snag {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0.375rem;
      padding: 0.75rem 0;
      border-top: 1px solid var(--border);
    }
    .snags .snag:first-child {
      border-top: 0;
    }
    .snags .snag p {
      margin: 0;
      overflow-wrap: anywhere;
    }
    .snags .snag-actions,
    .snags .counts {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
    }
    /* A long company name must not widen the page on a narrow phone. */
    .snags .snag-actions select {
      min-width: 0;
      max-width: 100%;
    }
    .snags .file-button input {
      position: absolute;
      width: 1px;
      height: 1px;
      opacity: 0;
    }
    .snags .file-button:focus-within {
      outline: 3px solid var(--focus, #1d4ed8);
      outline-offset: 2px;
    }
    .snags .thumbs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .snags .thumbs img {
      width: 72px;
      height: 72px;
      object-fit: cover;
      border-radius: 8px;
      display: block;
    }
    .snag-handover {
      display: none;
    }
    .snag-handover table {
      width: 100%;
      border-collapse: collapse;
    }
    .snag-handover th,
    .snag-handover td {
      padding: 0.25rem 0.375rem;
      border: 1px solid #999;
      text-align: left;
      vertical-align: top;
    }
    @media print {
      body.printing-snags * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-snags:has(.snag-handover)
        :not(:has(.snag-handover), .snag-handover, .snag-handover *) {
        display: none;
      }
      body.printing-snags .snag-handover,
      body.printing-snags .snag-handover * {
        visibility: visible;
      }
      body.printing-snags .snag-handover {
        display: block;
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <section class="card snags" [attr.aria-labelledby]="'snags-heading-' + siteId()">
      <h2 [id]="'snags-heading-' + siteId()">
        {{ heading() ? i18n.t('snags.titleFor', { site: siteLabel() }) : i18n.t('snags.title') }}
      </h2>
      <p class="counts small" role="status">
        <strong>{{ i18n.t('snags.openCount', { count: counts().open }) }}</strong>
        <span>{{ i18n.t('snags.fixedCount', { count: counts().fixed }) }}</span>
        <span>{{ i18n.t('snags.acceptedCount', { count: counts().accepted }) }}</span>
        @if (projectCounts(); as project) {
          <span>· {{ i18n.t('snags.projectOpen', { count: project.open }) }}</span>
        }
      </p>
      @if (offline()) {
        <p class="muted small">{{ i18n.t('snags.offline') }}</p>
      }
      @if (message(); as message) {
        <p class="small" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
      @for (action of rejected(); track action.id) {
        <p class="notice notice-error small" role="alert">
          {{ i18n.t('snags.rejected', { reason: i18n.t(rejectedKey(action)) }) }}
          <button type="button" class="link-button" (click)="discard(action.id)">
            {{ i18n.t('photos.remove') }}
          </button>
        </p>
      }

      <ul class="rows">
        @for (snag of shown(); track snag.id; let n = $index) {
          <li class="snag" [id]="'snag-' + snag.id">
            <p>
              <strong>{{ n + 1 }}. {{ snag.location }}</strong>
              <span class="badge" [attr.data-status]="badge(snag.state)">{{
                i18n.t(stateKey(snag.state))
              }}</span>
              @if (snag.waiting) {
                <span class="muted small">{{ i18n.t('snags.waiting') }}</span>
              }
            </p>
            <p>{{ snag.description }}</p>
            <p class="small muted">
              {{
                i18n.t('snags.recorded', { name: snag.recordedByName, date: day(snag.recordedAt) })
              }}
              @if (snag.workOrderTitle; as title) {
                · {{ i18n.t('snags.workOrder', { title }) }}
              }
            </p>
            @if (late(snag)) {
              <p class="small notice-error" data-late>
                {{ i18n.t('snags.late', { date: i18n.formatLocalDate(snag.fixBy ?? '') }) }}
              </p>
            }
            @if (snag.photos.length > 0) {
              <ul class="thumbs">
                @for (photo of snag.photos; track photo.id; let p = $index) {
                  <li>
                    <a [href]="photoUrl(snag.id, photo.id)" target="_blank" rel="noopener">
                      <img
                        [src]="photoUrl(snag.id, photo.id)"
                        [alt]="i18n.t('snags.photoAlt', { n: p + 1, location: snag.location })"
                        loading="lazy"
                        width="72"
                        height="72"
                      />
                    </a>
                  </li>
                }
              </ul>
            }
            @for (item of queuedFor(snag.id); track item.id) {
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
            <div class="snag-actions">
              @if (snag.state !== 'accepted') {
                <label class="field-label small" [for]="'snag-party-' + snag.id">{{
                  i18n.t('snags.responsible')
                }}</label>
                <select
                  [id]="'snag-party-' + snag.id"
                  [disabled]="busy()"
                  (change)="assign(snag, $any($event.target).value)"
                >
                  <option value="" [selected]="snag.responsibleEmployerId === null">
                    {{ i18n.t('snags.nobody') }}
                  </option>
                  @for (party of parties(); track party.id) {
                    <option [value]="party.id" [selected]="party.id === snag.responsibleEmployerId">
                      {{ partyLabel(party) }}
                    </option>
                  }
                </select>
                <label class="field-label small" [for]="'snag-ready-' + snag.id">{{
                  i18n.t('snags.fixBy')
                }}</label>
                <input
                  type="date"
                  [id]="'snag-ready-' + snag.id"
                  [disabled]="busy()"
                  [value]="dayOf(snag)"
                  (input)="typeDay(snag.id, $any($event.target).value)"
                />
                @if (dayOf(snag) !== (snag.fixBy ?? '')) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    (click)="saveDay(snag)"
                  >
                    {{ i18n.t('snags.saveDay') }}
                  </button>
                }
              } @else {
                <span class="small">{{
                  i18n.t('snags.responsibleIs', {
                    name: snag.responsibleName ?? i18n.t('snags.nobody'),
                  })
                }}</span>
              }
              @for (action of actionsFor(snag); track action) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="act(snag, action)"
                >
                  {{ i18n.t(actionKey(action)) }}
                </button>
              }
              @if (snag.state !== 'accepted') {
                <label class="btn btn-secondary file-button">
                  {{ i18n.t('photos.add') }}
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    (change)="photoFor(snag.id, $event)"
                  />
                </label>
              }
            </div>
          </li>
        } @empty {
          @if (loaded()) {
            <li class="muted">{{ i18n.t('snags.none') }}</li>
          }
        }
      </ul>

      @if (siteActive()) {
        <form class="form" (submit)="record($event)">
          <h3>{{ i18n.t('snags.new') }}</h3>
          <div class="field">
            <label class="field-label" [for]="'snag-location-' + siteId()">{{
              i18n.t('snags.location')
            }}</label>
            <input
              [id]="'snag-location-' + siteId()"
              required
              [attr.maxlength]="locationMax"
              [value]="location()"
              (input)="location.set($any($event.target).value)"
            />
          </div>
          <div class="field">
            <label class="field-label" [for]="'snag-description-' + siteId()">{{
              i18n.t('snags.description')
            }}</label>
            <textarea
              [id]="'snag-description-' + siteId()"
              rows="2"
              required
              [attr.maxlength]="descriptionMax"
              [value]="description()"
              (input)="description.set($any($event.target).value)"
            ></textarea>
          </div>
          <div class="form-row">
            <div class="field">
              <label class="field-label" [for]="'snag-new-party-' + siteId()">{{
                i18n.t('snags.responsible')
              }}</label>
              <select
                [id]="'snag-new-party-' + siteId()"
                (change)="party.set($any($event.target).value)"
              >
                <option value="" [selected]="party() === ''">{{ i18n.t('snags.nobody') }}</option>
                @for (option of parties(); track option.id) {
                  <option [value]="option.id" [selected]="option.id === party()">
                    {{ partyLabel(option) }}
                  </option>
                }
              </select>
            </div>
            <div class="field">
              <label class="field-label" [for]="'snag-new-ready-' + siteId()">{{
                i18n.t('snags.fixBy')
              }}</label>
              <input
                type="date"
                [id]="'snag-new-ready-' + siteId()"
                [value]="fixBy()"
                (input)="fixBy.set($any($event.target).value)"
              />
            </div>
            @if (workOrders().length > 0) {
              <div class="field">
                <label class="field-label" [for]="'snag-order-' + siteId()">{{
                  i18n.t('snags.linkWorkOrder')
                }}</label>
                <select
                  [id]="'snag-order-' + siteId()"
                  (change)="workOrderId.set($any($event.target).value)"
                >
                  <option value="" [selected]="workOrderId() === ''">—</option>
                  @for (order of workOrders(); track order.id) {
                    <option [value]="order.id" [selected]="order.id === workOrderId()">
                      {{ order.title }}
                    </option>
                  }
                </select>
              </div>
            }
          </div>
          <label class="btn btn-secondary file-button">
            {{ newPhoto() === null ? i18n.t('snags.withPhoto') : i18n.t('snags.photoChosen') }}
            <input type="file" accept="image/*" capture="environment" (change)="pickNew($event)" />
          </label>
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="busy() || location().trim() === '' || description().trim() === ''"
          >
            {{ i18n.t('snags.record') }}
          </button>
        </form>
      }

      @if (printCompanies().length > 0) {
        <div class="field">
          <label class="field-label" [for]="'snag-print-for-' + siteId()">{{
            i18n.t(admin() ? 'snags.printOrMailFor' : 'snags.printFor')
          }}</label>
          <select
            [id]="'snag-print-for-' + siteId()"
            (change)="chooseCompany($any($event.target).value)"
          >
            <option value="" [selected]="printEmployer() === ''">
              {{ i18n.t('snags.printAll') }}
            </option>
            @for (party of printCompanies(); track party.id) {
              <option [value]="party.id" [selected]="printEmployer() === party.id">
                {{ party.name }}
              </option>
            }
          </select>
        </div>
      }
      <p class="snag-actions">
        <button
          type="button"
          class="btn btn-secondary"
          [disabled]="shown().length === 0"
          (click)="print(false)"
        >
          {{ i18n.t('snags.printSite') }}
        </button>
        @if (projectId() !== null && admin()) {
          <button type="button" class="btn btn-secondary" (click)="print(true)">
            {{ i18n.t('snags.printProject') }}
          </button>
        }
        @if (mailable(); as to) {
          <button
            type="button"
            class="btn btn-secondary"
            [attr.aria-expanded]="mailing() !== null"
            (click)="mail(to)"
          >
            {{ i18n.t('snags.mail', { company: to.name }) }}
          </button>
        }
      </p>
      @if (mailing(); as mailing) {
        <flie-letter-mail
          kind="snag-list"
          whenOff="snags.mailOff"
          [subjectId]="siteId()"
          [companyId]="mailing.companyId"
          [title]="mailing.title"
          [paragraphs]="mailing.paragraphs"
          [writtenOn]="mailing.writtenOn"
          [canSend]="siteActive() && mailing.open > 0"
        />
      }

      @if (admin()) {
        <p class="small muted">{{ i18n.t('snags.knownDefects') }}</p>
      }

      <!-- The handover list, shown only while printing. -->
      <article class="snag-handover" [attr.aria-hidden]="!printing()">
        <h1>{{ company.name() }} · {{ i18n.t('snags.handoverTitle') }}</h1>
        <p>{{ i18n.t('snags.printedOn', { date: day(printedAt()) }) }}</p>
        @for (group of printGroups(); track group.siteLabel) {
          <h2>{{ group.siteLabel }}</h2>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>{{ i18n.t('snags.location') }}</th>
                <th>{{ i18n.t('snags.description') }}</th>
                <th>{{ i18n.t('snags.responsible') }}</th>
                <th>{{ i18n.t('snags.state') }}</th>
                <th>{{ i18n.t('snags.photos') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (snag of group.snags; track snag.id; let n = $index) {
                <tr>
                  <td>{{ n + 1 }}</td>
                  <td>{{ snag.location }}</td>
                  <td>{{ snag.description }}</td>
                  <td>
                    {{ snag.responsibleName ?? i18n.t('snags.nobody') }}
                    <!-- Agreed with that company; the customer's list does not show it. -->
                    @if (printEmployer() !== '' && snag.state === 'open' && snag.fixBy) {
                      ({{ i18n.t('snags.readyBy', { date: i18n.formatLocalDate(snag.fixBy) }) }})
                    }
                  </td>
                  <td>
                    {{ i18n.t(stateKey(snag.state)) }}
                    ({{ i18n.t('snags.since', { date: day(snag.stateSince) }) }})
                  </td>
                  <td>{{ snag.photos.length }}</td>
                </tr>
              }
            </tbody>
          </table>
          <p>{{ i18n.t('snags.summary', countsOf(group.snags)) }}</p>
        }
        <p>{{ i18n.t('snags.noLegal') }}</p>
      </article>
    </section>
  `,
})
export class SiteSnags implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  protected readonly queue = inject(PhotoQueue);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly outbox = inject(Outbox);
  private readonly session = inject(Session);

  readonly siteId = input.required<string>();
  readonly siteLabel = input('');
  readonly projectId = input<string | null>(null);
  readonly siteActive = input(true);
  /** True for administrators, who may print a whole project's list. */
  readonly admin = input(false);
  /** True where the card names its site, as on Today. */
  readonly heading = input(false);

  protected readonly locationMax = LOCATION_MAX;
  protected readonly descriptionMax = DESCRIPTION_MAX;
  private readonly data = signal<SiteSnagsData | null>(null);
  private readonly projectSnags = signal<readonly Snag[] | null>(null);
  protected readonly loaded = signal(false);
  protected readonly offline = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly printing = signal(false);
  protected readonly printedAt = signal(new Date().toISOString());
  private readonly printProject = signal(false);

  protected readonly location = signal('');
  protected readonly description = signal('');
  protected readonly party = signal('');
  protected readonly fixBy = signal('');
  /** Days typed but not saved, by snag: a date field reports every part that is typed. */
  private readonly typedDays = signal<ReadonlyMap<string, string>>(new Map());
  protected readonly workOrderId = signal('');
  protected readonly newPhoto = signal<Blob | null>(null);

  protected readonly parties = computed(() => this.data()?.parties ?? []);
  protected readonly workOrders = computed(() => this.data()?.workOrders ?? []);
  private readonly siteActions = computed(() =>
    this.outbox.actions().filter((action) => isSnagAction(action)),
  );
  protected readonly shown = computed<ShownSnag[]>(() => {
    const pending = this.siteActions().filter((action) => action.state === 'pending');
    // Changes the server confirmed since the list was read still show, but no longer as waiting.
    return withQueuedSnags(
      this.siteId(),
      this.data()?.snags ?? [],
      [...this.outbox.confirmed(), ...pending],
      this.parties(),
      this.session.user()?.displayName ?? '',
    ).map((snag) =>
      snag.waiting && !pending.some((action) => touches(action, snag.id))
        ? { ...snag, waiting: false }
        : snag,
    );
  });
  protected readonly counts = computed(() => countSnags(this.shown()));
  protected readonly projectCounts = computed(() => {
    const snags = this.projectSnags();
    return snags === null ? null : countSnags(snags);
  });
  protected readonly rejected = computed(() =>
    this.siteActions().filter(
      (action) =>
        action.state === 'rejected' &&
        (action.path === snagsPath(this.siteId()) ||
          this.shown().some((snag) => touches(action, snag.id))),
    ),
  );
  /** One company to print the list for, chosen in the browser; '' prints every snag. */
  protected readonly printEmployer = signal('');
  protected readonly printCompanies = computed(() => responsibleCompanies(this.shown()));
  /** The other company an administrator chose above; its list can go by e-mail (ADR 0190). */
  protected readonly mailable = computed(() => {
    const id = this.printEmployer();
    if (!this.admin() || this.parties().some((party) => party.id === id && party.ownCompany))
      return null;
    return this.printCompanies().find((company) => company.id === id) ?? null;
  });
  /** The letter being written, as the list was when it was opened. */
  protected readonly mailing = signal<
    (ReturnType<typeof snagLetter> & { companyId: string; open: number; writtenOn: string }) | null
  >(null);
  protected readonly printGroups = computed(() => {
    const only = this.printEmployer();
    if (this.printProject() && this.projectSnags() !== null)
      return bySite(forCompany(this.projectSnags() ?? [], only));
    const label = this.siteLabel() || (this.data()?.snags[0]?.siteLabel ?? '');
    return [{ siteLabel: label, snags: forCompany(this.shown(), only) }];
  });

  private readonly onOnline = (): void => {
    void this.refresh();
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.queue.load().then(() => this.load());
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private retryTimer: ReturnType<typeof setTimeout> | undefined;

  /** A photo that got no answer, or was asked to wait, is tried again a few times, then on reload. */
  private retryPhotos(attemptsLeft: number): void {
    clearTimeout(this.retryTimer);
    if (attemptsLeft <= 0) return;
    this.retryTimer = setTimeout(() => void this.load(attemptsLeft - 1), (4 - attemptsLeft) * 3000);
  }

  private cacheKey(): string {
    return `snags:${this.siteId()}`;
  }

  /** The server's list, or the copy this phone saw last when offline. */
  private async load(photoAttempts = 3): Promise<void> {
    const included = this.outbox.confirmed();
    try {
      const data = await this.api.get<SiteSnagsData>(snagsPath(this.siteId()));
      this.data.set(data);
      this.offline.set(false);
      this.outbox.clearConfirmed(included);
      await this.cache.put(this.cacheKey(), data);
      if (this.admin() && this.projectId() !== null) await this.loadProject();
      const photos = await this.sendPhotos();
      if (photos === 'sent') await this.load(photoAttempts);
      else if (photos === 'retry') this.retryPhotos(photoAttempts);
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status !== 0) {
        this.message.set({ text: this.i18n.t(error.messageKey()), error: true });
      } else {
        const cached = await this.cache.get<SiteSnagsData>(this.cacheKey());
        if (cached !== undefined) this.data.set(cached);
        this.offline.set(true);
      }
    } finally {
      if (!this.loaded()) scrollToHash('snag-');
      this.loaded.set(true);
    }
  }

  private async loadProject(): Promise<void> {
    const { snags } = await this.api.get<{ snags: Snag[] }>(`/projects/${this.projectId()}/snags`);
    this.projectSnags.set(snags);
  }

  /** Sends what waits in the outbox, then reads the list again. */
  private async refresh(): Promise<void> {
    await this.outbox.sync();
    await this.load();
  }

  protected async record(event: Event): Promise<void> {
    event.preventDefault();
    this.message.set(null);
    const id = crypto.randomUUID();
    const body: Record<string, unknown> & { id: string } = {
      id,
      location: this.location().trim(),
      description: this.description().trim(),
      responsibleEmployerId: this.party() === '' ? null : this.party(),
    };
    if (this.fixBy() !== '') body['fixBy'] = this.fixBy();
    if (this.workOrderId() !== '') body['workOrderId'] = this.workOrderId();
    this.busy.set(true);
    try {
      await this.outbox.add(snagsPath(this.siteId()), body);
      const photo = this.newPhoto();
      if (photo !== null && (await this.queue.add('', photo, id)) === 'full')
        this.message.set({ text: this.i18n.t('photos.full'), error: true });
      this.location.set('');
      this.description.set('');
      this.newPhoto.set(null);
      this.workOrderId.set('');
      this.fixBy.set('');
      if (this.message() === null)
        this.message.set({ text: this.i18n.t('snags.recordedNotice'), error: false });
    } finally {
      this.busy.set(false);
    }
    await this.refresh();
  }

  protected async assign(snag: ShownSnag, partyId: string): Promise<void> {
    await this.queueAction(snag, 'assign', {
      responsibleEmployerId: partyId === '' ? null : partyId,
    });
  }

  protected chooseCompany(id: string): void {
    this.mailing.set(null);
    this.printEmployer.set(id);
  }

  /** Only what the server has: a snag that still waits on this phone is not in the letter. */
  protected mail(to: { readonly id: string; readonly name: string }): void {
    if (this.mailing() !== null) {
      this.mailing.set(null);
      return;
    }
    const open = forCompany(this.shown(), to.id).filter(
      (snag) => snag.state === 'open' && !snag.waiting,
    );
    const site = this.siteLabel() || (this.data()?.snags[0]?.siteLabel ?? '');
    this.mailing.set({
      ...snagLetter(this.i18n, open, site, to.name, this.company.name()),
      companyId: to.id,
      open: open.length,
      writtenOn: localToday(this.company.timeZone()),
    });
  }

  protected late(snag: ShownSnag): boolean {
    return isLate(snag, localToday(this.company.timeZone()));
  }

  protected dayOf(snag: ShownSnag): string {
    return this.typedDays().get(snag.id) ?? snag.fixBy ?? '';
  }

  protected typeDay(snagId: string, value: string): void {
    this.typedDays.update((days) => new Map(days).set(snagId, value));
  }

  protected async saveDay(snag: ShownSnag): Promise<void> {
    const day = this.dayOf(snag);
    this.typedDays.update((days) => new Map([...days].filter(([id]) => id !== snag.id)));
    await this.queueAction(snag, 'assign', {
      responsibleEmployerId: snag.responsibleEmployerId,
      fixBy: day === '' ? null : day,
    });
  }

  protected async act(snag: ShownSnag, action: SnagAction): Promise<void> {
    await this.queueAction(snag, action, {});
  }

  /** Every change waits in the outbox first, so it survives a lost signal and is sent once. */
  private async queueAction(
    snag: ShownSnag,
    action: SnagAction,
    extra: Record<string, unknown>,
  ): Promise<void> {
    this.message.set(null);
    this.busy.set(true);
    try {
      await this.outbox.add(snagActionPath(snag.id), {
        mutationId: crypto.randomUUID(),
        action,
        version: snag.version,
        ...extra,
      });
    } finally {
      this.busy.set(false);
    }
    await this.refresh();
  }

  protected async discard(id: string): Promise<void> {
    await this.outbox.discard(id);
  }

  protected async pickNew(event: Event): Promise<void> {
    const blob = await this.resized(event);
    if (blob !== null) this.newPhoto.set(blob);
  }

  protected async photoFor(snagId: string, event: Event): Promise<void> {
    const blob = await this.resized(event);
    if (blob === null) return;
    if ((await this.queue.add('', blob, snagId)) === 'full') {
      this.message.set({ text: this.i18n.t('photos.full'), error: true });
      return;
    }
    await this.load();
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
   * Uploads waiting photos of snags the server already has; one still in the outbox waits.
   * `sent` when one or more went up, so the list is read again to show them, and `retry` when
   * one got no answer or was asked to wait.
   */
  private async sendPhotos(): Promise<'sent' | 'retry' | 'none'> {
    const known = new Set(this.data()?.snags.map((snag) => snag.id) ?? []);
    let sent = false;
    for (const item of this.queue.mine()) {
      if (item.snagId === undefined || item.state !== 'waiting' || !known.has(item.snagId))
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

  protected queuedFor(snagId: string): readonly { id: string; state: string }[] {
    return this.queue.mine().filter((item) => item.snagId === snagId);
  }

  protected actionsFor(snag: ShownSnag): SnagAction[] {
    return availableActions(snag.state, this.data()?.canManage ?? false);
  }

  protected photoUrl(snagId: string, photoId: string): string {
    return `/api/v1/snags/${snagId}/photos/${photoId}`;
  }

  protected partyLabel(party: { displayName: string; ownCompany: boolean }): string {
    return party.ownCompany
      ? this.i18n.t('snags.ownCompany', { name: party.displayName })
      : party.displayName;
  }

  protected day(iso: string): string {
    return this.i18n.formatDate(iso, this.company.timeZone(), 'short');
  }

  protected stateKey(state: SnagState): MessageKey {
    return `snags.state.${state}`;
  }

  protected actionKey(action: SnagAction): MessageKey {
    return `snags.action.${action}`;
  }

  protected badge(state: SnagState): string | null {
    return state === 'open' ? 'pending' : state === 'accepted' ? 'approved' : null;
  }

  protected rejectedKey(action: OutboxAction): MessageKey {
    return reasonKey(409, action.reason);
  }

  protected countsOf(snags: readonly ShownSnag[] | readonly Snag[]): Record<string, number> {
    const counts = countSnags(snags);
    return { open: counts.open, fixed: counts.fixed, accepted: counts.accepted };
  }

  /** Shows only the handover list while the browser's print dialog is open. */
  protected async print(project: boolean): Promise<void> {
    if (project) {
      try {
        await this.loadProject();
      } catch (error: unknown) {
        this.message.set({
          text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
          error: true,
        });
        return;
      }
    }
    this.printProject.set(project);
    this.printedAt.set(new Date().toISOString());
    this.printing.set(true);
    document.body.classList.add('printing-snags');
    const done = (): void => {
      document.body.classList.remove('printing-snags');
      this.printing.set(false);
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}

/** True when the outbox action records or changes the snag. */
function touches(action: OutboxAction, snagId: string): boolean {
  return action.body['id'] === snagId || action.path === snagActionPath(snagId);
}
