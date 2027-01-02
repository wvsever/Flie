import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { SentCrewMessage } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { PageKey } from '../i18n/messages';
import { confirmationCount, formatMoment, languageName } from '../shared/crew-messages';
import { PRINT_AREA_STYLES, printArea } from '../shared/print-area';
import { localToday, shiftDays } from '../shared/today';

/** As the server allows at once, `MESSAGE_PERIOD_DAYS`. */
const MAX_DAYS = 92;
/** The server's longest list, the newest first. */
const MAX_MESSAGES = 200;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

interface Shown {
  readonly id: string;
  readonly about: string;
  readonly texts: readonly {
    readonly language: string;
    readonly name: string;
    readonly body: string;
  }[];
  readonly count: string | null;
  readonly people: readonly { readonly id: string; readonly line: string }[];
}

/** One message as the screen and the paper both show it. */
@Component({
  selector: 'flie-message-block',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 [attr.id]="heading()">{{ message().about }}</h2>
    @for (text of message().texts; track text.language) {
      <p class="message-text">
        <strong>{{ text.name }}:</strong>
        <span [attr.lang]="text.language">{{ ' ' + text.body }}</span>
      </p>
    }
    @if (message().count) {
      <p>{{ message().count }}</p>
    }
    <ul>
      @for (person of message().people; track person.id) {
        <li>{{ person.line }}</li>
      }
    </ul>
  `,
})
class MessageBlock {
  readonly message = input.required<Shown>();
  readonly heading = input<string | null>(null);
}

/**
 * A site's crew messages of an earlier period with who was sent them and who confirmed (BC20,
 * ADR 0034 amendment of 2 January 2027), for administrators, on the screen and on paper. The site
 * page itself shows the last 14 days. Nothing is stored or sent.
 */
@Component({
  selector: 'flie-site-messages',
  imports: [MessageBlock, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: [
    PRINT_AREA_STYLES,
    `
      .message-text {
        white-space: pre-line;
        overflow-wrap: anywhere;
      }
      .print-area .message-block {
        break-inside: avoid;
      }
    `,
  ],
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('siteMessages.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('siteMessages.title') }}</h1>
        <p class="muted">{{ siteLabel() }}</p>
      </header>

      <form class="form" (submit)="show($event)">
        <div class="form-row">
          <div class="field">
            <label class="field-label" for="messages-from">{{ i18n.t('diaryPeriod.from') }}</label>
            <input
              id="messages-from"
              type="date"
              [value]="first()"
              (change)="first.set($any($event.target).value)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="messages-to">{{ i18n.t('diaryPeriod.to') }}</label>
            <input
              id="messages-to"
              type="date"
              [value]="last()"
              (change)="last.set($any($event.target).value)"
            />
          </div>
        </div>
        <label class="choice">
          <input
            type="checkbox"
            [checked]="onlySafety()"
            (change)="onlySafety.set($any($event.target).checked)"
          />
          {{ i18n.t('siteMessages.onlySafety') }}
        </label>
        <p class="small muted">{{ i18n.t('siteMessages.hint') }}</p>
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('diaryPeriod.show') }}
        </button>
      </form>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      @if (read(); as read) {
        @if (cutOff()) {
          <p class="notice small" data-cut-off>{{ i18n.t('siteMessages.cutOff') }}</p>
        }
        @for (message of shown(); track message.id) {
          <section class="card" [attr.aria-labelledby]="'message-' + message.id">
            <flie-message-block [message]="message" [heading]="'message-' + message.id" />
          </section>
        } @empty {
          <p>{{ i18n.t('siteMessages.none') }}</p>
        }
        @if (shown().length > 0) {
          <section class="card" [attr.aria-label]="i18n.t('siteMessages.print')">
            <p id="messages-print-hint" class="small muted">
              {{ i18n.t('siteMessages.printHint') }}
            </p>
            <button
              type="button"
              class="btn btn-secondary"
              aria-describedby="messages-print-hint"
              (click)="print(paper)"
            >
              {{ i18n.t('siteMessages.print') }}
            </button>
          </section>
        }

        <!-- Only on paper. -->
        <article class="print-area" #paper>
          <h1>{{ i18n.t('siteMessages.title') }}</h1>
          <p>{{ company.name() }}</p>
          <p>
            <strong
              >{{ siteLabel() }}, {{ i18n.formatLocalDate(read.from) }} –
              {{ i18n.formatLocalDate(read.to) }}</strong
            >
          </p>
          @if (onlySafety()) {
            <p>{{ i18n.t('siteMessages.onlySafety') }}</p>
          }
          @if (cutOff()) {
            <p>{{ i18n.t('siteMessages.cutOff') }}</p>
          }
          @for (message of shown(); track message.id) {
            <section class="message-block">
              <flie-message-block [message]="message" />
            </section>
          }
          <p>{{ i18n.t('siteMessages.meaning') }}</p>
        </article>
      }
      <p class="small muted">{{ i18n.t('siteMessages.meaning') }}</p>
    </div>
  `,
})
export default class SiteMessages implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);

  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly first = signal('');
  protected readonly last = signal('');
  protected readonly onlySafety = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly siteLabel = signal('');
  protected readonly read = signal<{
    readonly from: string;
    readonly to: string;
    readonly messages: readonly SentCrewMessage[];
  } | null>(null);

  protected readonly cutOff = computed(() => (this.read()?.messages.length ?? 0) >= MAX_MESSAGES);
  protected readonly shown = computed((): Shown[] =>
    (this.read()?.messages ?? [])
      .filter((message) => message.kind === 'safety' || !this.onlySafety())
      .map((message) => this.shownOf(message)),
  );

  ngOnInit(): void {
    const today = localToday(this.company.timeZone());
    this.last.set(today);
    this.first.set(shiftDays(today, 1 - MAX_DAYS));
    this.api.get<{ label: string }>(`/worksites/${this.id()}`).then(
      (site) => {
        this.siteLabel.set(site.label);
      },
      () => undefined,
    );
    void this.load();
  }

  protected show(event: Event): void {
    event.preventDefault();
    void this.load();
  }

  protected print(paper: HTMLElement): void {
    printArea(paper);
  }

  private shownOf(message: SentCrewMessage): Shown {
    const locale = this.i18n.locale();
    const moment = (iso: string): string => formatMoment(iso, locale, this.company.timeZone());
    return {
      id: message.id,
      about: this.i18n.t('siteMessages.about', {
        day: this.i18n.formatLocalDate(message.date),
        kind: this.i18n.t(`crewMessages.kind.${message.kind}`),
        sender: message.senderName,
        time: moment(message.sentAt),
      }),
      texts: message.versions.map(({ language, body }) => ({
        language,
        name: languageName(language, locale),
        body,
      })),
      count: message.requiresConfirmation
        ? this.i18n.t(
            'crewMessages.confirmedCount',
            confirmationCount({
              recipients: message.recipients.filter(
                (one) => one.canRead || one.confirmedAt !== null,
              ),
            }),
          )
        : null,
      people: message.recipients.map((one) => ({
        id: one.workerId,
        line: `${one.workerName}: ${
          one.confirmedAt !== null
            ? this.i18n.t('crewMessages.readAt', {
                time: moment(one.confirmedAt),
                language: languageName(one.confirmedLanguage ?? '', locale, true),
              })
            : this.i18n.t(
                !one.canRead
                  ? 'siteMessages.noLogin'
                  : message.requiresConfirmation
                    ? 'crewMessages.notYet'
                    : 'crewMessages.sentTo',
              )
        }`,
      })),
    };
  }

  private refusal(from: string, to: string): PageKey | null {
    if (!DAY.test(from) || !DAY.test(to) || from > to) return 'diaryPeriod.order';
    return shiftDays(from, MAX_DAYS - 1) < to ? 'siteMessages.tooLong' : null;
  }

  private async load(): Promise<void> {
    if (this.busy()) return;
    const [from, to] = [this.first(), this.last()];
    this.read.set(null);
    const refusal = this.refusal(from, to);
    this.error.set(refusal === null ? null : this.i18n.t(refusal));
    if (refusal !== null) return;
    this.busy.set(true);
    try {
      const { messages } = await this.api.get<{ messages: SentCrewMessage[] }>(
        `/worksites/${this.id()}/crew-messages?from=${from}&to=${to}`,
      );
      this.read.set({ from, to, messages });
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    } finally {
      this.busy.set(false);
    }
  }
}
