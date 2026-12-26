import { ComplianceSettings } from './compliance-settings';
import { PayrollSettings } from './payroll-settings';
import { PhotoSettings } from './photo-settings';
import { RetentionSettings } from './retention-settings';
import { SitePermitSettings } from './site-permit-settings';
import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Company } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { LANGUAGES, LANGUAGE_NAMES, type Language, type MessageKey } from '../i18n/messages';

@Component({
  selector: 'flie-settings',
  imports: [
    RouterLink,
    ComplianceSettings,
    PayrollSettings,
    PhotoSettings,
    RetentionSettings,
    SitePermitSettings,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('settings.title') }}</h1>
      </header>
      <nav class="card" aria-labelledby="settings-pages-heading">
        <h2 id="settings-pages-heading">{{ i18n.t('settings.pages') }}</h2>
        <ul class="rows">
          @for (page of pages; track page.path) {
            <li class="row">
              <div class="row-main">
                <a class="row-title" [routerLink]="page.path">{{ i18n.t(page.title) }}</a>
                <span class="row-meta">{{ i18n.t(page.hint) }}</span>
              </div>
            </li>
          }
        </ul>
      </nav>
      <!-- Laptops: the short company settings on the left, the record periods beside them. -->
      <div class="col col-side">
        <form class="card form" (submit)="save($event)">
          <div class="field">
            <label class="field-label" for="company-name">{{ i18n.t('settings.name') }}</label>
            <input
              id="company-name"
              name="displayName"
              required
              maxlength="120"
              [value]="name()"
              (input)="name.set($any($event.target).value)"
            />
          </div>
          <div class="field">
            <label class="field-label" for="company-locale">{{
              i18n.t('settings.language')
            }}</label>
            <select
              id="company-locale"
              name="locale"
              (change)="locale.set($any($event.target).value)"
            >
              @for (language of languages; track language) {
                <option [value]="language" [lang]="language" [selected]="language === locale()">
                  {{ names[language] }}
                </option>
              }
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="company-timezone">{{
              i18n.t('settings.timezone')
            }}</label>
            <select
              id="company-timezone"
              name="timezone"
              (change)="timezone.set($any($event.target).value)"
              aria-describedby="tz-hint"
            >
              @for (zone of zones; track zone) {
                <option [value]="zone" [selected]="zone === timezone()">{{ zone }}</option>
              }
            </select>
            <span id="tz-hint" class="muted small">{{ i18n.t('settings.timezoneHint') }}</span>
          </div>
          @if (message(); as message) {
            <p class="notice" [class.notice-error]="message.error" role="status">
              {{ message.text }}
            </p>
          }
          <button type="submit" class="btn btn-primary" [disabled]="busy() || name().trim() === ''">
            {{ busy() ? i18n.t('common.saving') : i18n.t('common.save') }}
          </button>
        </form>
        <flie-photo-settings />
        <flie-compliance-settings />
        <flie-payroll-settings />
        <flie-site-permit-settings />
      </div>
      <div class="col col-main">
        <flie-retention-settings />
      </div>
    </div>
  `,
})
export class Settings implements OnInit {
  protected readonly i18n = inject(I18n);
  /** The pages that belong to Settings, linked in one place at the top. */
  protected readonly pages: readonly { path: string; title: MessageKey; hint: MessageKey }[] = [
    { path: '/settings/choices', title: 'choices.title', hint: 'choices.linkHint' },
    { path: '/settings/peppol', title: 'peppol.title', hint: 'peppol.linkHint' },
    { path: '/settings/working-time', title: 'arrangements.title', hint: 'arrangements.linkHint' },
    { path: '/settings/work-rules', title: 'workRules.title', hint: 'workRules.linkHint' },
    { path: '/settings/joint-committee', title: 'committees.title', hint: 'committees.linkHint' },
    { path: '/settings/agreements', title: 'agreements.title', hint: 'agreements.linkHint' },
    { path: '/settings/prevention', title: 'prevention.title', hint: 'prevention.linkHint' },
    { path: '/settings/recognitions', title: 'recognitions.title', hint: 'recognitions.linkHint' },
    {
      path: '/settings/permit-reminders',
      title: 'permitReminders.title',
      hint: 'permitReminders.linkHint',
    },
    { path: '/settings/agents', title: 'agents.title', hint: 'agents.linkHint' },
    {
      path: '/settings/privacy-papers',
      title: 'privacyPapers.title',
      hint: 'privacyPapers.linkHint',
    },
  ];
  private readonly api = inject(Api);
  private readonly profile = inject(CompanyProfile);

  protected readonly languages = LANGUAGES;
  protected readonly names = LANGUAGE_NAMES;
  protected readonly zones: readonly string[] = Intl.supportedValuesOf('timeZone');
  protected readonly name = signal('');
  protected readonly locale = signal<Language>('en');
  protected readonly timezone = signal('Europe/Brussels');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  private version = 0;

  ngOnInit(): void {
    void this.initialise();
  }

  private async initialise(): Promise<void> {
    try {
      this.show(await this.api.get<Company>('/company'));
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    }
  }

  private show(company: Company): void {
    this.name.set(company.displayName);
    this.locale.set(company.locale as Language);
    this.timezone.set(company.timezone);
    this.version = company.version;
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.busy.set(true);
    this.message.set(null);
    try {
      const company = await this.api.send<Company>('PATCH', '/company', {
        displayName: this.name().trim(),
        locale: this.locale(),
        timezone: this.timezone(),
        version: this.version,
      });
      this.show(company);
      this.profile.set(company);
      this.message.set({ text: this.i18n.t('settings.saved'), error: false });
    } catch (error: unknown) {
      this.message.set({
        text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
      if (error instanceof ApiError && error.status === 409)
        this.show(await this.api.get<Company>('/company'));
    } finally {
      this.busy.set(false);
    }
  }
}
