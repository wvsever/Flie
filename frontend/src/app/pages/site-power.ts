import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import type { MessageKey } from '../i18n/messages';
import { FormField } from '../shared/form-field';
import { SiteLogHead } from './site-log-head';
import { SiteLogPage } from './site-log-page';
import { SitePowerClaim } from './site-power-claim';
import type { PowerCard, PowerPage } from './site-power-models';
import {
  claimPaidBy,
  claimWithoutDay,
  mayClaim,
  nextPowerCheck,
  POWER_KINDS,
  powerDelay,
  SUPPLIES,
} from './site-power-rules';

const CARD = {
  supply: 'electricity',
  kind: '',
  reference: '',
  askedOn: '',
  promisedOn: '',
  connectedOn: '',
  claimedOn: '',
  checkedOn: '',
  report: '',
  endAskedOn: '',
  endedOn: '',
};
type Draft = typeof CARD;
const DAYS = [
  'askedOn',
  'promisedOn',
  'connectedOn',
  'checkedOn',
  'claimedOn',
  'endAskedOn',
  'endedOn',
] as const satisfies readonly (keyof Draft)[];
/** What a water card does not hold: no rule about such a connection was read. */
const ELECTRICITY_ONLY: ReadonlySet<string> = new Set([
  'kind',
  'checkedOn',
  'claimedOn',
  'report',
] satisfies (keyof Draft)[]);

/**
 * The temporary electricity and water connections of a site (BC112, ADR 0247): the office's cards with their days,
 * in Flanders how late the operator was, until when a claim can be made and its letter, and the next yearly
 * check. Supervisors read it. Flie asks no operator, sends no claim and holds no work.
 */
@Component({
  selector: 'flie-site-power',
  imports: [FormField, SiteLogHead, SitePowerClaim],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-site-log-head
        heading="power.title"
        hint="power.hint"
        [siteId]="id()"
        [page]="data()"
        [run]="run"
        [offline]="offline()"
        [refused]="refused()"
        [admin]="admin()"
      />
      @if (data(); as page) {
        @if (page.enabled) {
          <p class="muted small">{{ i18n.t('power.customerSocket') }}</p>
          @for (card of page.cards; track card.id; let n = $index) {
            <section class="card" [attr.aria-labelledby]="'power-' + card.id" data-power>
              <h2 [id]="'power-' + card.id">{{ name(card, n) }}</h2>
              <p>{{ facts(card) }}</p>
              @for (note of notes(card); track note) {
                <p class="notice small" role="note" data-note>{{ note }}</p>
              }
              <p data-check>{{ checkText(card) }}</p>
              @if (admin()) {
                @if (claimable(card)) {
                  <flie-site-power-claim
                    [card]="card"
                    [name]="name(card, n)"
                    [site]="page.address"
                    [today]="today()"
                  />
                }
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('siteCondition.change') + ': ' + name(card, n)"
                    (click)="edit(card)"
                  >
                    {{ i18n.t('siteCondition.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('photos.remove') + ': ' + name(card, n)"
                    (click)="removeAt('/power-cards/' + card.id)"
                  >
                    {{ i18n.t('photos.remove') }}
                  </button>
                </div>
              }
            </section>
          } @empty {
            <p class="muted">{{ i18n.t('power.none') }}</p>
          }
          @if (admin()) {
            <section class="card" aria-labelledby="power-form">
              <h2 id="power-form">
                {{ i18n.t(editing() === null ? 'power.add' : 'power.change') }}
              </h2>
              <form class="form" (submit)="save($event)">
                <flie-form-field
                  name="supply"
                  kind="select"
                  [label]="i18n.t('power.supply')"
                  [options]="supplies()"
                  [value]="draft().supply"
                  (valueChange)="set('supply', $event)"
                />
                @if (!water()) {
                  <flie-form-field
                    name="kind"
                    kind="select"
                    [label]="i18n.t('power.kind')"
                    [options]="options(kinds, 'power.kind', 'records.unknown')"
                    [value]="draft().kind"
                    (valueChange)="set('kind', $event)"
                  />
                }
                <flie-form-field
                  name="reference"
                  [label]="i18n.t('power.reference')"
                  [hint]="water() ? '' : i18n.t('power.referenceHint')"
                  [max]="80"
                  [value]="draft().reference"
                  (valueChange)="set('reference', $event)"
                />
                @for (field of days(); track field) {
                  <flie-form-field
                    [name]="field"
                    kind="date"
                    [label]="i18n.t(dayKey(field))"
                    [hint]="field === 'promisedOn' ? i18n.t('power.promisedHint') : ''"
                    [max]="field === 'promisedOn' ? null : today()"
                    [value]="draft()[field]"
                    (valueChange)="set(field, $event)"
                  />
                }
                @if (!water()) {
                  <flie-form-field
                    name="report"
                    [label]="i18n.t('power.report')"
                    [max]="120"
                    [value]="draft().report"
                    (valueChange)="set('report', $event)"
                  />
                }
                <p>
                  <button type="submit" class="btn btn-primary" [disabled]="run.busy()">
                    {{ i18n.t('common.save') }}
                  </button>
                  @if (editing() !== null) {
                    <button type="button" class="btn btn-secondary" (click)="reset()">
                      {{ i18n.t('common.cancel') }}
                    </button>
                  }
                </p>
              </form>
            </section>
          }
          <p class="muted small">{{ i18n.t('power.law') }}</p>
          @if (page.region !== 'flanders') {
            <p class="muted small" data-region>
              {{ i18n.t(page.region === null ? 'power.regionUnknown' : 'power.otherRegion') }}
            </p>
          }
        }
      }
    </div>
  `,
})
export default class SitePower extends SiteLogPage<PowerPage> {
  protected readonly part = 'power';
  protected readonly paths = [];
  protected readonly kinds = POWER_KINDS;
  protected readonly draft = signal<Draft>(CARD);
  protected readonly water = computed(() => this.draft().supply === 'water');
  protected readonly days = computed(() =>
    DAYS.filter((field) => !this.water() || !ELECTRICITY_ONLY.has(field)),
  );
  protected readonly supplies = computed(() =>
    SUPPLIES.map((value) => ({ value, label: this.i18n.t(`power.supply.${value}`) })),
  );
  protected readonly editing = signal<PowerCard | null>(null);

  protected dayKey(field: (typeof DAYS)[number]): MessageKey {
    return `power.${field}`;
  }
  private day(value: string): string {
    return this.i18n.formatLocalDate(value);
  }

  protected name(card: PowerCard, index: number): string {
    const name = card.reference ?? this.i18n.t('power.numbered', { number: index + 1 });
    return card.supply === 'water' ? `${this.i18n.t('power.supply.water')}: ${name}` : name;
  }
  protected facts(card: PowerCard): string {
    return [
      ...(card.kind === null ? [] : [this.i18n.t(`power.kind.${card.kind}`)]),
      ...DAYS.flatMap((field) => {
        const value = card[field];
        return value === null || field === 'checkedOn'
          ? []
          : [`${this.i18n.t(this.dayKey(field))}: ${this.day(value)}`];
      }),
    ].join(' · ');
  }
  protected claimable(card: PowerCard): boolean {
    return card.supply !== 'water' && mayClaim(card, this.data()?.region ?? null, this.today());
  }
  protected notes(card: PowerCard): string[] {
    if (card.supply === 'water') return [];
    const paidBy = claimPaidBy(card, this.data()?.region ?? null);
    if (paidBy !== null)
      return card.endedOn !== null
        ? []
        : [
            this.i18n.t(paidBy < this.today() ? 'power.answerPast' : 'power.answerBy', {
              day: this.day(paidBy),
            }),
          ];
    const claim = claimWithoutDay(card, this.data()?.region ?? null);
    if (claim !== null && claim >= this.today())
      return [this.i18n.t('power.noAgreedDay', { day: this.day(claim) })];
    const delay = powerDelay(card, this.data()?.region ?? null, this.today());
    if (delay === null) return [];
    const { days, claimBy, perDay } = delay;
    return [
      claimBy === null
        ? this.i18n.t('power.stillLate', { days })
        : this.i18n.t(claimBy < this.today() ? 'power.lateOver' : 'power.late', {
            days,
            day: this.day(claimBy),
          }),
      perDay === null
        ? this.i18n.t('power.kindMissing')
        : this.i18n.t('power.perDay', { amount: perDay }),
    ];
  }
  protected checkText(card: PowerCard): string {
    if (card.endedOn !== null) return this.i18n.t('power.ended', { day: this.day(card.endedOn) });
    if (card.supply === 'water')
      return this.i18n.t(card.connectedOn === null ? 'power.waterAsked' : 'power.waterRuns');
    if (card.checkedOn === null) return this.i18n.t('power.noCheck');
    const next = nextPowerCheck(card.checkedOn);
    return [
      this.i18n.t(next < this.today() ? 'power.checkPast' : 'power.checkNext', {
        day: this.day(card.checkedOn),
        next: this.day(next),
      }),
      ...(card.report === null ? [] : [card.report]),
    ].join(' · ');
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }
  protected edit(card: PowerCard): void {
    this.editing.set(card);
    this.draft.set({
      supply: card.supply,
      kind: card.kind ?? '',
      reference: card.reference ?? '',
      askedOn: card.askedOn ?? '',
      promisedOn: card.promisedOn ?? '',
      connectedOn: card.connectedOn ?? '',
      claimedOn: card.claimedOn ?? '',
      checkedOn: card.checkedOn ?? '',
      report: card.report ?? '',
      endAskedOn: card.endAskedOn ?? '',
      endedOn: card.endedOn ?? '',
    });
    document.getElementById('power-form')?.scrollIntoView();
  }
  protected reset(): void {
    this.editing.set(null);
    this.draft.set(CARD);
  }
  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    const editing = this.editing();
    const body = Object.fromEntries(
      Object.entries(this.draft()).map(([field, value]) => [
        field,
        this.water() && ELECTRICITY_ONLY.has(field) ? null : value.trim() || null,
      ]),
    );
    const done = await this.run.do(
      () =>
        editing === null
          ? this.api.send('POST', `/worksites/${this.id()}/power-cards`, {
              id: crypto.randomUUID(),
              ...body,
            })
          : this.api.send('PUT', `/power-cards/${editing.id}`, {
              ...body,
              version: editing.version,
            }),
      'records.saved',
    );
    if (done) this.reset();
  }
}
