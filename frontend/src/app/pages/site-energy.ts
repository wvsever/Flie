import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import type { EnergyPart } from './energy-rules';

interface SitePart {
  readonly part: EnergyPart;
  readonly product: string | null;
  readonly thicknessMm: number | null;
  readonly deliveries: number;
  readonly materials: number;
  readonly photos: number;
}
interface SiteEnergyList {
  readonly siteLabel: string;
  readonly parts: readonly SitePart[] | null;
}

/**
 * Which parts of the project still have nothing that shows what was used, for the site's
 * supervisors while the work is visible (BC62, ADR 0117). The office keeps the list and links the
 * records; nothing is recorded here, and no requirement is said to be met.
 */
@Component({
  selector: 'flie-site-energy',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('siteCondition.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('energy.open') }}</h1>
        @if (list(); as list) {
          <p class="muted">{{ list.siteLabel }}</p>
        }
        <p class="muted">{{ i18n.t('energy.siteHint') }}</p>
      </header>
      @if (failed(); as failed) {
        <p class="notice notice-error" role="alert">{{ i18n.t(failed) }}</p>
      }
      @if (list(); as list) {
        <section class="card">
          <ul class="rows">
            @for (part of list.parts; track part.part) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">{{ i18n.t(partKey(part.part)) }}</span>
                  <span class="row-meta">{{ facts(part) }}</span>
                  @if (missing(part)) {
                    <span
                      ><span class="badge badge-warning">{{
                        i18n.t('energy.evidenceNone')
                      }}</span></span
                    >
                  } @else {
                    <span class="row-meta">{{ counts(part) }}</span>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('energy.siteNone') }}</li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export default class SiteEnergy implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The site, from the address. */
  readonly id = input.required<string>();
  protected readonly list = signal<SiteEnergyList | null>(null);
  protected readonly failed = signal<MessageKey | null>(null);

  ngOnInit(): void {
    this.api.get<SiteEnergyList>(`/worksites/${this.id()}/energy-evidence`).then(
      (list) => {
        this.list.set(list);
      },
      (error: unknown) => {
        this.failed.set(error instanceof ApiError ? error.messageKey() : 'error.generic');
      },
    );
  }

  protected partKey(part: EnergyPart): MessageKey {
    return `energy.part.${part}`;
  }

  protected missing(part: SitePart): boolean {
    return part.deliveries + part.materials + part.photos === 0;
  }

  protected facts(part: SitePart): string {
    const product = part.product ?? this.i18n.t('energy.noProduct');
    return part.thicknessMm === null
      ? product
      : `${product} · ${this.i18n.t('energy.thickness')}: ${String(part.thicknessMm)}`;
  }

  protected counts(part: SitePart): string {
    return (
      [
        ['energy.kind.delivery', part.deliveries],
        ['energy.kind.material', part.materials],
        ['energy.kind.photo', part.photos],
      ] as const
    )
      .filter(([, count]) => count > 0)
      .map(([key, count]) => `${this.i18n.t(key)}: ${String(count)}`)
      .join(' · ');
  }
}
