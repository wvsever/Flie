import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type {
  CatenaChain,
  CatenaCode,
  CatenaCodes,
  CatenaCodesReading,
  CatenaFailure,
  CatenaOutcome,
  CatenaRelationship,
  CatenaSubmission,
  CatenaSubmissions,
  ChainParty,
} from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { formatCompanyNumber } from './chain';

/** Refusals worded here, by reason or by field and reason; anything else gets the general one. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'not-in-catena': 'catenaDeclare.error.notInCatena',
  'hirer-not-in-catena': 'catenaDeclare.error.hirer',
  'hirer-differs': 'catenaDeclare.error.hirer',
  'not-contractor': 'catenaDeclare.notContractor',
  'already-in-catena': 'catenaDeclare.error.alreadyThere',
  'already-sent': 'catenaDeclare.error.alreadySent',
  'other-reference': 'catenaDeclare.error.otherReference',
  delivery: 'catenaDeclare.error.delivery',
  'too-soon': 'catenaDeclare.error.tooSoon',
  'startsOn outside-hirer': 'catenaDeclare.error.outside',
  'endsOn outside-hirer': 'catenaDeclare.error.outside',
  'startsOn required': 'catenaDeclare.error.start',
  'endsOn required': 'catenaDeclare.error.end',
  'endsOn before-start': 'catenaDeclare.error.order',
  'activities required': 'catenaDeclare.error.activity',
};

interface Draft {
  readonly party: ChainParty;
  readonly parents: readonly CatenaRelationship[];
  readonly reference: string;
}

/**
 * Declaring a company of the chain as a subcontractor in RSZ's Catena (BC33, ADR 0187). It shows
 * only where the installation can declare, or did before. A person fills in what Flie does not
 * know, sees what will be sent and confirms it; nothing is called declared before Catena said so.
 */
@Component({
  selector: 'flie-catena-declare',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ul {
      margin: 0.25rem 0 0.5rem;
      padding-left: 1.25rem;
    }
    li {
      margin-bottom: 0.375rem;
    }
    form {
      display: grid;
      gap: 0.5rem;
      margin: 0.5rem 0;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
    fieldset {
      max-height: 16rem;
      overflow-y: auto;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }
  `,
  template: `
    @if (submissions().length > 0) {
      <p class="small">
        <strong>{{ i18n.t('catenaDeclare.sent') }}</strong>
      </p>
      <ul class="small" data-catena="submissions">
        @for (item of submissions(); track item.id) {
          <li>
            {{ nameOf(item.partyId) }}: {{ stateText(item) }}
            @if (item.state === 'unconfirmed' && canDeclare()) {
              <br />
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="
                  i18n.t('catenaDeclare.lookUpFor', { name: nameOf(item.partyId) })
                "
                (click)="lookUp(item, {})"
              >
                {{ i18n.t('catenaDeclare.lookUp') }}
              </button>
              @if (found(); as seen) {
                @if (seen.id === item.id) {
                  @for (line of seen.lines; track line.id) {
                    <p>
                      {{ i18n.t('catenaDeclare.foundLine', { period: period(line) }) }}
                      <button
                        type="button"
                        class="btn"
                        [disabled]="busy()"
                        (click)="lookUp(item, { relationshipId: line.id })"
                      >
                        {{ i18n.t('catenaDeclare.thisOne') }}
                      </button>
                    </p>
                  } @empty {
                    <p>
                      {{ i18n.t('catenaDeclare.notFound') }}
                      <button
                        type="button"
                        class="btn"
                        [disabled]="busy()"
                        (click)="lookUp(item, { absent: true })"
                      >
                        {{ i18n.t('catenaDeclare.absent') }}
                      </button>
                    </p>
                  }
                }
              }
            }
          </li>
        }
      </ul>
    }
    @if (canDeclare() && candidates().length > 0) {
      @if (!contractor()) {
        <p class="small">{{ i18n.t('catenaDeclare.notContractor') }}</p>
      } @else {
        <p class="small">
          <strong>{{ i18n.t('catenaDeclare.title') }}</strong>
        </p>
        <ul class="small" data-catena="declare">
          @for (item of candidates(); track item.party.id) {
            <li>
              {{ item.party.name }}
              @if (item.parents.length === 0) {
                · {{ i18n.t('catenaDeclare.hirerFirst') }}
              } @else if (draft()?.party?.id !== item.party.id) {
                <br />
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('catenaDeclare.startFor', { name: item.party.name })"
                  (click)="start(item)"
                >
                  {{ i18n.t('catenaDeclare.start') }}
                </button>
              }
            </li>
          }
        </ul>
      }
    }
    @if (draft(); as open) {
      @if (confirming()) {
        <div class="notice small" data-catena="confirm">
          <p>
            {{
              i18n.t('catenaDeclare.confirm', {
                name: open.party.name,
                number: number(open.party),
                hirer: hirerOf(open.party),
                reference: open.reference,
              })
            }}
          </p>
          <p>{{ periodOf(startsOn(), endsOn()) }}</p>
          <p>{{ labels(codes()?.activities, activities()) }}</p>
          @if (risks().length > 0) {
            <p>{{ i18n.t('catenaDeclare.risks') }}: {{ labels(codes()?.risks, risks()) }}</p>
          }
          <p>{{ i18n.t('catenaDeclare.noUndo') }}</p>
          <div class="row-actions">
            <button type="button" class="btn" [disabled]="busy()" (click)="declare()">
              {{ i18n.t('catenaDeclare.yes') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="confirming.set(false)">
              {{ i18n.t('catenaDeclare.change') }}
            </button>
          </div>
        </div>
      } @else {
        <form
          (submit)="check($event)"
          [attr.aria-label]="i18n.t('catenaDeclare.startFor', { name: open.party.name })"
        >
          @if (open.parents.length > 1) {
            <label>
              <span class="small">{{
                i18n.t('catenaDeclare.under', { hirer: hirerOf(open.party) })
              }}</span>
              <select name="parent" (change)="parentId.set(value($event))">
                @for (line of open.parents; track line.id) {
                  <option [value]="line.id" [selected]="line.id === parentId()">
                    {{ line.contractReference }} · {{ period(line) }}
                  </option>
                }
              </select>
            </label>
          }
          <label>
            <span class="small">{{ i18n.t('catenaDeclare.startsOn') }}</span>
            <input
              type="date"
              name="startsOn"
              [value]="startsOn()"
              (input)="startsOn.set(value($event))"
            />
          </label>
          <label>
            <span class="small">{{ i18n.t('catenaDeclare.endsOn') }}</span>
            <input
              type="date"
              name="endsOn"
              [value]="endsOn()"
              (input)="endsOn.set(value($event))"
            />
          </label>
          @if (codes(); as lists) {
            <fieldset>
              <legend class="small">{{ i18n.t('catenaDeclare.activities') }}</legend>
              @for (item of lists.activities; track item.code) {
                <label class="check small">
                  <input
                    type="checkbox"
                    [checked]="activities().includes(item.code)"
                    (change)="activities.set(toggled(activities(), item.code))"
                  />
                  {{ label(item) }}
                </label>
              }
            </fieldset>
            <fieldset>
              <legend class="small">{{ i18n.t('catenaDeclare.risks') }}</legend>
              @for (item of lists.risks; track item.code) {
                <label class="check small">
                  <input
                    type="checkbox"
                    [checked]="risks().includes(item.code)"
                    (change)="risks.set(toggled(risks(), item.code))"
                  />
                  {{ label(item) }}
                </label>
              }
            </fieldset>
          }
          <div class="row-actions">
            <button type="submit" class="btn" [disabled]="busy() || codes() === null">
              {{ i18n.t('catenaDeclare.check') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="close()">
              {{ i18n.t('chain.cancel') }}
            </button>
          </div>
        </form>
      }
    }
    @if (error(); as text) {
      <p class="notice notice-error small" role="alert">{{ text }}</p>
    }
  `,
})
export class CatenaDeclare {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  readonly parties = input.required<readonly ChainParty[]>();
  /** The declaration being compared, or null. */
  readonly chain = input.required<CatenaChain | null>();
  /** The companies of the chain that this declaration does not have. */
  readonly missing = input.required<readonly ChainParty[]>();
  /** Catena or the chain changed, so both are read again. */
  readonly changed = output();

  private readonly state = signal<CatenaSubmissions | null>(null);
  protected readonly canDeclare = computed(() => this.state()?.canDeclare ?? false);
  protected readonly submissions = computed(() => this.state()?.submissions ?? []);
  protected readonly codes = signal<CatenaCodes | null>(null);
  protected readonly draft = signal<Draft | null>(null);
  protected readonly confirming = signal(false);
  protected readonly found = signal<{
    readonly id: string;
    readonly lines: readonly CatenaRelationship[];
  } | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly parentId = signal('');
  protected readonly startsOn = signal('');
  protected readonly endsOn = signal('');
  protected readonly activities = signal<readonly string[]>([]);
  protected readonly risks = signal<readonly string[]>([]);
  /** Kept until an answer came, so that a repeat after a lost connection is the same request. */
  private pending: { readonly id: string; readonly body: string } | null = null;

  /** The contracts of this declaration that our own company declared. */
  private readonly ownContracts = computed(() => {
    const own = this.parties().find((party) => party.ownCompany)?.companyNumber ?? null;
    return new Set(
      (this.chain()?.contracts.items ?? [])
        .filter((item) => own !== null && item.contractor?.companyNumber === own)
        .map((item) => item.reference),
    );
  });
  protected readonly contractor = computed(() => this.ownContracts().size > 0);

  /** Each missing subcontractor that is not on its way, with the lines of who hired it. */
  protected readonly candidates = computed<readonly Draft[]>(() => {
    const chain = this.chain();
    if (chain === null) return [];
    const open = new Set(
      this.submissions()
        .filter((item) => item.state === 'unconfirmed' || item.state === 'declared')
        .map((item) => item.partyId),
    );
    return this.missing()
      .filter((party) => party.role === 'subcontractor' && !open.has(party.id))
      .map((party) => {
        const hirer = this.hirer(party)?.companyNumber ?? null;
        return {
          party,
          reference: chain.declaration.reference,
          parents: chain.relationships.items.filter(
            (line) =>
              hirer !== null &&
              line.company?.companyNumber === hirer &&
              line.contractReference !== null &&
              this.ownContracts().has(line.contractReference),
          ),
        };
      });
  });

  constructor() {
    effect(() => {
      void this.load(this.projectId());
    });
  }

  private async load(projectId: string): Promise<void> {
    try {
      const state = await this.api.get<CatenaSubmissions>(
        `/projects/${projectId}/catena-submissions`,
      );
      if (this.projectId() === projectId) this.state.set(state);
    } catch {
      if (this.projectId() === projectId) this.error.set(this.i18n.t('catenaDeclare.error.unread'));
    }
  }

  private hirer(party: ChainParty): ChainParty | undefined {
    return this.parties().find((item) => item.id === party.parentId);
  }

  protected hirerOf(party: ChainParty): string {
    return this.hirer(party)?.name ?? '';
  }

  protected nameOf(partyId: string): string {
    return this.parties().find((item) => item.id === partyId)?.name ?? '';
  }

  protected number(party: ChainParty): string {
    return party.companyNumber === null ? '' : formatCompanyNumber(party.companyNumber);
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected toggled(chosen: readonly string[], code: string): readonly string[] {
    return chosen.includes(code) ? chosen.filter((item) => item !== code) : [...chosen, code];
  }

  /** RSZ's own word in the reader's language, or its code. */
  protected label(item: CatenaCode): string {
    return item.labels[this.i18n.language()] ?? item.code;
  }

  protected labels(list: readonly CatenaCode[] | undefined, chosen: readonly string[]): string {
    return (list ?? [])
      .filter((item) => chosen.includes(item.code))
      .map((item) => this.label(item))
      .join(', ');
  }

  protected periodOf(startsOn: string | null, endsOn: string | null): string {
    const day = (value: string | null): string | null =>
      value === null || value === '' ? null : this.i18n.formatLocalDate(value);
    const [from, to] = [day(startsOn), day(endsOn)];
    return to === null
      ? this.i18n.t('catena.from', { day: from ?? '?' })
      : this.i18n.t('catenaDeclare.period', { from: from ?? '?', to });
  }

  protected period(line: CatenaRelationship): string {
    return this.periodOf(line.startsOn, line.endsOn);
  }

  protected stateText(item: CatenaSubmission): string {
    if (item.state === 'refused')
      return item.failure === 'no-token'
        ? this.i18n.t('catenaDeclare.state.noToken')
        : this.i18n.t('catenaDeclare.state.refused', { code: item.failure ?? '' });
    return this.i18n.t(`catenaDeclare.state.${item.state}`, {
      reference: item.contractReference,
    });
  }

  protected async start(item: Draft): Promise<void> {
    this.close();
    this.error.set(null);
    this.parentId.set(item.parents[0]?.id ?? '');
    this.startsOn.set(item.party.startsOn ?? '');
    this.endsOn.set(item.party.endsOn ?? '');
    this.activities.set([]);
    this.risks.set([]);
    this.draft.set(item);
    if (this.codes() !== null) return;
    await this.run(async () => {
      const reading = await this.api.get<CatenaCodesReading>('/catena-codes');
      if (reading.outcome === 'codes') this.codes.set(reading.codes);
      else this.fail(reading.failure);
    });
  }

  protected close(): void {
    this.draft.set(null);
    this.confirming.set(false);
  }

  protected check(event: Event): void {
    event.preventDefault();
    const problem: MessageKey | null =
      this.startsOn() === ''
        ? 'catenaDeclare.error.start'
        : this.endsOn() !== '' && this.endsOn() < this.startsOn()
          ? 'catenaDeclare.error.order'
          : this.activities().length === 0
            ? 'catenaDeclare.error.activity'
            : null;
    this.error.set(problem === null ? null : this.i18n.t(problem));
    this.confirming.set(problem === null);
  }

  protected async declare(): Promise<void> {
    const draft = this.draft();
    if (draft === null) return;
    const facts = {
      partyId: draft.party.id,
      reference: draft.reference,
      parentId: this.parentId(),
      startsOn: this.startsOn(),
      endsOn: this.endsOn() === '' ? null : this.endsOn(),
      activities: this.activities(),
      risks: this.risks(),
    };
    const body = JSON.stringify(facts);
    if (this.pending?.body !== body) this.pending = { id: crypto.randomUUID(), body };
    const { id } = this.pending;
    await this.run(async () => {
      const answer = await this.api.send<CatenaOutcome>(
        'POST',
        `/projects/${this.projectId()}/catena-submissions`,
        { id, ...facts },
      );
      this.pending = null;
      await this.take(answer);
      if (answer.outcome === 'recorded') this.close();
    });
  }

  protected async lookUp(
    item: CatenaSubmission,
    body: { readonly relationshipId?: string; readonly absent?: true },
  ): Promise<void> {
    await this.run(async () => {
      const answer = await this.api.send<CatenaOutcome>(
        'POST',
        `/catena-submissions/${item.id}/look-up`,
        body,
      );
      if (answer.outcome === 'found') this.found.set({ id: item.id, lines: answer.found });
      else await this.take(answer);
    });
  }

  private async take(answer: CatenaOutcome): Promise<void> {
    if (answer.outcome === 'failed') this.fail(answer.failure);
    if (answer.outcome !== 'recorded') return;
    this.found.set(null);
    await this.load(this.projectId());
    if (answer.submission.state === 'declared') this.changed.emit();
  }

  /** Reading Catena failed, so nothing was sent. */
  private fail(failure: CatenaFailure): void {
    this.error.set(
      failure.kind === 'refused'
        ? this.i18n.t('catenaDeclare.error.refused', { code: failure.code })
        : this.i18n.t('catenaDeclare.error.unavailable'),
    );
  }

  private async run(action: () => Promise<void>): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      const { reason, field } = error instanceof ApiError ? error : { reason: null, field: null };
      const key = REFUSALS[`${field ?? ''} ${reason ?? ''}`.trim()];
      this.error.set(
        this.i18n.t(
          key ?? (error instanceof ApiError ? error.messageKey() : ('error.generic' as const)),
        ),
      );
    } finally {
      this.busy.set(false);
    }
  }
}
