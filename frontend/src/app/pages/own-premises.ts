import { ChangeDetectionStrategy, Component, computed, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { VehicleView } from '../api/models';
import type { CompanyPaper } from './office-rules';
import { PremiseChecks } from './premise-checks';
import {
  atLimit,
  countLevel,
  COUNTS,
  dayMark,
  FIRE_KINDS,
  LIMITS,
  premiseDays,
  premiseFields,
  REGIONS,
  YARD_KINDS,
  type Count,
  type FireDrill,
  type Premise,
  type PremiseCheck,
} from './premise-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage, type Register } from './register-page';

/** Counts kept in watts are typed and shown in kilowatts. */
const IN_KILOWATTS: ReadonlySet<Count> = new Set(['compressorWatts', 'woodWatts']);

/** A count as the page shows it: where it stands and the first limit. */
interface CountLine {
  readonly name: Count;
  readonly label: string;
  readonly value: string;
  readonly asks: boolean;
  readonly says: string;
  readonly limit: string;
}

/**
 * The company's own yards, workshops and offices (BC100, ADR 0230), for administrators: what
 * stands there beside the Flemish limits, the paper it was notified with, and the days that come
 * back. Flie sends whoever passes a limit to the municipality or an environment adviser.
 */
@Component({
  selector: 'flie-own-premises',
  imports: [RouterLink, RegisterForm, PremiseChecks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('premises.title') }}</h1>
        <p class="muted">{{ i18n.t('premises.hint') }}</p>
        <p>
          <a routerLink="/office-year">{{ i18n.t('officeYear.title') }}</a> ·
          <a routerLink="/company-papers">{{ i18n.t('companyPapers.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled()) {
        <section class="card" aria-labelledby="premise-form">
          <h2 id="premise-form">
            {{ i18n.t(editing() === null ? 'premises.add' : 'premises.changing') }}
          </h2>
          <flie-register-form
            prefix="premise"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null"
            (saved)="savePremise($event)"
            (cancelled)="reset()"
          />
        </section>
        @for (one of shown(); track one.premise.id) {
          <section class="card" [attr.aria-labelledby]="'place-' + one.premise.id" data-premise>
            <h2 [id]="'place-' + one.premise.id">{{ one.premise.name }}</h2>
            <p class="muted">{{ one.details }}</p>
            <div class="row-actions">
              <a class="btn btn-secondary" [routerLink]="['/own-premises', one.premise.id, 'fire']">
                {{ i18n.t('fireFile.title') }}
              </a>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="i18n.t('office.changeOne', { name: one.premise.name })"
                (click)="edit(one.premise)"
              >
                {{ i18n.t('office.change') }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="i18n.t('office.removeOne', { name: one.premise.name })"
                (click)="remove(one.premise, one.premise.name)"
              >
                {{ i18n.t('office.remove') }}
              </button>
            </div>
            @if (one.fire) {
              <p class="notice" role="note" data-fire>{{ i18n.t('premises.fireDue') }}</p>
            }
            <h3>{{ i18n.t('premises.counts') }}</h3>
            @if (one.premise.region === 'flanders') {
              <ul class="rows">
                @for (count of one.counts; track count.name) {
                  <li class="row" [attr.data-count]="count.name">
                    <div class="row-main">
                      <span class="row-title">
                        {{ count.label }}: {{ count.value }}
                        @if (count.asks) {
                          <span class="badge" data-status="pending">{{
                            i18n.t('premises.ask')
                          }}</span>
                        }
                      </span>
                      <span class="row-meta">{{ count.says }}</span>
                      <span class="small muted">{{ count.limit }}</span>
                    </div>
                  </li>
                }
              </ul>
              @if (one.asks) {
                <p>{{ i18n.t('premises.askWho') }}</p>
                <p>{{ one.paper }}</p>
              }
              <p class="small muted">{{ i18n.t('premises.also') }}</p>
              <p class="small muted">{{ i18n.t('premises.source') }}</p>
              @if (counting() === one.premise.id) {
                <flie-register-form
                  prefix="counts"
                  [fields]="countFields"
                  [value]="countValue()"
                  [busy]="busy()"
                  [cancellable]="true"
                  (saved)="saveCounts(one.premise, $event)"
                  (cancelled)="counting.set(null)"
                />
              } @else {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('premises.countOne', { name: one.premise.name })"
                  (click)="counting.set(one.premise.id)"
                >
                  {{ i18n.t('premises.count') }}
                </button>
              }
              @if (vehicles() > 0) {
                <p class="small">{{ i18n.t('premises.vehicles', { count: vehicles() }) }}</p>
              }
            } @else {
              <p>{{ i18n.t('premises.noLimits') }}</p>
            }
            <h3>{{ i18n.t('premises.days') }}</h3>
            <flie-premise-checks
              [premise]="one.premise"
              [kinds]="kinds"
              [checks]="checks()"
              [today]="today()"
              [busy]="busy()"
              (saved)="saveCheck($event.check, $event.fields)"
              (removed)="remove($event.check, $event.name, '/premise-checks')"
            />
          </section>
        } @empty {
          <p>{{ i18n.t('premises.none') }}</p>
        }
      }
    </div>
  `,
})
export default class OwnPremises extends RegisterPage<Premise> {
  protected readonly path = '/own-premises';
  protected readonly kinds = YARD_KINDS;
  private readonly papers = signal<readonly CompanyPaper[]>([]);
  protected readonly checks = signal<readonly PremiseCheck[]>([]);
  private readonly drills = signal<readonly FireDrill[]>([]);
  /** Active vehicles in Flie, as a start for the count. */
  protected readonly vehicles = signal(0);
  /** The place whose counts are being typed; closes when the register was read again. */
  protected readonly counting = linkedSignal<readonly Premise[], string | null>({
    source: this.records,
    computation: () => null,
  });
  protected readonly countValue = computed((): FieldValues => ({
    ...premiseFields(this.records().find(({ id }) => id === this.counting()) ?? null),
  }));
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'name',
      label: 'premises.name',
      hint: 'premises.nameHint',
      type: 'text',
      max: 80,
      required: true,
    },
    {
      name: 'region',
      label: 'premises.region',
      type: 'select',
      required: true,
      options: REGIONS.map((region) => ({ value: region, label: this.region(region) })),
    },
    {
      name: 'paperId',
      label: 'premises.paper',
      hint: 'premises.paperHint',
      type: 'select',
      options: this.papers()
        .filter(({ id, closedOn }) => closedOn === null || id === this.editing()?.paperId)
        .map(({ id, name }) => ({ value: id, label: name })),
    },
    {
      name: 'closedOn',
      label: 'premises.closedOn',
      hint: 'premises.closedHint',
      type: 'date',
      max: this.today(),
    },
  ]);
  protected readonly countFields: readonly FormField[] = [
    {
      name: 'vehicleCount',
      label: 'premises.count.vehicleCount',
      hint: 'premises.countHint.vehicleCount',
      type: 'number',
      min: 0,
      max: 9_999,
    },
    {
      name: 'dieselKg',
      label: 'premises.count.dieselKg',
      hint: 'premises.countHint.dieselKg',
      type: 'number',
      min: 0,
      max: 999_999,
    },
    {
      name: 'dieselFlame',
      label: 'premises.flame',
      hint: 'premises.flameHint',
      type: 'select',
      options: [
        { value: 'yes', label: this.i18n.t('premises.flame.yes') },
        { value: 'no', label: this.i18n.t('premises.flame.no') },
      ],
    },
    {
      name: 'gasLitres',
      label: 'premises.count.gasLitres',
      hint: 'premises.countHint.gasLitres',
      type: 'number',
      min: 0,
      max: 999_999,
    },
    {
      name: 'smallPacks',
      label: 'premises.count.smallPacks',
      hint: 'premises.countHint.smallPacks',
      type: 'number',
      min: 0,
      max: 999_999,
    },
    {
      name: 'compressorWatts',
      label: 'premises.count.compressorWatts',
      hint: 'premises.countHint.compressorWatts',
      type: 'amount',
    },
    {
      name: 'woodWatts',
      label: 'premises.count.woodWatts',
      hint: 'premises.countHint.woodWatts',
      type: 'amount',
    },
  ];
  protected readonly shown = computed(() => {
    const today = this.today();
    const fireDays = premiseDays(this.records(), this.checks(), this.drills()).filter(
      ({ kind, day }) =>
        (kind === 'exercise' || (FIRE_KINDS as readonly string[]).includes(kind)) &&
        dayMark(day, today) !== null,
    );
    return this.records().map((premise) => {
      const counts = COUNTS.map((name) => this.count(premise, name));
      return {
        premise,
        counts,
        asks: counts.some(({ asks }) => asks),
        paper: this.paper(premise),
        fire: fireDays.some((one) => one.premise.id === premise.id),
        details: [
          this.region(premise.region),
          ...(premise.closedOn === null
            ? []
            : [this.i18n.t('premises.closed', { date: this.date(premise.closedOn) })]),
        ].join(' · '),
      };
    });
  });

  private count(premise: Premise, name: Count): CountLine {
    const level = countLevel(premise, name);
    const { article, steps } = LIMITS[name];
    return {
      name,
      label: this.i18n.t(`premises.count.${name}`),
      value: this.amount(name, premise[name]),
      asks: atLimit(level),
      says: this.i18n.t(
        level === 'unknown' && name === 'dieselKg'
          ? 'premises.unknownDiesel'
          : `premises.level.${level}`,
      ),
      limit:
        steps[0] === undefined
          ? this.i18n.t('premises.article', { article })
          : this.i18n.t('premises.limit', { limit: this.amount(name, steps[0].from), article }),
    };
  }
  private amount(name: Count, value: number | null): string {
    if (value === null) return this.i18n.t('premises.unknown');
    const number = new Intl.NumberFormat(this.i18n.locale()).format(
      IN_KILOWATTS.has(name) ? value / 1000 : value,
    );
    return name === 'vehicleCount' ? number : `${number} ${this.i18n.t(`premises.unit.${name}`)}`;
  }
  /** What the linked paper says about the notification. */
  private paper({ paperId }: Premise): string {
    const paper = this.papers().find(({ id }) => id === paperId);
    if (paper === undefined) return this.i18n.t('premises.noPaper');
    return this.i18n.t('premises.paperShown', {
      paper: [
        paper.name,
        ...(paper.startsOn === null ? [] : [this.date(paper.startsOn)]),
        ...(paper.reference === null ? [] : [paper.reference]),
      ].join(', '),
    });
  }
  private region(region: Premise['region']): string {
    return this.i18n.t(`premises.region.${region}`);
  }

  protected override async prepare(): Promise<void> {
    const { vehicles } = await this.api.get<{ vehicles: VehicleView[] }>('/vehicles');
    this.vehicles.set(vehicles.filter(({ state }) => state === 'active').length);
  }
  protected override async load(): Promise<void> {
    const [papers, checks, drills] = await Promise.all([
      this.api.get<Register<CompanyPaper>>('/company-papers'),
      this.api.get<Register<PremiseCheck>>('/premise-checks'),
      this.api.get<Register<FireDrill>>('/fire-drills'),
      super.load(),
    ]);
    this.papers.set(papers.records);
    this.checks.set(checks.records);
    this.drills.set(drills.records);
  }
  protected savePremise(fields: FieldValues): Promise<void> {
    return this.save({ ...premiseFields(this.editing()), ...fields });
  }
  protected saveCounts(premise: Premise, fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store(this.path, premise, { ...premiseFields(premise), ...fields });
      return 'office.saved';
    });
  }
  protected saveCheck(check: PremiseCheck | null, fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store('/premise-checks', check, fields);
      return 'office.saved';
    });
  }
}
