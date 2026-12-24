import { HttpClient } from '@angular/common/http';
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
import { firstValueFrom } from 'rxjs';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { PhotoQueue, type QueuedPhoto } from '../offline/photo-queue';
import { Session } from '../session/session.service';
import { resizeForUpload } from '../shared/photo-resize';
import {
  conditionPath,
  isConditionAction,
  photoFileName,
  photoUrl,
  PLACE_MAX,
  placesPath,
  REMARK_MAX,
  REMARKS_MAX,
  roadLine,
  roundsPath,
  sideBySide,
  withQueued,
  type RoundKind,
  type ShownRound,
  type SiteCondition,
} from '../shared/site-condition';
import { localToday } from '../shared/today';
import { zipBlob, type ZipEntry } from '../shared/zip';
import { SiteConditionAccess } from './site-condition-access';
import { SiteConditionPrint, type ConditionDocument } from './site-condition-print';

const KNOWN_REASONS = new Set([
  'switched-off',
  'site-archived',
  'too-many-photos',
  'too-many-records',
]);

/** A problem reason as a message: this page's own wording, or the app's. */
function reasonKey(status: number, reason: string | null): MessageKey {
  if (reason !== null && KNOWN_REASONS.has(reason))
    return `siteCondition.error.${reason}` as MessageKey;
  return new ApiError(status, reason, null).messageKey();
}

/**
 * Photos of the street and the neighbours before and after the work (BC54, ADR 0127), for the
 * office and the site's supervisor. A round and its places wait in the phone's outbox and their
 * photos in the photo queue, so a round can be made without a signal and arrives once. It is
 * evidence the company chooses to keep: nothing here is compulsory, blocks a shift or says who
 * caused damage.
 */
@Component({
  selector: 'flie-site-condition',
  imports: [RouterLink, SiteConditionAccess, SiteConditionPrint],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .thumbs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
    }
    .thumbs img {
      width: 96px;
      height: 96px;
      object-fit: cover;
      border-radius: 8px;
      display: block;
    }
    .place {
      padding: 0.75rem 0;
      border-top: 1px solid var(--border);
      overflow-wrap: anywhere;
    }
    .place p {
      margin: 0;
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 0.75rem 0;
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
    .pair {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      padding: 0.75rem 0;
      border-top: 1px solid var(--border);
    }
    .pair h3 {
      grid-column: 1 / -1;
      font-size: 1rem;
      margin: 0;
    }
    .pair img {
      width: 100%;
      height: auto;
      border-radius: 8px;
      display: block;
      margin-top: 0.25rem;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('siteCondition.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('siteCondition.title') }}</h1>
        @if (data(); as data) {
          <p class="muted">{{ data.siteLabel }} · {{ data.address || '—' }}</p>
        }
      </header>
      @if (offline()) {
        <p class="notice small">{{ i18n.t('siteCondition.offline') }}</p>
      }
      @if (message(); as message) {
        <p
          class="notice small"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @for (action of rejected(); track action.id) {
        <p class="notice notice-error small" role="alert">
          {{ i18n.t('siteCondition.rejected', { reason: i18n.t(rejectedKey(action)) }) }}
          <button type="button" class="link-button" (click)="outbox.discard(action.id)">
            {{ i18n.t('photos.remove') }}
          </button>
        </p>
      }
      @if (data(); as data) {
        @if (!data.enabled) {
          <p class="card">
            {{ i18n.t('siteCondition.off') }}
            @if (admin()) {
              <a routerLink="/settings/choices">{{ i18n.t('siteCondition.openSettings') }}</a>
            }
          </p>
        } @else {
          <section class="card" aria-labelledby="condition-why">
            <h2 id="condition-why">{{ i18n.t('siteCondition.whyTitle') }}</h2>
            <p class="small">{{ i18n.t('siteCondition.why') }}</p>
            @if (road(); as road) {
              <p class="notice small" role="note" [attr.data-road]="road.region">
                {{ i18n.t(roadKey(road.region)) }}
                @if (road.dueBy; as dueBy) {
                  <strong>{{
                    i18n.t('siteCondition.jointBy', {
                      date: i18n.formatLocalDate(dueBy),
                      start: i18n.formatLocalDate(data.firstOn ?? ''),
                    })
                  }}</strong>
                }
              </p>
            }
            <p class="small muted">
              {{ i18n.t('siteCondition.keep', { years: data.years }) }}
            </p>
            <div class="buttons">
              <button
                type="button"
                class="btn btn-secondary"
                (click)="show('invitation', { kind: 'invitation' })"
              >
                {{ i18n.t('siteCondition.invitation') }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                (click)="show('privacy', { kind: 'privacy' })"
              >
                {{ i18n.t('siteCondition.privacyNote') }}
              </button>
            </div>
            @if (paper(); as paper) {
              @if (paper.key === 'invitation' || paper.key === 'privacy') {
                <flie-site-condition-print [siteId]="id()" [site]="data" [doc]="paper.doc" />
              }
            }
          </section>

          @for (round of rounds(); track round.id) {
            <section class="card" [attr.aria-labelledby]="'round-' + round.id" data-round>
              <h2 [id]="'round-' + round.id">
                {{
                  i18n.t(round.kind === 'before' ? 'siteCondition.before' : 'siteCondition.after')
                }}
                · {{ i18n.formatLocalDate(round.takenOn) }}
              </h2>
              <p class="small muted">
                {{ i18n.t('siteCondition.takenBy', { name: round.recordedByName }) }}
                @if (round.waiting) {
                  · {{ i18n.t('siteCondition.waiting') }}
                }
              </p>
              @if (round.remarks) {
                <p>{{ round.remarks }}</p>
              }
              @for (place of round.places; track place.id) {
                <div class="place" data-place>
                  <p>
                    <strong>{{ place.place }}</strong>
                    @if (place.interior) {
                      <span class="badge">{{ i18n.t('siteCondition.interior') }}</span>
                    }
                    @if (place.waiting) {
                      <span class="muted small">{{ i18n.t('siteCondition.waiting') }}</span>
                    }
                  </p>
                  @if (place.remark) {
                    <p>{{ place.remark }}</p>
                  }
                  <ul class="thumbs">
                    @for (photo of place.photos; track photo.id; let n = $index) {
                      <li>
                        <a [href]="url(place.id, photo.id)" target="_blank" rel="noopener">
                          <img
                            [src]="url(place.id, photo.id)"
                            [alt]="i18n.t('siteCondition.photoAlt', { place: place.place })"
                            loading="lazy"
                            width="96"
                            height="96"
                          />
                        </a>
                        <button
                          type="button"
                          class="link-button"
                          [disabled]="busy()"
                          [attr.aria-label]="
                            i18n.t('siteCondition.removePhoto', { n: n + 1, place: place.place })
                          "
                          (click)="remove('/condition-places/' + place.id + '/photos/' + photo.id)"
                        >
                          {{ i18n.t('photos.remove') }}
                        </button>
                      </li>
                    }
                  </ul>
                  @for (item of queuedFor(place.id); track item.id) {
                    <p class="small" data-waiting-photo>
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
                  <div class="buttons">
                    <label class="btn btn-secondary file-button">
                      {{ i18n.t('photos.add') }}
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        [attr.aria-label]="i18n.t('photos.add') + ': ' + place.place"
                        (change)="photoFor(place.id, $event)"
                      />
                    </label>
                    @if (!place.waiting) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="
                          i18n.t('siteCondition.removePlace', { place: place.place })
                        "
                        (click)="remove('/condition-places/' + place.id)"
                      >
                        {{ i18n.t('photos.remove') }}
                      </button>
                    }
                  </div>
                </div>
              }

              <form class="form place" (submit)="addPlace($event, round.id)">
                <h3>{{ i18n.t('siteCondition.newPlace') }}</h3>
                <div class="field">
                  <label class="field-label" [for]="'place-' + round.id">{{
                    i18n.t('siteCondition.place')
                  }}</label>
                  <input
                    [id]="'place-' + round.id"
                    name="place"
                    required
                    [attr.maxlength]="placeMax"
                    [attr.list]="'places-' + round.id"
                    [attr.aria-describedby]="'place-hint-' + round.id"
                  />
                  <datalist [id]="'places-' + round.id">
                    @for (name of knownPlaces(round); track name) {
                      <option [value]="name"></option>
                    }
                  </datalist>
                  <span [id]="'place-hint-' + round.id" class="muted small">{{
                    i18n.t('siteCondition.placeHint')
                  }}</span>
                </div>
                <div class="field">
                  <label class="field-label" [for]="'remark-' + round.id">{{
                    i18n.t('siteCondition.remark')
                  }}</label>
                  <input [id]="'remark-' + round.id" name="remark" [attr.maxlength]="remarkMax" />
                </div>
                @if (data.interiors) {
                  <label class="choice">
                    <input type="checkbox" name="interior" />
                    <span>{{ i18n.t('siteCondition.interiorAsk') }}</span>
                  </label>
                }
                <button type="submit" class="btn btn-primary" [disabled]="busy()">
                  {{ i18n.t('siteCondition.addPlace') }}
                </button>
              </form>

              @if (!round.waiting) {
                <details>
                  <summary>{{ i18n.t('siteCondition.facts') }}</summary>
                  <form class="form" (submit)="saveFacts($event, round)">
                    <div class="field">
                      <label class="field-label" [for]="'taken-' + round.id">{{
                        i18n.t('siteCondition.takenOn')
                      }}</label>
                      <input
                        [id]="'taken-' + round.id"
                        name="takenOn"
                        type="date"
                        required
                        [max]="today()"
                        [value]="round.takenOn"
                      />
                    </div>
                    <div class="field">
                      <label class="field-label" [for]="'invited-' + round.id">{{
                        i18n.t('siteCondition.invitedOn')
                      }}</label>
                      <input
                        [id]="'invited-' + round.id"
                        name="invitedOn"
                        type="date"
                        [max]="today()"
                        [value]="round.invitedOn ?? ''"
                      />
                    </div>
                    <div class="field">
                      <label class="field-label" [for]="'present-' + round.id">{{
                        i18n.t('siteCondition.otherPresent')
                      }}</label>
                      <select [id]="'present-' + round.id" name="otherPresent">
                        <option value="" [selected]="round.otherPresent === null">—</option>
                        <option value="yes" [selected]="round.otherPresent === true">
                          {{ i18n.t('siteCondition.yes') }}
                        </option>
                        <option value="no" [selected]="round.otherPresent === false">
                          {{ i18n.t('siteCondition.no') }}
                        </option>
                      </select>
                    </div>
                    <div class="field">
                      <label class="field-label" [for]="'signed-' + round.id">{{
                        i18n.t('siteCondition.signedOn')
                      }}</label>
                      <input
                        [id]="'signed-' + round.id"
                        name="signedOn"
                        type="date"
                        [max]="today()"
                        [value]="round.signedOn ?? ''"
                      />
                    </div>
                    <div class="field">
                      <label class="field-label" [for]="'remarks-' + round.id">{{
                        i18n.t('siteCondition.remarks')
                      }}</label>
                      <textarea
                        [id]="'remarks-' + round.id"
                        name="remarks"
                        rows="2"
                        [attr.maxlength]="remarksMax"
                        [value]="round.remarks ?? ''"
                      ></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" [disabled]="busy()">
                      {{ i18n.t('common.save') }}
                    </button>
                  </form>
                </details>
                <div class="buttons">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    (click)="show(round.id, { kind: 'report', round })"
                  >
                    {{ i18n.t('siteCondition.report') }}
                  </button>
                  @if (count(round) > 0) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="download(round)"
                    >
                      {{ i18n.t('siteCondition.download', { count: count(round) }) }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    (click)="remove('/condition-rounds/' + round.id)"
                  >
                    {{ i18n.t('siteCondition.removeRound') }}
                  </button>
                </div>
                @if (paper(); as paper) {
                  @if (paper.key === round.id) {
                    <flie-site-condition-print [siteId]="id()" [site]="data" [doc]="paper.doc" />
                  }
                }
              }
            </section>
          } @empty {
            <p class="muted">{{ i18n.t('siteCondition.none') }}</p>
          }

          <section class="card" aria-labelledby="round-new">
            <h2 id="round-new">{{ i18n.t('siteCondition.newRound') }}</h2>
            <form class="form" (submit)="addRound($event)">
              <div class="form-row">
                <div class="field">
                  <label class="field-label" for="round-kind">{{
                    i18n.t('siteCondition.kind')
                  }}</label>
                  <select id="round-kind" name="kind">
                    @for (kind of kinds; track kind) {
                      <option [value]="kind" [selected]="kind === nextKind()">
                        {{
                          i18n.t(kind === 'before' ? 'siteCondition.before' : 'siteCondition.after')
                        }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field">
                  <label class="field-label" for="round-day">{{
                    i18n.t('siteCondition.takenOn')
                  }}</label>
                  <input
                    id="round-day"
                    name="takenOn"
                    type="date"
                    required
                    [max]="today()"
                    [value]="today()"
                  />
                </div>
              </div>
              <div class="field">
                <label class="field-label" for="round-remarks">{{
                  i18n.t('siteCondition.remarks')
                }}</label>
                <textarea
                  id="round-remarks"
                  name="remarks"
                  rows="2"
                  [attr.maxlength]="remarksMax"
                ></textarea>
              </div>
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('siteCondition.start') }}
              </button>
            </form>
          </section>

          @if (pairs().length > 0) {
            <section class="card" aria-labelledby="pairs-heading">
              <h2 id="pairs-heading">{{ i18n.t('siteCondition.sideBySide') }}</h2>
              <p class="small muted">{{ i18n.t('siteCondition.sideBySideHint') }}</p>
              @for (pair of pairs(); track pair.place) {
                <div class="pair" data-pair>
                  <h3>{{ pair.place }}</h3>
                  @for (side of kinds; track side) {
                    <div>
                      <span class="small muted">{{
                        i18n.t(side === 'before' ? 'siteCondition.before' : 'siteCondition.after')
                      }}</span>
                      @for (photo of pair[side]?.photos; track photo.id) {
                        <img
                          [src]="url(pair[side]?.id ?? '', photo.id)"
                          [alt]="i18n.t('siteCondition.photoAlt', { place: pair.place })"
                          loading="lazy"
                        />
                      } @empty {
                        <p class="small">{{ i18n.t('siteCondition.noPhoto') }}</p>
                      }
                    </div>
                  }
                </div>
              }
            </section>
          }

          <flie-site-condition-access [siteId]="id()" [site]="data" (changed)="refresh()" />
        }
      }
    </div>
  `,
})
export default class SiteConditionPage implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly queue = inject(PhotoQueue);
  protected readonly outbox = inject(Outbox);
  private readonly api = inject(Api);
  private readonly http = inject(HttpClient);
  private readonly cache = inject(AccountCache);
  private readonly company = inject(CompanyProfile);
  private readonly session = inject(Session);

  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly kinds: readonly RoundKind[] = ['before', 'after'];
  protected readonly placeMax = PLACE_MAX;
  protected readonly remarkMax = REMARK_MAX;
  protected readonly remarksMax = REMARKS_MAX;
  protected readonly url = photoUrl;
  protected readonly admin = computed(() => this.session.isAdmin());
  protected readonly data = signal<SiteCondition | null>(null);
  protected readonly offline = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly paper = signal<{ key: string; doc: ConditionDocument } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly rounds = computed(() =>
    withQueued(
      this.id(),
      this.data()?.rounds ?? [],
      [
        ...this.outbox.confirmed(),
        ...this.outbox.actions().filter((action) => action.state === 'pending'),
      ],
      this.session.user()?.displayName ?? '',
    ),
  );
  protected readonly rejected = computed(() => {
    // A place refused because its round was refused is still shown, under this site's own rounds.
    const own = this.outbox.actions().filter((action) => action.path === roundsPath(this.id()));
    const ids = new Set([...this.rounds(), ...own].map(({ id }) => id));
    return this.outbox
      .actions()
      .filter((action) => action.state === 'rejected' && isConditionAction(action, this.id(), ids));
  });
  protected readonly pairs = computed(() => sideBySide(this.rounds()));
  protected readonly nextKind = computed<RoundKind>(() =>
    this.rounds().some((round) => round.kind === 'before') ? 'after' : 'before',
  );
  protected readonly road = computed(() => {
    const data = this.data();
    return data === null ? null : roadLine(data.region, data.firstOn);
  });

  private readonly onOnline = (): void => {
    void this.refresh();
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    void this.queue.load().then(() => this.refresh());
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  private retryTimer: ReturnType<typeof setTimeout> | undefined;

  protected roadKey(region: 'flanders' | 'brussels' | 'wallonia'): MessageKey {
    return `siteCondition.road.${region}`;
  }

  protected rejectedKey(action: OutboxAction): MessageKey {
    return reasonKey(409, action.reason);
  }

  protected count(round: ShownRound): number {
    return round.places.reduce((sum, place) => sum + place.photos.length, 0);
  }

  protected queuedFor(placeId: string): QueuedPhoto[] {
    return this.queue.mine().filter((item) => item.placeId === placeId);
  }

  /** Places of the other rounds not used here yet, so a round after the work takes the same words. */
  protected knownPlaces(round: ShownRound): string[] {
    const used = new Set(round.places.map((place) => place.place));
    const others = this.rounds().flatMap((other) =>
      other.id === round.id ? [] : other.places.map((place) => place.place),
    );
    return [...new Set(others)].filter((place) => !used.has(place));
  }

  protected show(key: string, doc: ConditionDocument): void {
    this.paper.update((open) => (open?.key === key ? null : { key, doc }));
  }

  /** Sends what waits, then reads the site again and uploads the photos of places it knows. */
  protected async refresh(): Promise<void> {
    await this.outbox.sync();
    await this.load();
  }

  private async load(photoAttempts = 3): Promise<void> {
    const key = `condition:${this.id()}`;
    const included = this.outbox.confirmed();
    try {
      const data = await this.api.get<SiteCondition>(conditionPath(this.id()));
      this.data.set(data);
      this.offline.set(false);
      this.outbox.clearConfirmed(included);
      await this.cache.put(key, data);
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status !== 0) {
        this.message.set({ text: this.i18n.t(error.messageKey()), error: true });
        return;
      }
      const cached = await this.cache.get<SiteCondition>(key);
      if (cached !== undefined) this.data.set(cached);
      this.offline.set(true);
      return;
    }
    const photos = await this.sendPhotos();
    if (photos === 'sent') await this.load(photoAttempts);
    else if (photos === 'retry' && photoAttempts > 0) {
      clearTimeout(this.retryTimer);
      this.retryTimer = setTimeout(
        () => void this.load(photoAttempts - 1),
        (4 - photoAttempts) * 3000,
      );
    }
  }

  /** `retry` when a photo got no answer or was asked to wait; a refused one stays, with its reason. */
  private async sendPhotos(): Promise<'sent' | 'retry' | 'none'> {
    const known = new Set(
      this.data()?.rounds.flatMap((round) => round.places.map((place) => place.id)) ?? [],
    );
    let sent = false;
    for (const item of this.queue.mine()) {
      if (item.placeId === undefined || item.state !== 'waiting' || !known.has(item.placeId))
        continue;
      if (await this.queue.upload(item.id)) {
        sent = true;
        continue;
      }
      const failed = this.queue.mine().find((candidate) => candidate.id === item.id);
      if (failed?.state !== 'failed') return 'retry';
      this.message.set({ text: this.i18n.t(reasonKey(409, failed.reason)), error: true });
    }
    return sent ? 'sent' : 'none';
  }

  private field(form: FormData, name: string): string | null {
    const value = form.get(name);
    return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
  }

  protected async addRound(event: Event): Promise<void> {
    event.preventDefault();
    const element = event.target as HTMLFormElement;
    const form = new FormData(element);
    await this.run(async () => {
      await this.outbox.add(roundsPath(this.id()), {
        id: crypto.randomUUID(),
        kind: this.field(form, 'kind'),
        takenOn: this.field(form, 'takenOn'),
        remarks: this.field(form, 'remarks'),
      });
      element.reset();
    });
  }

  protected async addPlace(event: Event, roundId: string): Promise<void> {
    event.preventDefault();
    const element = event.target as HTMLFormElement;
    const form = new FormData(element);
    const place = this.field(form, 'place');
    if (place === null) return;
    await this.run(async () => {
      await this.outbox.add(placesPath(roundId), {
        id: crypto.randomUUID(),
        place,
        remark: this.field(form, 'remark'),
        interior: form.get('interior') !== null,
      });
      element.reset();
    });
  }

  protected async photoFor(placeId: string, event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    this.message.set(null);
    let blob: Blob;
    try {
      blob = await resizeForUpload(file);
    } catch {
      this.message.set({ text: this.i18n.t('photos.unreadable'), error: true });
      return;
    }
    if ((await this.queue.add('', blob, undefined, undefined, placeId)) === 'full') {
      this.message.set({ text: this.i18n.t('photos.full'), error: true });
      return;
    }
    await this.refresh();
  }

  protected async saveFacts(event: Event, round: ShownRound): Promise<void> {
    event.preventDefault();
    const form = new FormData(event.target as HTMLFormElement);
    const present = this.field(form, 'otherPresent');
    await this.run(async () => {
      await this.api.send('PUT', `/condition-rounds/${round.id}`, {
        kind: round.kind,
        takenOn: this.field(form, 'takenOn'),
        invitedOn: this.field(form, 'invitedOn'),
        otherPresent: present === null ? null : present === 'yes',
        signedOn: this.field(form, 'signedOn'),
        remarks: this.field(form, 'remarks'),
        version: round.version,
      });
      this.message.set({ text: this.i18n.t('siteCondition.saved'), error: false });
    });
  }

  protected async remove(path: string): Promise<void> {
    if (!window.confirm(this.i18n.t('siteCondition.confirmRemove'))) return;
    await this.run(async () => {
      await this.api.send('DELETE', path);
      this.paper.set(null);
    });
  }

  /** Every photo of a round in one file, for the road manager's own system or the archive. */
  protected async download(round: ShownRound): Promise<void> {
    await this.run(async () => {
      const entries: ZipEntry[] = [];
      for (const place of round.places)
        for (const photo of place.photos) {
          const data = await firstValueFrom(
            this.http.get(photoUrl(place.id, photo.id), { responseType: 'arraybuffer' }),
          );
          entries.push({
            name: photoFileName(round, place, entries.length, photo),
            data: new Uint8Array(data),
            modified: new Date(photo.takenAt ?? photo.receivedAt),
          });
        }
      const url = URL.createObjectURL(zipBlob(entries));
      const link = document.createElement('a');
      link.href = url;
      link.download = `${this.i18n.t('siteCondition.fileName')}-${round.takenOn}.zip`;
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      await this.refresh();
    } catch (error: unknown) {
      const refused = error instanceof ApiError ? error : null;
      this.message.set({
        text: this.i18n.t(
          refused === null ? 'error.generic' : reasonKey(refused.status, refused.reason),
        ),
        error: true,
      });
      // Somebody else changed it: show what is stored now.
      if (refused?.status === 409) await this.load();
    } finally {
      this.busy.set(false);
    }
  }
}
