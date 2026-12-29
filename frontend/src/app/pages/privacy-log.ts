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
import type { Worker } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { holdFocus } from '../shared/focus';
import { instantOf, localNow } from '../shared/ground-works';
import {
  answerBy,
  AUTHORITY_ANSWERS,
  notifyBy,
  REQUEST_TYPES,
  type AuthorityAnswer,
  type PrivacyLogLine,
  type RequestType,
} from '../shared/privacy-log';
import { localToday } from '../shared/today';

interface LogView {
  readonly enabled: boolean;
  readonly years: number;
  readonly entries: readonly PrivacyLogLine[];
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'choice-off': 'privacyLog.off',
  'stale-version': 'privacyLog.stale',
  'before-start': 'privacyLog.beforeStart',
  required: 'privacyLog.required',
  date: 'privacyLog.future',
};

/**
 * The company's log of privacy requests and data incidents (BC63, ADR 0119), for administrators,
 * while the company keeps one. It shows the last day to answer and the 72-hour moment; Flie tells
 * nobody and the company decides on every answer.
 */
@Component({
  selector: 'flie-privacy-log',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings/privacy-papers">← {{ i18n.t('privacyPapers.title') }}</a>
        </p>
        <h1>{{ i18n.t('privacyLog.title') }}</h1>
        <p class="muted">{{ i18n.t('privacyLog.intro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="privacy-log-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (view()?.enabled === false) {
        <p class="notice" role="note">
          {{ i18n.t('privacyLog.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      } @else if (view(); as view) {
        <section class="card" aria-labelledby="log-form-heading">
          <h2 id="log-form-heading" tabindex="-1">
            {{ i18n.t(editing() === null ? 'privacyLog.add' : 'privacyLog.edit') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            @if (editing() === null) {
              <fieldset>
                <legend class="field-label">{{ i18n.t('privacyLog.kind') }}</legend>
                @for (option of kinds; track option) {
                  <label class="choice">
                    <input
                      type="radio"
                      name="log-kind"
                      [checked]="kind() === option"
                      (change)="kind.set(option)"
                    />
                    <span>{{
                      i18n.t(
                        option === 'request' ? 'privacyLog.kindRequest' : 'privacyLog.kindIncident'
                      )
                    }}</span>
                  </label>
                }
              </fieldset>
            }
            @if (kind() === 'request') {
              <div class="field">
                <label class="field-label" for="log-received">{{
                  i18n.t('privacyLog.received')
                }}</label>
                <input
                  id="log-received"
                  type="date"
                  required
                  [max]="today()"
                  [value]="receivedOn()"
                  (input)="receivedOn.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="log-type">{{ i18n.t('privacyLog.type') }}</label>
                <select id="log-type" (change)="requestType.set($any($event.target).value)">
                  @for (option of types; track option) {
                    <option [value]="option" [selected]="option === requestType()">
                      {{ i18n.t(typeKey(option)) }}
                    </option>
                  }
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="log-worker">{{
                  i18n.t('privacyLog.worker')
                }}</label>
                <select id="log-worker" (change)="workerId.set($any($event.target).value)">
                  <option value="" [selected]="workerId() === ''">
                    {{ i18n.t('privacyLog.workerNone') }}
                  </option>
                  @for (worker of workers(); track worker.id) {
                    <option [value]="worker.id" [selected]="worker.id === workerId()">
                      {{ worker.displayName }}
                    </option>
                  }
                </select>
              </div>
              @if (workerId() === '') {
                <div class="field">
                  <label class="field-label" for="log-who">{{ i18n.t('privacyLog.who') }}</label>
                  <input
                    id="log-who"
                    type="text"
                    maxlength="160"
                    [value]="who()"
                    (input)="who.set($any($event.target).value)"
                  />
                </div>
              }
              <label class="choice">
                <input
                  type="checkbox"
                  name="log-extended"
                  [checked]="extended()"
                  (change)="extended.set($any($event.target).checked)"
                />
                <span>{{ i18n.t('privacyLog.extended') }}</span>
              </label>
            } @else {
              <div class="field">
                <label class="field-label" for="log-noticed">{{
                  i18n.t('privacyLog.noticed')
                }}</label>
                <input
                  id="log-noticed"
                  type="datetime-local"
                  required
                  [value]="noticedAt()"
                  (input)="noticedAt.set($any($event.target).value)"
                />
              </div>
              <div class="field">
                <label class="field-label" for="log-authority">{{
                  i18n.t('privacyLog.authority')
                }}</label>
                <select id="log-authority" (change)="authority.set($any($event.target).value)">
                  @for (option of authorities; track option) {
                    <option [value]="option" [selected]="option === authority()">
                      {{ i18n.t(authorityKey(option)) }}
                    </option>
                  }
                </select>
              </div>
              @if (authority() === 'notified') {
                <div class="field">
                  <label class="field-label" for="log-authority-at">{{
                    i18n.t('privacyLog.authorityAt')
                  }}</label>
                  <input
                    id="log-authority-at"
                    type="datetime-local"
                    required
                    [value]="authorityAt()"
                    (input)="authorityAt.set($any($event.target).value)"
                  />
                </div>
              }
              <div class="field">
                <label class="field-label" for="log-people">{{
                  i18n.t('privacyLog.peopleTold')
                }}</label>
                <input
                  id="log-people"
                  type="date"
                  [max]="today()"
                  [value]="peopleToldOn()"
                  (input)="peopleToldOn.set($any($event.target).value)"
                />
              </div>
            }
            <div class="field">
              <label class="field-label" for="log-note">{{
                i18n.t(kind() === 'request' ? 'privacyLog.noteRequest' : 'privacyLog.noteIncident')
              }}</label>
              <textarea
                id="log-note"
                rows="3"
                maxlength="2000"
                aria-describedby="log-note-hint"
                [value]="note()"
                (input)="note.set($any($event.target).value)"
              ></textarea>
              <span id="log-note-hint" class="muted small">{{
                i18n.t('privacyLog.noteHint')
              }}</span>
            </div>
            <div class="field">
              <label class="field-label" for="log-closed">{{ i18n.t('privacyLog.closed') }}</label>
              <input
                id="log-closed"
                type="date"
                [max]="today()"
                [value]="closedOn()"
                (input)="closedOn.set($any($event.target).value)"
              />
            </div>
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('privacyLog.save') }}
              </button>
              @if (editing() !== null) {
                <button type="button" class="btn btn-secondary" (click)="reset()">
                  {{ i18n.t('privacyLog.cancel') }}
                </button>
              }
            </div>
          </form>
        </section>
        <section class="card" aria-labelledby="log-list-heading">
          <h2 id="log-list-heading">{{ i18n.t('privacyLog.list') }}</h2>
          <ul class="rows">
            @for (line of view.entries; track line.id) {
              <li class="row" [attr.data-line]="line.id">
                <div class="row-main">
                  <span class="row-title">{{ title(line) }}</span>
                  <span class="row-meta" data-due>{{ due(line) }}</span>
                  @if (line.note) {
                    <span class="small">{{ line.note }}</span>
                  }
                </div>
                <div class="row-actions">
                  @if (line.kind === 'incident' && line.authority !== 'not-needed') {
                    <a
                      class="btn btn-secondary"
                      [routerLink]="['/settings/privacy-log', line.id]"
                      [attr.aria-label]="i18n.t('privacyIncident.openOne', { line: title(line) })"
                      >{{ i18n.t('privacyIncident.open') }}</a
                    >
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('privacyLog.editOne', { line: title(line) })"
                    (click)="edit(line)"
                  >
                    {{ i18n.t('privacyLog.editShort') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('privacyLog.removeOne', { line: title(line) })"
                    (click)="remove(line)"
                  >
                    {{ i18n.t('privacyLog.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('privacyLog.empty') }}</li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('privacyLog.kept', { years: view.years }) }}</p>
        </section>
      }
      <p class="muted small">{{ i18n.t('privacyLog.source') }}</p>
    </div>
  `,
})
export class PrivacyLogPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly kinds = ['request', 'incident'] as const;
  protected readonly types = REQUEST_TYPES;
  protected readonly authorities = AUTHORITY_ANSWERS;
  protected readonly view = signal<LogView | null>(null);
  protected readonly workers = signal<readonly Worker[]>([]);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  /** The line being changed; null adds a new one. */
  protected readonly editing = signal<PrivacyLogLine | null>(null);
  protected readonly kind = signal<PrivacyLogLine['kind']>('request');
  protected readonly receivedOn = signal('');
  protected readonly requestType = signal<RequestType>('access');
  protected readonly workerId = signal('');
  protected readonly who = signal('');
  protected readonly extended = signal(false);
  protected readonly noticedAt = signal('');
  protected readonly authority = signal<AuthorityAnswer>('open');
  protected readonly authorityAt = signal('');
  protected readonly peopleToldOn = signal('');
  protected readonly note = signal('');
  protected readonly closedOn = signal('');
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  ngOnInit(): void {
    this.reset();
    void this.load();
    void this.api
      .get<{ workers: Worker[] }>('/workers')
      .then(({ workers }) => {
        this.workers.set([...workers].sort((a, b) => a.displayName.localeCompare(b.displayName)));
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected typeKey(type: RequestType): MessageKey {
    return `privacyLog.type.${type}`;
  }

  protected authorityKey(answer: AuthorityAnswer): MessageKey {
    return `privacyLog.authority.${answer}`;
  }

  protected title(line: PrivacyLogLine): string {
    if (line.kind === 'incident')
      return this.i18n.t('privacyLog.incidentLine', { at: this.moment(line.noticedAt) });
    const worker = this.workers().find(({ id }) => id === line.workerId);
    return this.i18n.t('privacyLog.requestLine', {
      type: this.i18n.t(this.typeKey(line.requestType)),
      who: worker?.displayName ?? line.who ?? this.i18n.t('privacyLog.whoUnknown'),
      date: this.i18n.formatLocalDate(line.receivedOn),
    });
  }

  /** What the line waits for, or how it ended. */
  protected due(line: PrivacyLogLine): string {
    if (line.closedOn !== null)
      return this.i18n.t('privacyLog.closedOn', {
        date: this.i18n.formatLocalDate(line.closedOn),
      });
    if (line.kind === 'request') {
      const last = answerBy(line);
      return this.i18n.t(last < this.today() ? 'privacyLog.answerLate' : 'privacyLog.answerBy', {
        date: this.i18n.formatLocalDate(last),
      });
    }
    if (line.authority === 'open') {
      const last = notifyBy(line.noticedAt);
      return this.i18n.t(
        last < new Date().toISOString() ? 'privacyLog.notifyLate' : 'privacyLog.notifyBy',
        { at: this.moment(last) },
      );
    }
    return line.authority === 'notified' && line.authorityAt !== null
      ? this.i18n.t('privacyLog.notifiedAt', { at: this.moment(line.authorityAt) })
      : this.i18n.t('privacyLog.authority.not-needed');
  }

  private moment(iso: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: this.company.timeZone(),
    }).format(new Date(iso));
  }

  protected reset(): void {
    this.editing.set(null);
    this.receivedOn.set(this.today());
    this.requestType.set('access');
    this.workerId.set('');
    this.who.set('');
    this.extended.set(false);
    this.noticedAt.set(localNow());
    this.authority.set('open');
    this.authorityAt.set('');
    this.peopleToldOn.set('');
    this.note.set('');
    this.closedOn.set('');
  }

  protected edit(line: PrivacyLogLine): void {
    this.reset();
    this.editing.set(line);
    this.kind.set(line.kind);
    this.note.set(line.note ?? '');
    this.closedOn.set(line.closedOn ?? '');
    if (line.kind === 'request') {
      this.receivedOn.set(line.receivedOn);
      this.requestType.set(line.requestType);
      this.workerId.set(line.workerId ?? '');
      this.who.set(line.who ?? '');
      this.extended.set(line.extended);
    } else {
      this.noticedAt.set(localNow(new Date(line.noticedAt)));
      this.authority.set(line.authority);
      this.authorityAt.set(line.authorityAt === null ? '' : localNow(new Date(line.authorityAt)));
      this.peopleToldOn.set(line.peopleToldOn ?? '');
    }
    document.getElementById('log-form-heading')?.focus();
  }

  protected async save(): Promise<void> {
    const line = this.editing();
    const shared = { note: this.note().trim() || null, closedOn: this.closedOn() || null };
    const fields =
      this.kind() === 'request'
        ? {
            kind: 'request',
            receivedOn: this.receivedOn(),
            requestType: this.requestType(),
            workerId: this.workerId() || null,
            who: this.workerId() === '' ? this.who().trim() || null : null,
            extended: this.extended(),
            ...shared,
          }
        : {
            kind: 'incident',
            noticedAt: instantOf(this.noticedAt()),
            authority: this.authority(),
            authorityAt: this.authority() === 'notified' ? instantOf(this.authorityAt()) : null,
            peopleToldOn: this.peopleToldOn() || null,
            ...shared,
          };
    await this.run('privacyLog.saved', async () => {
      if (line === null)
        await this.api.send('POST', '/privacy-log', { id: crypto.randomUUID(), ...fields });
      else
        await this.api.send('PUT', `/privacy-log/${line.id}`, { ...fields, version: line.version });
      this.reset();
    });
  }

  protected async remove(line: PrivacyLogLine): Promise<void> {
    await this.run('privacyLog.removed', async () => {
      await this.api.send('DELETE', `/privacy-log/${line.id}`);
      if (this.editing()?.id === line.id) this.reset();
    });
  }

  private async load(): Promise<void> {
    try {
      this.view.set(await this.api.get<LogView>('/privacy-log'));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async run(done: MessageKey, action: () => Promise<void>): Promise<void> {
    const restore = holdFocus(() => document.getElementById('privacy-log-notice'));
    this.busy.set(true);
    try {
      await action();
      this.notice.set({ text: this.i18n.t(done), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    await this.load();
    restore();
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) key = REFUSALS[error.reason ?? ''] ?? error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
