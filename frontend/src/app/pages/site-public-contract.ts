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
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { privateTermLines, type CountedTerm } from './project-term-rules';
import type { PublicContract } from './public-contract-rules';
import { countTerm, type TermDays, type TermFacts } from './public-term-rules';
import { countLines, lateLines, stopLines } from './public-term-text';
import { maxLevels } from './recognition-rules';
import {
  acceptanceLines,
  claimLines,
  type AcceptanceDays,
  type ClaimDays,
} from './public-contract-text';

export interface SiteSubcontractor {
  readonly name: string;
  readonly level: number | null;
  readonly recognition: 'recorded' | 'ended' | 'not-recorded';
}

/** What the server gives a site page: days and names, never an amount or the contract reference. */
export interface SitePublicContract {
  readonly contract:
    | (AcceptanceDays &
        Pick<
          PublicContract,
          'authority' | 'category' | 'processingDays' | 'verificationDays' | 'buyer'
        > & {
          /** Whether the royal decree applies by itself; the estimate behind it stays with the office. */
          readonly decree: 'yes' | 'no' | 'unknown';
        })
    | null;
  readonly claims: readonly ClaimDays[];
  /** The contract's term in days (BC97 and BC117); null while the office typed none. */
  readonly term: TermFacts<TermDays> | null;
  /** The term of a contract with a private customer (BC97); null beside a public works contract. */
  readonly privateTerm: CountedTerm | null;
  readonly subcontractors: readonly SiteSubcontractor[];
  /** Whether the company lets the site record what may cost time or money (BC43). */
  readonly recordsEvents: boolean;
}

/**
 * The days of a public works contract on the page of a site of that project (BC25, ADR 0082), for
 * its supervisors and administrators, and its subcontractors with their level and whether a
 * recognition is recorded (BC31, ADR 0083). For a contract with a private customer only the days of
 * its term show, when the office typed one (ADR 0222). Nothing shows when they cannot be read: the
 * office has them under the project.
 */
@Component({
  selector: 'flie-site-public-contract',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (found()?.contract; as contract) {
      <section class="card" aria-labelledby="site-public-contract-heading">
        <h2 id="site-public-contract-heading">{{ i18n.t('publicContract.title') }}</h2>
        <p>{{ contract.authority }}</p>
        @if (found()?.recordsEvents) {
          <p>
            <a class="btn btn-secondary" [routerLink]="['/sites', siteId(), 'public-events']">{{
              i18n.t('publicEvents.site.title')
            }}</a>
          </p>
        }
        @if (contract.decree === 'no') {
          <p data-no-decree>{{ i18n.t('publicContract.siteNoDecree') }}</p>
        } @else if (contract.buyer === 'undertaking') {
          <p data-no-payment-rules>{{ i18n.t('publicContract.siteUndertaking') }}</p>
        }
        @if (acceptances().length > 0) {
          <ul>
            @for (line of acceptances(); track line) {
              <li>{{ line }}</li>
            }
          </ul>
        }
        @if (term().length > 0) {
          <h3>{{ i18n.t('publicTerm.status') }}</h3>
          <ul data-term>
            @for (line of term(); track line) {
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
        @if (subcontractors().length > 0) {
          <h3>{{ i18n.t('publicChain.siteTitle') }}</h3>
          <ul>
            @for (one of subcontractors(); track $index) {
              <li data-subcontractor>
                <strong>{{ one.name }}</strong> · {{ one.level }} · {{ one.recognition }}
                @if (one.max; as max) {
                  <br />{{ i18n.t('publicChain.tooDeep', { max }) }}
                }
              </li>
            }
          </ul>
          <p class="muted small">{{ i18n.t('publicChain.siteHint') }}</p>
        }
      </section>
    } @else if (privateTerm().length > 0) {
      <section class="card" aria-labelledby="site-private-term">
        <h2 id="site-private-term">{{ i18n.t('projectTerm.title') }}</h2>
        <ul data-term>
          @for (line of privateTerm(); track line) {
            <li>{{ line }}</li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('projectTerm.siteHint') }}</p>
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
    const { contract } = found;
    const today = localToday(this.company.timeZone());
    return found.claims.map((claim) => ({
      label: claim.label,
      ...claimLines(
        claim,
        contract,
        today,
        this.i18n,
        contract.decree !== 'no' && contract.buyer !== 'undertaking',
      ),
    }));
  });

  /** The count, the stops and what a late payment gives, in days only. */
  protected readonly term = computed(() => {
    const found = this.found();
    if (found === null || found.contract === null || found.term === null) return [];
    const { contract, term, claims } = found;
    const today = localToday(this.company.timeZone());
    const late =
      contract.decree === 'no' || contract.buyer === 'undertaking'
        ? []
        : lateLines(claims, contract, countTerm(term, today), today, this.i18n);
    return [...countLines(term, today, this.i18n), ...stopLines(term, today, this.i18n), ...late];
  });
  protected readonly privateTerm = computed(() => {
    const facts = this.found()?.privateTerm;
    return facts ? privateTermLines(facts, localToday(this.company.timeZone()), this.i18n) : [];
  });
  protected readonly subcontractors = computed(() => {
    const found = this.found();
    if (found === null || found.contract === null) return [];
    const { category } = found.contract;
    const max = category === null ? null : maxLevels(category);
    return found.subcontractors.map(({ name, level, recognition }) => ({
      name,
      level:
        level === null
          ? this.i18n.t('publicChain.siteLevelUnknown')
          : this.i18n.t('publicChain.levelOf', { level }),
      recognition: this.i18n.t(`publicChain.site.${recognition}`),
      // The highest level allowed, only where this company sits below it.
      max: max !== null && level !== null && level > max ? max : null,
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
