import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { conditionPath, type SiteCondition } from '../shared/site-condition';

/**
 * On the site page: how many photos of the street and the neighbours there are, and the way to
 * them (BC54, ADR 0127). Shows nothing while the company does not record this in Flie.
 */
@Component({
  selector: 'flie-site-condition-link',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (data(); as data) {
      <section class="card" aria-labelledby="site-condition-heading">
        <h2 id="site-condition-heading">{{ i18n.t('siteCondition.title') }}</h2>
        <p>
          @if (last(); as last) {
            {{
              i18n.t(
                last.kind === 'before' ? 'siteCondition.lastBefore' : 'siteCondition.lastAfter',
                {
                  date: i18n.formatLocalDate(last.takenOn),
                  count: photos(),
                }
              )
            }}
          } @else {
            {{ i18n.t('siteCondition.none') }}
          }
        </p>
        <a class="btn" [routerLink]="['/sites', siteId(), 'condition']">{{
          i18n.t('siteCondition.open')
        }}</a>
      </section>
    }
  `,
})
export class SiteConditionLink implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly siteId = input.required<string>();
  protected readonly data = signal<SiteCondition | null>(null);
  protected readonly last = computed(() => this.data()?.rounds.at(-1));
  protected readonly photos = computed(
    () => this.last()?.places.reduce((sum, place) => sum + place.photos.length, 0) ?? 0,
  );

  ngOnInit(): void {
    // The rest of the site page does not wait for this card, and shows without it on a failure.
    void this.api
      .get<SiteCondition>(conditionPath(this.siteId()))
      .then((data) => {
        if (data.enabled) this.data.set(data);
      })
      .catch(() => undefined);
  }
}
