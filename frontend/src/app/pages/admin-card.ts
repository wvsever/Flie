import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { IconName } from '../shell/icons';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';

interface Shortcut {
  readonly path: string;
  readonly label: MessageKey;
  readonly hint: MessageKey;
  readonly icon: IconName;
}

/**
 * An administrator's shortcuts on Today: the company pages a phone keeps behind "More", each with
 * what it is for, so the office work is one tap from home. Navigation only; every page checks the
 * role again on the server.
 */
const SHORTCUTS: readonly Shortcut[] = [
  { path: '/people', label: 'nav.people', hint: 'today.admin.people', icon: 'people' },
  { path: '/workers', label: 'nav.workers', hint: 'today.admin.workers', icon: 'workers' },
  { path: '/payroll', label: 'nav.payroll', hint: 'today.admin.payroll', icon: 'payroll' },
  { path: '/vehicles', label: 'nav.vehicles', hint: 'today.admin.vehicles', icon: 'vehicles' },
  {
    path: '/official-attendance',
    label: 'nav.official',
    hint: 'today.admin.official',
    icon: 'official',
  },
  { path: '/settings', label: 'nav.settings', hint: 'today.admin.settings', icon: 'settings' },
];

@Component({
  selector: 'flie-admin-card',
  imports: [Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    CARD_HEAD_STYLES,
    `
      :host {
        display: block;
        container: admin / inline-size;
      }
      .shortcuts {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      @container admin (min-width: 36rem) {
        .shortcuts {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      .shortcut {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        align-content: start;
        gap: 0.25rem 0.5rem;
        height: 100%;
        min-height: 44px;
        padding: 0.75rem;
        border: 1px solid var(--border);
        border-radius: 10px;
        color: var(--text);
        text-decoration: none;
      }
      .shortcut:hover {
        border-color: var(--accent);
        background: var(--accent-soft);
      }
      .shortcut flie-icon {
        color: var(--accent);
      }
      .label {
        font-weight: 700;
        overflow-wrap: anywhere;
      }
      .hint {
        grid-column: 1 / -1;
        color: var(--muted);
        font-size: 0.8125rem;
        line-height: 1.3;
        overflow-wrap: anywhere;
      }
      .no-worker {
        margin: 0.75rem 0 0;
      }
    `,
  ],
  template: `
    <section class="card" aria-labelledby="admin-heading">
      <div class="card-head">
        <span class="card-icon"><flie-icon name="settings" /></span>
        <h2 id="admin-heading">{{ i18n.t('today.adminTitle') }}</h2>
      </div>
      <ul class="shortcuts">
        @for (item of shortcuts; track item.path) {
          <li>
            <a class="shortcut" [routerLink]="item.path">
              <flie-icon [name]="item.icon" />
              <span class="label">{{ i18n.t(item.label) }}</span>
              <span class="hint">{{ i18n.t(item.hint) }}</span>
            </a>
          </li>
        }
      </ul>
      @if (noWorker()) {
        <p class="no-worker muted small">{{ i18n.t('today.admin.noWorker') }}</p>
      }
    </section>
  `,
})
export class AdminCard {
  protected readonly i18n = inject(I18n);
  protected readonly shortcuts = SHORTCUTS;
  /** The administrator has no worker record, so Today shows no working time of their own. */
  readonly noWorker = input(false);
}
