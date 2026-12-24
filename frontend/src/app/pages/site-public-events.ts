import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { FormField } from '../shared/form-field';
import {
  EVENT_PHOTOS,
  eventPhotoOwner,
  eventState,
  PUBLIC_EVENT_KINDS,
  type PublicEvent,
  type PublicEventKind,
} from './public-event-rules';
import { dueLines } from './public-event-text';
import { SiteLogHead } from './site-log-head';
import { SiteLogPage } from './site-log-page';
import { SiteLogPhotos } from './site-log-photos';
import type { LogPage, Shown } from './site-log-rules';

const EVENTS = /^\/worksites\/([^/]+)\/public-events$/;

/** What the server gives of an event recorded on this site. */
type SiteEvent = Omit<PublicEvent, 'projectId' | 'siteLabel' | 'figuresSentOn' | 'version'>;
interface PublicEventsPage extends LogPage {
  /** Whether the royal decree applies by itself; null when the site has no public contract. */
  readonly decree: 'yes' | 'no' | 'unknown' | null;
  readonly events: readonly SiteEvent[];
  /** Whether the installation can store photos; missing in a page kept before there were any. */
  readonly photosReady?: boolean;
}

const EMPTY = {
  kind: 'circumstance' as PublicEventKind,
  occurredOn: '',
  occurredAt: '',
  description: '',
  effect: '',
  answerBy: '',
};
type Draft = Readonly<typeof EMPTY>;

/**
 * A supervisor records on site what may cost time or money on a public works contract (BC43, ADR
 * 0097), also without a signal: a company choice, off by default. The page shows until when the
 * office must write; it sends nothing itself, and only the office changes an event afterwards.
 */
@Component({
  selector: 'flie-site-public-events',
  imports: [FormField, SiteLogHead, SiteLogPhotos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-site-log-head
        heading="publicEvents.site.title"
        hint="publicEvents.site.hint"
        [siteId]="id()"
        [page]="data()"
        [run]="run"
        [offline]="offline()"
        [refused]="refused()"
        [admin]="admin()"
      />
      @if (data(); as page) {
        @if (page.enabled && page.decree === null) {
          <p class="card">{{ i18n.t('publicEvents.site.noContract') }}</p>
        }
        @if (page.enabled && page.decree !== null) {
          @if (page.decree === 'no') {
            <p class="notice" role="note">{{ i18n.t('publicContract.siteNoDecree') }}</p>
          }
          <section class="card" aria-labelledby="event-form">
            <h2 id="event-form">{{ i18n.t('publicEvents.add') }}</h2>
            <form class="form" (submit)="save($event)">
              <flie-form-field
                name="kind"
                kind="select"
                [label]="i18n.t('publicEvents.kind')"
                [options]="options(kinds, 'publicEvents.kind')"
                [value]="draft().kind"
                (valueChange)="set('kind', $event)"
              />
              <flie-form-field
                name="occurred"
                kind="date"
                [label]="i18n.t(dayKey())"
                [required]="true"
                [max]="today()"
                [value]="draft().occurredOn || today()"
                (valueChange)="set('occurredOn', $event)"
              />
              @if (draft().kind === 'oral-order') {
                <flie-form-field
                  name="occurred-at"
                  kind="time"
                  [label]="i18n.t('publicEvents.time')"
                  [value]="draft().occurredAt"
                  (valueChange)="set('occurredAt', $event)"
                />
              }
              <flie-form-field
                name="description"
                kind="area"
                [label]="i18n.t('publicEvents.site.description')"
                [hint]="i18n.t('publicEvents.site.noNames')"
                [required]="true"
                [max]="500"
                [value]="draft().description"
                (valueChange)="set('description', $event)"
              />
              @if (hasEffect()) {
                <flie-form-field
                  name="effect"
                  kind="area"
                  [label]="i18n.t('publicEvents.effect')"
                  [max]="500"
                  [value]="draft().effect"
                  (valueChange)="set('effect', $event)"
                />
              }
              @if (draft().kind === 'failure-record') {
                <flie-form-field
                  name="answer-by"
                  kind="date"
                  [label]="i18n.t('publicEvents.answerBy')"
                  [value]="draft().answerBy"
                  (valueChange)="set('answerBy', $event)"
                />
              }
              <p>
                <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
              </p>
            </form>
          </section>

          @for (item of events(); track item.event.id) {
            <section class="card" [attr.aria-labelledby]="'event-' + item.event.id" data-event>
              <h2 [id]="'event-' + item.event.id">
                {{ i18n.t(kindKey(item.event)) }} ·
                {{ when(item.event.occurredOn, item.event.occurredAt) }}
              </h2>
              @if (item.event.waiting) {
                <p class="small muted">{{ i18n.t('siteCondition.waiting') }}</p>
              }
              @if (item.passed) {
                <span class="badge" data-status="expired">{{ i18n.t('publicEvents.passed') }}</span>
              }
              <p class="paper-lines">{{ item.event.description }}</p>
              @if (item.event.effect) {
                <p class="paper-lines">{{ item.event.effect }}</p>
              }
              <ul>
                @for (line of item.lines; track line) {
                  <li>{{ line }}</li>
                }
              </ul>
              <flie-site-log-photos
                [owner]="photoOwner(item.event.id)"
                [name]="i18n.t(kindKey(item.event)) + ' ' + when(item.event.occurredOn, null)"
                [photos]="item.event.photos ?? []"
                [most]="mostPhotos"
                [removable]="admin()"
                [ready]="page.photosReady ?? false"
                (changed)="again()"
              />
            </section>
          } @empty {
            <p class="muted">{{ i18n.t('publicEvents.none') }}</p>
          }
          <p class="muted small">{{ i18n.t('publicEvents.source') }}</p>
        }
      }
    </div>
  `,
})
export default class SitePublicEvents extends SiteLogPage<PublicEventsPage> {
  protected readonly part = 'public-events';
  protected readonly paths = [EVENTS];
  protected readonly kinds = PUBLIC_EVENT_KINDS;
  protected readonly mostPhotos = EVENT_PHOTOS;
  protected readonly photoOwner = eventPhotoOwner;
  protected override photoOwners = (page: PublicEventsPage): string[] =>
    page.events.map(({ id }) => eventPhotoOwner(id));
  private readonly profile = inject(CompanyProfile);

  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly dayKey = computed((): MessageKey => `publicEvents.day.${this.draft().kind}`);
  /** An answer to the authority has no effect on time and cost to report. */
  protected readonly hasEffect = computed(
    () => !['failure-record', 'diary-entry'].includes(this.draft().kind),
  );

  /** The latest first, with those still on this phone. */
  protected readonly events = computed(() => {
    const zone = this.profile.timeZone();
    const now = Date.now();
    return this.merged<SiteEvent>(this.data()?.events, EVENTS)
      .map((event) => ({ ...event, sentOn: event.sentOn ?? null }))
      .sort((a, b) =>
        `${b.occurredOn}${b.occurredAt ?? ''}`.localeCompare(
          `${a.occurredOn}${a.occurredAt ?? ''}`,
        ),
      )
      .map((event) => ({
        event,
        passed: eventState(event, zone, now) === 'passed',
        lines: dueLines(event, zone, now, this.i18n),
      }));
  });

  protected kindKey(event: Shown<SiteEvent>): MessageKey {
    return `publicEvents.kind.${event.kind}`;
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected async save(submitted: Event): Promise<void> {
    submitted.preventDefault();
    const draft = this.draft();
    const saved = await this.add(`/worksites/${this.id()}/public-events`, {
      kind: draft.kind,
      occurredOn: draft.occurredOn || this.today(),
      occurredAt: draft.kind === 'oral-order' ? draft.occurredAt || null : null,
      description: draft.description.trim(),
      effect: this.hasEffect() ? draft.effect.trim() || null : null,
      answerBy: draft.kind === 'failure-record' ? draft.answerBy || null : null,
    });
    if (saved) this.draft.set(EMPTY);
  }
}
