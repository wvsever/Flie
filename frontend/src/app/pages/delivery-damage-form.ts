import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
} from '@angular/core';
import type { PurchaseDelivery } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { Outbox } from '../offline/outbox';
import { damagePath } from '../shared/purchases';
import { localToday } from '../shared/today';
import { DeliveryDamageFields } from './delivery-damage-fields';

/** Damage found after a delivery was recorded (BC116, ADR 0225); it waits on the phone. */
@Component({
  selector: 'flie-delivery-damage-form',
  imports: [DeliveryDamageFields],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="form" (submit)="submit($event)">
      <div class="field">
        <label class="field-label" [for]="'damage-found-' + delivery().id">{{
          i18n.t('deliveries.damageFound')
        }}</label>
        <input
          [id]="'damage-found-' + delivery().id"
          type="date"
          required
          [min]="delivery().deliveredOn"
          [max]="today()"
          [value]="foundOn()"
          (input)="foundOn.set($any($event.target).value)"
        />
      </div>
      <flie-delivery-damage-fields [fieldId]="'damage-' + delivery().id" />
      @if (failed()) {
        <p class="notice notice-error" role="alert">{{ i18n.t('error.generic') }}</p>
      }
      <div class="row-actions">
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('deliveries.damageSave') }}
        </button>
        <button type="button" class="btn btn-secondary" (click)="done.emit(false)">
          {{ i18n.t('common.cancel') }}
        </button>
      </div>
    </form>
  `,
})
export class DeliveryDamageForm {
  protected readonly i18n = inject(I18n);
  private readonly outbox = inject(Outbox);
  private readonly company = inject(CompanyProfile);
  readonly delivery = input.required<PurchaseDelivery>();
  readonly supplier = input.required<string>();
  /** Whether a report was kept; false when the person thought better of it. */
  readonly done = output<boolean>();
  private readonly fields = viewChild.required(DeliveryDamageFields);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly foundOn = linkedSignal(() => this.today());
  protected readonly busy = signal(false);
  protected readonly failed = signal(false);

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    this.busy.set(true);
    try {
      const photo = this.fields().photo();
      await this.outbox.add(
        damagePath(this.delivery().id),
        {
          id: crypto.randomUUID(),
          foundOn: this.foundOn(),
          note: this.fields().note().trim() || null,
          ...(photo === null ? {} : { image: photo }),
        },
        { label: this.i18n.t('deliveries.damageLabel', { supplier: this.supplier() }) },
      );
      void this.outbox.sync();
      this.done.emit(true);
    } catch {
      this.failed.set(true);
    } finally {
      this.busy.set(false);
    }
  }
}
