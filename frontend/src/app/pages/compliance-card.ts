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
import type {
  ComplianceEvaluation,
  ComplianceNextAction,
  ComplianceTiming,
  ComplianceOverview,
  SiteCompliance,
} from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { ComplianceEvidence } from './compliance-evidence';
import { CompliancePeople } from './compliance-people';
import {
  groupByProject,
  installationLines,
  lines,
  scopeFacts,
  siteOwn,
  type ComplianceLine,
} from './compliance-summary';

/** Reasons the server gives that this page has words for (domain/compliance.ts). */
const REASONS: readonly string[] = [
  'threshold-reached',
  'several-subcontractors',
  'engaged-subcontractor',
  'subcontractors-every-level',
  'activity-not-covered',
  'below-threshold',
  'below-declaration-threshold',
  'before-cleaning-start',
  'before-ciao-start',
  'from-ciao-start',
  'not-in-force',
  'other-region',
  'no-duty-for-party',
  'no-subcontractor',
  'below-threshold-direct-only',
  'activity-unknown',
  'activity-not-modelled',
  'declaration-unknown',
  'start-date-unknown',
  'concrete-before-ciao-start',
  'cleaning-before-decree',
  'ciao-in-law-before-configured-start',
  'region-unknown',
  'rule-not-validated',
  'period-not-validated',
  'contract-role-unknown',
  'contract-role-conflict',
  'contract-value-unknown',
  'subcontractors-unknown',
  'subcontractor-count-unclear',
  'prior-notice-unknown',
  'prior-notice-works',
];

/** A site outside Belgium; an answer without a country is from a Belgian site. */
const abroad = (site: SiteCompliance): boolean => (site.country ?? 'BE') !== 'BE';

/**
 * The owner's obligations per project and site (BC1, ADR 0025), on the Obligations page, whose
 * heading (#obligations-heading) names it. The server decides each one
 * from stored facts and a recorded rule version; this card only words and arranges it. It
 * shows obligations and next actions, never a blanket compliance badge.
 */
@Component({
  selector: 'flie-compliance-card',
  imports: [RouterLink, ComplianceEvidence, CompliancePeople],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }
    /* One column on phones; on wider screens projects flow into as many columns as fit, so a
       project with one site does not leave the rest of its row empty. */
    .projects {
      columns: 21rem;
      column-gap: 1rem;
      margin-top: 1rem;
    }
    /* A project's sites stay in one column, under its heading. */
    .project {
      break-inside: avoid;
      margin-bottom: 0.5rem;
    }
    .project h3 {
      margin: 0;
      font-size: 1rem;
      break-after: avoid;
    }
    .project-counts {
      margin: 0 0 0.5rem;
      break-after: avoid;
    }
    /* The card behind a site is grey too; a coloured badge keeps the state from blending in. */
    .badge[data-compliance='required'] {
      background: var(--danger-soft);
      color: var(--danger);
    }
    .badge[data-compliance='unknown'] {
      background: var(--warn-soft);
      color: var(--warn);
    }
    .site {
      break-inside: avoid;
      margin-bottom: 0.75rem;
      display: grid;
      gap: 0.25rem;
      align-content: start;
      min-width: 0;
      padding: 0.75rem 1rem;
      border: 1px solid var(--border);
      border-radius: calc(var(--radius) - 4px);
      background: var(--surface-2);
    }
    .installation {
      display: grid;
      gap: 0.25rem;
      margin-top: 1rem;
      padding: 0.75rem 1rem;
      border: 1px solid var(--border);
      border-radius: calc(var(--radius) - 4px);
      background: var(--surface-2);
    }
    .installation h3 {
      margin: 0;
      font-size: 1rem;
    }
    .installation ul {
      margin: 0.25rem 0;
      padding-left: 0;
      list-style: none;
    }
    .installation li {
      display: grid;
      gap: 0.125rem;
      justify-items: start;
    }
    .installation strong {
      font-size: 0.9375rem;
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .site h4 {
      margin: 0;
      font-size: 0.9375rem;
    }
    /* The state sits on its own line above the obligation, so a long name does not wrap
       around it. */
    .site .attention li {
      display: grid;
      gap: 0.125rem;
      justify-items: start;
    }
    .site strong {
      font-size: 0.9375rem;
      font-weight: 600;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }
    .facts {
      margin: 0.125rem 0 0;
    }
    .site ul {
      margin: 0.25rem 0;
      padding-left: 0;
      list-style: none;
    }
    .site li {
      margin-bottom: 0.375rem;
    }
    /* Each obligation of a line on its own row, so a shared reason does not read as one title. */
    .site ul.obligations {
      margin: 0.25rem 0;
    }
    .site ul.obligations li {
      margin-bottom: 0.125rem;
    }
    .sources li {
      margin-bottom: 0.375rem;
    }
    /* Previous, today and next share one row. */
    .day-nav {
      flex-wrap: nowrap;
      margin-bottom: 0.5rem;
    }
    .day-nav .btn {
      min-width: 0;
      padding-inline: 0.75rem;
    }
    /* On a phone with all three, previous and next become arrows, so Today keeps room in
       every language; their words stay as the buttons' names for screen readers. */
    @media (max-width: 767px) {
      .day-nav .btn {
        flex: 1 1 auto;
      }
      .day-nav:has(> :nth-child(3)) .step {
        flex: 0 0 48px;
        padding: 0;
      }
      .day-nav:has(> :nth-child(3)) .step-label {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
      }
    }
    .instruments {
      list-style: none;
      padding-left: 0;
    }
    .instruments a {
      display: inline-block;
      min-height: 1.5rem;
      line-height: 1.5rem;
    }
  `,
  template: `
    <section class="card" aria-labelledby="obligations-heading">
      <p class="muted small">{{ i18n.t('compliance.intro') }}</p>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (overview(); as o) {
        <p class="muted small">
          {{ i18n.t('compliance.date', { date: i18n.formatLocalDate(o.date) }) }}
        </p>
        <div
          class="row-actions day-nav"
          role="group"
          [attr.aria-label]="i18n.t('compliance.dayNav')"
        >
          <button type="button" class="btn btn-secondary step" (click)="move(-1)">
            <span aria-hidden="true">←</span>
            <span class="step-label">{{ i18n.t('compliance.previousDay') }}</span>
          </button>
          @if (today() !== null && o.date !== today()) {
            <button type="button" class="btn btn-secondary" (click)="showToday()">
              {{ i18n.t('compliance.today') }}
            </button>
          }
          <button
            type="button"
            class="btn btn-secondary step"
            [disabled]="!beforeToday(o.date)"
            (click)="move(1)"
          >
            <span class="step-label">{{ i18n.t('compliance.nextDay') }}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
        @if (installation().length > 0) {
          <div class="installation" role="note">
            <h3>{{ i18n.t('compliance.installation') }}</h3>
            <ul class="attention">
              @for (line of installation(); track line.reason + (line.nextAction ?? '')) {
                <li>
                  <span class="badge" data-compliance="unknown">{{ i18n.t(stateKey(line)) }}</span>
                  <strong>{{ names(line) }}</strong>
                  <span class="small">{{ i18n.t('compliance.why') }} {{ reasonText(line) }}</span>
                  @if (line.nextAction; as action) {
                    <span class="small"
                      >{{ i18n.t('compliance.toDecide') }} {{ i18n.t(actionKey(action)) }}</span
                    >
                  }
                </li>
              }
            </ul>
          </div>
        }
        @if (abroadSites(); as names) {
          <p class="small" role="note">{{ i18n.t('compliance.abroad', { names }) }}</p>
        }
        <div class="projects">
          @for (project of projects(); track project.projectId) {
            <div class="project">
              <h3>
                {{ project.projectLabel ?? i18n.t('compliance.noProject') }}
              </h3>
              <p class="small muted project-counts">
                {{
                  i18n.t('compliance.counts', {
                    required: project.counts.required,
                    unknown: project.counts.unknown,
                  })
                }}
              </p>
              <div>
                @for (site of project.sites; track site.worksiteId) {
                  <div class="site">
                    <h4>{{ site.worksiteLabel }}</h4>
                    <p class="small muted facts">{{ facts(site) }}</p>
                    <ul class="attention">
                      @for (
                        line of attention(site);
                        track line.state + line.reason + (line.nextAction ?? '')
                      ) {
                        <li>
                          <span class="badge" [attr.data-compliance]="line.state">{{
                            i18n.t(stateKey(line))
                          }}</span>
                          <ul class="obligations">
                            @for (obligation of line.obligations; track obligation) {
                              <li>
                                <strong>{{ i18n.t(obligationKey({ obligation })) }}</strong>
                              </li>
                            }
                          </ul>
                          <span class="small"
                            >{{ i18n.t('compliance.why') }} {{ reasonText(line) }}</span
                          >
                          @if (line.nextAction; as action) {
                            <span class="small">
                              {{
                                i18n.t(
                                  line.state === 'unknown'
                                    ? 'compliance.toDecide'
                                    : 'compliance.next'
                                )
                              }}
                              @if (linkFor(action, site); as link) {
                                <a [routerLink]="link">{{ i18n.t(actionKey(action)) }}</a>
                              } @else {
                                {{ i18n.t(actionKey(action)) }}
                              }
                            </span>
                          }
                          @if (line.timing; as timing) {
                            <br />
                            <span class="small">{{ i18n.t(timingKey(timing)) }}</span>
                          }
                        </li>
                      }
                    </ul>
                    @if (quiet(site).length > 0) {
                      <details>
                        <summary class="small">
                          {{ i18n.t('compliance.notApplicable', { count: quiet(site).length }) }}
                        </summary>
                        <ul>
                          @for (line of quietLines(site); track line.reason) {
                            <li class="small">{{ names(line) }}: {{ reasonText(line) }}</li>
                          }
                        </ul>
                      </details>
                    }
                    <flie-compliance-people
                      [people]="site.people"
                      [ciawRequired]="ciawRequired(site)"
                    />
                    <flie-compliance-evidence [site]="site" [date]="o.date" (changed)="load()" />
                  </div>
                }
              </div>
            </div>
          } @empty {
            @if (abroadSites() === '') {
              <p class="muted">{{ i18n.t('compliance.noSites') }}</p>
            }
          }
        </div>
        <details class="sources">
          <summary class="small">{{ i18n.t('compliance.sources') }}</summary>
          <ul>
            @for (rule of o.rules; track rule.obligation) {
              <li class="small">
                <strong>{{ i18n.t(obligationKey(rule)) }}</strong>
                · {{ i18n.t('compliance.version', { version: rule.version }) }} ·
                {{ i18n.t('compliance.validFrom', { date: i18n.formatLocalDate(rule.validFrom) }) }}
                <br />
                @if (rule.instruments.length > 0) {
                  <ul class="instruments">
                    @for (source of rule.instruments; track source.url) {
                      <li>
                        <a [href]="source.url" rel="noopener noreferrer" target="_blank">{{
                          source.citation
                        }}</a>
                      </li>
                    }
                  </ul>
                } @else {
                  {{ i18n.t('compliance.noInstrument') }}
                }
              </li>
            }
          </ul>
          <p class="small muted">{{ i18n.t('compliance.notAdvice') }}</p>
        </details>
      }
    </section>
  `,
})
export class ComplianceCard implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  protected readonly overview = signal<ComplianceOverview | null>(null);
  protected readonly error = signal<string | null>(null);
  /** The day shown; null is today. Earlier days show what was evaluated and kept then. */
  private readonly day = signal<string | null>(null);
  protected readonly today = signal<string | null>(null);
  protected readonly projects = computed(() => {
    const overview = this.overview();
    return overview === null
      ? []
      : groupByProject(
          overview.sites.filter((site) => !abroad(site)),
          new Intl.Collator(this.i18n.locale()),
        );
  });

  /**
   * Sites outside Belgium (BC28, ADR 0048 amendment of 7 December 2026): the server evaluates no
   * Belgian rule for them, so they are named once instead of listed with empty obligations.
   */
  protected readonly abroadSites = computed(() => {
    const overview = this.overview();
    if (overview === null) return '';
    const names = new Intl.DisplayNames([this.i18n.locale()], { type: 'region' });
    const collator = new Intl.Collator(this.i18n.locale());
    return overview.sites
      .filter(abroad)
      .map((site) => `${site.worksiteLabel} (${names.of(site.country ?? 'BE') ?? ''})`)
      .sort((a, b) => collator.compare(a, b))
      .join(', ');
  });

  /** The unknowns that come from the installation, said once for every site. */
  protected readonly installation = computed(() => {
    const overview = this.overview();
    return overview === null ? [] : installationLines(overview.sites);
  });

  ngOnInit(): void {
    void this.load();
  }

  async load(): Promise<void> {
    const day = this.day();
    try {
      const overview = await this.api.get<ComplianceOverview>(
        day === null ? '/compliance' : `/compliance?date=${day}`,
      );
      // The first answer, without a day, gives the company's today.
      if (day === null) this.today.set(overview.date);
      this.overview.set(overview);
      this.error.set(null);
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  /** Moves the shown day by whole days; never past today, where nothing can be kept yet. */
  protected move(days: number): void {
    const from = this.overview()?.date;
    if (from === undefined) return;
    const [year, month, date] = from.split('-').map(Number);
    const next = new Date(Date.UTC(year ?? 1970, (month ?? 1) - 1, (date ?? 1) + days))
      .toISOString()
      .slice(0, 10);
    const today = this.today();
    this.day.set(today !== null && next >= today ? null : next);
    void this.load();
  }

  protected beforeToday(date: string): boolean {
    const today = this.today();
    return today !== null && date < today;
  }

  protected showToday(): void {
    this.day.set(null);
    void this.load();
  }

  /** The site's region and its project's scope as the evaluation read them, or not recorded. */
  protected facts(site: SiteCompliance): string {
    const money = new Intl.NumberFormat(this.i18n.locale(), { style: 'currency', currency: 'EUR' });
    const read = scopeFacts(
      site.inputs,
      (key, params) => this.i18n.t(key, params),
      (cents) => money.format(cents / 100),
      this.overview()?.contractValueShown ?? true,
    );
    return read.project.length === 0
      ? read.region
      : `${read.region} · ${this.i18n.t('scope.project', { facts: read.project.join(', ') })}`;
  }

  /**
   * What needs a person at the site: unknown first, then required, one line per shared reason.
   * The installation-wide unknowns are said once above the sites.
   */
  protected attention(site: SiteCompliance): ComplianceLine[] {
    return lines(siteOwn(site.evaluations)).filter((line) => line.state !== 'not-applicable');
  }

  /** Whether the company must register the site's people in CIAW on the day shown. */
  protected ciawRequired(site: SiteCompliance): boolean {
    return site.evaluations.some(
      (row) => row.obligation === 'attendance-ciaw' && row.state === 'required',
    );
  }

  protected quiet(site: SiteCompliance): readonly ComplianceEvaluation[] {
    return site.evaluations.filter((row) => row.state === 'not-applicable');
  }

  protected quietLines(site: SiteCompliance): ComplianceLine[] {
    return lines(this.quiet(site));
  }

  /** The obligations of one line, in the reader's language. */
  protected names(line: ComplianceLine): string {
    return line.obligations
      .map((obligation) => this.i18n.t(this.obligationKey({ obligation })))
      .join(' · ');
  }

  protected obligationKey(row: Pick<ComplianceEvaluation, 'obligation'>): MessageKey {
    return `compliance.obligation.${row.obligation}` as MessageKey;
  }

  protected stateKey(row: Pick<ComplianceLine, 'state'>): MessageKey {
    return `compliance.state.${row.state}` as MessageKey;
  }

  protected timingKey(timing: ComplianceTiming): MessageKey {
    return `compliance.timing.${timing}` as MessageKey;
  }

  protected actionKey(action: ComplianceNextAction): MessageKey {
    return `compliance.action.${action}` as MessageKey;
  }

  /** A reason the page has no words for is shown as unexplained rather than hidden. */
  protected reasonText(row: Pick<ComplianceLine, 'reason'>): string {
    return REASONS.includes(row.reason)
      ? this.i18n.t(`compliance.reason.${row.reason}` as MessageKey)
      : this.i18n.t('compliance.reason.other');
  }

  /** Administrators get a link to where the gap is closed; supervisors only the words. */
  protected linkFor(action: ComplianceNextAction, site: SiteCompliance): string[] | null {
    if (!this.session.isAdmin()) return null;
    if (action === 'record-declaration' || action === 'record-region')
      return ['/sites', site.worksiteId];
    if (action === 'register-ciaw-before-work') return ['/official-attendance'];
    // A project's contract and chain are recorded in its row on the Sites page.
    if (action === 'record-contract-and-chain') return ['/sites'];
    return null;
  }
}
