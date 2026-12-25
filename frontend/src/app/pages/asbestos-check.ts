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
import { Outbox } from '../offline/outbox';
import { PhotoQueue } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import { FINDING_NOTE_MAX } from '../shared/ground-works';
import { resizeForUpload } from '../shared/photo-resize';
import { localToday } from '../shared/today';
import {
  ASBESTOS_ANSWERS,
  asbestosFindsPath,
  textOf,
  withQueuedFinds,
  type AsbestosAnswer,
  type AsbestosPage,
  type ShownFind,
} from './asbestos-check-rules';
import { AsbestosFollowUp, errorKey } from './asbestos-follow-up';
import { AsbestosRemovalCard } from './asbestos-removal';
import { AsbestosText } from './asbestos-text';

/**
 * Asbestos on one work order (BC48, ADR 0096): what the office knows before the job, with a
 * request to the customer to copy or print, and suspect material found during it. A find is
 * recorded offline like an unexpected cable (ADR 0066): it waits in the phone's outbox under its
 * own id, and its photos wait until it has reached the server. Records only: the page never says
 * a job is safe or may start.
 */
@Component({
  selector: 'flie-asbestos-check',
  imports: [RouterLink, AsbestosFollowUp, AsbestosRemovalCard, AsbestosText],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .find {
      display: grid;
      gap: 0.375rem;
      padding: 0.75rem 0;
      border-top: 1px solid var(--border);
    }
    .find:first-child {
      border-top: 0;
    }
    .find p {
      margin: 0;
      overflow-wrap: anywhere;
    }
    .actions {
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
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p>
          <a [routerLink]="backLink()">{{ i18n.t('groundWorks.back') }}</a>
        </p>
        <h1>{{ i18n.t('asbestos.title') }}</h1>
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
        @if (!p.enabled) {
          <p class="card">{{ i18n.t('asbestos.off') }}</p>
        } @else {
          <section class="card" aria-labelledby="as-before">
            <h2 id="as-before">{{ i18n.t('asbestos.before') }}</h2>
            <p class="small">{{ i18n.t('siteAsbestos.identify') }}</p>
            @if (p.canEdit) {
              <form class="form" (submit)="save($event)">
                <fieldset>
                  <legend class="field-label">{{ i18n.t('asbestos.question') }}</legend>
                  <label class="choice">
                    <input
                      type="radio"
                      name="answer"
                      value=""
                      [checked]="answer() === null"
                      (change)="answer.set(null)"
                    />
                    {{ i18n.t('asbestos.answer.none') }}
                  </label>
                  @for (option of answers; track option) {
                    <label class="choice">
                      <input
                        type="radio"
                        name="answer"
                        [value]="option"
                        [checked]="answer() === option"
                        (change)="answer.set(option)"
                      />
                      {{ i18n.t(answerKey(option)) }}
                    </label>
                  }
                </fieldset>
                @if (answer() !== null) {
                  <div class="form-row">
                    <div class="field grow">
                      <label class="field-label" for="as-on">{{
                        i18n.t('asbestos.answeredOn')
                      }}</label>
                      <input
                        id="as-on"
                        type="date"
                        required
                        [max]="today()"
                        [value]="answeredOn()"
                        (input)="answeredOn.set($any($event.target).value)"
                      />
                    </div>
                    <div class="field grow">
                      <label class="field-label" for="as-reference">{{
                        i18n.t('asbestos.reference')
                      }}</label>
                      <input
                        id="as-reference"
                        maxlength="200"
                        [value]="reference()"
                        (input)="reference.set($any($event.target).value)"
                      />
                    </div>
                  </div>
                }
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="busy() || (answer() !== null && answeredOn() === '')"
                >
                  {{ i18n.t('groundWorks.save') }}
                </button>
              </form>
              <flie-asbestos-text [label]="i18n.t('asbestos.request')" [text]="request()" />
            } @else {
              <p>
                <strong>{{ i18n.t(answerKey(p.record?.answer ?? null)) }}</strong>
                @if (p.record?.answeredOn; as on) {
                  · {{ i18n.formatLocalDate(on) }}
                }
                @if (p.record?.reference; as reference) {
                  · {{ reference }}
                }
              </p>
            }
            @if (doubt()) {
              <p class="notice small" role="note">{{ i18n.t('siteAsbestos.doubt') }}</p>
            }
            <p class="small muted">{{ i18n.t('asbestos.noClaim') }}</p>
          </section>

          @if (p.removal !== undefined) {
            <flie-asbestos-removal
              [removal]="p.removal"
              [order]="p.workOrder"
              [canEdit]="p.canEdit"
              (saved)="refresh()"
            />
          }

          <section class="card" aria-labelledby="as-finds">
            <h2 id="as-finds">{{ i18n.t('asbestos.finds') }}</h2>
            <ol class="small">
              <li>{{ i18n.t('siteAsbestos.stop') }}</li>
              <li>{{ i18n.t('siteAsbestos.close') }}</li>
              <li>{{ i18n.t('siteAsbestos.resume') }}</li>
            </ol>
            @for (action of rejected(); track action.id) {
              <div class="notice notice-error" role="alert">
                <p>
                  {{
                    i18n.t('groundWorks.notSent', { reason: i18n.t(rejectedKey(action.reason)) })
                  }}
                </p>
                <button type="button" class="btn btn-secondary" (click)="outbox.discard(action.id)">
                  {{ i18n.t('workOrders.discard') }}
                </button>
              </div>
            }
            <ul class="rows" aria-live="polite">
              @for (find of shown(); track find.id; let n = $index) {
                <li class="find">
                  <p>
                    <strong>{{ find.note ?? i18n.t('asbestos.noNote') }}</strong>
                    @if (find.damaged) {
                      <span class="badge">{{ i18n.t('asbestos.damaged') }}</span>
                    }
                  </p>
                  <p class="small muted">
                    {{
                      i18n.t('groundWorks.recorded', {
                        name: find.recordedByName,
                        date: moment(find.recordedAt),
                      })
                    }}
                  </p>
                  @if (find.waiting) {
                    <p class="small" role="status">{{ i18n.t('groundWorks.waiting') }}</p>
                  }
                  @if (find.photos.length > 0) {
                    <ul class="thumbs">
                      @for (photo of find.photos; track photo.id; let k = $index) {
                        <li>
                          <a [href]="photoUrl(find.id, photo.id)" target="_blank" rel="noopener">
                            <img
                              [src]="photoUrl(find.id, photo.id)"
                              [alt]="i18n.t('groundWorks.photoAlt', { n: k + 1, finding: n + 1 })"
                              loading="lazy"
                              width="72"
                              height="72"
                            />
                          </a>
                        </li>
                      }
                    </ul>
                  }
                  @for (item of queuedFor(find.id); track item.id) {
                    <p class="small">
                      {{ i18n.t(item.state === 'failed' ? 'photos.refused' : 'photos.waiting') }}
                      <button type="button" class="link-button" (click)="queue.remove(item.id)">
                        {{ i18n.t('photos.remove') }}
                      </button>
                    </p>
                  }
                  @if (!find.waiting) {
                    @if (find.toldWhom; as whom) {
                      <p class="small">
                        {{
                          i18n.t('groundWorks.told', {
                            whom,
                            date: moment(find.toldAt ?? ''),
                            name: find.toldByName ?? '',
                          })
                        }}
                      </p>
                    } @else {
                      <p class="small">
                        <span class="badge" data-status="pending">{{
                          i18n.t('asbestos.notTold')
                        }}</span>
                      </p>
                    }
                    @if (find.outcome?.result; as result) {
                      <p class="small">
                        {{
                          i18n.t(
                            result === 'asbestos'
                              ? 'asbestos.result.asbestos'
                              : 'asbestos.result.not-in-sample'
                          )
                        }}
                        · {{ i18n.formatLocalDate(find.outcome?.resultOn ?? '') }}
                        @if (find.outcome?.resultReference; as reference) {
                          · {{ reference }}
                        }
                      </p>
                    }
                    @if (find.outcome?.restartOn; as on) {
                      <p class="small">
                        {{
                          i18n.t('asbestos.restarted', {
                            date: i18n.formatLocalDate(on),
                            by: find.outcome?.restartBy ?? '',
                          })
                        }}
                      </p>
                    }
                  }
                  <div class="actions">
                    <label class="btn btn-secondary file-button">
                      {{ i18n.t('photos.add') }}
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        (change)="photoFor(find.id, $event)"
                      />
                    </label>
                  </div>
                  @if (p.canReport && !find.waiting) {
                    <flie-asbestos-follow-up
                      [find]="find"
                      [order]="p.workOrder"
                      (saved)="refresh()"
                    />
                  }
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('asbestos.noFinds') }}</li>
              }
            </ul>
            <form class="form" (submit)="record($event)">
              <h3>{{ i18n.t('asbestos.newFind') }}</h3>
              <div class="field">
                <label class="field-label" for="as-note">{{ i18n.t('asbestos.note') }}</label>
                <textarea
                  id="as-note"
                  rows="2"
                  [maxLength]="noteMax"
                  [value]="note()"
                  (input)="note.set($any($event.target).value)"
                ></textarea>
              </div>
              <label class="choice">
                <input
                  type="checkbox"
                  [checked]="damaged()"
                  (change)="damaged.set($any($event.target).checked)"
                />
                {{ i18n.t('asbestos.damagedField') }}
              </label>
              <div class="actions">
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
                  {{ i18n.t('asbestos.record') }}
                </button>
              </div>
            </form>
          </section>
          <p class="small muted">{{ i18n.t('asbestos.source') }}</p>
        }
      }
    </div>
  `,
})
export default class AsbestosCheckPage implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly queue = inject(PhotoQueue);
  protected readonly outbox = inject(Outbox);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly cache = inject(AccountCache);
  private readonly session = inject(Session);

  /** The work order, from the route. */
  readonly id = input.required<string>();

  protected readonly answers = ASBESTOS_ANSWERS;
  protected readonly noteMax = FINDING_NOTE_MAX;
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly page = signal<AsbestosPage | null>(null);
  protected readonly offline = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  protected readonly answer = signal<AsbestosAnswer | null>(null);
  protected readonly answeredOn = signal('');
  protected readonly reference = signal('');

  protected readonly note = signal('');
  protected readonly damaged = signal(false);
  protected readonly newPhoto = signal<Blob | null>(null);

  protected readonly doubt = computed(() => this.page()?.record?.answer === 'doubt');
  protected readonly backLink = computed(() => {
    const p = this.page();
    return p?.canReport === true ? `/sites/${p.workOrder.worksiteId}` : '/';
  });
  private readonly mine = computed(() =>
    this.outbox.actions().filter((action) => action.path === asbestosFindsPath(this.id())),
  );
  protected readonly rejected = computed(() =>
    this.mine().filter((action) => action.state === 'rejected'),
  );
  protected readonly shown = computed<ShownFind[]>(() =>
    withQueuedFinds(this.page()?.finds ?? [], this.mine(), this.session.user()?.displayName ?? ''),
  );
  /** The request to the customer: what is needed, for which job, and when. */
  protected readonly request = computed(() => {
    const order = this.page()?.workOrder;
    if (order === undefined) return '';
    return textOf([
      this.i18n.t('asbestos.request.subject', { site: order.worksiteLabel }),
      order.address ?? null,
      this.i18n.t('asbestos.request.job', {
        job: order.title,
        date: this.i18n.formatLocalDate(order.plannedOn),
      }),
      order.description,
      this.i18n.t('asbestos.request.ask'),
      this.i18n.t('asbestos.request.law'),
    ]);
  });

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

  /** Sends what waits in the outbox, then reads the page again. */
  protected async refresh(): Promise<void> {
    await this.outbox.sync();
    await this.load();
  }

  /** The server's page, or the copy this phone saw last when offline. */
  private async load(photoAttempts = 3): Promise<void> {
    const key = `asbestos:${this.id()}`;
    try {
      const data = await this.api.get<AsbestosPage>(`/work-orders/${this.id()}/asbestos`);
      this.setPage(data);
      this.offline.set(false);
      await this.cache.put(key, data);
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
        this.message.set({ text: this.i18n.t(errorKey(error)), error: true });
        return;
      }
      const cached = await this.cache.get<AsbestosPage>(key);
      if (cached !== undefined && this.page() === null) this.setPage(cached);
      this.offline.set(true);
    }
  }

  private setPage(data: AsbestosPage): void {
    const before = this.page()?.record?.version;
    const first = this.page() === null;
    this.page.set(data);
    // What is being typed stays, unless the stored answer changed.
    if (!first && before === data.record?.version) return;
    this.answer.set(data.record?.answer ?? null);
    this.answeredOn.set(data.record?.answeredOn ?? this.today());
    this.reference.set(data.record?.reference ?? '');
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.message.set(null);
    this.busy.set(true);
    const answer = this.answer();
    const reference = this.reference().trim();
    try {
      await this.api.send('PUT', `/work-orders/${this.id()}/asbestos`, {
        version: this.page()?.record?.version ?? 0,
        answer,
        answeredOn: answer === null ? null : this.answeredOn(),
        reference: answer === null || reference === '' ? null : reference,
      });
      await this.load();
      this.message.set({ text: this.i18n.t('groundWorks.saved'), error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(errorKey(error)), error: true });
      if (error instanceof ApiError && error.reason === 'stale-version') await this.load();
    } finally {
      this.busy.set(false);
    }
  }

  /** Records the find on this phone first, then sends it when there is a connection. */
  protected async record(event: Event): Promise<void> {
    event.preventDefault();
    this.message.set(null);
    this.busy.set(true);
    const id = crypto.randomUUID();
    const note = this.note().trim();
    try {
      await this.outbox.add(
        asbestosFindsPath(this.id()),
        { id, damaged: this.damaged(), note: note === '' ? null : note },
        { title: this.page()?.workOrder.title ?? '' },
      );
      const photo = this.newPhoto();
      const full = photo !== null && (await this.queue.add('', photo, undefined, id)) === 'full';
      this.note.set('');
      this.damaged.set(false);
      this.newPhoto.set(null);
      this.message.set(
        full
          ? { text: this.i18n.t('photos.full'), error: true }
          : { text: this.i18n.t('asbestos.recorded'), error: false },
      );
    } finally {
      this.busy.set(false);
    }
    await this.refresh();
  }

  protected async pickNew(event: Event): Promise<void> {
    const blob = await this.resized(event);
    if (blob !== null) this.newPhoto.set(blob);
  }

  protected async photoFor(findId: string, event: Event): Promise<void> {
    const blob = await this.resized(event);
    if (blob === null) return;
    if ((await this.queue.add('', blob, undefined, findId)) === 'full') {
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

  /** Uploads waiting photos of finds the server already has; one still in the outbox waits. */
  private async sendPhotos(): Promise<'sent' | 'retry' | 'none'> {
    const known = new Set(this.page()?.finds.map((find) => find.id) ?? []);
    let sent = false;
    for (const item of this.queue.mine()) {
      if (item.findingId === undefined || item.state !== 'waiting' || !known.has(item.findingId))
        continue;
      if (await this.queue.upload(item.id)) sent = true;
      else if (this.queue.mine().find((each) => each.id === item.id)?.state !== 'failed')
        return 'retry';
    }
    return sent ? 'sent' : 'none';
  }

  protected queuedFor(findId: string): readonly { id: string; state: string }[] {
    return this.queue.mine().filter((item) => item.findingId === findId);
  }

  protected photoUrl(findId: string, photoId: string): string {
    return `/api/v1/ground-findings/${findId}/photos/${photoId}`;
  }

  protected answerKey(answer: AsbestosAnswer | null): MessageKey {
    return `asbestos.answer.${answer ?? 'none'}`;
  }

  protected rejectedKey(reason: string | null): MessageKey {
    return errorKey(new ApiError(409, reason, null));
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
}
