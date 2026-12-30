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
import type { SiteRegion } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';

interface Choices {
  readonly pollutionLog?: boolean;
  readonly signRounds?: boolean;
  readonly pumpingLog?: boolean;
  readonly neighbourLetters?: boolean;
  readonly parkingSigns?: boolean;
  readonly sitePower?: boolean;
  readonly energyEvidence?: boolean;
  readonly competentPersons?: boolean;
  readonly accidentLog?: boolean;
  readonly siteAccidentEntry?: boolean;
  readonly siteDamageEntry?: boolean;
  readonly siteSupplementEntry?: boolean;
  readonly siteTravelEntry?: boolean;
  readonly paySpecialWork?: boolean;
  readonly payShiftHours?: boolean;
}

/**
 * On the site page: the ways to the tools recorded there (BC72), to what stands there for the crew
 * (BC80), and to the logs the company switched on: pollution (BC84), signs, letters to the neighbours
 * and kept parking places on a site with a street permit (BC87, BC103, BC123), site power (BC112),
 * pumping where the Flemish rules may apply (BC88) and scaffolds (BC102); and to the energy evidence when
 * the site's project keeps that list (BC62). A supervisor also enters an accident or damage, once the
 * company chose it (ADR 0200), and hours with a supplement and daily travel (BC35). Outside Belgium
 * only the tools and those.
 */
@Component({
  selector: 'flie-site-log-links',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `,
  template: `
    @if (links().length > 0) {
      <section class="card" aria-labelledby="site-logs-heading">
        <h2 id="site-logs-heading">{{ i18n.t('siteLog.onSite') }}</h2>
        <div class="links">
          @for (link of links(); track link.path) {
            <a class="btn btn-secondary" [routerLink]="['/sites', siteId(), link.path]">{{
              i18n.t(link.label)
            }}</a>
          }
        </div>
      </section>
    }
  `,
})
export class SiteLogLinks implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly session = inject(Session);
  readonly siteId = input.required<string>();
  readonly country = input.required<string>();
  readonly region = input.required<SiteRegion | null>();
  private readonly choices = signal<Choices>({});
  private readonly permitted = signal(false);
  private readonly energyList = signal(false);

  protected readonly links = computed(() => {
    const belgian = this.country() === 'BE';
    const { pollutionLog, signRounds, pumpingLog, ...entry } = this.choices();
    const accident = entry.accidentLog === true && entry.siteAccidentEntry === true;
    const supplements =
      entry.siteSupplementEntry === true &&
      (entry.paySpecialWork === true || entry.payShiftHours === true);
    const flemish = this.region() === null || this.region() === 'flanders';
    return [
      {
        path: 'report',
        label: 'siteReport.title',
        on: !this.session.isAdmin() && (accident || entry.siteDamageEntry === true),
      },
      {
        path: 'supplement-hours',
        label: 'siteSupplement.title',
        on: !this.session.isAdmin() && supplements,
      },
      {
        path: 'travel-days',
        label: 'siteTravel.title',
        on: !this.session.isAdmin() && entry.siteTravelEntry === true,
      },
      { path: 'tools', label: 'siteTools.title', on: true },
      { path: 'facilities', label: 'facilities.title', on: belgian },
      { path: 'pollution', label: 'pollution.title', on: belgian && pollutionLog === true },
      {
        path: 'signs',
        label: 'signs.title',
        on: belgian && signRounds === true && this.permitted(),
      },
      {
        path: 'street',
        label: 'street.title',
        on:
          belgian &&
          this.permitted() &&
          (entry.parkingSigns === true ||
            (entry.neighbourLetters === true && this.session.isAdmin())),
      },
      { path: 'power', label: 'power.title', on: belgian && entry.sitePower === true },
      { path: 'pumping', label: 'pumping.title', on: belgian && pumpingLog === true && flemish },
      {
        path: 'scaffold-inspections',
        label: 'scaffold.title',
        on: belgian && entry.competentPersons === true,
      },
      { path: 'energy', label: 'energy.open', on: belgian && this.energyList() },
    ].filter(({ on }) => on) as readonly {
      readonly path: string;
      readonly label:
        | 'siteReport.title'
        | 'siteSupplement.title'
        | 'siteTravel.title'
        | 'siteTools.title'
        | 'facilities.title'
        | 'pollution.title'
        | 'signs.title'
        | 'street.title'
        | 'power.title'
        | 'pumping.title'
        | 'scaffold.title'
        | 'energy.open';
    }[];
  });

  ngOnInit(): void {
    // The rest of the site page does not wait for this card, and shows without it on a failure.
    void this.load().catch(() => undefined);
  }

  private async load(): Promise<void> {
    const choices = await this.api.get<Choices>('/company-choices');
    this.choices.set(choices);
    const permits = async (): Promise<void> => {
      const answer = await this.api.get<{ permits: readonly unknown[] }>(
        `/site-permits?worksiteId=${this.siteId()}`,
      );
      this.permitted.set(answer.permits.length > 0);
    };
    const energy = async (): Promise<void> => {
      const answer = await this.api.get<{ parts: readonly unknown[] | null }>(
        `/worksites/${this.siteId()}/energy-evidence`,
      );
      this.energyList.set(answer.parts !== null);
    };
    await Promise.allSettled([
      choices.signRounds === true ||
      choices.parkingSigns === true ||
      choices.neighbourLetters === true
        ? permits()
        : undefined,
      choices.energyEvidence === true ? energy() : undefined,
    ]);
  }
}
