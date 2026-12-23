import type { ElementRef } from '@angular/core';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { ICONS, type IconName } from './icons';
import { LanguagePicker } from './language-picker';

interface NavItem {
  readonly path: string;
  readonly label: MessageKey;
  readonly icon: IconName;
}

const MAX_TABS = 5;

@Component({
  selector: 'flie-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LanguagePicker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeAccountMenu()' },
  // Unscoped so the menu can lay out the shared language picker; every selector is account-menu only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .account-panel {
      position: absolute;
      right: 0;
      top: calc(100% + 0.5rem);
      z-index: 20;
      display: grid;
      gap: 0.125rem;
      width: min(19rem, calc(100vw - 2rem));
      padding: 0.5rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: 0 8px 24px rgb(0 0 0 / 18%);
    }

    .account-head {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.375rem;
      padding: 0.5rem 0.5rem 0.875rem;
      border-bottom: 1px solid var(--border);
    }

    /* The top bar pushes its avatar right on laptops; this one stays beside the name. */
    .account-head .avatar {
      flex: none;
      margin: 0;
    }

    .account-head p {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .account-name {
      font-weight: 700;
    }

    .account-role {
      color: var(--muted);
      font-size: 0.875rem;
    }

    /* Menu rows: quiet until pointed at, each at least a finger high. */
    .account-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      min-height: 44px;
      padding: 0 0.625rem;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--text);
      font: inherit;
      font-weight: 500;
      text-align: start;
      text-decoration: none;
      cursor: pointer;
    }

    a.account-item:hover,
    button.account-item:hover {
      background: var(--surface-2);
    }

    .account-item svg {
      flex: none;
      fill: none;
      stroke: var(--muted);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .account-language {
      cursor: auto;
    }

    .account-language flie-language-picker {
      flex: 1;
    }

    .account-language .field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      margin: 0;
    }

    .account-language select {
      width: auto;
      min-width: 0;
      min-height: 36px;
      padding: 0 0.5rem;
      font-size: 0.875rem;
    }

    .account-panel hr {
      width: 100%;
      margin: 0.25rem 0;
      border: 0;
      border-top: 1px solid var(--border);
    }

    .account-panel .notice {
      margin: 0.25rem 0 0;
    }
  `,
  template: `
    <a class="skip-link" href="#main">{{ i18n.t('app.skip') }}</a>
    <header class="topbar">
      <a class="brand" routerLink="/">
        <img src="icons/flie-icon-192.png" alt="" width="36" height="36" />
        <span class="brand-name">{{ company.name() }}</span>
      </a>
      <!-- With a single destination (workers today), a navigation bar adds nothing. -->
      @if (items().length > 1) {
        <nav class="tabbar" [attr.aria-label]="i18n.t('nav.main')">
          @for (item of tabs(); track item.path) {
            <a
              [routerLink]="item.path"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: item.path === '/' }"
              ariaCurrentWhenActive="page"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path [attr.d]="icons[item.icon]" />
              </svg>
              <span>{{ i18n.t(item.label) }}</span>
            </a>
          }
          <!-- The rest of the destinations sit behind "More", so labels never get cut off. -->
          @if (more().length > 0) {
            <button
              type="button"
              class="tabbar-more"
              [class.active]="moreActive()"
              popovertarget="nav-more"
              aria-haspopup="true"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path [attr.d]="icons.more" />
              </svg>
              <span>{{ i18n.t('nav.more') }}</span>
            </button>
            <div id="nav-more" class="more-menu" popover #moreMenu>
              <ul>
                @for (item of more(); track item.path) {
                  <li>
                    <a
                      [routerLink]="item.path"
                      routerLinkActive="active"
                      ariaCurrentWhenActive="page"
                    >
                      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                        <path [attr.d]="icons[item.icon]" />
                      </svg>
                      <span>{{ i18n.t(item.label) }}</span>
                    </a>
                  </li>
                }
              </ul>
            </div>
          }
        </nav>
      }
      <details class="account" #account>
        <summary [attr.aria-label]="i18n.t('nav.account')">
          <span class="avatar" aria-hidden="true">{{ initials() }}</span>
        </summary>
        <div class="account-panel">
          <div class="account-head">
            <span class="avatar" aria-hidden="true">{{ initials() }}</span>
            <div>
              <!-- The name alone on screen; readers also hear whether this is a demo persona. -->
              <p class="account-name">
                <span class="visually-hidden">{{
                  i18n.t(session.demo() === null ? 'account.signedInAs' : 'account.actingAs', {
                    name: session.user()?.displayName ?? '',
                  })
                }}</span>
                <span aria-hidden="true">{{ session.user()?.displayName }}</span>
              </p>
              <p class="account-role">{{ roleLabel() }}</p>
            </div>
          </div>
          @if (session.demo() !== null) {
            <!-- Authenticated demo: switch person without signing in again. -->
            <a class="account-item" routerLink="/persona" (click)="closeAccountMenu()">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path [attr.d]="icons.switchPerson" />
              </svg>
              {{ i18n.t('demo.switch') }}
            </a>
          }
          @if (session.isAdmin()) {
            <a class="account-item" routerLink="/settings" (click)="closeAccountMenu()">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path [attr.d]="icons.settings" />
              </svg>
              {{ i18n.t('nav.settings') }}
            </a>
          }
          <div class="account-item account-language">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path [attr.d]="icons.language" />
            </svg>
            <flie-language-picker />
          </div>
          <hr />
          <button type="button" class="account-item" (click)="signOut()">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path [attr.d]="icons.signOut" />
            </svg>
            {{ i18n.t(session.demo() === null ? 'account.signOut' : 'persona.signOut') }}
          </button>
          @if (signOutOffline()) {
            <p class="notice notice-error" role="alert">{{ i18n.t('account.signOutOffline') }}</p>
          }
        </div>
      </details>
    </header>

    <main id="main" tabindex="-1" [class.no-tabbar]="items().length <= 1">
      <router-outlet />
    </main>
  `,
})
export class Shell {
  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly outbox = inject(Outbox);
  protected readonly company = inject(CompanyProfile);
  private readonly router = inject(Router);
  protected readonly icons = ICONS;
  private readonly account = viewChild<ElementRef<HTMLDetailsElement>>('account');
  private readonly moreMenu = viewChild<ElementRef<HTMLElement>>('moreMenu');
  private readonly url = signal(this.router.url);
  protected readonly signOutOffline = signal(false);

  constructor() {
    // Close the account menu after navigating.
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.url.set(event.urlAfterRedirects);
        this.closeAccountMenu();
        this.closeMoreMenu();
      });
  }

  private closeMoreMenu(): void {
    const menu = this.moreMenu()?.nativeElement;
    if (menu?.matches(':popover-open') === true) menu.hidePopover();
  }

  protected closeAccountMenu(): void {
    const details = this.account()?.nativeElement;
    if (details !== undefined) details.open = false;
  }

  protected readonly items = computed<NavItem[]>(() => {
    const items: NavItem[] = [{ path: '/', label: 'nav.today', icon: 'today' }];
    const role = this.session.user()?.role;
    if (role === 'admin') items.push({ path: '/plan', label: 'nav.plan', icon: 'plan' });
    if (role === 'admin' || role === 'supervisor') {
      items.push({ path: '/timesheets', label: 'nav.timesheets', icon: 'hours' });
      items.push({ path: '/sites', label: 'nav.sites', icon: 'sites' });
      items.push({ path: '/obligations', label: 'compliance.title', icon: 'obligations' });
    }
    if (role === 'admin') {
      items.push({ path: '/workers', label: 'nav.workers', icon: 'workers' });
      items.push({ path: '/people', label: 'nav.people', icon: 'people' });
      items.push({ path: '/dossier', label: 'nav.dossier', icon: 'payroll' });
      items.push({ path: '/to-review', label: 'review.title', icon: 'official' });
      items.push({ path: '/customers', label: 'nav.customers', icon: 'customers' });
      items.push({ path: '/quotations', label: 'quotes.nav', icon: 'payroll' });
      items.push({ path: '/invoices', label: 'nav.invoices', icon: 'payroll' });
      items.push({ path: '/payroll', label: 'nav.payroll', icon: 'payroll' });
      items.push({ path: '/vehicles', label: 'nav.vehicles', icon: 'vehicles' });
      items.push({ path: '/official-attendance', label: 'nav.official', icon: 'official' });
      items.push({ path: '/settings', label: 'nav.settings', icon: 'settings' });
    }
    return items;
  });

  /** A phone's tab bar fits five labels; beyond that, four tabs and "More". */
  private readonly split = computed(() => {
    const items = this.items();
    return items.length <= MAX_TABS
      ? { tabs: items, more: [] }
      : { tabs: items.slice(0, MAX_TABS - 1), more: items.slice(MAX_TABS - 1) };
  });
  protected readonly tabs = computed(() => this.split().tabs);
  protected readonly more = computed(() => this.split().more);
  protected readonly moreActive = computed(() => {
    const path = this.url().split(/[?#]/)[0] ?? '';
    return this.more().some((item) => path === item.path || path.startsWith(`${item.path}/`));
  });

  protected readonly initials = computed(() =>
    (this.session.user()?.displayName ?? '?')
      .split(/\s+/)
      .filter((part) => /^\p{L}/u.test(part))
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join(''),
  );

  protected roleLabel(): string {
    const role = this.session.user()?.role;
    return role === undefined ? '' : this.i18n.t(`role.${role}`);
  }

  protected async signOut(): Promise<void> {
    const waiting = this.outbox.pending().length;
    // Unsent actions stay on this device for this account; say so before signing out.
    if (waiting > 0 && !window.confirm(this.i18n.t('account.unsentWarning', { count: waiting })))
      return;
    this.signOutOffline.set(false);
    const result = await this.session.signOut();
    if (result === 'offline') {
      this.signOutOffline.set(true);
      return;
    }
    await this.router.navigate(['/sign-in'], {
      queryParams: { signedOut: result === 'ended' ? 1 : 'not-ended' },
    });
  }
}
