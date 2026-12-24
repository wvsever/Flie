import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';

const LINES = [
  { kind: 'papers', link: '/company-papers' },
  { kind: 'tasks', link: '/office-year' },
  { kind: 'tools', link: '/tools' },
  { kind: 'damage', link: '/damage-files' },
] as const;
type Counts = Readonly<Record<(typeof LINES)[number]['kind'], number>>;

/**
 * How many of the office's own papers, yearly tasks, tools and damage files ask for a look (ADR
 * 0137), on the Overview for administrators. Counts only; a failure leaves them out.
 */
@Component({
  selector: 'flie-office-reminder',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (lines().length > 0) {
      <div class="notice" role="status" data-office-reminder>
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
export class OfficeReminder implements OnInit {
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
      const counts = await this.api.get<Counts>('/office-due');
      this.lines.set(
        LINES.filter(({ kind }) => counts[kind] > 0).map(({ kind, link }) => ({
          kind,
          link,
          text: this.i18n.t(`office.due.${kind}`, { count: counts[kind] }),
        })),
      );
    } catch {
      this.lines.set([]);
    }
  }
}
