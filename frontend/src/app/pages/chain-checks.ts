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
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { ChainParty } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { formatCompanyNumber } from './chain';
import type { WithholdingListing } from './withholding-check-rules';

/**
 * Suggests a withholding check for each company the own company hired while no check
 * of it is recorded (BC3, ADR 0041 amendment of 24 December 2026). RSZ's FAQ, which is not law,
 * says to check when the contract is made and before each payment. A suggestion only.
 */
@Component({
  selector: 'flie-chain-checks',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (due().length > 0) {
      <div class="notice small" role="status">
        <p>{{ i18n.t('chainChecks.intro') }}</p>
        <ul>
          @for (one of due(); track one.party.id) {
            <li>
              <a routerLink="/withholding-checks" [queryParams]="one.link">{{ one.party.name }}</a>
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class ChainChecks {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  readonly parties = input.required<readonly ChainParty[]>();

  private readonly listing = signal<WithholdingListing | null>(null);
  private asked = false;
  /** The companies the own company hired itself, with a number to check. */
  private readonly hired = computed(() => {
    const own = this.parties().find((party) => party.ownCompany);
    return own === undefined
      ? []
      : this.parties().filter((party) => party.parentId === own.id && party.companyNumber !== null);
  });
  protected readonly due = computed(() => {
    const listing = this.listing();
    if (listing === null) return [];
    return this.hired().flatMap((party) => {
      if (listing.checks.some((check) => check.companyNumber === party.companyNumber)) return [];
      return [
        {
          party,
          link: {
            number: formatCompanyNumber(party.companyNumber ?? ''),
            name: party.name,
            project: this.projectId(),
          },
        },
      ];
    });
  });

  constructor() {
    effect(() => {
      if (this.hired().length === 0 || this.asked) return;
      this.asked = true;
      untracked(() => {
        // Only a suggestion: when it cannot be read, nothing is said about any company.
        this.api.get<WithholdingListing>('/withholding-checks').then(
          (listing) => {
            this.listing.set(listing);
          },
          () => undefined,
        );
      });
    });
  }
}
