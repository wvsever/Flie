import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { recordedFor, type RecordedMaterial, type StatementItem } from './claim-statement-rules';
import { formatQuantity, unitKey } from './invoice-rules';

/**
 * The material crews recorded on the project's work orders, as a proposal for one item of a claim's
 * statement (BC25, ADR 0094 amendment). The office chooses which material the item is and takes the
 * quantity over itself: what was used is not always what was carried out.
 */
@Component({
  selector: 'flie-claim-recorded',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (options().length > 0) {
      <div class="field">
        <label class="small" [attr.for]="'claim-recorded-' + item().key"
          >{{ i18n.t('claimStatement.recorded')
          }}<span class="visually-hidden">: {{ item().description }}</span></label
        >
        <select [id]="'claim-recorded-' + item().key" (change)="choose($event)">
          <option value="">{{ i18n.t('claimStatement.recordedNone') }}</option>
          @for (one of options(); track one.name) {
            <option [value]="one.name" [selected]="one.name === chosen()">{{ one.label }}</option>
          }
        </select>
      </div>
      @if (found(); as found) {
        <p class="small" data-recorded>
          {{ i18n.t('claimStatement.recordedLeft', { total: found.total, left: found.left }) }}
        </p>
        @if (found.leftThousandths > 0) {
          <p>
            <button
              type="button"
              class="btn btn-secondary"
              (click)="use.emit(found.leftThousandths)"
            >
              {{ i18n.t('claimStatement.recordedUse', { quantity: found.left })
              }}<span class="visually-hidden">: {{ item().description }}</span>
            </button>
          </p>
        }
      }
    }
  `,
})
export class ClaimRecorded {
  protected readonly i18n = inject(I18n);
  readonly item = input.required<StatementItem>();
  readonly materials = input.required<readonly RecordedMaterial[]>();
  /** What the claims before this one hold of the item. */
  readonly earlier = input.required<number>();
  readonly use = output<number>();

  protected readonly options = computed(() =>
    recordedFor(this.item(), this.materials()).map((one) => ({
      ...one,
      label: `${one.name} · ${this.amount(one.quantityThousandths)}`,
    })),
  );
  /** Starts at the material with the item's own name; otherwise the office chooses. */
  protected readonly chosen = linkedSignal(
    () => this.options().find(({ sameName }) => sameName)?.name ?? '',
  );
  protected readonly found = computed(() => {
    const one = this.options().find(({ name }) => name === this.chosen());
    if (one === undefined) return null;
    const leftThousandths = Math.max(0, one.quantityThousandths - this.earlier());
    return {
      total: this.amount(one.quantityThousandths),
      left: this.amount(leftThousandths),
      leftThousandths,
    };
  });

  protected choose(event: Event): void {
    this.chosen.set((event.target as HTMLSelectElement).value);
  }

  private amount(thousandths: number): string {
    const { unit } = this.item();
    const key = unitKey(unit);
    return `${formatQuantity(thousandths, this.i18n.locale())} ${key === null ? unit : this.i18n.t(key)}`;
  }
}
