import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  type OnInit,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { PhotoQueue } from '../offline/photo-queue';
import { sendOwnedPhotos } from '../offline/send-owned-photos';
import { damagePath } from '../shared/purchases';
import { SiteLogPhotos } from './site-log-photos';

/**
 * More photos of goods that arrived damaged (BC116, ADR 0225), beside the one of the report. They
 * wait on the phone without a signal and go when it is back, or when this is shown again.
 */
@Component({
  selector: 'flie-delivery-damage-photos',
  imports: [SiteLogPhotos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:online)': 'send()' },
  template: `
    <p class="small muted">{{ i18n.t('damages.morePhotos') }}</p>
    <flie-site-log-photos
      [owner]="owner()"
      [name]="name()"
      [photos]="photos()"
      [camera]="camera()"
      (changed)="added()"
    />
  `,
})
export class DeliveryDamagePhotos implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly queue = inject(PhotoQueue);
  readonly delivery = input.required<string>();
  readonly name = input.required<string>();
  readonly photos = input<readonly string[]>([]);
  readonly camera = input(true);
  /** The server has a photo more or less: read the page again. */
  readonly changed = output();
  protected readonly owner = computed(() => damagePath(this.delivery()));

  ngOnInit(): void {
    void this.send();
  }

  protected async send(): Promise<void> {
    if ((await sendOwnedPhotos(this.queue, new Set([this.owner()]))) === 'sent')
      this.changed.emit();
  }

  /** Added on this phone, or removed on the server. */
  protected async added(): Promise<void> {
    await sendOwnedPhotos(this.queue, new Set([this.owner()]));
    this.changed.emit();
  }
}
