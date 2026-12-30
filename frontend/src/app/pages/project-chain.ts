import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type {
  CatenaMode,
  ChainDeclarationStatus,
  ChainParty,
  ChainRole,
  Project,
} from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { AGENCY_SUBCONTRACTOR_SOURCE, formatCompanyNumber, treeOrder } from './chain';
import { BankruptcyWarning, readBankruptParties, type BankruptParties } from './bankruptcy-warning';
import { ChainChecks } from './chain-checks';
import { ChainLiability } from './chain-liability';
import { ChainStatement, type StatementDays } from './chain-statement';
import { ChainClauses, type ContractClausesChange } from './chain-clauses';
import { ChainWages, type WageStatementChange } from './chain-wages';
import { ProjectCatena } from './project-catena';
import { readEuro } from './project-scope';

/** The official online service for declarations of works (art. 30bis), as the register records. */
export const DECLARATION_SERVICE =
  'https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/declaration_bis.htm';

const STATUSES: readonly ChainDeclarationStatus[] = ['not-declared', 'declared', 'not-required'];

/**
 * A project's chain of companies, recorded by hand by administrators (BC2, ADR 0030): who hired
 * whom, and what is known of each contract's declaration of works. Nothing is sent anywhere.
 * The declaration-of-works rule of the obligations counts the subcontractors recorded here.
 */
@Component({
  selector: 'flie-project-chain',
  imports: [
    BankruptcyWarning,
    ChainChecks,
    ChainClauses,
    ChainLiability,
    ChainStatement,
    ChainWages,
    ProjectCatena,
    RouterLink,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex-basis: 100%;
    }
    .parties {
      list-style: none;
      padding: 0;
      margin: 0.25rem 0;
    }
    .parties li {
      margin-bottom: 0.5rem;
      border-left: 2px solid var(--border);
      padding-left: 0.5rem;
    }
    form {
      display: grid;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }
  `,
  template: `
    <details (toggle)="opened($event)">
      <summary class="small">{{ i18n.t('chain.title', { count: parties().length }) }}</summary>
      @if (error(); as error) {
        <p class="notice notice-error small" role="alert">{{ error }}</p>
      }
      <ul class="parties">
        @for (line of lines(); track line.party.id) {
          <li class="small" [style.margin-left.rem]="line.depth">
            <strong>{{ line.party.name }}</strong>
            · {{ i18n.t(roleKey(line.party.role)) }}
            @if (line.party.ownCompany) {
              · <span class="badge">{{ i18n.t('chain.own') }}</span>
            }
            @if (line.party.companyNumber; as number) {
              · {{ format(number) }}
            }
            @if (line.party.contractValueExclVatCents !== null) {
              · {{ money(line.party.contractValueExclVatCents) }}
            }
            @if (
              line.party.companyNumber !== null &&
              !line.party.ownCompany &&
              line.party.role !== 'client'
            ) {
              <!-- The check names this project as its purpose (ADR 0041 update, 5 December 2026). -->
              ·
              <a
                routerLink="/withholding-checks"
                [queryParams]="{
                  number: format(line.party.companyNumber),
                  name: line.party.name,
                  project: project().id,
                }"
                [attr.aria-label]="i18n.t('withholding.recordFor', { name: line.party.name })"
                >{{ i18n.t('withholding.record') }}</a
              >
            }
            @if (!line.party.ownCompany) {
              <flie-bankruptcy-warning
                side="deal"
                [companyNumber]="line.party.companyNumber"
                [name]="line.party.name"
                [known]="bankruptList()"
              />
            }
            @if (line.party.declarationStatus; as recorded) {
              <br />
              {{ statusText(line.party) }}
              @if (editing() === line.party.id) {
                <form (submit)="saveDeclaration($event, line.party)">
                  <label>
                    <span>{{ i18n.t('chain.declaration') }}</span>
                    <select name="status" (change)="status.set(asStatus($event))">
                      @for (choice of statuses; track choice) {
                        <option [value]="choice" [selected]="choice === recorded">
                          {{ i18n.t(statusKey(choice)) }}
                        </option>
                      }
                    </select>
                  </label>
                  @if (status() === 'declared') {
                    <label>
                      <span>{{ i18n.t('chain.reference') }}</span>
                      <input
                        name="reference"
                        maxlength="13"
                        autocapitalize="characters"
                        spellcheck="false"
                        [attr.aria-describedby]="'chain-reference-hint-' + line.party.id"
                        [value]="reference()"
                        (input)="reference.set(value($event))"
                      />
                      <span class="muted small" [id]="'chain-reference-hint-' + line.party.id">{{
                        i18n.t('declarations.referenceHint')
                      }}</span>
                    </label>
                    <label>
                      <span>{{ i18n.t('chain.declaredOn') }}</span>
                      <input
                        type="date"
                        name="declaredOn"
                        [value]="declaredOn()"
                        (input)="declaredOn.set(value($event))"
                      />
                    </label>
                  }
                  @if (status() === 'not-required') {
                    <label>
                      <span>{{ i18n.t('chain.note') }}</span>
                      <input
                        name="note"
                        maxlength="160"
                        [value]="note()"
                        (input)="note.set(value($event))"
                      />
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
                <button type="button" class="btn btn-secondary" (click)="edit(line.party)">
                  {{ i18n.t('chain.recordDeclaration') }}
                </button>
              }
            }
            @if (line.party.role !== 'client') {
              <!-- Art. 31 of the Act of 24 July 1987 (ADR 0047 amendment of 7 December 2026). -->
              <br />
              <span [attr.data-testid]="'chain-clause-' + line.party.id">{{
                clauseText(line.party)
              }}</span>
              @if (line.party.instructionsClause && givesInstructions(line.party)) {
                <br />
                <span class="muted">{{ i18n.t('chain.clauseCouncil') }}</span>
              }
              @if (clauseEditing() === line.party.id) {
                <form (submit)="saveClause($event, line.party)">
                  <label class="check">
                    <input
                      type="checkbox"
                      name="instructionsClause"
                      [checked]="clause()"
                      (change)="clause.set(checked($event))"
                    />
                    {{ i18n.t('chain.clause') }}
                  </label>
                  @if (clause()) {
                    <label>
                      <span>{{ i18n.t('chain.clauseOn') }}</span>
                      <input
                        type="date"
                        name="instructionsClauseOn"
                        [value]="clauseOn()"
                        (input)="clauseOn.set(value($event))"
                      />
                    </label>
                    <label>
                      <span>{{ i18n.t('chain.clauseReference') }}</span>
                      <input
                        name="instructionsClauseReference"
                        maxlength="40"
                        [value]="clauseReference()"
                        (input)="clauseReference.set(value($event))"
                      />
                    </label>
                  }
                  <div class="row-actions">
                    <button type="submit" class="btn btn-primary" [disabled]="busy()">
                      {{ i18n.t('chain.save') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      (click)="clauseEditing.set(null)"
                    >
                      {{ i18n.t('chain.cancel') }}
                    </button>
                  </div>
                </form>
              } @else {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-label]="i18n.t('chain.recordClauseFor', { name: line.party.name })"
                  (click)="editClause(line.party)"
                >
                  {{ i18n.t('chain.recordClause') }}
                </button>
              }
            }
            @if (hiredOnFlemishSite(line.party)) {
              <flie-chain-statement
                [party]="line.party"
                [project]="project().label"
                [sites]="flemishSites()"
                [busy]="busy()"
                (changed)="saveStatement($event, line.party)"
              />
            }
          </li>
        } @empty {
          <li class="small muted">{{ i18n.t('chain.empty') }}</li>
        }
      </ul>
      @if (catena(); as mode) {
        <flie-project-catena
          [projectId]="project().id"
          [mode]="mode"
          [parties]="parties()"
          (useReference)="useReference($event)"
          (changed)="load()"
        />
      }
      <form (submit)="add($event)" [attr.aria-label]="i18n.t('chain.add')">
        <label>
          <span class="small">{{ i18n.t('chain.role') }}</span>
          <select name="role" (change)="role.set(asRole($event))">
            @for (choice of roles(); track choice) {
              <option [value]="choice" [selected]="choice === role()">
                {{ i18n.t(roleKey(choice)) }}
              </option>
            }
          </select>
        </label>
        @if (role() !== 'client') {
          <label>
            <span class="small">{{ i18n.t('chain.hiredBy') }}</span>
            <select name="parent" (change)="parentId.set(value($event))">
              <option value="">{{ i18n.t('chain.choose') }}</option>
              @for (line of lines(); track line.party.id) {
                <option [value]="line.party.id" [selected]="line.party.id === parentId()">
                  {{ line.party.name }}
                </option>
              }
            </select>
          </label>
        }
        <label>
          <span class="small">{{ i18n.t('chain.name') }}</span>
          <input name="name" maxlength="120" [value]="name()" (input)="name.set(value($event))" />
        </label>
        <label>
          <span class="small">{{ i18n.t('chain.companyNumber') }}</span>
          <input
            name="companyNumber"
            inputmode="numeric"
            [value]="companyNumber()"
            (input)="companyNumber.set(value($event))"
          />
        </label>
        @if (role() !== 'client') {
          <label>
            <span class="small">{{ i18n.t('chain.value') }}</span>
            <input
              name="value"
              inputmode="decimal"
              [value]="valueText()"
              (input)="valueText.set(value($event))"
            />
          </label>
        }
        <label class="check small">
          <input type="checkbox" name="own" [checked]="own()" (change)="markOwn(checked($event))" />
          {{ i18n.t('chain.isOwn') }}
        </label>
        <flie-bankruptcy-warning
          side="deal"
          [companyNumber]="companyNumber().trim() || null"
          [name]="name()"
          [known]="own() ? [] : bankrupt()"
        />
        <div class="row-actions">
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('chain.add') }}
          </button>
        </div>
      </form>
      <flie-chain-checks [projectId]="project().id" [parties]="parties()" />
      <flie-chain-liability [parties]="parties()" />
      <flie-chain-clauses
        [parties]="parties()"
        [busy]="busy()"
        (changed)="saveContractClauses($event)"
      />
      <flie-chain-wages
        [parties]="parties()"
        [project]="project().label"
        [busy]="busy()"
        (changed)="saveWageStatement($event)"
      />
      <p class="small muted">
        {{ i18n.t('chain.noRule') }}
        <a [href]="service" rel="noopener noreferrer" target="_blank">{{
          i18n.t('chain.service')
        }}</a>
      </p>
      <p class="small muted">{{ i18n.t('chain.clauseHint') }}</p>
      @if (flemishSites().length > 0) {
        <p class="small muted">{{ i18n.t('chain.statement.hint') }}</p>
      }
      <!-- Guidance, not a rule (ADR 0038, amendment of 3 December 2026). -->
      <p class="small muted">
        {{ i18n.t('chain.agencyGuidance') }}
        <a [href]="agencySource" rel="noopener noreferrer" target="_blank" lang="nl">{{
          i18n.t('chain.agencySource')
        }}</a>
      </p>
    </details>
  `,
})
export class ProjectChain {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly project = input.required<Project>();
  /** The names of the project's active sites recorded as in Flanders. */
  readonly flemishSites = input<readonly string[]>([]);
  /** The chain each time it is read, so the project's scope shows what it says (ADR 0042). */
  readonly chainRead = output<readonly ChainParty[]>();

  protected readonly service = DECLARATION_SERVICE;
  protected readonly agencySource = AGENCY_SUBCONTRACTOR_SOURCE;
  protected readonly statuses = STATUSES;
  protected readonly parties = signal<ChainParty[]>([]);
  /** Null unless the installation can read RSZ's Catena (ADR 0043). */
  protected readonly catena = signal<CatenaMode | null>(null);
  protected readonly lines = computed(() => treeOrder(this.parties()));
  /** The client comes first and once; after it, contractors. */
  protected readonly roles = computed<ChainRole[]>(() =>
    this.parties().some((party) => party.role === 'client')
      ? ['main-contractor', 'subcontractor']
      : ['client', 'main-contractor', 'subcontractor'],
  );
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  private loaded = false;

  protected readonly role = signal<ChainRole>('client');
  protected readonly parentId = signal('');
  protected readonly name = signal('');
  protected readonly companyNumber = signal('');
  /** Read once for all companies; the form says it when that failed. */
  protected readonly bankrupt = signal<BankruptParties | null>(null);
  protected readonly bankruptList = computed(() => {
    const parties = this.bankrupt();
    return parties === 'failed' ? [] : parties;
  });
  protected readonly valueText = signal('');
  protected readonly own = signal(false);

  protected readonly editing = signal<string | null>(null);
  protected readonly status = signal<ChainDeclarationStatus>('not-declared');
  protected readonly reference = signal('');
  protected readonly declaredOn = signal('');
  protected readonly note = signal('');

  protected readonly clauseEditing = signal<string | null>(null);
  protected readonly clause = signal(false);
  protected readonly clauseOn = signal('');
  protected readonly clauseReference = signal('');

  /** Read only when opened: most administrators look at a few projects' chains. */
  protected opened(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open || this.loaded) return;
    // Marked before the request, so a second toggle event does not read it twice.
    this.loaded = true;
    void this.load();
  }

  async load(): Promise<void> {
    if (this.bankrupt() === null)
      void readBankruptParties(this.api).then((parties) => {
        this.bankrupt.set(parties);
      });
    try {
      const answer = await this.api.get<{ parties: ChainParty[]; catena?: CatenaMode | null }>(
        `/projects/${this.project().id}/chain`,
      );
      this.parties.set(answer.parties);
      this.catena.set(answer.catena ?? null);
      this.chainRead.emit(answer.parties);
      if (answer.parties.some((party) => party.role === 'client')) this.role.set('main-contractor');
    } catch (error: unknown) {
      this.loaded = false;
      this.fail(error);
    }
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected checked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  protected asRole(event: Event): ChainRole {
    const value = this.value(event);
    return value === 'client' || value === 'subcontractor' ? value : 'main-contractor';
  }

  protected asStatus(event: Event): ChainDeclarationStatus {
    const value = this.value(event);
    return value === 'declared' || value === 'not-required' ? value : 'not-declared';
  }

  protected roleKey(role: ChainRole): MessageKey {
    return `chain.role.${role}` as MessageKey;
  }

  protected statusKey(status: ChainDeclarationStatus): MessageKey {
    return `chain.status.${status}` as MessageKey;
  }

  protected format(number: string): string {
    return formatCompanyNumber(number);
  }

  protected money(cents: number): string {
    return new Intl.NumberFormat(this.i18n.locale(), { style: 'currency', currency: 'EUR' }).format(
      cents / 100,
    );
  }

  protected statusText(party: ChainParty): string {
    if (party.declarationStatus === 'declared')
      return this.i18n.t('chain.declaredText', {
        reference: party.declarationReference ?? '',
        date: party.declaredOn === null ? '' : this.i18n.formatLocalDate(party.declaredOn),
      });
    if (party.declarationStatus === 'not-required')
      return party.declarationNote === null
        ? this.i18n.t('chain.notRequiredPlain')
        : this.i18n.t('chain.notRequiredText', { note: party.declarationNote });
    return this.i18n.t('chain.status.not-declared');
  }

  /** What is recorded of the contract's instructions clause (art. 31). */
  protected clauseText(party: ChainParty): string {
    if (!party.instructionsClause) return this.i18n.t('chain.clauseNone');
    const details = [
      party.instructionsClauseOn === null
        ? null
        : this.i18n.formatLocalDate(party.instructionsClauseOn),
      party.instructionsClauseReference,
    ].filter((part): part is string => part !== null);
    return details.length === 0
      ? this.i18n.t('chain.clauseRecorded')
      : this.i18n.t('chain.clauseRecordedWith', { details: details.join(' · ') });
  }

  /** The company itself hired this party, so under the contract it gives the instructions. */
  protected givesInstructions(party: ChainParty): boolean {
    return this.parties().some((other) => other.ownCompany && other.id === party.parentId);
  }

  /** Whether the company itself hired this party, on a project with a site in Flanders. */
  protected hiredOnFlemishSite(party: ChainParty): boolean {
    if (this.flemishSites().length === 0 || party.parentId === null) return false;
    return this.parties().some((other) => other.ownCompany && other.id === party.parentId);
  }

  protected async saveStatement(days: StatementDays, party: ChainParty): Promise<void> {
    await this.send(async () => {
      await this.api.send('PATCH', `/chain-parties/${party.id}`, {
        version: party.version,
        ...days,
      });
    });
  }

  protected async saveContractClauses(change: ContractClausesChange): Promise<void> {
    await this.send(async () => {
      await this.api.send('PATCH', `/chain-parties/${change.party.id}`, {
        version: change.party.version,
        contractClauses: change.contractClauses,
      });
    });
  }

  protected async saveWageStatement({ party, ...fields }: WageStatementChange): Promise<void> {
    await this.send(async () => {
      await this.api.send('PATCH', `/chain-parties/${party.id}`, {
        version: party.version,
        ...fields,
      });
    });
  }

  protected editClause(party: ChainParty): void {
    this.clauseEditing.set(party.id);
    this.clause.set(party.instructionsClause);
    this.clauseOn.set(party.instructionsClauseOn ?? '');
    this.clauseReference.set(party.instructionsClauseReference ?? '');
  }

  protected async saveClause(event: Event, party: ChainParty): Promise<void> {
    event.preventDefault();
    await this.send(async () => {
      await this.api.send('PATCH', `/chain-parties/${party.id}`, {
        version: party.version,
        instructionsClause: this.clause(),
        instructionsClauseOn: this.clause() ? this.clauseOn() : null,
        instructionsClauseReference: this.clause() ? this.clauseReference() : null,
      });
      this.clauseEditing.set(null);
    });
  }

  /**
   * Marking the company itself fills in the contract value the project already records, so it
   * is not typed twice (ADR 0030 amendment of 4 December 2026).
   */
  protected markOwn(own: boolean): void {
    this.own.set(own);
    const cents = this.project().contractValueExclVatCents;
    if (own && cents !== null && this.valueText().trim() === '')
      this.valueText.set((cents / 100).toFixed(2));
  }

  protected edit(party: ChainParty): void {
    this.editing.set(party.id);
    this.status.set(party.declarationStatus ?? 'not-declared');
    this.reference.set(party.declarationReference ?? '');
    this.declaredOn.set(party.declaredOn ?? '');
    this.note.set(party.declarationNote ?? '');
  }

  /** Opens the declaration's form with the reference; Catena gives no day, so a person types it. */
  protected useReference(chosen: { readonly party: ChainParty; readonly reference: string }): void {
    this.edit(chosen.party);
    this.status.set('declared');
    this.reference.set(chosen.reference);
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    const value = this.role() === 'client' ? null : readEuro(this.valueText());
    if (value === 'invalid') {
      this.error.set(this.i18n.t('chain.valueInvalid'));
      return;
    }
    await this.send(async () => {
      await this.api.send('POST', `/projects/${this.project().id}/chain`, {
        id: crypto.randomUUID(),
        role: this.role(),
        ...(this.role() === 'client' ? {} : { parentId: this.parentId() }),
        name: this.name(),
        companyNumber: this.companyNumber().trim() === '' ? null : this.companyNumber(),
        ownCompany: this.own(),
        contractValueExclVatCents: value,
      });
      this.name.set('');
      this.companyNumber.set('');
      this.valueText.set('');
      this.own.set(false);
    });
  }

  protected async saveDeclaration(event: Event, party: ChainParty): Promise<void> {
    event.preventDefault();
    await this.send(async () => {
      await this.api.send('PATCH', `/chain-parties/${party.id}`, {
        version: party.version,
        declarationStatus: this.status(),
        declarationReference: this.reference(),
        declaredOn: this.declaredOn(),
        declarationNote: this.note(),
      });
      this.editing.set(null);
    });
  }

  private async send(run: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    try {
      await run();
      this.error.set(null);
      await this.load();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const reason = error instanceof ApiError ? error.reason : null;
    const field = error instanceof ApiError ? error.field : null;
    const known = [
      'client-exists',
      'unknown-parent',
      'main-under-client',
      'sub-under-contractor',
      'cycle',
      'own-company-exists',
      'company-number',
      'stale-version',
      'future',
      'before-asked',
    ];
    const key =
      reason !== null && known.includes(reason)
        ? reason
        : field === 'name'
          ? 'name'
          : field === 'declarationReference' && reason === 'format'
            ? 'reference'
            : null;
    this.error.set(
      key !== null
        ? this.i18n.t(`chain.refused.${key}` as MessageKey)
        : field !== null
          ? this.i18n.t('chain.refused.field')
          : this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
    );
  }
}
