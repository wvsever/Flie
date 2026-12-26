import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Session } from '../session/session.service';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { PrintPaper } from '../shared/print-paper';
import {
  facilitiesPath,
  FACILITY_ITEMS,
  FACILITY_PROVIDERS,
  facilitySteps,
  SMALL_SITE,
  type FacilitiesPage,
  type FacilityAnswer,
  type FacilityCard,
  type FacilityItem,
} from './facility-rules';

type DraftItem = Readonly<Record<keyof FacilityAnswer, string>>;
interface Draft {
  readonly otherWorkers: string;
  readonly showerWork: string;
  readonly items: Readonly<Record<FacilityItem, DraftItem>>;
}

const everyItem = (one: (item: FacilityItem) => DraftItem): Draft['items'] =>
  Object.fromEntries(FACILITY_ITEMS.map((item) => [item, one(item)])) as Draft['items'];
const draftOf = (card: FacilityCard | null): Draft => ({
  otherWorkers: card?.otherWorkers == null ? '' : String(card.otherWorkers),
  showerWork: card?.showerWork ?? '',
  items: everyItem((item) => {
    const stored = card?.items[item];
    return { by: stored?.by ?? '', from: stored?.from ?? '', paper: stored?.paper ?? '' };
  }),
});

/**
 * Toilets, washing place, canteen and first aid on a site (BC80, ADR 0149). For administrators the
 * numbers the sector agreement asks for the people planned together, who provides what, and an
 * agreement with a subcontractor to print; the site's supervisors read who provides what. All of it
 * is advice; planning stays possible.
 */
@Component({
  selector: 'flie-site-facilities',
  imports: [FormField, PrintPaper, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .table-scroll {
      overflow-x: auto;
    }
    th,
    td {
      padding: 0.375rem 0.5rem;
      text-align: start;
      border-bottom: 1px solid var(--border);
    }
    fieldset {
      border: 0;
      border-top: 1px solid var(--border);
      margin: 0;
      padding: 0.75rem 0;
      min-width: 0;
    }
    legend {
      font-weight: 600;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('siteCondition.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('facilities.title') }}</h1>
        <p class="muted">{{ page()?.siteLabel }}</p>
        <p class="muted">
          {{ i18n.t(session.isAdmin() ? 'facilities.hint' : 'facilities.supervisorHint') }}
        </p>
      </header>
      <flie-run-message [run]="run" />
      @if (!session.isAdmin()) {
        @if (page(); as page) {
          <section class="card" aria-labelledby="facility-read">
            <h2 id="facility-read">{{ i18n.t('facilities.who') }}</h2>
            <ul class="rows">
              @for (item of items; track item) {
                <li class="row" [attr.data-provided]="item">
                  <div class="row-main">
                    <span class="row-title">{{ i18n.t(itemKey(item)) }}</span>
                    <span class="row-meta">{{ provided(page.card?.items?.[item]) }}</span>
                  </div>
                </li>
              }
            </ul>
          </section>
        }
      } @else if (page(); as page) {
        <section class="card" aria-labelledby="facility-numbers">
          <h2 id="facility-numbers">{{ i18n.t('facilities.numbers') }}</h2>
          @if (!sector()) {
            <p data-committee>{{ i18n.t('facilities.otherCommittee') }}</p>
          } @else if (steps().length === 0) {
            <p data-not-counted>{{ i18n.t('facilities.notCounted') }}</p>
          } @else {
            @if (page.committee === null) {
              <p class="small">{{ i18n.t('facilities.committeeUnknown') }}</p>
            }
            <div class="table-scroll" tabindex="0" role="region" aria-labelledby="facility-numbers">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{{ i18n.t('facilities.from') }}</th>
                    <th scope="col">{{ i18n.t('facilities.people') }}</th>
                    @for (item of counted; track item) {
                      @if (item !== 'showers' || showers() !== 'no') {
                        <th scope="col">{{ i18n.t(itemKey(item)) }}</th>
                      }
                    }
                    <th scope="col">{{ i18n.t('facilities.canteenArea') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (step of steps(); track step.from) {
                    <tr data-step>
                      <th scope="row">{{ i18n.formatLocalDate(step.from) }}</th>
                      <td>{{ step.people }}</td>
                      @for (item of counted; track item) {
                        @if (item !== 'showers' || showers() !== 'no') {
                          <td>{{ step.needs[item] }}</td>
                        }
                      }
                      <td>{{ area(step.needs.canteen) }} m²</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            <ul class="small">
              @if (page.card === null || page.card.otherWorkers === null) {
                <li>{{ i18n.t('facilities.othersMissing') }}</li>
              }
              @if (small()) {
                <li data-small>{{ i18n.t('facilities.small') }}</li>
              }
              <li>{{ i18n.t('facilities.urinals') }}</li>
              <li>{{ i18n.t('facilities.washbasins') }}</li>
              <li>{{ i18n.t('facilities.chemical') }}</li>
              @if (showers() !== 'no') {
                <li>
                  {{
                    i18n.t(
                      showers() === 'yes' ? 'facilities.showersFor' : 'facilities.showersUnknown'
                    )
                  }}
                </li>
              }
              <li>{{ i18n.t('facilities.moving') }}</li>
              <li>{{ i18n.t('facilities.changing') }}</li>
            </ul>
          }
          <p class="muted small">{{ i18n.t('facilities.law') }}</p>
        </section>

        <section class="card" aria-labelledby="facility-card">
          <h2 id="facility-card">{{ i18n.t('facilities.who') }}</h2>
          @if (page.card === null && page.previous !== null) {
            <p>
              <button type="button" class="btn btn-secondary" (click)="copy()">
                {{ i18n.t('facilities.copy', { site: page.previous.siteLabel }) }}
              </button>
            </p>
          }
          <form class="form" (submit)="save($event)">
            <flie-form-field
              name="others"
              kind="number"
              [label]="i18n.t('facilities.others')"
              [hint]="i18n.t('facilities.othersHint')"
              [min]="0"
              [max]="999"
              [value]="draft().otherWorkers"
              (valueChange)="set({ otherWorkers: $event })"
            />
            <flie-form-field
              name="shower-work"
              kind="select"
              [label]="i18n.t('facilities.showerWork')"
              [hint]="i18n.t('facilities.showerWorkHint')"
              [options]="answers()"
              [value]="draft().showerWork"
              (valueChange)="set({ showerWork: $event })"
            />
            @for (item of items; track item) {
              <fieldset [attr.data-item]="item">
                <legend>{{ i18n.t(itemKey(item)) }}</legend>
                <flie-form-field
                  [name]="item + '-by'"
                  kind="select"
                  [label]="i18n.t('facilities.by')"
                  [options]="providers()"
                  [value]="draft().items[item].by"
                  (valueChange)="setItem(item, { by: $event })"
                />
                @if (draft().items[item].by !== '') {
                  <flie-form-field
                    [name]="item + '-from'"
                    kind="date"
                    [label]="i18n.t('facilities.from')"
                    [value]="draft().items[item].from"
                    (valueChange)="setItem(item, { from: $event })"
                  />
                  <flie-form-field
                    [name]="item + '-paper'"
                    [label]="i18n.t('facilities.kept')"
                    [max]="120"
                    [value]="draft().items[item].paper"
                    (valueChange)="setItem(item, { paper: $event })"
                  />
                }
              </fieldset>
            }
            <p>
              <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                {{ i18n.t('common.save') }}
              </button>
              @if (page.card !== null) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="run.busy()"
                  (click)="remove()"
                >
                  {{ i18n.t('records.remove') }}
                </button>
              }
            </p>
          </form>
          <p class="small">{{ i18n.t('facilities.firstAidNote') }}</p>
        </section>

        <section class="card" aria-labelledby="facility-paper">
          <h2 id="facility-paper">{{ i18n.t('facilities.paper') }}</h2>
          <p class="muted small">{{ i18n.t('facilities.paperHint') }}</p>
          <flie-form-field
            name="subcontractor"
            [label]="i18n.t('facilities.subcontractor')"
            [max]="120"
            [value]="subcontractor()"
            (valueChange)="subcontractor.set($event)"
          />
          <flie-print-paper />
          <article class="paper-doc" [attr.aria-label]="i18n.t('facilities.paper')">
            <h3>{{ i18n.t('facilities.doc.title') }}</h3>
            <p>
              {{ i18n.t('facilities.doc.site', { site: page.siteLabel }) }}<br />
              {{ i18n.t('facilities.doc.main', { name: company.name() }) }}<br />
              {{ i18n.t('facilities.doc.sub', { name: subcontractor().trim() || dots }) }}
            </p>
            <ul>
              @for (item of items; track item) {
                <li>
                  {{ i18n.t(itemKey(item)) }}: {{ provider(item) }}
                  {{ i18n.t('facilities.doc.cleaning', { name: dots }) }}
                </li>
              }
            </ul>
            <p>{{ i18n.t('facilities.doc.terms') }}</p>
            <p class="paper-sign">{{ i18n.t('facilities.doc.signMain') }}</p>
            <p class="paper-sign">{{ i18n.t('facilities.doc.signSub') }}</p>
          </article>
        </section>
      }
    </div>
  `,
})
export default class SiteFacilities implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  protected readonly session = inject(Session);
  private readonly api = inject(Api);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly dots = '…………………………';
  protected readonly items = FACILITY_ITEMS;
  protected readonly counted = ['toilets', 'urinals', 'taps', 'showers'] as const;
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<FacilitiesPage | null>(null);
  protected readonly draft = signal<Draft>(draftOf(null));
  protected readonly subcontractor = signal('');

  /** Another committee's company sees only the 2001 decree, which gives no numbers. */
  protected readonly sector = computed(() => {
    const committee = this.page()?.committee ?? null;
    return committee === null || committee.startsWith('124');
  });
  protected readonly steps = computed(() => {
    const page = this.page();
    return page === null ? [] : facilitySteps(page.planned, page.card?.otherWorkers ?? 0);
  });
  protected readonly small = computed(() =>
    this.steps().some(({ people }) => people <= SMALL_SITE),
  );
  protected readonly showers = computed(() => this.page()?.card?.showerWork ?? null);
  protected readonly answers = computed((): FieldOption[] =>
    (
      [
        ['', 'records.unknown'],
        ['yes', 'siteCondition.yes'],
        ['no', 'siteCondition.no'],
      ] as const
    ).map(([value, key]) => ({ value, label: this.i18n.t(key) })),
  );
  protected readonly providers = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('facilities.by.nobody') },
    ...FACILITY_PROVIDERS.map((value) => ({
      value,
      label: this.i18n.t(`facilities.by.${value}`),
    })),
  ]);

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  protected itemKey(item: FacilityItem): MessageKey {
    return `facilities.item.${item}`;
  }
  protected area(value: number): string {
    return new Intl.NumberFormat(this.i18n.locale()).format(value);
  }
  protected provider(item: FacilityItem): string {
    const by = this.page()?.card?.items[item].by ?? null;
    return by === null ? this.dots : this.i18n.t(`facilities.by.${by}`);
  }

  /** Who provides it, from which day and where the agreement is, in one line. */
  protected provided(answer: FacilityAnswer | undefined): string {
    if (!answer?.by) return this.i18n.t('facilities.by.nobody');
    return [
      this.i18n.t(`facilities.by.${answer.by}`),
      answer.from === null
        ? null
        : `${this.i18n.t('facilities.from')} ${this.i18n.formatLocalDate(answer.from)}`,
      answer.paper === null ? null : `${this.i18n.t('facilities.kept')}: ${answer.paper}`,
    ]
      .filter(Boolean)
      .join(' · ');
  }

  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }
  protected setItem(item: FacilityItem, change: Partial<DraftItem>): void {
    this.draft.update((draft) => ({
      ...draft,
      items: { ...draft.items, [item]: { ...draft.items[item], ...change } },
    }));
  }
  /** Who provides what, as on the site saved last; the days and papers belong to that site. */
  protected copy(): void {
    const { by, showerWork } = {
      by: draftOf(this.page()?.previous ?? null).items,
      showerWork: this.page()?.previous?.showerWork ?? '',
    };
    this.set({
      showerWork,
      items: everyItem((item) => ({ by: by[item].by, from: '', paper: '' })),
    });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const { otherWorkers, showerWork, items } = this.draft();
    void this.run.do(
      () =>
        this.api.send('PUT', facilitiesPath(this.id()), {
          version: this.page()?.card?.version ?? 0,
          otherWorkers: otherWorkers === '' ? null : Number(otherWorkers),
          showerWork: showerWork || null,
          items: Object.fromEntries(
            FACILITY_ITEMS.map((item) => {
              const { by, from, paper } = items[item];
              return [
                item,
                by === ''
                  ? { by: null, from: null, paper: null }
                  : { by, from: from || null, paper: paper.trim() || null },
              ];
            }),
          ),
        }),
      'records.saved',
    );
  }

  protected remove(): void {
    if (!window.confirm(this.i18n.t('siteLog.confirmRemove'))) return;
    void this.run.do(() => this.api.send('DELETE', facilitiesPath(this.id())), 'records.removed');
  }

  private async load(): Promise<void> {
    const before = this.page();
    const page = await this.api.get<FacilitiesPage>(facilitiesPath(this.id()));
    this.page.set(page);
    // A refused save keeps what was typed, unless somebody else saved meanwhile.
    if (before === null || before.card?.version !== page.card?.version)
      this.draft.set(draftOf(page.card));
  }
}
