import { ChangeDetectionStrategy, Component, inject, type OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CompanyProfile } from './company/company.service';

@Component({
  selector: 'flie-root',
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<router-outlet />`,
})
export class App implements OnInit {
  private readonly company = inject(CompanyProfile);

  ngOnInit(): void {
    void this.company.load();
  }
}
