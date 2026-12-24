import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';

export interface SiteWorksDeclaration {
  readonly declaredBy: string;
  readonly ownCompany: boolean;
  readonly reference: string | null;
  readonly declaredOn: string | null;
}

/**
 * Reminds a site's supervisors and administrators that a copy of the declaration of works lies on
 * the site from the first to the last day (BC2; PC 124 agreement of 4 December 2014, art. 4). Shown
 * only when the project's chain records a declaration; Flie does not record whether the copy is
 * there.
 */
@Component({
  selector: 'flie-site-works-declaration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (found().length > 0) {
      <section class="card" aria-labelledby="site-works-declaration-heading">
        <h2 id="site-works-declaration-heading">{{ i18n.t('worksCopy.title') }}</h2>
        @for (one of found(); track $index) {
          <p data-declaration>
            {{
              i18n.t(one.ownCompany ? 'worksCopy.own' : 'worksCopy.other', { name: one.declaredBy })
            }}
            @if (one.reference !== null) {
              {{ i18n.t('worksCopy.reference', { reference: one.reference }) }}
            }
            @if (one.declaredOn; as day) {
              {{ i18n.t('worksCopy.day', { day: i18n.formatLocalDate(day) }) }}
            }
          </p>
        }
        <p class="muted small">{{ i18n.t('worksCopy.source') }}</p>
      </section>
    }
  `,
})
export class SiteWorksDeclarationCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly siteId = input.required<string>();
  /** A site without a project has no chain to read. */
  readonly projectId = input<string | null>(null);
  protected readonly found = signal<readonly SiteWorksDeclaration[]>([]);

  constructor() {
    effect(() => {
      const id = this.siteId();
      const project = this.projectId();
      untracked(() => {
        this.found.set([]);
        if (project !== null) void this.load(id);
      });
    });
  }

  private async load(id: string): Promise<void> {
    try {
      const { declarations } = await this.api.get<{ declarations: SiteWorksDeclaration[] }>(
        `/worksites/${id}/works-declarations`,
      );
      if (id === this.siteId()) this.found.set(declarations);
    } catch {
      // A reminder only: without it the page still works, and the office has the chain.
    }
  }
}
