import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { resizeForUpload } from '../shared/photo-resize';

/** What is wrong with goods that arrived, and a photo of it (BC116, ADR 0225). */
@Component({
  selector: 'flie-delivery-damage-fields',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .file-button input {
      position: absolute;
      width: 1px;
      height: 1px;
      opacity: 0;
    }
    .file-button:focus-within {
      outline: 3px solid var(--focus, #1d4ed8);
      outline-offset: 2px;
    }
  `,
  template: `
    <div class="field">
      <label class="field-label" [for]="fieldId() + '-what'">{{
        i18n.t('deliveries.damageWhat')
      }}</label>
      <input
        [id]="fieldId() + '-what'"
        [attr.aria-describedby]="fieldId() + '-paper'"
        maxlength="300"
        [value]="note()"
        (input)="note.set($any($event.target).value)"
      />
      <span [id]="fieldId() + '-paper'" class="muted small">{{
        i18n.t('deliveries.damageOnPaper')
      }}</span>
    </div>
    <div class="field">
      <span class="field-label">{{ i18n.t('deliveries.damagePhoto') }}</span>
      <label class="btn btn-secondary file-button">
        {{ i18n.t(photo() === null ? 'deliveries.damageTake' : 'expenseReceipts.retakePhoto') }}
        <input
          [id]="fieldId() + '-photo'"
          type="file"
          accept="image/*"
          capture="environment"
          (change)="picked($event)"
        />
      </label>
      @if (photo(); as photo) {
        <span class="small" role="status">{{
          i18n.t('expenseReceipts.photoReady', { size: kilobytes(photo.size) })
        }}</span>
      }
      @if (unreadable()) {
        <span class="small" role="alert">{{ i18n.t('expenseReceipts.photoUnreadable') }}</span>
      }
    </div>
  `,
})
export class DeliveryDamageFields {
  protected readonly i18n = inject(I18n);
  /** Unique on the page: it names the fields. */
  readonly fieldId = input.required<string>();
  readonly note = signal('');
  readonly photo = signal<Blob | null>(null);
  protected readonly unreadable = signal(false);

  protected kilobytes(bytes: number): string {
    return String(Math.max(1, Math.round(bytes / 1024)));
  }

  protected async picked(event: Event): Promise<void> {
    const field = event.target as HTMLInputElement;
    const file = field.files?.[0];
    field.value = '';
    if (file === undefined) return;
    try {
      this.photo.set(await resizeForUpload(file));
      this.unreadable.set(false);
    } catch {
      this.unreadable.set(true);
    }
  }
}
