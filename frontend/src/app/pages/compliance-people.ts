import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { ComplianceNextAction, ObligationId, PersonOnSite } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { personDuties, type PersonDuties } from './compliance-summary';

/**
 * The people assigned to one site on the day shown, each with the duties the rules give the
 * person on site (BC1, ADR 0025 fourth amendment). The server decides and scopes the list; this
 * only words it. A person whose duty is unknown is never shown as having nothing to do.
 */
@Component({
  selector: 'flie-compliance-people',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ul {
      margin: 0.25rem 0;
      padding-left: 0;
      list-style: none;
    }
    li {
      margin-bottom: 0.375rem;
    }
    .badge {
      margin-left: 0.375rem;
    }
  `,
  template: `
    <details>
      <summary class="small">
        {{ i18n.t('personDuties.title', { count: people().length }) }}
      </summary>
      @if (people().length === 0) {
        <p class="small muted">{{ i18n.t('personDuties.none') }}</p>
      } @else {
        <ul>
          @for (person of people(); track person.workerId) {
            <li class="small">
              <strong>{{ person.workerName }}</strong>
              @if (person.siteRole === 'supervisor') {
                <span class="badge">{{ i18n.t('today.supervising') }}</span>
              }
              <br />
              {{ text(duties(person)) }}
            </li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('personDuties.fromAssignments') }}</p>
      }
      @if (ciawRequired()) {
        <p class="small muted">{{ i18n.t('personDuties.ciawOwnDuty') }}</p>
      }
    </details>
  `,
})
export class CompliancePeople {
  protected readonly i18n = inject(I18n);
  readonly people = input.required<readonly PersonOnSite[]>();
  /**
   * Whether the company must register this site's people in CIAW today. Each person then also
   * has a duty of their own (Welfare Act art. 31sexies, § 1, as the Act of 8 December 2013,
   * art. 11, inserted it, until 31 December 2026; not where registration is made elsewhere than
   * on the site, § 3). Flie asks workers for no CIAW step, so only the office pages say so.
   */
  readonly ciawRequired = input(false);

  protected duties(person: PersonOnSite): PersonDuties {
    return personDuties(person.evaluations);
  }

  /** The person's required actions, then what is not known yet; never an empty answer. */
  protected text(duties: PersonDuties): string {
    const parts = duties.actions.map((action) => this.i18n.t(actionKey(action)));
    if (duties.unknown.length > 0)
      parts.push(
        this.i18n.t('personDuties.unknown', {
          obligations: duties.unknown.map((id) => this.i18n.t(obligationKey(id))).join(', '),
        }),
      );
    return parts.length === 0 ? this.i18n.t('personDuties.noDuty') : parts.join(' · ');
  }
}

/** The duties the rules give a person on site; any other action keeps the company's words. */
const PERSON_ACTIONS: readonly ComplianceNextAction[] = [
  'register-arrival-departure',
  'register-start-end-breaks',
];

export const actionKey = (action: ComplianceNextAction, prefix = 'personDuties'): MessageKey =>
  (PERSON_ACTIONS.includes(action)
    ? `${prefix}.action.${action}`
    : `compliance.action.${action}`) as MessageKey;
export const obligationKey = (obligation: ObligationId): MessageKey =>
  `compliance.obligation.${obligation}` as MessageKey;
