import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { quantityText } from '../shared/quotations';
import { modelLines, PUMPS, type HeatingLine, type HeatPumpModel } from './quotation-heating-rules';
import { RegisterForm, type FormField } from './register-form';
import { RegisterPage } from './register-page';

/**
 * The heat pumps and air conditioners the company offers (BC98, ADR 0219), for administrators: each
 * is typed once from its label, shows its European date, and can be chosen on a quotation.
 */
@Component({
  selector: 'flie-heat-pump-models',
  imports: [RegisterForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/quotations">← {{ i18n.t('quotes.title') }}</a>
        </p>
        <h1>{{ i18n.t('heatModels.title') }}</h1>
        <p class="muted">{{ i18n.t('heatModels.hint') }}</p>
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
        <section class="card" aria-labelledby="models-form">
          <h2 id="models-form">
            {{ i18n.t(editing() === null ? 'heatModels.add' : 'heatModels.changing') }}
          </h2>
          <flie-register-form
            prefix="model"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null"
            (saved)="save($event)"
            (cancelled)="reset()"
          />
        </section>
        <section class="card" aria-labelledby="models-list">
          <h2 id="models-list">{{ i18n.t('heatModels.list') }}</h2>
          <ul class="rows">
            @for (model of records(); track model.id) {
              <li class="row" data-model>
                <div class="row-main">
                  <span class="row-title">{{ model.name }}</span>
                  <span class="row-meta">{{ details(model) }}</span>
                  @for (line of lines(model); track line.note) {
                    <span class="small">
                      @if (line.warn) {
                        <strong>{{ i18n.t('quoteHeating.check') }}</strong>
                      }
                      {{ text(line) }}
                    </span>
                  }
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.changeOne', { name: model.name })"
                    (click)="edit(model)"
                  >
                    {{ i18n.t('office.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.removeOne', { name: model.name })"
                    (click)="remove(model, model.name)"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('heatModels.none') }}</li>
            }
          </ul>
          <p class="small">{{ i18n.t('quoteHeating.confirmPump') }}</p>
          <p class="small muted">{{ i18n.t('quoteHeating.sourcePump') }}</p>
        </section>
      }
    </div>
  `,
})
export default class HeatPumpModels extends RegisterPage<HeatPumpModel> {
  protected readonly path = '/heat-pump-models';

  protected readonly fields = computed((): FormField[] => [
    { name: 'name', label: 'heatModels.name', type: 'text', max: 100, required: true },
    {
      name: 'kind',
      label: 'heatModels.kind',
      type: 'select',
      required: true,
      options: PUMPS.map((value) => ({
        value,
        label: this.i18n.t(`quoteHeating.device.${value}`),
      })),
    },
    { name: 'powerW', label: 'quoteHeating.power', type: 'amount' },
    { name: 'refrigerant', label: 'heatModels.refrigerant', type: 'text', max: 20 },
    {
      name: 'gwp',
      label: 'quoteHeating.gwp',
      hint: 'quoteHeating.gwpHint',
      type: 'number',
      min: 0,
      max: 30000,
    },
  ]);

  protected details({ kind, powerW, refrigerant, gwp }: HeatPumpModel): string {
    return [
      this.i18n.t(`quoteHeating.device.${kind}`),
      powerW === null ? null : `${quantityText(powerW)} kW`,
      refrigerant,
      gwp === null ? null : `GWP ${String(gwp)}`,
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }

  protected lines(model: HeatPumpModel): HeatingLine[] {
    return modelLines(model, this.today());
  }

  protected text({ note, date }: HeatingLine): string {
    const key: MessageKey = `quoteHeating.note.${note}`;
    return this.i18n.t(key, { date: date === undefined ? '' : this.date(date) });
  }
}
