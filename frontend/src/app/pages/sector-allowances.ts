import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { SUPPLEMENTS, type Supplement, type SupplementGroup } from './sector-allowances-data';

interface Fact {
  readonly text: MessageKey;
  readonly agreement: string;
  readonly articles: string;
}
interface FactGroup {
  readonly title: MessageKey;
  readonly facts: readonly Fact[];
  /** What the office must know about these figures. */
  readonly note: MessageKey;
}

const GROUPS: readonly {
  readonly group: SupplementGroup;
  readonly title: MessageKey;
  readonly articles: string;
}[] = [
  { group: 'hours', title: 'allowances.hours', articles: '5-7' },
  { group: 'danger', title: 'allowances.danger', articles: '2' },
  { group: 'unhealthy', title: 'allowances.unhealthy', articles: '3, A' },
  { group: 'heavy', title: 'allowances.heavy', articles: '3, B' },
];

/** Agreement 123026 (12 June 2014), and the amounts of 1 October 2026 in the FOD WASO database. */
const FACTS: readonly FactGroup[] = [
  {
    title: 'allowances.meals',
    facts: [
      { text: 'allowances.meals.count', agreement: '199088', articles: '12' },
      { text: 'allowances.meals.employer', agreement: '199088, 200904', articles: '4-5; 3' },
      { text: 'allowances.meals.already', agreement: '199088, 200904', articles: '6-7, 10, 20; 3' },
      { text: 'allowances.meals.when', agreement: '199088', articles: '13' },
    ],
    note: 'allowances.meals.note',
  },
  {
    title: 'allowances.kit',
    facts: [
      { text: 'allowances.kit.tools', agreement: '123026', articles: '3, A' },
      { text: 'allowances.kit.toolsLess', agreement: '123026', articles: '3, A' },
      { text: 'allowances.kit.when', agreement: '123026', articles: '3, A' },
      { text: 'allowances.kit.provided', agreement: '123026', articles: '3, B' },
      { text: 'allowances.kit.clothing', agreement: '123026', articles: '2' },
      { text: 'allowances.kit.lodging', agreement: '123026', articles: '4-5' },
    ],
    note: 'allowances.kit.note',
  },
];

const plain = (text: string): string => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/**
 * What the construction agreements add to a worker's wage (BC35, ADR 0074): supplements for hours
 * and special work, meal vouchers, tools, clothing, and board and lodging. The page ships with the
 * release, asks nothing and stores nothing. It computes no pay and names no worker.
 */
@Component({
  selector: 'flie-sector-allowances',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .supplement {
      display: grid;
      grid-template-columns: minmax(4.5rem, auto) 1fr;
      gap: 0.25rem 0.75rem;
      margin: 0;
    }

    .supplement dt {
      font-weight: 600;
    }

    .supplement dd {
      margin: 0;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings/agreements">← {{ i18n.t('agreements.title') }}</a>
        </p>
        <h1>{{ i18n.t('allowances.title') }}</h1>
        <p class="muted">{{ i18n.t('allowances.intro') }}</p>
      </header>
      <p class="notice" role="note">{{ i18n.t('allowances.never') }}</p>
      <section class="card" aria-labelledby="supplements-heading">
        <h2 id="supplements-heading">{{ i18n.t('allowances.supplements') }}</h2>
        <p class="small muted">{{ i18n.t('allowances.supplements.source') }}</p>
        <ul>
          <li>{{ i18n.t('allowances.rule.time') }}</li>
          <li>{{ i18n.t('allowances.rule.combine') }}</li>
        </ul>
        <label class="field">
          <span>{{ i18n.t('allowances.search') }}</span>
          <input
            type="search"
            autocomplete="off"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
          />
        </label>
        <p class="small muted" role="status">
          @if (query().trim() !== '' && shown().length === 0) {
            {{ i18n.t('allowances.none') }}
          }
        </p>
        @for (group of shown(); track group.group) {
          <h3>{{ i18n.t(group.title) }}</h3>
          <p class="small muted">{{ article('123049', group.articles) }}</p>
          <dl class="supplement">
            @for (one of group.rows; track one.id) {
              <dt [attr.data-supplement]="one.id">{{ percent(one) }}</dt>
              <dd>{{ one.text[i18n.language()] }}</dd>
            }
          </dl>
        }
      </section>
      @for (group of facts; track group.title) {
        <section class="card" [attr.aria-label]="i18n.t(group.title)">
          <h2>{{ i18n.t(group.title) }}</h2>
          <ul>
            @for (fact of group.facts; track fact.text) {
              <li>
                {{ i18n.t(fact.text) }}
                <span class="small muted">{{ article(fact.agreement, fact.articles) }}</span>
              </li>
            }
          </ul>
          <p class="small muted">{{ i18n.t(group.note) }}</p>
        </section>
      }
    </div>
  `,
})
export class SectorAllowances {
  protected readonly i18n = inject(I18n);
  protected readonly facts = FACTS;
  protected readonly query = signal('');
  /** The supplements whose words hold every word typed, by group; empty groups are left out. */
  protected readonly shown = computed(() => {
    const words = plain(this.query()).split(/\s+/).filter(Boolean);
    const language = this.i18n.language();
    return GROUPS.map((group) => ({
      ...group,
      rows: SUPPLEMENTS.filter(
        (one) =>
          one.group === group.group &&
          words.every((word) => plain(one.text[language]).includes(word)),
      ),
    })).filter((group) => group.rows.length > 0);
  });

  /** "+10%", or "+25 / 50%" when the text names several cases. */
  protected percent(one: Supplement): string {
    const number = new Intl.NumberFormat(this.i18n.locale(), { maximumFractionDigits: 1 });
    return `+${one.percents.map((value) => number.format(value)).join(' / ')}%`;
  }

  protected article(agreement: string, articles: string): string {
    return this.i18n.t('allowances.article', { agreement, articles });
  }
}
