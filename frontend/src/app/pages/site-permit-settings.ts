import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';

interface Settings {
  readonly reminderDays: number;
  readonly emailReminders: boolean;
  readonly vehiclePaperEmailReminders?: boolean;
  readonly version: number;
}

/**
 * How many days before a site permit's last day the Overview reminds the office (BC16), with a
 * link to the e-mail reminders (ADR 0052).
 */
@Component({
  selector: 'flie-site-permit-settings',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      class="card form"
      aria-labelledby="permit-settings-heading"
      (submit)="$event.preventDefault(); save()"
    >
      <h2 id="permit-settings-heading">{{ i18n.t('sitePermits.settingsTitle') }}</h2>
      @if (settings() !== null) {
        <div class="field">
          <label class="field-label" for="permit-reminder-days">{{
            i18n.t('sitePermits.reminderDays')
          }}</label>
          <input
            id="permit-reminder-days"
            type="number"
            min="1"
            max="90"
            required
            aria-describedby="permit-reminder-hint"
            [value]="days()"
            (input)="days.set(+$any($event.target).value)"
          />
          <span id="permit-reminder-hint" class="muted small">{{
            i18n.t('sitePermits.settingsHint')
          }}</span>
        </div>
        <button
          type="submit"
          class="btn btn-primary"
          [disabled]="busy() || !(days() >= 1 && days() <= 90)"
        >
          {{ busy() ? i18n.t('common.saving') : i18n.t('common.save') }}
        </button>
        <p class="small">
          <a routerLink="/settings/permit-reminders">{{ i18n.t('permitReminders.title') }}</a>
          <span class="muted">
            ·
            {{
              settings()?.emailReminders || settings()?.vehiclePaperEmailReminders
                ? i18n.t('permitReminders.linkOn')
                : i18n.t('permitReminders.linkOff')
            }}</span
          >
        </p>
      }
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
    </form>
  `,
})
export class SitePermitSettings implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly settings = signal<Settings | null>(null);
  protected readonly days = signal(14);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const settings = await this.api.get<Settings>('/site-permit-settings');
      this.settings.set(settings);
      this.days.set(settings.reminderDays);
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
      const saved = await this.api.send<Settings>('PUT', '/site-permit-settings', {
        reminderDays: this.days(),
        version: current.version,
      });
      this.settings.set(saved);
      this.days.set(saved.reminderDays);
      this.message.set({ text: this.i18n.t('sitePermits.settingsSaved'), error: false });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    this.message.set({
      text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
      error: true,
    });
  }
}
