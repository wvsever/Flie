import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { SiteRegion } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import {
  letterAsked,
  signsAsked,
  signsPlaceBy,
  signsUpBy,
  type NeighbourLetter,
  type ParkingSigns,
} from './street-rules';

interface OnSite {
  readonly id: string;
  readonly worksiteId: string;
  readonly siteLabel: string;
  readonly address: string;
  readonly region: SiteRegion | null;
}
type OpenLetter = OnSite &
  Pick<
    NeighbourLetter,
    'permitId' | 'startsOn' | 'fullClosure' | 'streetWorks' | 'executionPermit' | 'deliveredOn'
  > & { readonly plannedOn: string };
type OpenSigns = OnSite &
  Pick<ParkingSigns, 'startsOn' | 'startsTime' | 'hoursBefore' | 'upOn'> & {
    readonly validUntil: string;
  };
interface Reminders {
  readonly today: string;
  readonly letters: readonly OpenLetter[];
  readonly parking: readonly OpenSigns[];
}
interface Line {
  readonly id: string;
  readonly worksiteId: string;
  readonly text: string;
}

/** Lines named one by one; the others are counted. */
const NAMED = 5;

/**
 * The Overview's lines about street permits: neighbours who were told another start than the plan
 * has, a letter whose last day is near (BC103, ADR 0245), and signs for parking places to put up or
 * take away (BC123, ADR 0246). A failure leaves the lines out.
 */
@Component({
  selector: 'flie-street-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ul {
      margin-block-end: 0.75rem;
    }
  `,
  template: `
    @if (lines().length > 0) {
      <ul class="notice rows" data-street>
        @for (line of lines().slice(0, named); track line.id) {
          <li>
            <a [routerLink]="['/sites', line.worksiteId, 'street']">{{ line.text }}</a>
          </li>
        }
        @if (lines().length > named) {
          <li>{{ i18n.t('street.openMore', { count: lines().length - named }) }}</li>
        }
      </ul>
    }
  `,
})
export class StreetReminder implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly named = NAMED;
  protected readonly lines = signal<readonly Line[]>([]);

  ngOnInit(): void {
    // The rest of the Overview shows without these lines, whatever goes wrong here.
    void this.load().catch(() => undefined);
  }

  private async load(): Promise<void> {
    const { today, letters, parking } = await this.api.get<Reminders>('/street-reminders');
    this.lines.set([...this.letterLines(letters, today), ...this.signLines(parking, today)]);
  }

  /** One line per permit, whatever the number of its letters. */
  private letterLines(letters: readonly OpenLetter[], today: string): Line[] {
    return [...new Set(letters.map(({ permitId }) => permitId))].flatMap((permitId) => {
      const own = letters.filter((letter) => letter.permitId === permitId);
      const first = own[0];
      const found = first === undefined ? null : letterAsked(first, own, first.plannedOn, today);
      if (first === undefined || found === null) return [];
      const day = (date: string): string => this.i18n.formatLocalDate(date);
      return [
        {
          id: permitId,
          worksiteId: first.worksiteId,
          text:
            found.told === null
              ? this.i18n.t(
                  found.lastOn === null ? 'street.open.deliverSoon' : 'street.open.deliver',
                  {
                    site: first.siteLabel,
                    day: day(found.lastOn ?? first.plannedOn),
                  },
                )
              : this.i18n.t('street.open.moved', {
                  site: first.siteLabel,
                  told: day(found.told),
                  planned: day(first.plannedOn),
                }),
        },
      ];
    });
  }

  private signLines(parking: readonly OpenSigns[], today: string): Line[] {
    return parking.flatMap((signs) => {
      const last = signsUpBy(signs, signs);
      const by = last === null ? null : signsPlaceBy(signs, last);
      const asked = signsAsked(by, signs, today);
      return asked === null
        ? []
        : [
            {
              id: signs.id,
              worksiteId: signs.worksiteId,
              text: this.i18n.t(`street.open.${asked}`, {
                site: signs.siteLabel,
                moment:
                  by === null
                    ? this.i18n.formatLocalDate(signs.startsOn)
                    : `${this.i18n.formatLocalDate(by.day)}, ${by.time}`,
              }),
            },
          ];
    });
  }
}
