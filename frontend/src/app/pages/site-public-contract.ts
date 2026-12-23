import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import type { PublicContract } from './public-contract-rules';
import {
  acceptanceLines,
  claimLines,
  type AcceptanceDays,
  type ClaimDays,
} from './public-contract-text';

/** What the server gives a site page: days, never an amount or the contract reference. */
export interface SitePublicContract {
  readonly contract: (AcceptanceDays & Pick<PublicContract, 'authority' | 'processingDays'>) | null;
  readonly claims: readonly ClaimDays[];
}

/**
 * The days of a public works contract on the page of a site of that project (BC25, ADR 0082), for
 * its supervisors and administrators. Nothing shows for another contract, or when the days cannot
 * be read: the office has them under the project.
 */
@Component({
  selector: 'flie-site-public-contract',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (found()?.contract; as contract) {
      <section class="card" aria-labelledby="site-public-contract-heading">
        <h2 id="site-public-contract-heading">{{ i18n.t('publicContract.title') }}</h2>
        <p>{{ contract.authority }}</p>
        @if (acceptances().length > 0) {
          <ul>
            @for (line of acceptances(); track line) {
              <li>{{ line }}</li>
            }
          </ul>
        }
        @for (claim of claims(); track $index) {
          <details>
            <summary>
              {{ i18n.t('publicContract.claimName', { label: claim.label }) }}
              @if (claim.late) {
                <span class="badge" data-status="expired">{{ i18n.t('publicContract.late') }}</span>
              }
            </summary>
            <ul>
              @for (line of claim.lines; track line) {
                <li>{{ line }}</li>
              }
            </ul>
          </details>
        } @empty {
          <p>{{ i18n.t('publicContract.noClaims') }}</p>
        }
        <p class="muted small">{{ i18n.t('publicContract.source') }}</p>
      </section>
    }
  `,
})
export class SitePublicContractCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly siteId = input.required<string>();
  /** A site without a project has no contract to read. */
  readonly projectId = input<string | null>(null);
  protected readonly found = signal<SitePublicContract | null>(null);

  constructor() {
    effect(() => {
      const id = this.siteId();
      const project = this.projectId();
      untracked(() => {
        this.found.set(null);
        if (project !== null) void this.load(id);
      });
    });
  }

  protected readonly acceptances = computed(() => {
    const contract = this.found()?.contract ?? null;
    return contract === null ? [] : acceptanceLines(contract, this.i18n);
  });
  protected readonly claims = computed(() => {
    const found = this.found();
    if (found === null || found.contract === null) return [];
    const { processingDays } = found.contract;
    const today = localToday(this.company.timeZone());
    return found.claims.map((claim) => ({
      label: claim.label,
      ...claimLines(claim, processingDays, today, this.i18n),
    }));
  });

  private async load(id: string): Promise<void> {
    try {
      const found = await this.api.get<SitePublicContract>(`/worksites/${id}/public-contract`);
      if (this.siteId() === id) this.found.set(found);
    } catch {
      // Offline, or no longer this site's supervisor: the rest of the page says so.
    }
  }
}
