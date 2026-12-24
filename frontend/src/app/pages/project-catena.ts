import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type {
  CatenaChain,
  CatenaCompany,
  CatenaDeclaration,
  CatenaFailure,
  CatenaMode,
  CatenaPage,
  CatenaReading,
  ChainParty,
} from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { CatenaDeclare } from './catena-declare';
import { compareWithCatena, type CatenaLine, type Difference } from './catena-compare';
import { formatCompanyNumber } from './chain';

const DIFFERENCE: Readonly<Record<Difference, MessageKey>> = {
  starts: 'catena.differs.starts',
  ends: 'catena.differs.ends',
  amount: 'catena.differs.amount',
  'hired-by': 'catena.differs.hiredBy',
};

/**
 * Reads the company's declarations from RSZ's Catena when an administrator asks, and shows one
 * beside the chain typed in Flie (BC33, ADR 0043). Reading stores nothing and changes nothing at RSZ;
 * declaring a missing subcontractor is `CatenaDeclare`. The page shows it only where the
 * installation configured Catena.
 */
@Component({
  selector: 'flie-project-catena',
  imports: [CatenaDeclare],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      margin-top: 0.75rem;
    }
    ul {
      margin: 0.25rem 0 0.5rem;
      padding-left: 1.25rem;
    }
    li {
      margin-bottom: 0.375rem;
    }
  `,
  template: `
    <section [attr.aria-label]="i18n.t('catena.title')">
      <h4>{{ i18n.t('catena.title') }}</h4>
      <p class="small muted">{{ i18n.t('catena.hint') }}</p>
      @if (mode() !== 'production') {
        <p class="small">
          <span class="badge">{{
            i18n.t(mode() === 'mock' ? 'catena.mock' : 'catena.simulation')
          }}</span>
        </p>
      }
      <div class="row-actions">
        <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="read(null)">
          {{ i18n.t(busy() ? 'catena.busy' : 'catena.fetch') }}
        </button>
      </div>
      @if (error(); as error) {
        <p class="notice notice-error small" role="alert">{{ error }}</p>
      }
      @if (declarations(); as page) {
        @if (page.items.length === 0) {
          <p class="small">{{ i18n.t('catena.none') }}</p>
        } @else {
          <p class="small">{{ i18n.t('catena.choose') }}</p>
          <ul class="small">
            @for (item of page.items; track item.reference) {
              <li>
                <strong>{{ item.reference }}</strong>
                @if (item.place; as place) {
                  · {{ place }}
                }
                @if (item.startsOn; as day) {
                  · {{ i18n.t('catena.from', { day: i18n.formatLocalDate(day) }) }}
                }
                <br />
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('catena.compareWith', { reference: item.reference })"
                  (click)="read(item.reference)"
                >
                  {{ i18n.t('catena.compare') }}
                </button>
              </li>
            }
          </ul>
          @if (page.total !== null && page.total > page.items.length) {
            <p class="small muted">
              {{ i18n.t('catena.more', { shown: page.items.length, total: page.total }) }}
            </p>
          }
        }
      }
      @if (chain(); as chain) {
        @if (comparison(); as result) {
          <h5>{{ i18n.t('catena.compared', { reference: chain.declaration.reference }) }}</h5>
          <p class="small muted">
            {{ i18n.t('catena.notJudged') }}
            @if (chain.declaration.status; as status) {
              {{ i18n.t('catena.status', { status }) }}
            }
          </p>
          @if (partial()) {
            <p class="notice small">{{ i18n.t('catena.partial') }}</p>
          }
          @if (result.both.length > 0) {
            <p class="small">
              <strong>{{ i18n.t('catena.both') }}</strong>
            </p>
            <ul class="small" data-catena="both">
              @for (row of result.both; track row.party.id) {
                <li>
                  {{ row.party.name }}
                  @if (row.differences.length === 0) {
                    · {{ i18n.t('catena.same') }}
                  }
                  @for (difference of row.differences; track difference) {
                    <br />{{ differenceText(difference, row.party, row.line) }}
                  }
                  @if (row.party.declarationReference !== chain.declaration.reference) {
                    <br />
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-label]="i18n.t('catena.useFor', { name: row.party.name })"
                      (click)="
                        useReference.emit({
                          party: row.party,
                          reference: chain.declaration.reference,
                        })
                      "
                    >
                      {{ i18n.t('catena.use') }}
                    </button>
                  }
                </li>
              }
            </ul>
          }
          @if (result.onlyCatena.length > 0) {
            <p class="small">
              <strong>{{ i18n.t('catena.onlyCatena') }}</strong>
            </p>
            <ul class="small" data-catena="only-catena">
              @for (line of result.onlyCatena; track $index) {
                <li>{{ companyText(line.company) }}</li>
              }
            </ul>
          }
          @if (result.onlyFlie.length > 0) {
            <p class="small">
              <strong>{{ i18n.t('catena.onlyFlie') }}</strong>
            </p>
            <ul class="small" data-catena="only-flie">
              @for (party of result.onlyFlie; track party.id) {
                <li>{{ party.name }}</li>
              }
            </ul>
          }
          @if (result.withoutNumber.length > 0) {
            <p class="small">
              <strong>{{ i18n.t('catena.withoutNumber') }}</strong>
            </p>
            <ul class="small" data-catena="without-number">
              @for (party of result.withoutNumber; track party.id) {
                <li>{{ party.name }}</li>
              }
            </ul>
          }
        }
      }
      <flie-catena-declare
        [projectId]="projectId()"
        [parties]="parties()"
        [chain]="chain()"
        [missing]="comparison()?.onlyFlie ?? []"
        (changed)="declared()"
      />
    </section>
  `,
})
export class ProjectCatena {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  readonly mode = input.required<CatenaMode>();
  readonly parties = input.required<readonly ChainParty[]>();
  /** The administrator wants this reference on this company; they still confirm it with a day. */
  readonly useReference = output<{ readonly party: ChainParty; readonly reference: string }>();

  /** A subcontractor was declared, and the chain in Flie says so now. */
  readonly changed = output();

  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly declarations = signal<CatenaPage<CatenaDeclaration> | null>(null);
  protected readonly chain = signal<CatenaChain | null>(null);
  protected readonly comparison = computed(() => {
    const chain = this.chain();
    return chain === null ? null : compareWithCatena(this.parties(), chain);
  });
  /** Fewer lines were read than Catena holds: "only in Flie" may then be wrong. */
  protected readonly partial = computed(() => {
    const chain = this.chain();
    return (
      chain !== null &&
      [chain.contracts, chain.relationships].some(
        (page) => page.total === null || page.total > page.items.length,
      )
    );
  });

  protected async read(reference: string | null): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    this.chain.set(null);
    try {
      const answer = await this.api.send<CatenaReading>(
        'POST',
        `/projects/${this.projectId()}/catena`,
        { reference },
      );
      if (answer.outcome === 'failed') this.error.set(this.failureText(answer.failure));
      else if (answer.outcome === 'declarations') this.declarations.set(answer.declarations);
      else if (answer.chain === null)
        this.error.set(this.i18n.t('catena.notShown', { reference: answer.reference }));
      else this.chain.set(answer.chain);
    } catch (error: unknown) {
      this.error.set(
        this.i18n.t(
          error instanceof ApiError && error.reason === 'own-company-number'
            ? 'catena.ownNumber'
            : error instanceof ApiError
              ? error.messageKey()
              : 'error.generic',
        ),
      );
    } finally {
      this.busy.set(false);
    }
  }

  protected declared(): void {
    this.changed.emit();
    const reference = this.chain()?.declaration.reference;
    if (reference !== undefined) void this.read(reference);
  }

  private failureText(failure: CatenaFailure): string {
    if (failure.kind === 'refused') return this.i18n.t('catena.refused', { code: failure.code });
    if (failure.kind === 'unreadable') return this.i18n.t('catena.unreadable');
    return this.i18n.t(failure.note === 'no-token' ? 'catena.noToken' : 'catena.unavailable');
  }

  protected companyText(company: CatenaCompany | null): string {
    const number =
      company === null
        ? null
        : company.companyNumber === null
          ? company.foreignNumber
          : formatCompanyNumber(company.companyNumber);
    const parts = [company?.name ?? null, number].filter((part) => part !== null);
    return parts.length === 0 ? this.i18n.t('catena.unnamed') : parts.join(' · ');
  }

  protected differenceText(difference: Difference, party: ChainParty, line: CatenaLine): string {
    const day = (value: string | null): string =>
      value === null ? '' : this.i18n.formatLocalDate(value);
    const values = {
      starts: () => [day(party.startsOn), day(line.startsOn)],
      ends: () => [day(party.endsOn), day(line.endsOn)],
      amount: () => [this.money(party.contractValueExclVatCents), this.money(line.amountCents)],
      'hired-by': () => [
        this.parties().find((item) => item.id === party.parentId)?.name ?? '',
        line.hiredByNumber === null ? '' : formatCompanyNumber(line.hiredByNumber),
      ],
    } satisfies Record<Difference, () => string[]>;
    const [flie = '', catena = ''] = values[difference]();
    return this.i18n.t(DIFFERENCE[difference], { flie, catena });
  }

  private money(cents: number | null): string {
    return cents === null
      ? ''
      : new Intl.NumberFormat(this.i18n.locale(), { style: 'currency', currency: 'EUR' }).format(
          cents / 100,
        );
  }
}
