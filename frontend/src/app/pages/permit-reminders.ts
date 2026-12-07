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
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import type { SitePermitKind } from './site-permit-rules';

export type PermitMailState = 'configured' | 'not-configured' | 'demo';

/** `GET /site-permit-settings` (ADR 0052). */
export interface PermitReminderSettings {
  readonly reminderDays: number;
  readonly emailReminders: boolean;
  readonly version: number;
  readonly mail?: PermitMailState;
}

/** One e-mailed reminder as `GET /site-permit-reminders` returns it. */
export interface PermitReminder {
  readonly id: string;
  readonly permitId: string;
  readonly worksiteId: string;
  readonly kind: SitePermitKind;
  readonly validUntil: string;
  readonly state: 'pending' | 'sent' | 'failed';
  readonly failure: 'unauthorized' | 'rejected' | 'rate-limited' | 'unavailable' | null;
  readonly attempts: number;
  readonly updatedAt: string;
}

const MAIL_KEYS: Readonly<Record<PermitMailState, MessageKey>> = {
  configured: 'permitReminders.mail.configured',
  'not-configured': 'permitReminders.mail.notConfigured',
  demo: 'permitReminders.mail.demo',
};

/**
 * Permit expiry reminders by e-mail (BC16, ADR 0052), a sub-page of Settings for administrators:
 * whether the nightly run e-mails the company's own mailbox, whether the installation can send
 * at all, and the reminders it sent. Advice only; nothing here blocks work or decides a duty.
 */
@Component({
  selector: 'flie-permit-reminders',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('permitReminders.back') }}</a>
        </p>
        <h1>{{ i18n.t('permitReminders.title') }}</h1>
        <p class="muted">{{ i18n.t('permitReminders.intro') }}</p>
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
      @if (settings(); as settings) {
        <form
          class="card form"
          aria-labelledby="permit-email-heading"
          (submit)="$event.preventDefault(); save()"
        >
          <h2 id="permit-email-heading">{{ i18n.t('permitReminders.settingTitle') }}</h2>
          <p class="notice" data-mail-state [class.notice-pending]="mailState() !== 'configured'">
            {{ i18n.t(mailKey()) }}
          </p>
          <label class="choice">
            <input
              type="checkbox"
              name="emailReminders"
              aria-describedby="permit-email-hint"
              [checked]="enabled()"
              (change)="enabled.set($any($event.target).checked)"
            />
            <span>{{ i18n.t('permitReminders.enable') }}</span>
          </label>
          <span id="permit-email-hint" class="muted small">{{
            i18n.t('permitReminders.enableHint', { days: settings.reminderDays })
          }}</span>
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="busy() || enabled() === settings.emailReminders"
          >
            {{ busy() ? i18n.t('common.saving') : i18n.t('common.save') }}
          </button>
        </form>
      }
      <section class="card" aria-labelledby="permit-log-heading">
        <h2 id="permit-log-heading">{{ i18n.t('permitReminders.logTitle') }}</h2>
        <ul class="rows">
          @for (row of rows(); track row.id) {
            <li class="row" [attr.data-state]="row.state">
              <div class="row-main">
                <span class="row-title">{{ row.title }}</span>
                <span class="row-meta">{{ row.outcome }}</span>
              </div>
              <div class="row-actions">
                <a [routerLink]="['/sites', row.siteId]">{{ i18n.t('sitePermits.openSite') }}</a>
              </div>
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('permitReminders.none') }}</li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('permitReminders.advice') }}</p>
      </section>
    </div>
  `,
})
export class PermitRemindersPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly settings = signal<PermitReminderSettings | null>(null);
  protected readonly enabled = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  private readonly mail = signal<PermitMailState>('not-configured');
  private readonly reminders = signal<readonly PermitReminder[]>([]);
  private readonly sites = signal<readonly Worksite[]>([]);

  protected readonly mailState = computed(() => this.mail());
  protected readonly mailKey = computed(() => MAIL_KEYS[this.mail()]);
  protected readonly rows = computed(() => {
    const labels = new Map(this.sites().map((site) => [site.id, site.label]));
    return this.reminders().map((reminder) => ({
      id: reminder.id,
      siteId: reminder.worksiteId,
      state: reminder.state,
      title: this.i18n.t('sitePermits.reminderItem', {
        name: this.i18n.t(`sitePermits.kind.${reminder.kind}`),
        site: labels.get(reminder.worksiteId) ?? '—',
        date: this.i18n.formatLocalDate(reminder.validUntil),
      }),
      outcome: this.outcome(reminder),
    }));
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [settings, log, sites] = await Promise.all([
        this.api.get<PermitReminderSettings>('/site-permit-settings'),
        this.api.get<{ reminders: PermitReminder[] }>('/site-permit-reminders'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
      ]);
      this.show(settings);
      this.mail.set(settings.mail ?? 'not-configured');
      this.reminders.set(log.reminders);
      this.sites.set(sites.worksites);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  protected async save(): Promise<void> {
    const current = this.settings();
    if (current === null) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      const saved = await this.api.send<PermitReminderSettings>('PUT', '/site-permit-settings', {
        emailReminders: this.enabled(),
        version: current.version,
      });
      this.show(saved);
      this.message.set({ text: this.i18n.t('permitReminders.saved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private show(settings: PermitReminderSettings): void {
    this.settings.set(settings);
    this.enabled.set(settings.emailReminders);
  }

  private outcome(reminder: PermitReminder): string {
    const when = this.i18n.formatDate(reminder.updatedAt, this.company.timeZone(), 'short');
    if (reminder.state === 'sent') return this.i18n.t('permitReminders.sent', { when });
    if (reminder.state === 'pending') return this.i18n.t('permitReminders.pending');
    return this.i18n.t('permitReminders.failed', {
      when,
      reason: this.i18n.t(`permitReminders.failure.${reminder.failure ?? 'unavailable'}`),
    });
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }
}
