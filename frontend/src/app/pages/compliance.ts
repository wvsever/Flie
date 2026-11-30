import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { ComplianceEvaluation, ComplianceOverview, Worksite } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

/** Reasons the official attendance resolver gives; the declaration card already words them. */
const RESOLVER_REASONS: ReadonlySet<string> = new Set([
  'activity-not-covered',
  'below-threshold',
  'before-cleaning-start',
  'activity-unknown',
  'activity-not-modelled',
  'declaration-unknown',
  'start-date-unknown',
  'concrete-before-ciao-start',
]);

/** Unknown first: it needs a person. Then what is required, then the rest. */
const ORDER: Readonly<Record<ComplianceEvaluation['state'], number>> = {
  unknown: 0,
  required: 1,
  'not-applicable': 2,
};

/**
 * Statutory obligations per open site today, for the owner and supervisors (BC1, ADR 0025).
 * The server evaluates the recorded rule versions; this card words and orders the result. It
 * shows obligations and next actions, never a blanket "compliant" badge.
 */
@Component({
  selector: 'flie-compliance',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="compliance-heading">
      <h2 id="compliance-heading">{{ i18n.t('compliance.title') }}</h2>
      <p class="muted small">{{ i18n.t('compliance.hint') }}</p>
      @if (overview(); as overview) {
        @for (site of sites(); track site.worksiteId) {
          <div class="site-today compliance-site">
            <p class="site-name">
              <a [routerLink]="['/sites', site.worksiteId]">{{ label(site.worksiteId) }}</a>
            </p>
            <ul class="rows">
              @for (evaluation of site.evaluations; track evaluation.obligation) {
                <li class="row" [attr.data-state]="evaluation.state">
                  <div class="row-main">
                    <span class="row-title">
                      {{ i18n.t(obligationKey(evaluation)) }} ·
                      <span class="badge" [attr.data-status]="evaluation.state">{{
                        i18n.t(stateKey(evaluation))
                      }}</span>
                    </span>
                    <span class="row-meta">{{ explain(evaluation) }}</span>
                  </div>
                </li>
              }
            </ul>
          </div>
        } @empty {
          <p class="muted">{{ i18n.t('compliance.noSites') }}</p>
        }
        <details class="small">
          <summary>{{ i18n.t('compliance.sources') }}</summary>
          <ul>
            @for (rule of overview.rules; track rule.version) {
              <li>
                <strong>{{ i18n.t(obligationKey(rule)) }}</strong>:
                {{ rule.instrument ?? i18n.t('compliance.notRecorded') }}
                @if (rule.effectiveFrom) {
                  ({{ i18n.t('common.from', { date: i18n.formatLocalDate(rule.effectiveFrom) }) }})
                }
              </li>
            }
          </ul>
        </details>
      }
    </section>
  `,
})
export class Compliance implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly overview = signal<ComplianceOverview | null>(null);
  private readonly labels = signal<ReadonlyMap<string, string>>(new Map());

  protected readonly sites = computed(() =>
    [...(this.overview()?.sites ?? [])]
      .map((site) => ({
        ...site,
        evaluations: [...site.evaluations].sort((a, b) => ORDER[a.state] - ORDER[b.state]),
      }))
      .sort((a, b) => this.label(a.worksiteId).localeCompare(this.label(b.worksiteId))),
  );

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [overview, sites] = await Promise.all([
        this.api.get<ComplianceOverview>('/compliance'),
        this.api.get<{ worksites: Worksite[] }>('/worksites'),
      ]);
      this.labels.set(new Map(sites.worksites.map((site) => [site.id, site.label])));
      this.overview.set(overview);
    } catch {
      // Offline or refused: the card stays empty rather than showing anything stale as current.
    }
  }

  protected label(id: string): string {
    return this.labels().get(id) ?? '—';
  }

  protected obligationKey(item: { readonly obligation: string }): MessageKey {
    return `compliance.obligation.${item.obligation}` as MessageKey;
  }

  protected stateKey(evaluation: ComplianceEvaluation): MessageKey {
    return `compliance.state.${evaluation.state}` as MessageKey;
  }

  /** The next action, and for anything not required, why. */
  protected explain(evaluation: ComplianceEvaluation): string {
    const action = this.i18n.t(`compliance.action.${evaluation.nextAction}` as MessageKey);
    if (evaluation.state === 'required') {
      const service =
        evaluation.provider === 'ciaw' ? 'Checkinatwork (CIAW)' : 'Check In and Out at Work (CIaO)';
      return `${this.i18n.t('compliance.service', { service })} ${action}`;
    }
    const reason = this.i18n.t(
      (RESOLVER_REASONS.has(evaluation.reason)
        ? `declarations.reason.${evaluation.reason}`
        : `compliance.reason.${evaluation.reason}`) as MessageKey,
    );
    return `${reason}. ${action}`;
  }
}
