import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import type { SafetyQualification } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';
import { localToday } from '../shared/today';
import { safetyValidity } from './safety-rules';
import { safetyKindKey } from './safety-text';

/**
 * The signed-in person's own safety qualifications on Today (BC8, ADR 0039), as the company
 * recorded them, with how each stands today. Only their own; the server reads nothing from the
 * request but the session. Only those that need attention are shown: ending within 30 days or
 * ended (decision of 6 December 2026); the full list is in the person's data export. Hidden
 * while none needs attention, and offline.
 */
@Component({
  selector: 'flie-my-safety',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [
    CARD_HEAD_STYLES,
    `
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 0.5rem;
      }
      li p {
        margin: 0;
      }
    `,
  ],
  template: `
    @if (lines().length > 0) {
      <section class="card" aria-labelledby="my-safety-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="duties" /></span>
          <h2 id="my-safety-heading">{{ i18n.t('mySafety.title') }}</h2>
        </div>
        <ul>
          @for (line of lines(); track line.id) {
            <li>
              <p>
                {{ line.name }}
                <span class="badge" [attr.data-status]="line.badge">{{ line.state }}</span>
              </p>
              <p class="small muted">{{ line.details }}</p>
            </li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('mySafety.hint') }}</p>
      </section>
    }
  `,
})
export class MySafety implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly records = signal<readonly SafetyQualification[]>([]);

  protected readonly lines = computed(() => {
    const today = localToday(this.company.timeZone());
    const records = this.records();
    // An ended record that a newer one of the same kind replaced needs no attention.
    const held = new Set(
      records
        .filter((record) => ['valid', 'ending'].includes(safetyValidity(record, today)))
        .map((record) => `${record.kind}|${record.label ?? ''}`),
    );
    return records.flatMap((record) => {
      const state = safetyValidity(record, today);
      if (state !== 'ending' && state !== 'ended') return [];
      if (state === 'ended' && held.has(`${record.kind}|${record.label ?? ''}`)) return [];
      const kind = this.i18n.t(safetyKindKey(record.kind));
      const from = this.i18n.formatLocalDate(record.obtainedOn);
      const parts = [
        record.exemptionReason === null
          ? null
          : this.i18n.t('safety.exemptBecause', { reason: record.exemptionReason }),
        record.issuer,
        record.reference,
        record.validUntil === null
          ? this.i18n.t('dossier.fromOpen', { from })
          : this.i18n.t('dossier.fromTo', {
              from,
              to: this.i18n.formatLocalDate(record.validUntil),
            }),
      ];
      return {
        id: record.id,
        name: record.label === null ? kind : `${kind}: ${record.label}`,
        state: this.i18n.t(`dossier.validity.${state}` as MessageKey),
        badge: { valid: 'active', ending: 'pending', ended: 'expired', future: 'draft' }[state],
        details: parts.filter((part) => part !== null).join(' · '),
      };
    });
  });

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const { qualifications } = await this.api.get<{
        qualifications: SafetyQualification[];
      }>('/me/safety-qualifications');
      this.records.set(qualifications);
    } catch {
      // Offline or refused: the card stays hidden.
    }
  }
}
