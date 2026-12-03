import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n.service';

@Component({
  selector: 'flie-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .btn {
      justify-self: start;
    }
  `,
  template: `
    <div class="page">
      <h1>{{ i18n.t('notFound.title') }}</h1>
      <a class="btn btn-primary" routerLink="/">{{ i18n.t('notFound.back') }}</a>
    </div>
  `,
})
export class NotFound {
  protected readonly i18n = inject(I18n);
}
