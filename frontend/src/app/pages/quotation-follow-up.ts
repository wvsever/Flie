import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatEuro } from '../shared/expense-receipts';
import { localToday, shiftDays } from '../shared/today';
import { LetterMail } from './letter-mail';
import { OfficePaper } from './office-paper';
import {
  groupOf,
  GROUPS,
  LOST_REASONS,
  reasonCounts,
  type FollowUp,
  type Group,
  type LostReason,
} from './quotation-follow-up-rules';

/** Days offered from today for asking again. */
const LATER = [7, 14, 30] as const;
/** Days offered from the day of sending for how long the price holds. */
const HOLDS = [30, 60, 90] as const;

/**
 * Quotations without an answer (BC69, ADR 0134), for administrators: which to ask about today,
 * until when a price holds and why one was lost. The question to the customer is a text to copy,
 * or to e-mail where the company chose that (ADR 0190), and a day that passed changes nothing on the quotation.
 */
@Component({
  selector: 'flie-quotation-follow-up',
  imports: [RouterLink, LetterMail, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    li.row {
      align-items: flex-start;
    }
    .panel {
      flex: 1 1 100%;
      min-width: 0;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('followUps.title') }}</h1>
        <p class="muted">{{ i18n.t('followUps.hint') }}</p>
        <p>
          <a routerLink="/quotations">{{ i18n.t('quotes.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @for (group of groups(); track group.name) {
        <section
          class="card"
          [attr.aria-labelledby]="'group-' + group.name"
          [attr.data-group]="group.name"
        >
          <h2 [id]="'group-' + group.name">{{ i18n.t(groupKey(group.name)) }}</h2>
          @if (group.name === 'lost') {
            <p data-reasons>{{ reasonText() }}</p>
            <p class="muted small">{{ i18n.t('followUps.lostHint') }}</p>
          }
          <ul class="rows">
            @for (item of group.items; track item.revisionId) {
              <li class="row" data-quotation>
                <div class="row-main">
                  <span class="row-title">
                    <a [routerLink]="['/quotations', item.quotationId]">{{ item.title }}</a>
                  </span>
                  <span class="row-meta">{{ meta(item) }}</span>
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-expanded]="opened() === item.revisionId"
                    [attr.aria-label]="i18n.t('followUps.openNamed', { title: item.title })"
                    (click)="toggle(item)"
                  >
                    {{ i18n.t('followUps.open') }}
                  </button>
                </div>
                @if (opened() === item.revisionId) {
                  <div class="panel">
                    <form class="form" (submit)="save($event, item)">
                      @if (item.state === 'rejected') {
                        <div class="field">
                          <label class="field-label" for="follow-reason">{{
                            i18n.t('followUps.reason')
                          }}</label>
                          <select
                            id="follow-reason"
                            (change)="reason.set($any($event.target).value)"
                          >
                            <option value="" [selected]="reason() === ''">
                              {{ i18n.t('followUps.reason.none') }}
                            </option>
                            @for (known of reasons; track known) {
                              <option [value]="known" [selected]="known === reason()">
                                {{ i18n.t(reasonKey(known)) }}
                              </option>
                            }
                          </select>
                        </div>
                      } @else {
                        <div class="form-row">
                          <div class="field grow">
                            <label class="field-label" for="follow-valid">{{
                              i18n.t('followUps.validUntil')
                            }}</label>
                            <input
                              id="follow-valid"
                              type="date"
                              [value]="validUntil()"
                              (input)="validUntil.set($any($event.target).value)"
                            />
                          </div>
                          <div class="field grow">
                            <label class="field-label" for="follow-ask">{{
                              i18n.t('followUps.askAgainOn')
                            }}</label>
                            <input
                              id="follow-ask"
                              type="date"
                              [value]="askAgainOn()"
                              (input)="askAgainOn.set($any($event.target).value)"
                            />
                          </div>
                        </div>
                        <div class="row-actions">
                          @for (days of holds; track days) {
                            <button
                              type="button"
                              class="btn btn-secondary"
                              (click)="holdsFor(item, days)"
                            >
                              {{ i18n.t('followUps.holdsFor', { days }) }}
                            </button>
                          }
                        </div>
                        <div class="row-actions">
                          @for (days of later; track days) {
                            <button type="button" class="btn btn-secondary" (click)="askIn(days)">
                              {{ i18n.t('followUps.askIn', { days }) }}
                            </button>
                          }
                        </div>
                      }
                      <button type="submit" class="btn btn-primary" [disabled]="busy()">
                        {{ i18n.t('followUps.save') }}
                      </button>
                    </form>
                    @if (item.state === 'in-review') {
                      <h3>{{ i18n.t('followUps.message') }}</h3>
                      <p class="muted small">{{ i18n.t('followUps.messageHint') }}</p>
                      <flie-office-paper
                        [label]="i18n.t('followUps.message')"
                        [paragraphs]="questions().get(item.revisionId) ?? []"
                      />
                      <flie-letter-mail
                        kind="quotation-question"
                        [subjectId]="item.revisionId"
                        [title]="i18n.t('followUps.mailSubject', { title: item.title })"
                        [paragraphs]="questions().get(item.revisionId) ?? []"
                        [writtenOn]="today()"
                      />
                    }
                  </div>
                }
              </li>
            }
          </ul>
        </section>
      } @empty {
        @if (items() !== null) {
          <p class="muted">{{ i18n.t('followUps.none') }}</p>
        }
      }
    </div>
  `,
})
export class QuotationFollowUp implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly reasons = LOST_REASONS;
  protected readonly later = LATER;
  protected readonly holds = HOLDS;
  /** Null until the server answered. */
  protected readonly items = signal<readonly FollowUp[] | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly opened = signal<string | null>(null);
  protected readonly validUntil = signal('');
  protected readonly askAgainOn = signal('');
  protected readonly reason = signal<LostReason | ''>('');
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly groups = computed(() => {
    const today = this.today();
    return GROUPS.map((name) => ({
      name,
      items: (this.items() ?? []).filter((item) => groupOf(item, today) === name),
    })).filter((group) => group.items.length > 0);
  });
  /** The question per version, made again only when the list or the language changes. */
  protected readonly questions = computed(
    () => new Map((this.items() ?? []).map((item) => [item.revisionId, this.question(item)])),
  );
  protected readonly reasonText = computed(() =>
    reasonCounts(this.items() ?? [])
      .map(
        ({ reason, count, grossCents }) =>
          `${this.i18n.t(reason === null ? 'followUps.reason.none' : this.reasonKey(reason))}: ${String(count)} (${formatEuro(grossCents, this.i18n.locale())})`,
      )
      .join(' · '),
  );

  ngOnInit(): void {
    void this.run(() => Promise.resolve());
  }

  protected groupKey(group: Group): MessageKey {
    return `followUps.group.${group}`;
  }
  protected reasonKey(reason: LostReason): MessageKey {
    return `followUps.reason.${reason}`;
  }

  private local(at: string): string {
    return this.i18n.formatLocalDate(localToday(this.company.timeZone(), new Date(at)));
  }

  protected meta(item: FollowUp): string {
    const day = (key: MessageKey, value: string | null): string =>
      value === null ? '' : this.i18n.t(key, { day: this.i18n.formatLocalDate(value) });
    return [
      item.projectLabel,
      this.i18n.t('followUps.version', { number: item.number }),
      formatEuro(item.grossCents, this.i18n.locale()),
      this.i18n.t('followUps.sent', { day: this.local(item.sentAt) }),
      item.decidedAt === null
        ? ''
        : this.i18n.t('followUps.refused', { day: this.local(item.decidedAt) }),
      item.state === 'rejected' ? '' : day('followUps.holds', item.validUntil),
      item.state === 'rejected' ? '' : day('followUps.ask', item.askAgainOn),
      item.lostReason === null ? '' : this.i18n.t(this.reasonKey(item.lostReason)),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected toggle(item: FollowUp): void {
    this.message.set(null);
    this.opened.update((id) => (id === item.revisionId ? null : item.revisionId));
    this.validUntil.set(item.validUntil ?? '');
    this.askAgainOn.set(item.askAgainOn ?? '');
    this.reason.set(item.lostReason ?? '');
  }

  protected askIn(days: number): void {
    this.askAgainOn.set(shiftDays(this.today(), days));
  }

  /** The day of sending is not counted, so 30 days after 1 June is 1 July. */
  protected holdsFor(item: FollowUp, days: number): void {
    this.validUntil.set(
      shiftDays(localToday(this.company.timeZone(), new Date(item.sentAt)), days),
    );
  }

  private question(item: FollowUp): string[] {
    const { i18n } = this;
    return [
      i18n.t('followUps.doc.greeting'),
      i18n.t('followUps.doc.question', { title: item.title, day: this.local(item.sentAt) }),
      ...(item.validUntil === null
        ? []
        : [
            i18n.t(
              item.validUntil < this.today() ? 'followUps.doc.noLonger' : 'followUps.doc.holds',
              { day: i18n.formatLocalDate(item.validUntil) },
            ),
          ]),
      i18n.t('followUps.doc.answer'),
      this.company.name(),
    ];
  }

  protected async save(event: Event, item: FollowUp): Promise<void> {
    event.preventDefault();
    const orNull = <T extends string>(value: T | ''): T | null => (value === '' ? null : value);
    await this.run(async () => {
      await this.api.send('PUT', `/quotation-revisions/${item.revisionId}/follow-up`, {
        validUntil: orNull(this.validUntil()),
        askAgainOn: orNull(this.askAgainOn()),
        lostReason: item.state === 'rejected' ? orNull(this.reason()) : null,
        version: item.version,
      });
      this.opened.set(null);
      this.message.set({ text: this.i18n.t('followUps.saved'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      await this.load();
    } catch (error: unknown) {
      const stale = error instanceof ApiError && error.reason === 'stale-version';
      this.message.set({
        text: this.i18n.t(stale ? 'followUps.stale' : 'followUps.failed'),
        error: true,
      });
      // The form closes, as what it showed is not what is stored.
      if (stale) {
        this.opened.set(null);
        await this.load().catch(() => undefined);
      }
    } finally {
      this.busy.set(false);
    }
  }

  private async load(): Promise<void> {
    const { followUps } = await this.api.get<{ followUps: FollowUp[] }>('/quotation-follow-ups');
    this.items.set(followUps);
  }
}
