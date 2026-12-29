import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { ApiError } from '../api/api';
import type { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'switched-off': 'records.error.off',
  'too-many-records': 'records.error.full',
  'not-after-today': 'records.error.future',
  order: 'records.error.order',
  required: 'records.error.required',
  future: 'chain.refused.future',
  'too-many-events': 'records.error.full',
  'no-public-contract': 'publicEvents.site.noContract',
  'stop-not-lifted': 'records.error.notLifted',
  'personal-data-key-missing': 'records.error.noKey',
  'personal-data-unreadable': 'records.error.unreadable',
  'above-held': 'held.error.above',
  'below-releases': 'held.error.below',
  'too-many-reports': 'customerDefects.tooMany',
  closed: 'customerDefects.closed',
  'too-many-photos': 'siteLog.error.photos',
  'no-permit': 'signs.error.noPermit',
  'changed-since-shown': 'extras.error.changed',
  answered: 'extras.error.answered',
  'no-access': 'extras.noAccess',
  'too-large': 'handoverShare.error.size',
  'too-many-lines': 'handoverShare.error.size',
  'site-archived': 'afterSales.error.archived',
  'already-billed': 'invoices.refused.already-billed',
  'tax-code-inactive': 'invoices.refused.tax-code-inactive',
  'project-archived': 'afterSales.error.archived',
  'contract-ended': 'contracts.visits.ended',
};

/** The words for a refusal's reason, when a page has its own for it. */
export const reasonKey = (reason: string | null): MessageKey | undefined => REFUSALS[reason ?? ''];

/** What the server refused, in words. */
export const refusalKey = (error: unknown): MessageKey =>
  error instanceof ApiError ? (reasonKey(error.reason) ?? error.messageKey()) : 'error.generic';

/** Runs what a page's buttons do, one at a time: busy while it lasts, then what came of it. */
export class PageRun {
  readonly busy = signal(false);
  readonly message = signal<{ readonly text: string; readonly error: boolean } | null>(null);

  constructor(
    private readonly i18n: I18n,
    /** Reads the page again; also after a refusal, which may mean that somebody changed it. */
    private readonly reload: () => Promise<void>,
  ) {}

  /** A reading asked for while another was busy; it may have missed what changed since. */
  private missed = false;

  /**
   * Reads the page again. While the page is busy, it reads once more afterwards: the reading that
   * runs may have started before the connection came back, and would leave what waits unsent.
   */
  async refresh(): Promise<void> {
    if (this.busy()) this.missed = true;
    else await this.do(() => Promise.resolve());
  }

  private wasMissed(): boolean {
    return this.missed;
  }

  /** True when the action succeeded; `saved` is what the page says then. */
  async do(action: () => Promise<unknown>, saved: MessageKey | null = null): Promise<boolean> {
    if (this.busy()) return false;
    this.busy.set(true);
    this.message.set(null);
    let done = false;
    try {
      await action();
      done = true;
      if (saved !== null) this.message.set({ text: this.i18n.t(saved), error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.i18n.t(refusalKey(error)), error: true });
    }
    do {
      this.missed = false;
      try {
        await this.reload();
      } catch (error: unknown) {
        this.message.set({ text: this.i18n.t(refusalKey(error)), error: true });
      }
    } while (this.wasMissed());
    this.busy.set(false);
    return done;
  }
}

@Component({
  selector: 'flie-run-message',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (run().message(); as message) {
      <p
        class="notice"
        [class.notice-error]="message.error"
        [attr.role]="message.error ? 'alert' : 'status'"
      >
        {{ message.text }}
      </p>
    }
  `,
})
export class RunMessage {
  readonly run = input.required<PageRun>();
}
