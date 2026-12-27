import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { VehicleView, Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { Tool } from './office-rules';
import { PrintButton } from './print-button';
import { ToolLabels } from './tool-labels';

interface Place {
  /** The id of the site or vehicle; empty for tools without a place. */
  readonly id: string;
  readonly label: string;
  readonly tools: readonly Tool[];
}

/**
 * A sheet with everything recorded at one site or in one vehicle, to tick on the spot (BC72, ADR
 * 0138). It names no person and nothing ticked on paper comes back into Flie by itself.
 */
@Component({
  selector: 'flie-tool-place-list',
  imports: [PrintButton, ToolLabels],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="tool-check">
      <h2 id="tool-check">{{ i18n.t('tools.check.title') }}</h2>
      <p class="small muted">{{ i18n.t('tools.check.hint') }}</p>
      <div class="field">
        <label class="field-label" for="tool-check-place">{{ i18n.t('tools.place') }}</label>
        <select id="tool-check-place" (change)="chosen.set($any($event.target).value)">
          <option value="choose" [selected]="place() === null">
            {{ i18n.t('tools.check.choose') }}
          </option>
          @for (one of places(); track one.id) {
            <option [value]="one.id" [selected]="one.id === place()?.id">
              {{ one.label }} ({{ one.tools.length }})
            </option>
          }
        </select>
      </div>
      @if (place(); as place) {
        <flie-print-button [sheet]="sheet" />
        <article
          #sheet
          class="print-sheet"
          tabindex="0"
          [attr.aria-label]="i18n.t('tools.check.title')"
        >
          <h3>
            {{
              i18n.t('tools.check.sheet', {
                company: company.name(),
                place: place.label,
                date: i18n.formatLocalDate(today()),
              })
            }}
          </h3>
          <table>
            <thead>
              <tr>
                <th scope="col">{{ i18n.t('tools.check.there') }}</th>
                <th scope="col">{{ i18n.t('tools.name') }}</th>
                <th scope="col">{{ i18n.t('tools.placedOn') }}</th>
                <th scope="col">{{ i18n.t('tools.nextInspectionOn') }}</th>
                <th scope="col">{{ i18n.t('tools.check.remark') }}</th>
              </tr>
            </thead>
            <tbody>
              @for (tool of place.tools; track tool.id) {
                <tr>
                  <td>☐</td>
                  <td>
                    {{
                      tool.identifier === null
                        ? tool.name
                        : tool.name + ' (' + tool.identifier + ')'
                    }}
                  </td>
                  <td>{{ day(tool.placedOn) }}</td>
                  <td>{{ day(tool.nextInspectionOn) }}</td>
                  <td></td>
                </tr>
              }
            </tbody>
          </table>
        </article>
        <flie-tool-labels [tools]="place.tools" />
      }
    </section>
  `,
})
export class ToolPlaceList {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly tools = input.required<readonly Tool[]>();
  readonly sites = input.required<readonly Worksite[]>();
  readonly vehicles = input.required<readonly VehicleView[]>();
  readonly today = input.required<string>();
  protected readonly chosen = signal('choose');

  /** Every site and vehicle where something is, by name; what has no place comes last. */
  protected readonly places = computed((): Place[] => {
    const here = this.tools().filter((tool) => tool.goneOn === null);
    const named = [
      ...this.sites().map(({ id, label }) => ({
        id,
        label,
        tools: here.filter((tool) => tool.worksiteId === id),
      })),
      ...this.vehicles().map(({ id, label }) => ({
        id,
        label,
        tools: here.filter((tool) => tool.vehicleId === id),
      })),
    ].sort((a, b) => a.label.localeCompare(b.label));
    return [
      ...named,
      {
        id: '',
        label: this.i18n.t('tools.noPlace'),
        tools: here.filter((tool) => tool.worksiteId === null && tool.vehicleId === null),
      },
    ].filter((place) => place.tools.length > 0);
  });
  protected readonly place = computed(
    () => this.places().find((place) => place.id === this.chosen()) ?? null,
  );

  protected day(value: string | null): string {
    return value === null ? '' : this.i18n.formatLocalDate(value);
  }
}
