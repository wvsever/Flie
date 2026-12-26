import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { AccountCache } from '../offline/account-cache';
import { Outbox, type OutboxAction } from '../offline/outbox';
import { localToday, shiftDays } from '../shared/today';
import { withWaiting, type Shown } from './site-log-rules';

export type SiteSafetyKind = 'risk-assessment' | 'toolbox-talk';
export interface SiteSafetyRecord {
  readonly id: string;
  readonly kind: SiteSafetyKind;
  readonly subject: string;
  readonly reference: string | null;
  readonly doneOn: string;
  readonly reviewOn: string | null;
  /** When Flie received it. */
  readonly recordedAt: string;
}

interface Draft {
  kind: SiteSafetyKind;
  subject: string;
  reference: string;
  doneOn: string;
  reviewOn: string;
}

/** A supervisor records a talk of today or the six days before, as in the site diary. */
const SUPERVISOR_DAYS = 6;
/** Where a line is added, with the site's id. */
const RECORDS = /^\/worksites\/([^/]+)\/safety-records$/;
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'site-archived': 'safetyRecords.siteArchived',
  'too-many-records': 'safetyRecords.tooMany',
  'not-after-today': 'safetyRecords.future',
  'diary-window': 'safetyRecords.window',
  'not-supervised': 'safetyRecords.notSupervised',
  order: 'safetyRecords.reviewOrder',
};

/**
 * A site's risk assessments and toolbox talks (BC37, ADR 0089): what each was about, its day and
 * where the office keeps it. Administrators record both; the site's supervisor reads them and
 * records a talk. No copy, no attendance list and no names; nothing says a site needs one. A new
 * line waits on the phone without a signal, and the lines read last stay readable there.
 */
@Component({
  selector: 'flie-site-safety-records',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (records(); as records) {
      <section class="card" aria-labelledby="safety-records-heading">
        <h2 id="safety-records-heading">{{ i18n.t('safetyRecords.title') }}</h2>
        <p class="small muted">{{ i18n.t('safetyRecords.hint') }}</p>
        @for (one of refused(); track one.id) {
          <div class="notice notice-error" role="alert" data-refused>
            <p>{{ refusedText(one) }}</p>
            <button type="button" class="btn btn-secondary" (click)="throwAway(one)">
              {{ i18n.t('photos.remove') }}
            </button>
          </div>
        }
        @for (group of groups(); track group.kind) {
          <h3 class="small">{{ i18n.t(groupKey(group.kind)) }}</h3>
          <ul class="rows">
            @for (record of group.records; track record.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ record.subject }}
                    @if (reviewDue(record)) {
                      <span class="badge" data-status="pending">{{
                        i18n.t('safetyRecords.reviewDue')
                      }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ details(record) }}</span>
                  @if (record.waiting) {
                    <span class="row-meta">{{ i18n.t('siteCondition.waiting') }}</span>
                  }
                </div>
                @if (canManage() && !record.waiting) {
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('safetyRecords.removeOne', { subject: record.subject })
                      "
                      (click)="remove(record)"
                    >
                      {{ i18n.t('safetyRecords.remove') }}
                    </button>
                  </div>
                }
              </li>
            } @empty {
              <li class="small muted">{{ i18n.t('safetyRecords.none') }}</li>
            }
          </ul>
        }

        @if (siteActive()) {
          <details>
            <summary>
              {{ i18n.t(canManage() ? 'safetyRecords.add' : 'safetyRecords.addTalk') }}
            </summary>
            <form class="form" (submit)="add($event)">
              @if (canManage()) {
                <div class="field">
                  <label class="field-label" for="safety-record-kind">{{
                    i18n.t('safetyRecords.kind')
                  }}</label>
                  <select id="safety-record-kind" (change)="set('kind', $any($event.target).value)">
                    @for (kind of kinds; track kind) {
                      <option [value]="kind" [selected]="kind === draft().kind">
                        {{ i18n.t(kindKey(kind)) }}
                      </option>
                    }
                  </select>
                </div>
              }
              <div class="field">
                <label class="field-label" for="safety-record-subject">{{
                  i18n.t('safetyRecords.subject')
                }}</label>
                <input
                  id="safety-record-subject"
                  required
                  maxlength="120"
                  aria-describedby="safety-record-subject-hint"
                  [value]="draft().subject"
                  (input)="set('subject', $any($event.target).value)"
                />
                <span id="safety-record-subject-hint" class="muted small">{{
                  i18n.t('safetyRecords.subjectHint')
                }}</span>
              </div>
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="safety-record-day">{{
                    i18n.t(talk() ? 'safetyRecords.heldOn' : 'safetyRecords.madeOn')
                  }}</label>
                  <input
                    id="safety-record-day"
                    type="date"
                    required
                    [min]="earliest()"
                    [max]="today()"
                    [value]="draft().doneOn"
                    (input)="set('doneOn', $any($event.target).value)"
                  />
                </div>
                @if (!talk()) {
                  <div class="field grow">
                    <label class="field-label" for="safety-record-review">{{
                      i18n.t('safetyRecords.reviewOn')
                    }}</label>
                    <input
                      id="safety-record-review"
                      type="date"
                      [min]="draft().doneOn"
                      [value]="draft().reviewOn"
                      (input)="set('reviewOn', $any($event.target).value)"
                    />
                  </div>
                }
              </div>
              <div class="field">
                <label class="field-label" for="safety-record-reference">{{
                  i18n.t('safetyRecords.reference')
                }}</label>
                <input
                  id="safety-record-reference"
                  maxlength="60"
                  spellcheck="false"
                  [value]="draft().reference"
                  (input)="set('reference', $any($event.target).value)"
                />
              </div>
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="busy() || draft().subject.trim() === '' || draft().doneOn === ''"
              >
                {{ i18n.t('safetyRecords.save') }}
              </button>
            </form>
          </details>
        }
        @if (message(); as message) {
          <p class="notice" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }
      </section>
    } @else if (message(); as message) {
      <p class="notice notice-error" role="alert">{{ message.text }}</p>
    }
  `,
})
export class SiteSafetyRecords implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly outbox = inject(Outbox);
  private readonly cache = inject(AccountCache);
  readonly siteId = input.required<string>();
  /** Administrators record both kinds and remove; a supervisor records a talk. */
  readonly canManage = input(false);
  readonly siteActive = input(true);

  protected readonly kinds: readonly SiteSafetyKind[] = ['risk-assessment', 'toolbox-talk'];
  /** As the server or, without a signal, this phone last had them; null before either. */
  private readonly stored = signal<readonly SiteSafetyRecord[] | null>(null);
  /** The lines this phone adds to the site. */
  private readonly own = computed(() =>
    this.outbox.actions().filter(({ path }) => RECORDS.exec(path)?.[1] === this.siteId()),
  );
  protected readonly refused = computed(() =>
    this.own().filter(({ state }) => state === 'rejected'),
  );
  /** The latest first, with those still on this phone. */
  protected readonly records = computed((): Shown<SiteSafetyRecord>[] | null => {
    const stored = this.stored();
    if (stored === null) return null;
    const sent = this.outbox
      .confirmed()
      .filter(({ path }) => RECORDS.exec(path)?.[1] === this.siteId());
    return withWaiting(
      stored,
      [...sent, ...this.own().filter(({ state }) => state === 'pending')],
      RECORDS,
      { id: '', name: '' },
      () => ({ recordedAt: new Date().toISOString() }),
    ).sort((a, b) => b.doneOn.localeCompare(a.doneOn));
  });
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly earliest = computed(() =>
    this.canManage() ? null : shiftDays(this.today(), -SUPERVISOR_DAYS),
  );
  protected readonly draft = signal<Draft>(this.empty('risk-assessment'));
  protected readonly talk = computed(
    () => !this.canManage() || this.draft().kind === 'toolbox-talk',
  );
  protected readonly groups = computed(() =>
    this.kinds.map((kind) => ({
      kind,
      records: (this.records() ?? []).filter((record) => record.kind === kind),
    })),
  );
  /** Kept until the line is saved or edited, so sending the same line again adds it once. */
  private sendId: string = crypto.randomUUID();

  private retryTimer: ReturnType<typeof setTimeout> | undefined;
  private readonly onOnline = (): void => {
    void this.again();
  };

  constructor() {
    effect(() => {
      this.siteId();
      untracked(() => {
        this.stored.set(null);
        // Opened directly, for example after a restart, nothing else has read what waits here.
        void this.outbox
          .load()
          .catch(() => undefined)
          .then(() => this.again());
      });
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    clearTimeout(this.retryTimer);
  }

  /** Sends what waits, then reads the lines again. */
  private async again(attempts = 3): Promise<void> {
    if (this.own().some(({ state }) => state === 'pending')) await this.outbox.sync();
    await this.load(this.siteId(), attempts);
  }

  protected refusedText({ body, reason }: OutboxAction): string {
    return this.i18n.t('waste.notSent', {
      name: String(body['subject']),
      reason: this.i18n.t(this.refusal(new ApiError(409, reason, null))),
    });
  }

  protected throwAway({ id }: OutboxAction): void {
    void this.outbox.discard(id);
  }

  private empty(kind: SiteSafetyKind): Draft {
    return {
      kind,
      subject: '',
      reference: '',
      doneOn: localToday(this.company.timeZone()),
      reviewOn: '',
    };
  }

  protected set(field: keyof Draft, value: string): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected kindKey(kind: SiteSafetyKind): MessageKey {
    return `safetyRecords.kind.${kind}`;
  }

  protected groupKey(kind: SiteSafetyKind): MessageKey {
    return `safetyRecords.group.${kind}`;
  }

  /** The company's own review day has come; Flie sets no period itself. */
  protected reviewDue(record: SiteSafetyRecord): boolean {
    if (record.reviewOn === null || record.reviewOn > this.today()) return false;
    // A later assessment of the same subject takes its place.
    const subject = (one: SiteSafetyRecord): string => one.subject.trim().toLowerCase();
    return !(this.records() ?? []).some(
      (one) =>
        one.kind === record.kind && one.doneOn > record.doneOn && subject(one) === subject(record),
    );
  }

  protected details(record: Shown<SiteSafetyRecord>): string {
    const day = (value: string): string => this.i18n.formatLocalDate(value);
    const received = localToday(this.company.timeZone(), new Date(record.recordedAt));
    return [
      this.i18n.t(
        record.kind === 'toolbox-talk' ? 'safetyRecords.heldShown' : 'safetyRecords.madeShown',
        { date: day(record.doneOn) },
      ),
      record.reviewOn === null
        ? ''
        : this.i18n.t('safetyRecords.reviewShown', { date: day(record.reviewOn) }),
      record.reference === null
        ? ''
        : this.i18n.t('safetyRecords.referenceShown', { reference: record.reference }),
      // A line added later says so, so it never looks written on the day itself.
      received === record.doneOn || record.waiting
        ? ''
        : this.i18n.t('safetyRecords.recordedShown', { date: day(received) }),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    const draft = this.draft();
    const optional = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    await this.run(async () => {
      // Kept on this phone first; a refusal while the person looks stays in the form.
      const id = this.sendId;
      await this.outbox.add(`/worksites/${this.siteId()}/safety-records`, {
        id,
        kind: this.talk() ? 'toolbox-talk' : 'risk-assessment',
        subject: draft.subject.trim(),
        reference: optional(draft.reference),
        doneOn: draft.doneOn,
        reviewOn: this.talk() ? null : optional(draft.reviewOn),
      });
      await this.outbox.sync();
      const left = this.outbox.actions().find((action) => action.id === id);
      if (left?.state === 'rejected') {
        await this.outbox.discard(id);
        throw new ApiError(409, left.reason, null);
      }
      this.sendId = crypto.randomUUID();
      this.draft.set(this.empty(draft.kind));
      const key = left === undefined ? 'safetyRecords.saved' : 'waste.waiting';
      this.message.set({ text: this.i18n.t(key), error: false });
    });
  }

  protected async remove(record: SiteSafetyRecord): Promise<void> {
    if (!window.confirm(this.i18n.t('safetyRecords.confirmRemove', { subject: record.subject })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/site-safety-records/${record.id}`);
      this.message.set({ text: this.i18n.t('safetyRecords.removed'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      await this.load(this.siteId());
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private async load(siteId: string, attempts = 3): Promise<void> {
    try {
      const included = this.outbox.confirmed();
      const answer = await this.api.get<{ records: SiteSafetyRecord[] }>(
        `/worksites/${siteId}/safety-records`,
      );
      if (siteId !== this.siteId()) return;
      this.stored.set(answer.records);
      this.outbox.clearConfirmed(included);
      await this.cache.put(`safety:${siteId}`, answer.records);
    } catch (error: unknown) {
      // A site the person cannot read shows nothing; the page already says why.
      if (error instanceof ApiError && (error.status === 403 || error.status === 404)) return;
      if (error instanceof ApiError && error.status === 0 && siteId === this.siteId()) {
        const kept = await this.cache.get<SiteSafetyRecord[]>(`safety:${siteId}`);
        if (kept !== undefined) {
          if (this.stored() === null) this.stored.set(kept);
          this.retry(siteId, attempts);
          return;
        }
      }
      this.fail(error);
    }
  }

  /** The connection often returns in steps: tries a few times more, while there is a signal. */
  private retry(siteId: string, attempts: number): void {
    if (attempts === 0 || !navigator.onLine) return;
    clearTimeout(this.retryTimer);
    this.retryTimer = setTimeout(
      () => {
        if (siteId === this.siteId()) void this.again(attempts - 1);
      },
      (4 - attempts) * 3000,
    );
  }

  private refusal(error: unknown): MessageKey {
    if (!(error instanceof ApiError)) return 'error.generic';
    return REFUSALS[error.reason ?? ''] ?? error.messageKey();
  }

  private fail(error: unknown): void {
    this.message.set({ text: this.i18n.t(this.refusal(error)), error: true });
  }
}
