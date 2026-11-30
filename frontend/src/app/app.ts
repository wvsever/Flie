import { ChangeDetectionStrategy, Component, inject, type OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CompanyProfile } from './company/company.service';
import { I18n } from './i18n/i18n.service';
import { updateReady } from './offline/service-worker';
import { Session } from './session/session.service';
import { SignInMethodsService } from './session/sign-in-methods.service';

@Component({
  selector: 'flie-root',
  imports: [RouterOutlet, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (methods.demo()) {
      <aside class="demo-banner" [attr.aria-label]="i18n.t('demo.label')">
        @if (methods.demoSignIn() === 'reviewer') {
          <p>{{ i18n.t('demo.sharedBanner') }}</p>
          <!-- Who this tab acts as, on every screen, with the way to switch. -->
          @if (session.demo() !== null && session.user(); as user) {
            <p class="demo-persona">
              <span>{{
                i18n.t('demo.actingAs', { name: user.displayName, role: i18n.role(user.role) })
              }}</span>
              <a routerLink="/persona">{{ i18n.t('demo.switch') }}</a>
            </p>
          }
        } @else {
          <p>{{ i18n.t('demo.banner') }}</p>
        }
      </aside>
    }
    @if (updateReady()) {
      <div class="update-bar" role="status">
        <p>{{ i18n.t('app.updateReady') }}</p>
        <button type="button" class="btn btn-primary" (click)="reload()">
          {{ i18n.t('app.reload') }}
        </button>
      </div>
    }
    <router-outlet />
  `,
})
export class App implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly methods = inject(SignInMethodsService);
  protected readonly session = inject(Session);
  private readonly company = inject(CompanyProfile);
  protected readonly updateReady = updateReady;

  /** Actions waiting to be sent are stored on the device, so reloading loses none of them. */
  protected reload(): void {
    location.reload();
  }

  ngOnInit(): void {
    void this.company.load();
    // Offline or unreachable: no banner, and the sign-in page reports the problem itself.
    this.methods.load().catch(() => undefined);
  }
}
