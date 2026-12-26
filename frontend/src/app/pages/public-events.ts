import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { PhotoQueue } from '../offline/photo-queue';
import { sendOwnedPhotos } from '../offline/send-owned-photos';
import { afterPaint, holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import { REQUEST_LANGUAGES, type RequestLanguage } from './chain-request-text';
import { decreeApplies, type PublicContract } from './public-contract-rules';
import { letterOf } from './public-event-letter';
import {
  EVENT_PHOTOS,
  eventPhotoOwner,
  eventState,
  figuresBy,
  PUBLIC_EVENT_KINDS,
  type PublicEvent,
  type PublicEventKind,
} from './public-event-rules';
import { dueLines } from './public-event-text';
import { SiteLogPhotos } from './site-log-photos';

const NEW: Readonly<Record<string, string>> = { kind: 'circumstance' };

/**
 * What happened on a public works contract and starts a period (BC43, ADR 0097), for
 * administrators: until when to report, confirm or answer, and a draft letter. Advice only: Flie
 * sends no letter and refuses nothing because a period ended.
 */
@Component({
  selector: 'flie-public-events',
  imports: [SiteLogPhotos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    flie-public-events {
      display: block;
    }
    flie-public-events summary {
      padding: 0.5rem 0;
    }
    .public-event-letter {
      padding: 0.75rem;
      margin-block: 0.5rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow-wrap: anywhere;
    }
    @media print {
      body.printing-event * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-event:has(.public-event-letter)
        :not(:has(.public-event-letter), .public-event-letter, .public-event-letter *) {
        display: none;
      }
      body.printing-event .public-event-letter,
      body.printing-event .public-event-letter * {
        visibility: visible;
      }
      body.printing-event .public-event-letter {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <details class="small" (toggle)="opened($event)">
      <summary>{{ i18n.t('publicEvents.title') }}</summary>
      <p class="muted">{{ i18n.t('publicEvents.intro') }}</p>
      @if (notice(); as notice) {
        <p
          class="notice"
          tabindex="-1"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (loaded()) {
        @if (belowDecree()) {
          <p class="notice" role="note">
            {{
              i18n.t(
                contract().buyer === 'exempt'
                  ? 'publicEvents.exemptBuyer'
                  : 'publicEvents.belowDecree'
              )
            }}
          </p>
        }
        @for (item of items(); track item.event.id) {
          <article [attr.aria-label]="item.name" data-event>
            <strong>{{ item.name }}</strong>
            @if (item.state === 'passed') {
              <span class="badge" data-status="expired">{{ i18n.t('publicEvents.passed') }}</span>
            }
            @if (item.event.siteLabel; as site) {
              <p class="muted small" data-site>{{ i18n.t('publicEvents.fromSite', { site }) }}</p>
            }
            <p>{{ item.event.description }}</p>
            <ul>
              @for (line of item.lines; track line) {
                <li>{{ line }}</li>
              }
            </ul>
            <flie-site-log-photos
              [owner]="photoOwner(item.event.id)"
              [name]="item.name"
              [photos]="item.event.photos ?? []"
              [most]="mostPhotos"
              [ready]="photosReady()"
              (changed)="photosChanged()"
            />
            <div class="row-actions">
              @for (action of actions; track action) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-expanded]="action === 'letter' ? shown() === item.event.id : null"
                  [attr.aria-label]="actionLabel(action) + ': ' + item.name"
                  (click)="act(action, item.event)"
                >
                  {{ actionLabel(action) }}
                </button>
              }
            </div>
            @if (shown() === item.event.id && letter(); as letter) {
              <label>
                <span>{{ i18n.t('chain.request.language') }}</span>
                <select name="letterLanguage" (change)="setLanguage($any($event.target).value)">
                  @for (choice of languages; track choice) {
                    <option [value]="choice" [selected]="choice === language()">
                      {{ i18n.t(languageLabel(choice)) }}
                    </option>
                  }
                </select>
              </label>
              <p class="muted">{{ i18n.t('publicEvents.letterHint') }}</p>
              <section
                class="public-event-letter"
                [attr.lang]="language()"
                [attr.aria-label]="letter.subject"
              >
                <h3>{{ letter.subject }}</h3>
                @for (paragraph of letter.paragraphs; track $index) {
                  <p>{{ paragraph }}</p>
                }
              </section>
              <button type="button" class="btn btn-secondary" (click)="print()">
                {{ i18n.t('chain.request.print') }}
              </button>
            }
          </article>
        } @empty {
          <p>{{ i18n.t('publicEvents.none') }}</p>
        }
        @if (editing(); as editing) {
          <form (submit)="$event.preventDefault(); save(editing.event)">
            <label>
              <span>{{ i18n.t('publicEvents.kind') }}</span>
              <select name="kind" (change)="set('kind', $event)">
                @for (kind of kinds; track kind) {
                  <option [value]="kind" [selected]="kind === values()['kind']">
                    {{ i18n.t(kindKey(kind)) }}
                  </option>
                }
              </select>
            </label>
            @for (field of fields(); track field.name) {
              @if (field.type === 'text') {
                <label>
                  <span>{{ i18n.t(field.label) }}</span>
                  <textarea
                    rows="3"
                    maxlength="500"
                    [name]="field.name"
                    [required]="field.required"
                    [value]="values()[field.name] ?? ''"
                    (input)="set(field.name, $event)"
                  ></textarea>
                </label>
              } @else {
                <label>
                  <span>{{ i18n.t(field.label) }}</span>
                  <input
                    [type]="field.type"
                    [name]="field.name"
                    [required]="field.required"
                    [attr.max]="field.past ? today() : null"
                    [value]="values()[field.name] ?? ''"
                    (input)="set(field.name, $event)"
                  />
                </label>
              }
            }
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('common.save') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="this.editing.set(null)">
                {{ i18n.t('common.cancel') }}
              </button>
            </div>
          </form>
        } @else {
          <button type="button" class="btn btn-secondary" (click)="start(null)">
            {{ i18n.t('publicEvents.add') }}
          </button>
        }
        <p class="muted">{{ i18n.t('publicEvents.source') }}</p>
      }
    </details>
  `,
})
export class PublicEvents {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly queue = inject(PhotoQueue);
  private readonly company = inject(CompanyProfile);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly contract = input.required<PublicContract>();
  readonly project = input.required<string>();

  protected readonly kinds = PUBLIC_EVENT_KINDS;
  protected readonly languages = REQUEST_LANGUAGES;
  protected readonly actions = ['letter', 'change', 'remove'] as const;
  protected readonly mostPhotos = EVENT_PHOTOS;
  protected readonly photoOwner = eventPhotoOwner;
  protected readonly photosReady = signal(false);
  protected readonly loaded = signal(false);
  protected readonly events = signal<readonly PublicEvent[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  /** The event on the form; null in it for a new one. */
  protected readonly editing = signal<{ readonly event: PublicEvent | null } | null>(null);
  protected readonly values = signal<Readonly<Record<string, string>>>({});
  protected readonly shown = signal<string | null>(null);
  protected readonly today = signal('');
  private readonly now = signal(0);
  private asked = false;

  private readonly chosen = signal<RequestLanguage | null>(null);
  protected readonly language = computed(() => this.chosen() ?? this.i18n.language());

  protected readonly fields = computed((): readonly Field[] => {
    const kind = this.values()['kind'];
    const claims = kind === 'circumstance' || kind === 'authority';
    const day = (name: Field['name'], label: MessageKey, required = false): Field => ({
      name,
      label,
      type: 'date',
      required,
      past: name !== 'answerBy',
    });
    const about = (name: Field['name'], label: MessageKey, required = false): Field => ({
      name,
      label,
      type: 'text',
      required,
      past: false,
    });
    return [
      day('occurredOn', `publicEvents.day.${kind as PublicEventKind}`, true),
      ...(kind === 'oral-order'
        ? [
            {
              name: 'occurredAt',
              label: 'publicEvents.time',
              type: 'time',
              required: false,
              past: false,
            } as const,
          ]
        : []),
      about('description', 'publicEvents.description', true),
      ...(kind === 'failure-record' || kind === 'diary-entry'
        ? []
        : [about('effect', 'publicEvents.effect')]),
      ...(kind === 'failure-record' ? [day('answerBy', 'publicEvents.answerBy')] : []),
      day('sentOn', 'publicEvents.sentOn'),
      ...(claims ? [day('figuresSentOn', 'publicEvents.figuresSentOn')] : []),
    ];
  });

  protected readonly belowDecree = computed(() => decreeApplies(this.contract()) === 'no');

  protected readonly items = computed(() => {
    const zone = this.company.timeZone();
    return this.events().map((event) => ({
      event,
      name: `${this.i18n.t(this.kindKey(event.kind))}, ${this.i18n.formatLocalDate(event.occurredOn)}`,
      state: eventState(event, zone, this.now()),
      lines: this.lines(event, zone),
    }));
  });

  protected readonly letter = computed(() => {
    const event = this.events().find(({ id }) => id === this.shown());
    if (event === undefined) return null;
    const { authority, reference } = this.contract();
    const day = new Intl.DateTimeFormat(`${this.language()}-BE`, {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(new Date(`${event.occurredOn}T00:00:00Z`));
    return letterOf(
      {
        company: this.company.name(),
        authority,
        reference,
        project: this.project(),
        kind: event.kind,
        day,
        time: event.occurredAt,
        description: event.description,
        effect: event.effect,
      },
      this.language(),
    );
  });

  private lines(event: PublicEvent, zone: string): string[] {
    const t = this.i18n.t.bind(this.i18n);
    const day = (date: string): string => this.i18n.formatLocalDate(date);
    const lines = dueLines(event, zone, this.now(), this.i18n);
    const figures = figuresBy(event, this.contract());
    if (figures !== null) {
      if (event.figuresSentOn !== null)
        lines.push(t('publicEvents.figuresSent', { day: day(event.figuresSentOn) }));
      else
        lines.push(
          figures.day === null
            ? t('publicEvents.figuresLater')
            : t(`publicEvents.figures.${figures.after}`, { day: day(figures.day) }),
          t('publicEvents.figuresTime'),
        );
    }
    return lines;
  }

  protected kindKey(kind: PublicEventKind): MessageKey {
    return `publicEvents.kind.${kind}`;
  }

  protected actionLabel(action: (typeof this.actions)[number]): string {
    return this.i18n.t(
      action === 'letter'
        ? 'publicEvents.letter'
        : action === 'change'
          ? 'publicContract.change'
          : 'publicContract.remove',
    );
  }

  protected act(action: (typeof this.actions)[number], event: PublicEvent): void {
    if (action === 'letter') this.shown.set(this.shown() === event.id ? null : event.id);
    else if (action === 'change') this.start(event);
    else void this.remove(event);
  }

  protected languageLabel(language: RequestLanguage): MessageKey {
    return `chain.request.${language}`;
  }

  protected setLanguage(value: string): void {
    this.chosen.set(REQUEST_LANGUAGES.find((language) => language === value) ?? null);
  }

  protected set(name: string, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.values.update((values) => ({ ...values, [name]: value }));
  }

  /** Read only when opened: most contracts are looked at for their claims. */
  protected opened(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open || this.asked) return;
    this.asked = true;
    void this.queue
      .load()
      .then(() => this.load())
      .then(async () => {
        if ((await this.sendPhotos()) === 'sent') await this.load();
      });
  }

  private sendPhotos(): ReturnType<typeof sendOwnedPhotos> {
    const owners = this.events().map(({ id }) => eventPhotoOwner(id));
    return sendOwnedPhotos(this.queue, new Set(owners));
  }

  /** One was added on this device, or removed at the server. */
  protected async photosChanged(): Promise<void> {
    await this.sendPhotos();
    await this.load();
  }

  protected start(event: PublicEvent | null): void {
    this.notice.set(null);
    this.values.set(
      event === null
        ? NEW
        : {
            kind: event.kind,
            occurredOn: event.occurredOn,
            occurredAt: event.occurredAt ?? '',
            description: event.description,
            effect: event.effect ?? '',
            answerBy: event.answerBy ?? '',
            sentOn: event.sentOn ?? '',
            figuresSentOn: event.figuresSentOn ?? '',
          },
    );
    this.editing.set({ event });
    afterPaint(() => this.find('form select')?.focus());
  }

  protected async save(event: PublicEvent | null): Promise<void> {
    const values = this.values();
    const body = Object.fromEntries(
      this.fields().map(({ name }) => {
        const value = (values[name] ?? '').trim();
        return [name, value === '' ? null : value];
      }),
    );
    const saved = await this.run(async () => {
      await this.api.send('PUT', `/public-events/${event?.id ?? crypto.randomUUID()}`, {
        projectId: this.contract().projectId,
        version: event?.version ?? 0,
        kind: values['kind'],
        ...body,
      });
      return this.i18n.t('publicContract.saved');
    });
    if (saved) this.editing.set(null);
  }

  private async remove(event: PublicEvent): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/public-events/${event.id}`);
      return this.i18n.t('publicEvents.removed');
    });
  }

  /** Shows only the letter while the browser's print dialog is open. */
  protected print(): void {
    document.body.classList.add('printing-event');
    const done = (): void => {
      document.body.classList.remove('printing-event');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }

  private async run(action: () => Promise<string>): Promise<boolean> {
    const restore = holdFocus(() => this.find('.notice'));
    this.busy.set(true);
    let done = false;
    try {
      this.notice.set({ text: await action(), error: false });
      done = true;
    } catch (error: unknown) {
      this.fail(error);
    }
    // After a refusal too: another administrator may have changed it.
    await this.load();
    this.busy.set(false);
    restore();
    return done;
  }

  private find(selector: string): HTMLElement | null {
    return this.host.nativeElement.querySelector<HTMLElement>(selector);
  }

  private async load(): Promise<void> {
    try {
      const { events, photosReady } = await this.api.get<{
        events: PublicEvent[];
        photosReady?: boolean;
      }>(`/projects/${this.contract().projectId}/public-events`);
      this.today.set(localToday(this.company.timeZone()));
      this.now.set(Date.now());
      this.events.set(events);
      this.photosReady.set(photosReady ?? false);
      this.loaded.set(true);
    } catch (error: unknown) {
      this.asked = false;
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError)
      key =
        error.reason === 'order'
          ? 'publicEvents.badOrder'
          : error.reason === 'future'
            ? 'chain.refused.future'
            : error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}

interface Field {
  readonly name:
    | 'occurredOn'
    | 'occurredAt'
    | 'description'
    | 'effect'
    | 'answerBy'
    | 'sentOn'
    | 'figuresSentOn';
  readonly label: MessageKey;
  readonly type: 'date' | 'time' | 'text';
  readonly required: boolean;
  /** A day that cannot lie in the future. */
  readonly past: boolean;
}
