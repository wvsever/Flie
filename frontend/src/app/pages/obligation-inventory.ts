import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import {
  COVERAGES,
  INVENTORY,
  INVENTORY_VERSION,
  REGIONS,
  type Actor,
  type Coverage,
  type InventoryRegion,
  type Obligation,
  type Text,
} from './obligation-inventory-data';
import { coverageCounts, filterInventory } from './obligation-inventory-rules';

/**
 * The obligation inventory and coverage matrix (BC32, ADR 0072): every obligation the project has
 * recorded for a Belgian construction company, and what Flie does about it. It ships with the
 * release and reads nothing about the company, so it makes no request, stores nothing and never
 * says whether an obligation applies or was met. Administrators only, by its route.
 */
@Component({
  selector: 'flie-obligation-inventory',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .rows {
      display: grid;
      gap: 0.5rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    summary {
      min-height: 48px;
      padding: 0.5rem 0;
      cursor: pointer;
    }

    summary .badge {
      margin-left: 0.25rem;
    }

    .badge[data-coverage='advice'],
    .badge[data-coverage='simulation'],
    .badge[data-coverage='qualified'] {
      background: var(--accent-soft);
      color: var(--ok);
    }

    dl {
      display: grid;
      gap: 0.5rem;
      margin: 0.5rem 0;
    }

    dt {
      font-weight: 600;
    }

    dd {
      margin: 0;
      overflow-wrap: anywhere;
    }

    @media (min-width: 40rem) {
      dl > div {
        display: grid;
        grid-template-columns: 14rem 1fr;
        gap: 0.75rem;
      }
    }
  `,
  template: `
    <div class="page page-wide">
      <header class="page-header">
        <h1>{{ i18n.t('inventory.title') }}</h1>
        <p class="muted">{{ i18n.t('inventory.hint') }}</p>
      </header>
      <p class="notice" role="note">{{ i18n.t('inventory.never') }}</p>

      <form class="card form" aria-labelledby="filter-heading" (submit)="$event.preventDefault()">
        <h2 id="filter-heading">{{ i18n.t('inventory.filter') }}</h2>
        <div class="form-row">
          <div class="field grow">
            <label class="field-label" for="inventory-search">{{
              i18n.t('inventory.search')
            }}</label>
            <input
              id="inventory-search"
              type="search"
              autocomplete="off"
              [value]="search()"
              (input)="search.set($any($event.target).value)"
            />
          </div>
          <div class="field grow">
            <label class="field-label" for="inventory-coverage">{{
              i18n.t('inventory.coverage')
            }}</label>
            <select id="inventory-coverage" (change)="coverage.set($any($event.target).value)">
              <option value="">{{ i18n.t('inventory.all') }}</option>
              @for (option of coverages; track option.value) {
                <option [value]="option.value">
                  {{ i18n.t(coverageKey(option.value)) }} ({{ option.count }})
                </option>
              }
            </select>
          </div>
          <div class="field grow">
            <label class="field-label" for="inventory-region">{{
              i18n.t('inventory.region')
            }}</label>
            <select id="inventory-region" (change)="region.set($any($event.target).value)">
              <option value="">{{ i18n.t('inventory.allRegions') }}</option>
              @for (option of regions; track option) {
                <option [value]="option">{{ i18n.t(regionKey(option)) }}</option>
              }
            </select>
          </div>
        </div>
      </form>

      <p class="small muted" role="status">
        {{ i18n.t('inventory.count', { count: rows().length, total }) }}
      </p>
      @if (rows().length === 0) {
        <p>{{ i18n.t('inventory.none') }}</p>
      }
      <ul class="rows">
        @for (row of rows(); track row.id) {
          <li class="card" [attr.data-obligation]="row.id">
            <details>
              <summary>
                <strong>{{ say(row.title) }}</strong>
                <span class="badge" [attr.data-coverage]="row.coverage">{{
                  i18n.t(coverageKey(row.coverage))
                }}</span>
              </summary>
              <dl class="small">
                <div>
                  <dt>{{ i18n.t('inventory.instrument') }}</dt>
                  <dd data-fact="instrument">
                    @for (instrument of row.instruments; track instrument) {
                      <div>{{ instrument }}</div>
                    } @empty {
                      {{ i18n.t('inventory.unknown') }}
                    }
                  </dd>
                </div>
                <div>
                  <dt>{{ i18n.t('inventory.from') }}</dt>
                  <dd data-fact="from">{{ day(row.from) ?? i18n.t('inventory.unknown') }}</dd>
                </div>
                <div>
                  <dt>{{ i18n.t('inventory.until') }}</dt>
                  <dd data-fact="until">{{ day(row.until) ?? i18n.t('inventory.noEnd') }}</dd>
                </div>
                <div>
                  <dt>{{ i18n.t('inventory.region') }}</dt>
                  <dd>{{ i18n.t(regionKey(row.region)) }}</dd>
                </div>
                <div>
                  <dt>{{ i18n.t('inventory.actors') }}</dt>
                  <dd data-fact="actors">{{ actors(row) }}</dd>
                </div>
                <div>
                  <dt>{{ i18n.t('inventory.trigger') }}</dt>
                  <dd data-fact="trigger">{{ say(row.trigger) }}</dd>
                </div>
                <div>
                  <dt>{{ i18n.t('inventory.deadline') }}</dt>
                  <dd data-fact="deadline">{{ say(row.deadline) }}</dd>
                </div>
                <div>
                  <dt>{{ i18n.t('inventory.evidence') }}</dt>
                  <dd data-fact="evidence">{{ say(row.evidence) }}</dd>
                </div>
                <div>
                  <dt>{{ i18n.t('inventory.service') }}</dt>
                  <dd data-fact="service">
                    @if (row.service; as service) {
                      <a [href]="service.url" target="_blank" rel="noopener noreferrer">{{
                        service.name
                      }}</a>
                    } @else {
                      {{ i18n.t('inventory.unknown') }}
                    }
                  </dd>
                </div>
                @if (row.note; as note) {
                  <div>
                    <dt>{{ i18n.t('inventory.note') }}</dt>
                    <dd data-fact="note">{{ say(note) }}</dd>
                  </div>
                }
                @if (row.tickets.length > 0) {
                  <div>
                    <dt>{{ i18n.t('inventory.owner') }}</dt>
                    <dd data-fact="owner">{{ owner(row) }}</dd>
                  </div>
                }
              </dl>
            </details>
          </li>
        }
      </ul>

      <p class="small muted">
        {{ i18n.t('inventory.version', { number: version.number, date: day(version.date) ?? '' }) }}
      </p>
      <p class="small">
        <a routerLink="/obligations">{{ i18n.t('inventory.back') }}</a>
      </p>
    </div>
  `,
})
export class ObligationInventoryPage {
  protected readonly i18n = inject(I18n);
  protected readonly version = INVENTORY_VERSION;
  protected readonly regions = REGIONS;
  protected readonly total = INVENTORY.length;
  /** Only the coverages the list uses: an empty choice would promise a connection Flie lacks. */
  protected readonly coverages = COVERAGES.flatMap((value) => {
    const count = coverageCounts(INVENTORY).get(value);
    return count === undefined ? [] : [{ value, count }];
  });

  protected readonly search = signal('');
  protected readonly coverage = signal<Coverage | ''>('');
  protected readonly region = signal<InventoryRegion | ''>('');
  protected readonly rows = computed(() =>
    filterInventory(
      INVENTORY,
      { search: this.search(), coverage: this.coverage(), region: this.region() },
      this.i18n.language(),
    ),
  );

  /** A fact in the reader's language; unknown when the project has not recorded it. */
  protected say(text: Text | null): string {
    return text === null ? this.i18n.t('inventory.unknown') : text[this.i18n.language()];
  }

  protected coverageKey(coverage: Coverage): MessageKey {
    return `inventory.coverage.${coverage}`;
  }

  protected regionKey(region: InventoryRegion): MessageKey {
    return `inventory.region.${region}`;
  }

  protected actors(row: Obligation): string {
    if (row.actors.length === 0) return this.i18n.t('inventory.unknown');
    const key = (actor: Actor): MessageKey => `inventory.actor.${actor}`;
    return row.actors.map((actor) => this.i18n.t(key(actor))).join(', ');
  }

  protected owner(row: Obligation): string {
    return [...row.tickets, ...row.adrs.map((adr) => `ADR ${adr}`)].join(', ');
  }

  /** A calendar day, the same in every time zone. */
  protected day(value: string | null): string | null {
    if (value === null) return null;
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${value}T00:00:00Z`));
  }
}
