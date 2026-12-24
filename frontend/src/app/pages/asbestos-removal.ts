import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { localToday } from '../shared/today';
import type { AsbestosPage } from './asbestos-check-rules';
import { errorKey } from './asbestos-follow-up';
import {
  lastNoticeDay,
  noticeIssues,
  type AsbestosRemoval,
  type NoticeIssue,
  type RemovalMethod,
} from './asbestos-removal-rules';

/**
 * Asbestos the company removes itself on this work order (BC48, ADR 0198): the last day to tell the
 * labour inspectorate, the notice the office sent and what is still open about it. Records only;
 * Flie sends no notice and never says that the work may start.
 */
@Component({
  selector: 'flie-asbestos-removal',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="as-removal">
      <h2 id="as-removal">{{ i18n.t('asbestosRemoval.title') }}</h2>
      @if (removal()?.method) {
        <p data-last-day>{{ lastDay() }}</p>
        @for (issue of issues(); track issue) {
          <p class="notice small" role="note" [attr.data-issue]="issue">{{ issueText(issue) }}</p>
        }
      }
      @if (canEdit()) {
        <form class="form" (submit)="save($event)">
          <flie-form-field
            name="removal-method"
            kind="select"
            [label]="i18n.t('asbestosRemoval.method')"
            [hint]="i18n.t('asbestosRemoval.methodHint')"
            [options]="methods()"
            [value]="draft().method"
            (valueChange)="set('method', $event)"
          />
          @if (draft().method !== '') {
            <flie-form-field
              name="removal-sent"
              kind="date"
              [label]="i18n.t('asbestosRemoval.sentOn')"
              [max]="today()"
              [value]="draft().noticeSentOn"
              (valueChange)="set('noticeSentOn', $event)"
            />
            @if (draft().noticeSentOn !== '') {
              <flie-form-field
                name="removal-start"
                kind="date"
                [label]="i18n.t('asbestosRemoval.startOn')"
                [hint]="i18n.t('asbestosRemoval.startHint')"
                [required]="true"
                [value]="draft().noticeStartOn"
                (valueChange)="set('noticeStartOn', $event)"
              />
              <flie-form-field
                name="removal-reference"
                [label]="i18n.t('asbestosRemoval.reference')"
                [max]="200"
                [value]="draft().noticeReference"
                (valueChange)="set('noticeReference', $event)"
              />
              <flie-form-field
                name="removal-agreed"
                kind="date"
                [label]="i18n.t('asbestosRemoval.agreedOn')"
                [hint]="i18n.t('asbestosRemoval.agreedHint')"
                [max]="today()"
                [value]="draft().agreedOn"
                (valueChange)="set('agreedOn', $event)"
              />
            }
          }
          @if (message(); as m) {
            <p
              class="notice"
              [class.notice-error]="m.error"
              [attr.role]="m.error ? 'alert' : 'status'"
            >
              {{ m.text }}
            </p>
          }
          <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
            {{ i18n.t('groundWorks.save') }}
          </button>
        </form>
      } @else if (removal()?.method) {
        <p>{{ told() }}</p>
      } @else {
        <p class="muted">{{ i18n.t('asbestosRemoval.method.none') }}</p>
      }
      @if (removal()?.method) {
        <ul class="small">
          <li>{{ i18n.t('asbestosRemoval.before') }}</li>
          <li>{{ i18n.t('asbestosRemoval.training') }}</li>
        </ul>
      }
      <p class="small muted">{{ i18n.t('asbestosRemoval.source') }}</p>
    </section>
  `,
})
export class AsbestosRemovalCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly removal = input.required<AsbestosRemoval | null>();
  readonly order = input.required<AsbestosPage['workOrder']>();
  readonly canEdit = input.required<boolean>();
  /** After a save or a stale version, so the page reads the record again. */
  readonly saved = output();

  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** The page reads again after every find; what is typed stays unless the record changed. */
  private readonly stored = computed(() => this.removal(), {
    equal: (a, b) => a?.version === b?.version,
  });
  protected readonly draft = linkedSignal(() => {
    const stored = this.stored();
    return {
      method: stored?.method ?? '',
      noticeSentOn: stored?.noticeSentOn ?? '',
      noticeStartOn: stored?.noticeStartOn ?? '',
      noticeReference: stored?.noticeReference ?? '',
      agreedOn: stored?.agreedOn ?? '',
    };
  });
  protected readonly complete = computed(
    () => this.draft().noticeSentOn === '' || this.draft().noticeStartOn !== '',
  );
  protected readonly methods = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('asbestosRemoval.method.none') },
    ...(['simple', 'other'] as const satisfies readonly RemovalMethod[]).map((value) => ({
      value,
      label: this.i18n.t(`asbestosRemoval.method.${value}`),
    })),
  ]);
  protected readonly issues = computed(() => {
    const removal = this.removal();
    return removal === null ? [] : noticeIssues(removal, this.order().plannedOn);
  });
  protected readonly lastDay = computed(() => {
    const { plannedOn } = this.order();
    return this.i18n.t('asbestosRemoval.lastDay', {
      start: this.i18n.formatLocalDate(plannedOn),
      last: this.i18n.formatLocalDate(lastNoticeDay(plannedOn)),
    });
  });
  /** What a supervisor reads: when the notice went, never by whom. */
  protected readonly told = computed(() => {
    const sent = this.removal()?.noticeSentOn ?? null;
    return sent === null
      ? this.i18n.t('asbestosRemoval.notSent')
      : this.i18n.t('asbestosRemoval.sent', { date: this.i18n.formatLocalDate(sent) });
  });

  protected issueText(issue: NoticeIssue): string {
    const start = this.removal()?.noticeStartOn ?? null;
    const late = lastNoticeDay(this.order().plannedOn) < this.today();
    return this.i18n.t(
      issue === 'missing' && late ? 'asbestosRemoval.issue.late' : `asbestosRemoval.issue.${issue}`,
      { start: start === null ? '' : this.i18n.formatLocalDate(start) },
    );
  }

  protected set(field: keyof ReturnType<typeof this.draft>, value: string): void {
    this.message.set(null);
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const { method, noticeSentOn, noticeStartOn, noticeReference, agreedOn } = this.draft();
    const told = method !== '' && noticeSentOn !== '';
    const given = (value: string): string | null =>
      told && value.trim() !== '' ? value.trim() : null;
    this.busy.set(true);
    this.message.set(null);
    try {
      await this.api.send('PUT', `/work-orders/${this.order().id}/asbestos-removal`, {
        version: this.removal()?.version ?? 0,
        method: method === '' ? null : method,
        noticeSentOn: given(noticeSentOn),
        noticeStartOn: given(noticeStartOn),
        noticeReference: given(noticeReference),
        agreedOn: given(agreedOn),
      });
      this.message.set({ text: this.i18n.t('groundWorks.saved'), error: false });
      this.saved.emit();
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(this.refusal(error)), error: true });
      if (error instanceof ApiError && error.reason === 'stale-version') this.saved.emit();
    } finally {
      this.busy.set(false);
    }
  }

  private refusal(error: unknown): MessageKey {
    return error instanceof ApiError && error.reason === 'choice-off'
      ? 'asbestosRemoval.off'
      : errorKey(error);
  }
}
