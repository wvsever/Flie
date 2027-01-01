import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, type FieldOption } from '../shared/form-field';
import { quantityText } from '../shared/quotations';
import { localToday } from '../shared/today';
import {
  DEVICES,
  heatingLines,
  HEATING_REGIONS,
  mentionsHeating,
  readKilowatt,
  WORKS,
  type HeatingNote,
  type HeatingRegion,
  type HeatPumpModel,
} from './quotation-heating-rules';

/**
 * On a quotation with a line about heating or cooling (BC98, ADR 0219): which dated rules the
 * region and Europe have for the device, and what the customer should confirm in writing. The
 * answers stay on the screen; nothing is stored and the quotation can always be sent.
 */
@Component({
  selector: 'flie-quotation-heating',
  imports: [FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shown()) {
      <section class="card no-print" aria-labelledby="quote-heating">
        <h2 id="quote-heating">{{ i18n.t('quoteHeating.title') }}</h2>
        <p class="muted small">{{ i18n.t('quoteHeating.intro') }}</p>
        <div class="form">
          @if (models().length > 0) {
            <flie-form-field
              name="heatingModel"
              kind="select"
              [label]="i18n.t('heatModels.pick')"
              [options]="modelOptions()"
              [value]="model()"
              (valueChange)="choose($event)"
            />
          }
          <flie-form-field
            name="heatingDevice"
            kind="select"
            [label]="i18n.t('quoteHeating.device')"
            [options]="devices()"
            [value]="device()"
            (valueChange)="device.set($event)"
          />
          @if (boiler()) {
            <flie-form-field
              name="heatingRegion"
              kind="select"
              [label]="i18n.t('quoteHeating.region')"
              [options]="regions()"
              [value]="region()"
              (valueChange)="picked.set($event)"
            />
            <flie-form-field
              name="heatingWorks"
              kind="select"
              [label]="i18n.t('quoteHeating.works')"
              [options]="works()"
              [value]="work()"
              (valueChange)="work.set($event)"
            />
            @if (work() === 'new' || work() === 'major') {
              <flie-form-field
                name="heatingPermit"
                kind="date"
                [label]="i18n.t('quoteHeating.permit')"
                [value]="permit()"
                (valueChange)="permit.set($event)"
              />
            }
          } @else if (split()) {
            <flie-form-field
              name="heatingPower"
              mode="decimal"
              [label]="i18n.t('quoteHeating.power')"
              [value]="power()"
              (valueChange)="power.set($event)"
            />
            <flie-form-field
              name="heatingGwp"
              kind="number"
              [min]="0"
              [label]="i18n.t('quoteHeating.gwp')"
              [hint]="i18n.t('quoteHeating.gwpHint')"
              [value]="gwp()"
              (valueChange)="gwp.set($event)"
            />
          }
          @if (device() !== '') {
            <flie-form-field
              name="heatingPlaced"
              kind="date"
              [label]="i18n.t('quoteHeating.placed')"
              [value]="placed()"
              (valueChange)="placed.set($event)"
            />
          }
        </div>
        <ul data-heating aria-live="polite">
          @for (line of lines(); track line.note) {
            <li>
              @if (line.warn) {
                <strong>{{ i18n.t('quoteHeating.check') }}</strong>
              }
              {{
                i18n.t(noteKey(line.note), {
                  date: line.date === undefined ? '' : i18n.formatLocalDate(line.date),
                })
              }}
            </li>
          }
        </ul>
        <p class="small">
          <a routerLink="/quotations/heat-pumps">{{ i18n.t('heatModels.title') }}</a>
        </p>
        @if (device() !== '') {
          <p class="small">
            {{ i18n.t(boiler() ? 'quoteHeating.confirmBoiler' : 'quoteHeating.confirmPump') }}
          </p>
          <p class="small muted">
            {{ i18n.t(boiler() ? 'quoteHeating.sourceBoiler' : 'quoteHeating.sourcePump') }}
          </p>
        }
      </section>
    }
  `,
})
export class QuotationHeating {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly projectId = input.required<string>();
  readonly descriptions = input.required<readonly string[]>();

  protected readonly shown = computed(() => mentionsHeating(this.descriptions()));
  protected readonly models = signal<readonly HeatPumpModel[]>([]);
  protected readonly model = signal('');
  protected readonly device = signal('');
  protected readonly work = signal('');
  protected readonly permit = signal('');
  protected readonly placed = signal('');
  protected readonly power = signal('');
  protected readonly gwp = signal('');
  protected readonly picked = signal<string | null>(null);
  private readonly found = signal('');
  protected readonly region = computed(() => this.picked() ?? this.found());
  protected readonly boiler = computed(() => ['oil', 'gas'].includes(this.device()));
  protected readonly split = computed(() => ['air-water', 'air-air'].includes(this.device()));

  private readonly unknown = computed((): FieldOption => ({
    value: '',
    label: this.i18n.t('records.unknown'),
  }));
  protected readonly devices = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('quoteHeating.choose') },
    ...DEVICES.map((value) => ({ value, label: this.i18n.t(`quoteHeating.device.${value}`) })),
  ]);
  protected readonly modelOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('quoteHeating.choose') },
    ...this.models().map(({ id, name }) => ({ value: id, label: name })),
  ]);
  protected readonly regions = computed((): FieldOption[] => [
    this.unknown(),
    ...HEATING_REGIONS.map((value) => ({ value, label: this.i18n.t(`scope.region.${value}`) })),
  ]);
  protected readonly works = computed((): FieldOption[] => [
    this.unknown(),
    ...WORKS.map((value) => ({ value, label: this.i18n.t(`quoteHeating.works.${value}`) })),
  ]);

  protected readonly lines = computed(() =>
    heatingLines({
      device: DEVICES.find((one) => one === this.device()) ?? null,
      region: HEATING_REGIONS.find((one) => one === this.region()) ?? null,
      works: WORKS.find((one) => one === this.work()) ?? null,
      permitOn: this.permit() || null,
      placedOn: this.placed() || localToday(this.company.timeZone()),
      powerDeciKw: readKilowatt(this.power()),
      gwp: /^\d{1,5}$/.test(this.gwp()) ? Number(this.gwp()) : null,
    }),
  );

  protected noteKey(note: HeatingNote): MessageKey {
    return `quoteHeating.note.${note}`;
  }

  constructor() {
    effect(() => {
      const project = this.projectId();
      if (this.shown()) void this.load(project);
    });
    effect(() => {
      if (this.shown()) void this.loadModels();
    });
  }

  /** Fills in what the label says; the office can still change it here. */
  protected choose(id: string): void {
    this.model.set(id);
    const model = this.models().find((one) => one.id === id);
    if (model === undefined) return;
    this.device.set(model.kind);
    this.power.set(model.powerW === null ? '' : quantityText(model.powerW));
    this.gwp.set(model.gwp === null ? '' : String(model.gwp));
  }

  private async loadModels(): Promise<void> {
    try {
      const { records } = await this.api.get<{ records: HeatPumpModel[] }>('/heat-pump-models');
      this.models.set(records);
    } catch {
      // Without the list the office types the label, as before.
      this.models.set([]);
    }
  }

  /** The region of the project's sites, when they agree. */
  private async load(projectId: string): Promise<void> {
    if (projectId === '') return;
    try {
      const { worksites } = await this.api.get<{ worksites: Worksite[] }>('/worksites');
      const regions = new Set(
        worksites
          .filter((site) => site.projectId === projectId && site.state === 'active')
          .map((site) => site.region),
      );
      const [only] = regions;
      const known: HeatingRegion | undefined = HEATING_REGIONS.find((one) => one === only);
      this.found.set(regions.size === 1 && known !== undefined ? known : '');
    } catch {
      // Without an answer the office picks the region.
      this.found.set('');
    }
  }
}
