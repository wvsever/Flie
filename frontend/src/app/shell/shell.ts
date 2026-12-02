import type { ElementRef } from '@angular/core';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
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
          <p class="account-name">
            {{
              i18n.t(session.demo() === null ? 'account.signedInAs' : 'account.actingAs', {
                name: session.user()?.displayName ?? '',
              })
            }}
          </p>
          <p class="muted">{{ roleLabel() }}</p>
          @if (session.demo() !== null) {
            <!-- Authenticated demo: switch person without signing in again. -->
            <a class="btn btn-primary btn-block" routerLink="/persona" (click)="closeAccountMenu()">
              {{ i18n.t('demo.switch') }}
            </a>
          }
          <flie-language-picker />
          @if (session.isAdmin()) {
            <a
              class="btn btn-secondary btn-block"
              routerLink="/settings"
              (click)="closeAccountMenu()"
            >
              {{ i18n.t('nav.settings') }}
            </a>
          }
          <button type="button" class="btn btn-secondary btn-block" (click)="signOut()">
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
