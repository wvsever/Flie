import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday, shiftDays } from '../shared/today';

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
 * records a talk. No copy, no attendance list and no names; nothing says a site needs one.
 */
@Component({
  selector: 'flie-site-safety-records',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (records(); as records) {
      <section class="card" aria-labelledby="safety-records-heading">
        <h2 id="safety-records-heading">{{ i18n.t('safetyRecords.title') }}</h2>
        <p class="small muted">{{ i18n.t('safetyRecords.hint') }}</p>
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
                </div>
                @if (canManage()) {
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
export class SiteSafetyRecords {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly siteId = input.required<string>();
  /** Administrators record both kinds and remove; a supervisor records a talk. */
  readonly canManage = input(false);
  readonly siteActive = input(true);

  protected readonly kinds: readonly SiteSafetyKind[] = ['risk-assessment', 'toolbox-talk'];
  protected readonly records = signal<readonly SiteSafetyRecord[] | null>(null);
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

  constructor() {
    effect(() => {
      void this.load(this.siteId());
    });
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

  protected details(record: SiteSafetyRecord): string {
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
      received === record.doneOn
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
      await this.api.send('POST', `/worksites/${this.siteId()}/safety-records`, {
        id: this.sendId,
        kind: this.talk() ? 'toolbox-talk' : 'risk-assessment',
        subject: draft.subject.trim(),
        reference: optional(draft.reference),
        doneOn: draft.doneOn,
        reviewOn: this.talk() ? null : optional(draft.reviewOn),
      });
      this.sendId = crypto.randomUUID();
      this.draft.set(this.empty(draft.kind));
      this.message.set({ text: this.i18n.t('safetyRecords.saved'), error: false });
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

  private async load(siteId: string): Promise<void> {
    try {
      const answer = await this.api.get<{ records: SiteSafetyRecord[] }>(
        `/worksites/${siteId}/safety-records`,
      );
      if (siteId === this.siteId()) this.records.set(answer.records);
    } catch (error: unknown) {
      // A site the person cannot read shows nothing; the page already says why.
      if (error instanceof ApiError && (error.status === 403 || error.status === 404)) return;
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
    this.message.set({
      text: this.i18n.t(
        refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
      ),
      error: true,
    });
  }
}
