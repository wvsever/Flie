import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import type { SiteRegion } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { FormField } from '../shared/form-field';
import { PrintPaper } from '../shared/print-paper';
import { SiteLogHead } from './site-log-head';
import { SiteLogPage } from './site-log-page';
import { SiteLogPhotos } from './site-log-photos';
import {
  NOTICE_PARTIES,
  NOTICE_WAYS,
  regionsOf,
  shortProcedure,
  type PollutionEvent,
  type PollutionNotice,
  type PollutionPage,
  type Shown,
} from './site-log-rules';

const EVENTS = /^\/worksites\/([^/]+)\/pollution-events$/;
const NOTICES = /^\/pollution-events\/([^/]+)\/notices$/;

const EMPTY = {
  cause: 'caused',
  happenedOn: '',
  happenedTime: '',
  place: '',
  product: '',
  litres: '',
  measures: '',
  decisionOn: '',
};
const NOTICE = { party: 'authority', whom: '', toldOn: '', toldTime: '', how: 'phone' };
type Draft = Readonly<typeof EMPTY>;
type NoticeDraft = Readonly<typeof NOTICE>;

/**
 * Pollution on a site (BC84, ADR 0150), for the office and the site's supervisor: what happened,
 * who was told and when, with whom to tell in the site's region as advice. Flie tells no authority
 * and never says whether something must be reported.
 */
@Component({
  selector: 'flie-site-pollution',
  imports: [FormField, PrintPaper, SiteLogHead, SiteLogPhotos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-site-log-head
        title="pollution.title"
        hint="pollution.hint"
        [siteId]="id()"
        [page]="data()"
        [run]="run"
        [offline]="offline()"
        [refused]="refused()"
        [admin]="admin()"
      />
      @if (data()?.enabled) {
        <section class="card" aria-labelledby="pollution-form">
          <h2 id="pollution-form">
            {{ i18n.t(editing() === null ? 'pollution.add' : 'pollution.change') }}
          </h2>
          <form class="form" (submit)="save($event)">
            <flie-form-field
              name="cause"
              kind="select"
              [label]="i18n.t('pollution.cause')"
              [options]="options(['caused', 'found'], 'pollution.cause')"
              [value]="draft().cause"
              (valueChange)="set('cause', $event)"
            />
            <ul class="notice small" role="note" data-tell>
              @for (line of tell(draft().cause); track line) {
                <li>{{ line }}</li>
              }
            </ul>
            <div class="form-row">
              <flie-form-field
                name="happened"
                kind="date"
                [label]="i18n.t('pollution.day')"
                [required]="true"
                [max]="today()"
                [value]="draft().happenedOn || today()"
                (valueChange)="set('happenedOn', $event)"
              />
              <flie-form-field
                name="happened-time"
                kind="time"
                [label]="i18n.t('siteLog.time')"
                [value]="draft().happenedTime"
                (valueChange)="set('happenedTime', $event)"
              />
            </div>
            <flie-form-field
              name="place"
              [label]="i18n.t('pollution.place')"
              [hint]="i18n.t('pollution.placeHint')"
              [required]="true"
              [max]="200"
              [value]="draft().place"
              (valueChange)="set('place', $event)"
            />
            <flie-form-field
              name="product"
              [label]="i18n.t('pollution.product')"
              [max]="120"
              [value]="draft().product"
              (valueChange)="set('product', $event)"
            />
            <flie-form-field
              name="litres"
              kind="number"
              [label]="i18n.t('pollution.litres')"
              [min]="0"
              [max]="1000000"
              [value]="draft().litres"
              (valueChange)="set('litres', $event)"
            />
            <flie-form-field
              name="measures"
              kind="area"
              [label]="i18n.t('pollution.measures')"
              [max]="1000"
              [value]="draft().measures"
              (valueChange)="set('measures', $event)"
            />
            @if (editing() !== null) {
              <flie-form-field
                name="decision"
                kind="date"
                [label]="i18n.t('pollution.decision')"
                [hint]="i18n.t('pollution.decisionHint')"
                [max]="today()"
                [value]="draft().decisionOn"
                (valueChange)="set('decisionOn', $event)"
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

        @for (event of events(); track event.id) {
          <section class="card" [attr.aria-labelledby]="'event-' + event.id" data-event>
            <h2 [id]="'event-' + event.id">
              {{ i18n.t(causeKey(event)) }} · {{ when(event.happenedOn, event.happenedTime) }}
            </h2>
            <p class="small muted">
              {{ i18n.t('siteCondition.takenBy', { name: event.recordedByName }) }}
              @if (event.waiting) {
                · {{ i18n.t('siteCondition.waiting') }}
              }
            </p>
            <p>{{ facts(event) }}</p>
            @if (event.measures) {
              <p class="paper-lines">{{ event.measures }}</p>
            }
            @for (line of days(event); track line) {
              <p class="notice small" role="note" data-days>{{ line }}</p>
            }
            <h3>{{ i18n.t('pollution.told') }}</h3>
            <ul class="rows">
              @for (notice of told(event.id); track notice.id) {
                <li class="row" data-notice>
                  <span class="row-main">{{ noticeLine(notice) }}</span>
                  @if (mayRemove(notice)) {
                    <button
                      type="button"
                      class="link-button"
                      [attr.aria-label]="i18n.t('photos.remove') + ': ' + noticeLine(notice)"
                      (click)="removeAt('/pollution-notices/' + notice.id)"
                    >
                      {{ i18n.t('photos.remove') }}
                    </button>
                  }
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('pollution.toldNobody') }}</li>
              }
            </ul>
            @if (telling() === event.id) {
              <form class="form" (submit)="saveNotice($event, event.id)">
                <flie-form-field
                  name="party"
                  kind="select"
                  [label]="i18n.t('pollution.party')"
                  [options]="options(parties, 'pollution.party')"
                  [value]="notice().party"
                  (valueChange)="setNotice('party', $event)"
                />
                <flie-form-field
                  name="whom"
                  [label]="i18n.t('pollution.whom')"
                  [hint]="i18n.t('pollution.whomHint')"
                  [max]="120"
                  [value]="notice().whom"
                  (valueChange)="setNotice('whom', $event)"
                />
                <div class="form-row">
                  <flie-form-field
                    name="told"
                    kind="date"
                    [label]="i18n.t('pollution.toldOn')"
                    [required]="true"
                    [max]="today()"
                    [value]="notice().toldOn || today()"
                    (valueChange)="setNotice('toldOn', $event)"
                  />
                  <flie-form-field
                    name="told-time"
                    kind="time"
                    [label]="i18n.t('siteLog.time')"
                    [value]="notice().toldTime"
                    (valueChange)="setNotice('toldTime', $event)"
                  />
                </div>
                <flie-form-field
                  name="how"
                  kind="select"
                  [label]="i18n.t('pollution.how')"
                  [options]="options(ways, 'pollution.how')"
                  [value]="notice().how"
                  (valueChange)="setNotice('how', $event)"
                />
                <p>
                  <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                    {{ i18n.t('common.save') }}
                  </button>
                  <button type="button" class="btn btn-secondary" (click)="telling.set(null)">
                    {{ i18n.t('common.cancel') }}
                  </button>
                </p>
              </form>
            } @else {
              <p>
                <button type="button" class="btn btn-primary" (click)="telling.set(event.id)">
                  {{ i18n.t('pollution.tellAdd') }}
                </button>
              </p>
            }
            <flie-site-log-photos
              [owner]="'/pollution-events/' + event.id"
              [name]="event.place"
              [photos]="event.photos ?? []"
              (changed)="again()"
            />
            @if (!event.waiting) {
              <p>
                <button type="button" class="btn btn-secondary" (click)="edit(event)">
                  {{ i18n.t('siteCondition.change') }}
                </button>
                <button type="button" class="btn btn-secondary" (click)="paper.set(event.id)">
                  {{ i18n.t('pollution.paper') }}
                </button>
                @if (mayRemove(event)) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('photos.remove') + ': ' + event.place"
                    (click)="removeAt('/pollution-events/' + event.id)"
                  >
                    {{ i18n.t('photos.remove') }}
                  </button>
                }
              </p>
            }
            @if (paper() === event.id) {
              <flie-print-paper />
              <article class="paper-doc" [attr.aria-label]="i18n.t('pollution.paper')">
                <h3>{{ i18n.t('pollution.paperTitle') }}</h3>
                <p>
                  {{ data()?.siteLabel }}<br />{{ data()?.address }}<br />
                  {{ i18n.t(causeKey(event)) }} · {{ when(event.happenedOn, event.happenedTime) }}
                </p>
                <p>{{ facts(event) }}</p>
                @if (event.measures) {
                  <p>{{ i18n.t('pollution.measures') }}</p>
                  <p class="paper-lines">{{ event.measures }}</p>
                }
                <p>{{ i18n.t('pollution.told') }}</p>
                <ul>
                  @for (notice of told(event.id); track notice.id) {
                    <li>{{ noticeLine(notice) }}</li>
                  } @empty {
                    <li>{{ i18n.t('pollution.toldNobody') }}</li>
                  }
                </ul>
                <p>{{ i18n.t('siteCondition.takenBy', { name: event.recordedByName }) }}</p>
                <p class="paper-sign">{{ i18n.t('siteCondition.signCompany') }}</p>
              </article>
            }
          </section>
        } @empty {
          <p class="muted">{{ i18n.t('pollution.none') }}</p>
        }
        <p class="muted small">{{ i18n.t('pollution.law') }}</p>
      }
    </div>
  `,
})
export default class SitePollution extends SiteLogPage<PollutionPage> {
  protected readonly part = 'pollution';
  protected readonly paths = [EVENTS, NOTICES];
  protected readonly parties = NOTICE_PARTIES;
  protected readonly ways = NOTICE_WAYS;

  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly editing = signal<PollutionEvent | null>(null);
  protected readonly notice = signal<NoticeDraft>(NOTICE);
  /** The event somebody is being added to as told, and the one shown to print. */
  protected readonly telling = signal<string | null>(null);
  protected readonly paper = signal<string | null>(null);

  /** The latest first. */
  protected readonly events = computed(() =>
    this.merged<PollutionEvent>(this.data()?.events, EVENTS).sort((a, b) =>
      b.happenedOn.localeCompare(a.happenedOn),
    ),
  );
  private readonly notices = computed(() =>
    this.merged<PollutionNotice>(this.data()?.notices, NOTICES, (eventId) => ({ eventId })),
  );

  protected override photoOwners(page: PollutionPage): string[] {
    return page.events.map(({ id }) => `/pollution-events/${id}`);
  }

  protected causeKey(event: PollutionEvent): MessageKey {
    return `pollution.cause.${event.cause}`;
  }
  protected told(eventId: string): Shown<PollutionNotice>[] {
    return this.notices().filter((notice) => notice.eventId === eventId);
  }
  private get region(): SiteRegion | null {
    return this.data()?.region ?? null;
  }

  /** Whom to tell where the site lies; all three regions while nobody recorded it. */
  protected tell(cause: string): string[] {
    const found = cause === 'found' ? 'found' : 'caused';
    return regionsOf(this.region).map((region) => this.i18n.t(`pollution.tell.${region}.${found}`));
  }

  protected facts(event: PollutionEvent): string {
    return [
      event.place,
      event.product,
      event.litres === null || event.litres === undefined
        ? null
        : this.i18n.t('pollution.about', { litres: event.litres }),
    ]
      .filter(Boolean)
      .join(' · ');
  }

  protected noticeLine(notice: PollutionNotice): string {
    return [
      this.i18n.t(`pollution.party.${notice.party}`),
      notice.whom,
      this.when(notice.toldOn, notice.toldTime),
      this.i18n.t(`pollution.how.${notice.how}`),
    ]
      .filter(Boolean)
      .join(' · ');
  }

  /** The days of the Flemish short procedure; after day 30 a question, never "too late". */
  protected days(event: PollutionEvent): string[] {
    const days = shortProcedure({ ...event, decisionOn: event.decisionOn ?? null }, this.region);
    if (days === null) return [];
    const day = this.i18n.formatLocalDate(days.reportBy);
    if (days.cleanBy !== null)
      return [this.i18n.t('pollution.cleanBy', { date: this.i18n.formatLocalDate(days.cleanBy) })];
    if (this.told(event.id).some(({ party }) => party === 'authority')) return [];
    return [
      this.i18n.t(this.today() > days.reportBy ? 'pollution.askAuthority' : 'pollution.reportBy', {
        date: day,
      }),
    ];
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
  protected setNotice(field: keyof NoticeDraft, value: string): void {
    this.notice.update((draft) => ({ ...draft, [field]: value }));
  }

  protected edit(event: PollutionEvent): void {
    this.editing.set(event);
    this.draft.set({
      cause: event.cause,
      happenedOn: event.happenedOn,
      happenedTime: event.happenedTime ?? '',
      place: event.place,
      product: event.product ?? '',
      litres: event.litres === null ? '' : String(event.litres),
      measures: event.measures ?? '',
      decisionOn: event.decisionOn ?? '',
    });
    document.getElementById('pollution-form')?.scrollIntoView();
  }
  protected cancel(): void {
    this.editing.set(null);
    this.draft.set(EMPTY);
  }

  protected async save(submitted: Event): Promise<void> {
    submitted.preventDefault();
    const draft = this.draft();
    const editing = this.editing();
    const body = {
      cause: draft.cause,
      happenedOn: draft.happenedOn || this.today(),
      happenedTime: draft.happenedTime || null,
      place: draft.place.trim(),
      product: draft.product.trim() || null,
      litres: draft.litres === '' ? null : Number(draft.litres),
      measures: draft.measures.trim() || null,
      decisionOn: draft.decisionOn || null,
    };
    const done =
      editing === null
        ? await this.add(`/worksites/${this.id()}/pollution-events`, body)
        : await this.run.do(
            () =>
              this.api.send('PUT', `/pollution-events/${editing.id}`, {
                ...body,
                version: editing.version,
              }),
            'records.saved',
          );
    if (done) this.cancel();
  }

  protected async saveNotice(submitted: Event, eventId: string): Promise<void> {
    submitted.preventDefault();
    const draft = this.notice();
    const done = await this.add(`/pollution-events/${eventId}/notices`, {
      party: draft.party,
      whom: draft.whom.trim() || null,
      toldOn: draft.toldOn || this.today(),
      toldTime: draft.toldTime || null,
      how: draft.how,
    });
    if (!done) return;
    this.notice.set(NOTICE);
    this.telling.set(null);
  }
}
