import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { pollutionLines, siteLines, type OpenPollution, type SiteCount } from './paperwork-lines';

interface SitePaperwork {
  readonly wasteReceipts: readonly SiteCount[];
  readonly wasteRegister: readonly SiteCount[];
  /** Absent in an answer from before it (BC19). */
  readonly lateSnags?: readonly SiteCount[];
  readonly pollution: readonly OpenPollution[];
}

/**
 * The Overview's lines for a supervisor about their own sites (BC19, BC52, BC84, ADR 0171): late
 * snags, waste papers to complete and pollution to report. The office has the same lines for every site. A failure
 * leaves them out.
 */
@Component({
  selector: 'flie-site-paperwork-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    ul {
      margin-block-end: 0.75rem;
    }
  `,
  template: `
    @if (lines().length > 0) {
      <ul class="notice rows" data-site-paperwork>
        @for (line of lines(); track line.text) {
          <li>
            <a [routerLink]="line.link">{{ line.text }}</a>
          </li>
        }
      </ul>
    }
  `,
})
export class SitePaperworkReminder implements OnInit {
  private readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly found = signal<SitePaperwork | null>(null);
  protected readonly lines = computed(() => {
    const found = this.found();
    return found === null
      ? []
      : [
          ...pollutionLines(this.i18n, found.pollution),
          ...siteLines(this.i18n, 'receipts', found.wasteReceipts),
          ...siteLines(this.i18n, 'register', found.wasteRegister),
          ...siteLines(this.i18n, 'snags', found.lateSnags ?? []),
        ];
  });

  ngOnInit(): void {
    this.api.get<SitePaperwork>('/site-reminders').then(
      (found) => {
        this.found.set(found);
      },
      () => undefined,
    );
  }
}
