import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import type { ChainParty } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { chainContractors } from './site-coordination-plan-rules';

/**
 * A second contractor in the project's chain on a site recorded with one, or with none recorded
 * (BC23, ADR 0046 amendment of 23 December 2026). Arts. 4nonies and 14 of the royal decree of 25
 * January 2001 ask for a coordinator as soon as another contractor is called in. The chain is the
 * project's, not the site's, so the office is asked to check; nothing is changed or blocked.
 */
@Component({
  selector: 'flie-coordination-chain-note',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (named(); as named) {
      <p class="small" data-advice="chain">
        {{
          recorded() === null
            ? i18n.t('coordination.chainNote.unrecorded', { count: named })
            : i18n.t('coordination.chainNote.one', { count: named })
        }}
      </p>
    }
  `,
})
export class CoordinationChainNote {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  /** The number of contractors recorded for the site. */
  readonly recorded = input.required<number | null>();

  private readonly parties = signal<readonly ChainParty[]>([]);
  /** How many contractors the chain names, when that is more than one; null otherwise. */
  protected readonly named = computed(() => {
    const count = chainContractors(this.parties());
    return count !== null && count > 1 ? count : null;
  });

  constructor() {
    effect(() => {
      void this.load(this.projectId());
    });
  }

  private async load(projectId: string): Promise<void> {
    this.parties.set([]);
    try {
      const { parties } = await this.api.get<{ parties: ChainParty[] }>(
        `/projects/${projectId}/chain`,
      );
      if (projectId === this.projectId()) this.parties.set(parties);
    } catch {
      // Without the chain there is nothing to compare; the recorded facts still give the advice.
    }
  }
}
