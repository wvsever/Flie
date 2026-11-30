import { ChangeDetectionStrategy, Component, inject, type OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CompanyProfile } from './company/company.service';
import { I18n } from './i18n/i18n.service';
import { SignInMethodsService } from './session/sign-in-methods.service';

@Component({
  selector: 'flie-root',
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (methods.demo()) {
      <aside class="demo-banner" [attr.aria-label]="i18n.t('demo.label')">
        <p>{{ i18n.t('demo.banner') }}</p>
      </aside>
    }
    <router-outlet />
  `,
})
export class App implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly methods = inject(SignInMethodsService);
  private readonly company = inject(CompanyProfile);

  ngOnInit(): void {
    void this.company.load();
    // Offline or unreachable: no banner, and the sign-in page reports the problem itself.
    this.methods.load().catch(() => undefined);
  }
}
