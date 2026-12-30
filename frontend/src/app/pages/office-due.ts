import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';

const LINES = [
  { kind: 'papers', link: '/company-papers' },
  { kind: 'tasks', link: '/office-year' },
  { kind: 'tools', link: '/tools' },
  { kind: 'damage', link: '/damage-files' },
  { kind: 'premises', link: '/own-premises' },
  { kind: 'payDays', link: '/pay-days' },
  { kind: 'headcount', link: '/headcount' },
  { kind: 'doctorNotice', link: '/settings/prevention-notice' },
  { kind: 'workRules', link: '/settings/work-rules-text' },
  { kind: 'dust', link: '/settings/dust' },
] as const;
type Counts = Readonly<Record<(typeof LINES)[number]['kind'], number>>;
/** What supervisors entered from the site and the office has not dealt with (ADR 0200). */
const REPORTS = [
  { kind: 'accidents', link: '/accidents' },
  { kind: 'damage', link: '/damage-files' },
] as const;
type Reports = Readonly<Record<(typeof REPORTS)[number]['kind'], readonly { open: boolean }[]>>;

/**
 * How many of the office's own papers, yearly tasks, tools, damage files, buildings and pay days ask
 * for a look (ADRs 0137, 0230 to 0232), and what came in from a site (ADR 0200), on the Overview for administrators. Counts only; a failure leaves them out.
 */
@Component({
  selector: 'flie-office-due',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-office-due>
        <p>{{ i18n.t('office.reminder') }}</p>
        <ul>
          @for (line of lines(); track line.kind) {
            <li>
              <a [routerLink]="line.link">{{ line.text }}</a>
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class OfficeDue implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly lines = signal<
    readonly { readonly kind: string; readonly link: string; readonly text: string }[]
  >([]);

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    try {
      const [counts, reports] = await Promise.all([
        this.api.get<Counts>('/office-due'),
        this.api.get<Reports>('/site-reports'),
      ]);
      const waiting = REPORTS.map(({ kind, link }) => ({
        kind: `reported-${kind}`,
        link,
        count: reports[kind].filter(({ open }) => open).length,
        key: `office.due.reported.${kind}` as const,
      })).filter(({ count }) => count > 0);
      this.lines.set([
        ...waiting.map(({ kind, link, count, key }) => ({
          kind,
          link,
          text: this.i18n.t(key, { count }),
        })),
        ...LINES.filter(({ kind }) => counts[kind] > 0).map(({ kind, link }) => ({
          kind,
          link,
          text: this.i18n.t(`office.due.${kind}`, { count: counts[kind] }),
        })),
      ]);
    } catch {
      this.lines.set([]);
    }
  }
}
