import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import type { ChainParty } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';

/** In the order of the server's list (`CONTRACT_CLAUSES`). */
export const CLAUSES = [
  'safety-duties',
  'safety-own-measures',
  'attendance-duty',
  'attendance-means',
] as const;
type Clause = (typeof CLAUSES)[number];

export interface ContractClausesChange {
  readonly party: ChainParty;
  readonly contractClauses: readonly Clause[];
}

/**
 * The clauses the law asks for in a contract with a subcontractor (BC4, ADR 0030 amendment of
 * 24 December 2026), ticked by the office per contract in the chain. Flie reads no contract: a
 * clause that is not ticked is "not recorded", never "missing", and nothing is blocked.
 */
@Component({
  selector: 'flie-chain-clauses',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    summary {
      padding-block: 0.25rem;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: flex-start;
      padding-block: 0.25rem;
    }
  `,
  template: `
    @if (contracts().length > 0) {
      <details class="small">
        <summary>
          {{ i18n.t('chainClauses.title', { count: open(), total: contracts().length }) }}
        </summary>
        <p>{{ i18n.t('chainClauses.intro') }}</p>
        <ul>
          @for (party of contracts(); track party.id) {
            <li>
              <strong>{{ party.name }}</strong>: {{ recorded(party) }}
              @if (editing() === party.id + ':' + party.version) {
                <form (submit)="save($event, party)">
                  @for (clause of clauses; track clause) {
                    <label class="check">
                      <input
                        type="checkbox"
                        [name]="clause"
                        [checked]="ticked().includes(clause)"
                        (change)="toggle(clause)"
                      />
                      <span>{{ i18n.t(label(clause)) }}</span>
                    </label>
                  }
                  <div class="row-actions">
                    <button type="submit" class="btn btn-primary" [disabled]="busy()">
                      {{ i18n.t('chain.save') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="editing.set(null)">
                      {{ i18n.t('chain.cancel') }}
                    </button>
                  </div>
                </form>
              } @else {
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('chainClauses.recordFor', { name: party.name })"
                    (click)="edit(party)"
                  >
                    {{ i18n.t('chainClauses.record') }}
                  </button>
                </div>
              }
            </li>
          }
        </ul>
        <p>{{ i18n.t('chainClauses.threshold') }}</p>
        <p class="muted">{{ i18n.t('chainClauses.source') }}</p>
      </details>
    }
  `,
})
export class ChainClauses {
  protected readonly i18n = inject(I18n);
  protected readonly clauses = CLAUSES;
  readonly parties = input.required<readonly ChainParty[]>();
  readonly busy = input(false);
  readonly changed = output<ContractClausesChange>();

  /** Every subcontractor's contract; the articles do not name the client's own contract. */
  protected readonly contracts = computed(() =>
    this.parties().filter((party) => party.role === 'subcontractor'),
  );
  /** Contracts with at least one clause not recorded. */
  protected readonly open = computed(
    () => this.contracts().filter((party) => this.unrecorded(party).length > 0).length,
  );

  /** The company and version being changed: once a save gives it a new one, the form closes. */
  protected readonly editing = signal<string | null>(null);
  protected readonly ticked = signal<readonly Clause[]>([]);

  private unrecorded(party: ChainParty): readonly Clause[] {
    return CLAUSES.filter((clause) => party.contractClauses?.includes(clause) !== true);
  }

  protected label(clause: Clause): MessageKey {
    return `chainClauses.${clause}`;
  }

  protected recorded(party: ChainParty): string {
    const open = this.unrecorded(party);
    if (open.length === 0) return this.i18n.t('chainClauses.all');
    if (open.length === CLAUSES.length) return this.i18n.t('chainClauses.none');
    return this.i18n.t('chainClauses.some', {
      clauses: open.map((clause) => this.i18n.t(`chainClauses.short.${clause}`)).join(', '),
    });
  }

  protected edit(party: ChainParty): void {
    this.ticked.set(CLAUSES.filter((clause) => party.contractClauses?.includes(clause) === true));
    this.editing.set(`${party.id}:${String(party.version)}`);
  }

  protected toggle(clause: Clause): void {
    this.ticked.update((now) =>
      CLAUSES.filter((other) => (other === clause ? !now.includes(clause) : now.includes(other))),
    );
  }

  protected save(event: Event, party: ChainParty): void {
    event.preventDefault();
    this.changed.emit({ party, contractClauses: this.ticked() });
  }
}
