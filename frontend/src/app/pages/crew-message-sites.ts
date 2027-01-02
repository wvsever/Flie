import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { Api } from '../api/api';
import type { CrewEmployers, Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { instructionsNote, type InstructionsNote } from './instructions-note';

/** The sites a message goes to, with the name to show for each. */
export type MessageSites = ReadonlyMap<string, string>;

/**
 * Further sites for one crew message (BC20, ADR 0034 amendment of 2 January 2027). The list is read
 * only when somebody opens it; a ticked site shows how many people the message would reach there and
 * the art. 31 note of that site. The server still decides per site who may send.
 */
@Component({
  selector: 'flie-crew-message-sites',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      margin: 0.5rem 0 0;
      padding: 0;
      border: 0;
    }
  `,
  template: `
    <details (toggle)="open()">
      <summary>{{ i18n.t('crewMessages.otherSites') }}</summary>
      @if (sites(); as sites) {
        @if (sites.length === 0) {
          <p class="small muted">{{ i18n.t('crewMessages.noOtherSites') }}</p>
        } @else {
          <fieldset>
            <legend class="field-label">{{ i18n.t('crewMessages.sendTo') }}</legend>
            <label class="choice">
              <input
                type="checkbox"
                data-site="here"
                [checked]="chosen().has(siteId())"
                (change)="tick([[siteId(), thisSite()]], $any($event.target).checked)"
              />
              {{ thisSite() }}
            </label>
            @for (site of sites; track site.id) {
              <label class="choice">
                <input
                  type="checkbox"
                  [attr.data-site]="site.id"
                  [checked]="chosen().has(site.id)"
                  (change)="tick([[site.id, site.label]], $any($event.target).checked)"
                />
                <span>
                  {{ site.label }}
                  @if (people(site.id); as people) {
                    <span class="small muted" [attr.data-people]="site.id">· {{ people }}</span>
                  }
                </span>
              </label>
              @if (note(site.id); as note) {
                <p class="notice small" role="note" [attr.data-note]="site.id">
                  {{
                    i18n.t('crewMessages.instructionsNote', {
                      count: note.workers,
                      employers: note.employers.join(', '),
                    })
                  }}
                </p>
              }
            }
          </fieldset>
          @if (sameProject().length > 0) {
            <button
              type="button"
              class="btn btn-secondary"
              data-same-project
              (click)="tick(sameProject(), true)"
            >
              {{ i18n.t('crewMessages.projectSites', { count: sameProject().length }) }}
            </button>
          }
          <button type="button" class="btn btn-secondary" (click)="tick(all(), true)">
            {{ i18n.t('crewMessages.allSites') }}
          </button>
          <p class="small muted">{{ i18n.t('crewMessages.sitesHint') }}</p>
        }
      } @else {
        <p class="small muted">
          {{ i18n.t(failed() ? 'crewMessages.sitesFailed' : 'common.loading') }}
        </p>
      }
    </details>
  `,
})
export class CrewMessageSites {
  /** The site whose page this is. */
  readonly siteId = input.required<string>();
  readonly date = input.required<string>();
  readonly chosen = input.required<MessageSites>();
  readonly chosenChange = output<MessageSites>();

  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly read = signal<readonly Worksite[] | null>(null);
  protected readonly failed = signal(false);
  /** The crew per further site on the chosen day; absent until read, or when refused. */
  private readonly crews = signal<ReadonlyMap<string, CrewEmployers>>(new Map());

  protected readonly thisSite = computed(() => this.i18n.t('crewMessages.thisSite'));
  protected readonly sites = computed(
    () =>
      this.read()
        ?.filter((site) => site.state === 'active' && site.id !== this.siteId())
        .sort((a, b) => a.label.localeCompare(b.label)) ?? null,
  );
  protected readonly all = computed(() =>
    (this.sites() ?? []).map((site) => [site.id, site.label] as const),
  );

  /** The other active sites of the project this site belongs to; none for a site without one. */
  protected readonly sameProject = computed(() => {
    const project = this.read()?.find((site) => site.id === this.siteId())?.projectId ?? null;
    return project === null
      ? []
      : (this.sites() ?? [])
          .filter((site) => site.projectId === project)
          .map((site) => [site.id, site.label] as const);
  });

  constructor() {
    effect(() => {
      const date = this.date();
      const ids = [...this.chosen().keys()].filter((id) => id !== this.siteId());
      untracked(() => void this.readCrews(ids, date));
    });
  }

  protected open(): void {
    if (this.read() !== null) return;
    this.failed.set(false);
    this.api.get<{ worksites: Worksite[] }>('/worksites').then(
      (list) => {
        this.read.set(list.worksites);
      },
      () => {
        this.failed.set(true);
      },
    );
  }

  protected tick(sites: readonly (readonly [string, string])[], on: boolean): void {
    const next = new Map(this.chosen());
    for (const [id, label] of sites)
      if (on) next.set(id, label);
      else next.delete(id);
    this.chosenChange.emit(next);
  }

  private crewOf(id: string): CrewEmployers | null {
    const crew = this.crews().get(id);
    return crew?.date === this.date() && this.chosen().has(id) ? crew : null;
  }

  protected people(id: string): string | null {
    const crew = this.crewOf(id);
    return crew && this.i18n.t('crewMessages.people', { count: crew.crew.length });
  }

  protected note(id: string): InstructionsNote | null {
    return instructionsNote(this.crewOf(id));
  }

  /** One after the other, so "all sites" does not ask the server everything at once. */
  private async readCrews(ids: readonly string[], date: string): Promise<void> {
    for (const id of ids) {
      if (this.date() !== date) return;
      if (this.crews().get(id)?.date === date) continue;
      try {
        const crew = await this.api.get<CrewEmployers>(
          `/worksites/${id}/crew-messages/crew?date=${date}`,
        );
        this.crews.update((all) => new Map(all).set(id, crew));
      } catch {
        // Advice only: the server checks the send itself.
      }
    }
  }
}
