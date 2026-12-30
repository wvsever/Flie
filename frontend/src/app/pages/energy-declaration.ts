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
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import {
  declarant,
  declareBy,
  DECLARATION_DAYS,
  TRANSFER_DAYS,
  type DeclarationDay,
  type EnergyDeclarationPage,
} from './energy-declaration-rules';

const FIELDS = ['toSell', 'newBuilding', ...DECLARATION_DAYS, ...TRANSFER_DAYS] as const;
type Field = (typeof FIELDS)[number];
type Draft = Readonly<Record<Field, string>>;
const EMPTY = Object.fromEntries(FIELDS.map((field) => [field, ''])) as Draft;
const answer = (value: string): boolean | null => (value === '' ? null : value === 'yes');
const shown = (value: boolean | null): string => (value === null ? '' : value ? 'yes' : 'no');

/**
 * Who owes the Flemish energy performance declaration when the company builds to sell, or under the
 * Breyne Act, and by when (BC101, ADR 0217), for administrators. Advice from the days the office
 * types; Flie files nothing and blocks nothing.
 */
@Component({
  selector: 'flie-energy-declaration',
  imports: [FormField, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('handover.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('energyDeclaration.title') }}</h1>
        <p class="muted">{{ page()?.projectLabel }}</p>
        <p class="muted">{{ i18n.t('energyDeclaration.hint') }}</p>
      </header>
      <flie-run-message [run]="run" />
      @if (page(); as page) {
        @if (!page.inFlanders) {
          <p class="notice" role="note">{{ i18n.t('energyDeclaration.notFlanders') }}</p>
        }
        @if (page.inFlanders || page.declaration !== null) {
          <section class="card" aria-labelledby="energy-declaration-who">
            <h2 id="energy-declaration-who">{{ i18n.t('energyDeclaration.follows') }}</h2>
            <ul data-advice>
              @for (line of lines(); track line) {
                <li>{{ line }}</li>
              }
            </ul>
            <p class="muted small">{{ i18n.t('energyDeclaration.law') }}</p>
          </section>
          <section class="card" aria-labelledby="energy-declaration-days">
            <h2 id="energy-declaration-days">{{ i18n.t('energyDeclaration.days') }}</h2>
            <form class="form" (submit)="save($event)">
              @if (page.breyne) {
                <p class="notice small" role="note">{{ i18n.t('energyDeclaration.breyne') }}</p>
              } @else {
                <flie-form-field
                  name="toSell"
                  kind="select"
                  [label]="i18n.t('energyDeclaration.toSell')"
                  [hint]="i18n.t('energyDeclaration.toSellHint')"
                  [options]="answers()"
                  [value]="draft().toSell"
                  (valueChange)="set('toSell', $event)"
                />
              }
              <flie-form-field
                name="newBuilding"
                kind="select"
                [label]="i18n.t('energyDeclaration.newBuilding')"
                [options]="answers()"
                [value]="draft().newBuilding"
                (valueChange)="set('newBuilding', $event)"
              />
              @for (field of dayFields; track field) {
                <flie-form-field
                  [name]="field"
                  kind="date"
                  [label]="i18n.t(dayKey(field))"
                  [max]="today()"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <h3>{{ i18n.t('energyDeclaration.transfer') }}</h3>
              <p class="muted small">{{ i18n.t('energyDeclaration.transferHint') }}</p>
              @for (field of transferFields; track field) {
                <flie-form-field
                  [name]="field"
                  kind="date"
                  [label]="i18n.t(dayKey(field))"
                  [max]="today()"
                  [value]="draft()[field]"
                  (valueChange)="set(field, $event)"
                />
              }
              <p>
                <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                  {{ i18n.t('common.save') }}
                </button>
                @if (page.declaration !== null) {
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
          </section>
        }
      }
    </div>
  `,
})
export default class EnergyDeclarationForProject implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly dayFields = DECLARATION_DAYS;
  protected readonly transferFields = TRANSFER_DAYS;
  protected readonly run = new PageRun(this.i18n, () => this.load());
  protected readonly page = signal<EnergyDeclarationPage | null>(null);
  protected readonly draft = signal<Draft>(EMPTY);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly answers = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('records.unknown') },
    { value: 'yes', label: this.i18n.t('energyDeclaration.yes') },
    { value: 'no', label: this.i18n.t('energyDeclaration.no') },
  ]);

  /** What follows from what is stored, never from what is still being typed. */
  protected readonly lines = computed((): string[] => {
    const page = this.page();
    if (page === null) return [];
    const { declaration } = page;
    const who = declarant(page);
    const by = declareBy(declaration);
    const given = declaration?.declaredOn ?? null;
    const day = (date: string): string => this.i18n.formatLocalDate(date);
    const lines = [
      who.kind === 'new-owner'
        ? this.i18n.t('energyDeclaration.who.newOwner', { date: day(who.deedOn) })
        : this.i18n.t(`energyDeclaration.who.${who.kind}`),
    ];
    if (who.kind === 'company' && who.missing.length < TRANSFER_DAYS.length)
      lines.push(
        this.i18n.t('energyDeclaration.missing', {
          list: who.missing.map((field) => this.i18n.t(this.dayKey(field))).join('; '),
        }),
      );
    if ((declaration?.startDeclaredOn ?? null) === null)
      lines.push(this.i18n.t('energyDeclaration.startFirst'));
    if (given !== null)
      lines.push(
        this.i18n.t(
          by !== null && given > by.date
            ? 'energyDeclaration.filedLate'
            : 'energyDeclaration.filed',
          { date: day(given), by: by === null ? '' : day(by.date) },
        ),
      );
    else if (by === null) lines.push(this.i18n.t('energyDeclaration.noLastDay'));
    else
      lines.push(
        this.i18n.t(
          by.date < this.today()
            ? 'energyDeclaration.lastDayPast'
            : by.open
              ? 'energyDeclaration.lastDayOpen'
              : 'energyDeclaration.lastDay',
          { date: day(by.date) },
        ),
      );
    if (who.kind === 'company') lines.push(this.i18n.t('energyDeclaration.keep'));
    return lines;
  });

  ngOnInit(): void {
    void this.run.do(() => Promise.resolve());
  }

  protected dayKey(field: DeclarationDay): MessageKey {
    return `energyDeclaration.day.${field}`;
  }

  protected set(field: Field, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected save(event: Event): void {
    event.preventDefault();
    const page = this.page();
    if (page === null) return;
    const draft = this.draft();
    const days = [...DECLARATION_DAYS, ...TRANSFER_DAYS];
    void this.run.do(
      () =>
        this.api.send('PUT', `/projects/${this.id()}/energy-declaration`, {
          version: page.declaration?.version ?? 0,
          toSell: answer(draft.toSell),
          newBuilding: answer(draft.newBuilding),
          ...Object.fromEntries(days.map((field) => [field, draft[field] || null])),
        }),
      'records.saved',
    );
  }

  protected remove(): void {
    if (!window.confirm(this.i18n.t('energyDeclaration.confirmRemove'))) return;
    void this.run.do(
      () => this.api.send('DELETE', `/projects/${this.id()}/energy-declaration`),
      'records.removed',
    );
  }

  private async load(): Promise<void> {
    const page = await this.api.get<EnergyDeclarationPage>(
      `/projects/${this.id()}/energy-declaration`,
    );
    const before = this.page()?.declaration?.version;
    const stored = page.declaration;
    this.page.set(page);
    // A refused save keeps what was typed, unless somebody else saved meanwhile.
    if (before === stored?.version && this.draft() !== EMPTY) return;
    this.draft.set(
      stored === null
        ? EMPTY
        : ({
            ...Object.fromEntries(
              [...DECLARATION_DAYS, ...TRANSFER_DAYS].map((field) => [field, stored[field] ?? '']),
            ),
            toSell: shown(stored.toSell),
            newBuilding: shown(stored.newBuilding),
          } as Draft),
    );
  }
}
