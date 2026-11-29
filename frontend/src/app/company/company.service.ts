import { Injectable, inject, signal } from '@angular/core';
import { Api } from '../api/api';
import type { Company } from '../api/models';
import { I18n } from '../i18n/i18n.service';

/** The public company profile: name, default language and time zone. */
@Injectable({ providedIn: 'root' })
export class CompanyProfile {
  private readonly api = inject(Api);
  private readonly i18n = inject(I18n);
  readonly company = signal<Company | null>(null);

  async load(): Promise<void> {
    try {
      this.set(await this.api.get<Company>('/company'));
    } catch {
      // Offline or not configured: keep the neutral defaults.
    }
  }

  set(company: Company): void {
    this.company.set(company);
    this.i18n.setCompanyDefault(company.locale);
  }

  name(): string {
    return this.company()?.displayName ?? 'Flie';
  }

  timeZone(): string {
    return this.company()?.timezone ?? 'Europe/Brussels';
  }
}
