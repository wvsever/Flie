import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { VehicleView, Worksite } from '../api/models';
import { formatEuro } from '../shared/expense-receipts';
import { ListSearch } from '../shared/list-search';
import { matchesSearch } from '../shared/site-search';
import { shiftDays } from '../shared/today';
import {
  CONFORMITIES,
  dayOff,
  HIRE_DAYS,
  hireDays,
  OWNERSHIPS,
  PAPER_DAYS,
  stillOnHire,
  TOOL_KINDS,
  type Tool,
} from './office-rules';
import { PrintButton } from './print-button';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';
import { ToolPlaceList } from './tool-place-list';
import { ToolPlaces } from './tool-places';

const HIRE_FIELDS = ['owner', 'hiredOn', 'hireEndsOn', 'dayCostCents'] as const;

/**
 * Tools and hired machines (BC72, ADR 0138), for administrators: what the company owns or hires,
 * at which site or in which vehicle it is, when a hire ends and when the next inspection is due.
 * A tool is never linked to a person. Flie knows no hire contract and no inspection interval.
 */
@Component({
  selector: 'flie-tools',
  imports: [RouterLink, RegisterForm, PrintButton, ToolPlaceList, ToolPlaces, ListSearch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('tools.title') }}</h1>
        <p class="muted">{{ i18n.t('tools.hint') }}</p>
        <p>
          <a routerLink="/worker-items">{{ i18n.t('workerItems.title') }}</a> ·
          <a routerLink="/damage-files">{{ i18n.t('damage.title') }}</a> ·
          <a routerLink="/equipment-abroad">{{ i18n.t('abroadTools.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled()) {
        @if (scannedId !== null) {
          <section class="card" aria-labelledby="tool-scanned" data-scanned>
            <h2 id="tool-scanned">{{ i18n.t('tools.labels.scanned') }}</h2>
            @if (scanned(); as tool) {
              <p>
                <strong>{{ label(tool) }}</strong>
                @for (badge of badges(tool); track badge.text) {
                  <span class="badge" [attr.data-status]="badge.tone">{{ badge.text }}</span>
                }
              </p>
              <p class="small muted">{{ details(tool) }}</p>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="edit(tool)"
              >
                {{ i18n.t('tools.labels.change') }}
              </button>
            } @else {
              <p>{{ i18n.t('tools.labels.unknown') }}</p>
            }
          </section>
        }
        <section class="card" aria-labelledby="tool-form">
          <h2 id="tool-form">{{ i18n.t(editing() === null ? 'tools.add' : 'tools.changing') }}</h2>
          <flie-register-form
            prefix="tool"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null"
            (saved)="saveTool($event)"
            (cancelled)="reset()"
          />
          <p class="small muted">{{ i18n.t('tools.ownHint') }}</p>
        </section>
        <section class="card" aria-labelledby="tool-hire">
          <h2 id="tool-hire">{{ i18n.t('tools.onHire') }}</h2>
          @if (onHire().length === 0) {
            <p class="muted">{{ i18n.t('tools.nothingHired') }}</p>
          } @else {
            <flie-print-button [sheet]="sheet" />
            <article
              #sheet
              class="print-sheet"
              tabindex="0"
              [attr.aria-label]="i18n.t('tools.onHire')"
            >
              <h3>{{ i18n.t('tools.sheet', { company: company.name(), date: date(today()) }) }}</h3>
              <table>
                <thead>
                  <tr>
                    <th scope="col">{{ i18n.t('tools.name') }}</th>
                    <th scope="col">{{ i18n.t('tools.owner') }}</th>
                    <th scope="col">{{ i18n.t('tools.place') }}</th>
                    <th scope="col">{{ i18n.t('tools.hireEndsOn') }}</th>
                    <th scope="col">{{ i18n.t('tools.soFar') }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (tool of onHire(); track tool.id) {
                    <tr>
                      <td>{{ label(tool) }}</td>
                      <td>{{ tool.owner ?? '…' }}</td>
                      <td>{{ place(tool) }}</td>
                      <td>{{ hireEnd(tool) }}</td>
                      <td>{{ cost(tool) }}</td>
                    </tr>
                  }
                </tbody>
              </table>
              <p class="small">{{ i18n.t('tools.costHint') }}</p>
            </article>
          }
        </section>
        @if (gone() < records().length) {
          <flie-tool-place-list
            [tools]="records()"
            [sites]="sites()"
            [vehicles]="vehicles()"
            [today]="today()"
          />
        }
        <section class="card" aria-labelledby="tool-list">
          <h2 id="tool-list">{{ i18n.t('tools.list') }}</h2>
          <flie-list-search
            fieldId="tools-search"
            [hint]="i18n.t('tools.searchHint')"
            [shown]="shownTools().length"
            [total]="listedTools().length"
            [query]="query()"
            (queryChange)="query.set($event)"
          />
          <ul class="rows">
            @for (tool of shownTools(); track tool.id) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ label(tool) }}
                    @for (badge of badges(tool); track badge.text) {
                      <span class="badge" [attr.data-status]="badge.tone">{{ badge.text }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ details(tool) }}</span>
                  <flie-tool-places [tool]="tool" [sites]="sites()" [vehicles]="vehicles()" />
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.changeOne', { name: label(tool) })"
                    (click)="edit(tool)"
                  >
                    {{ i18n.t('office.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.removeOne', { name: label(tool) })"
                    (click)="remove(tool, label(tool))"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('tools.none') }}</li>
            }
          </ul>
          @if (gone() > 0) {
            <button
              type="button"
              class="link-button"
              [attr.aria-pressed]="all()"
              (click)="all.set(!all())"
            >
              {{ i18n.t('tools.gone', { count: gone() }) }}
            </button>
          }
        </section>
      }
    </div>
  `,
})
export class Tools extends RegisterPage<Tool> {
  protected readonly path = '/tools';
  protected readonly sites = signal<readonly Worksite[]>([]);
  protected readonly vehicles = signal<readonly VehicleView[]>([]);
  protected readonly all = signal(false);
  /** The tool whose label was scanned (`?tool=`); null when the page was opened another way. */
  protected readonly scannedId = inject(ActivatedRoute).snapshot.queryParamMap.get('tool');
  protected readonly scanned = computed(
    () => this.records().find((tool) => tool.id === this.scannedId) ?? null,
  );
  protected readonly onHire = computed(() => stillOnHire(this.records()));
  protected readonly gone = computed(
    () => this.records().filter((tool) => tool.goneOn !== null).length,
  );
  protected readonly listedTools = computed(() =>
    this.records().filter((tool) => this.all() || tool.goneOn === null),
  );
  protected readonly query = signal('');
  protected readonly shownTools = computed(() =>
    this.listedTools().filter((tool) =>
      matchesSearch(this.query(), [this.label(tool), this.details(tool)]),
    ),
  );
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'kind',
      label: 'tools.kind',
      type: 'select',
      required: true,
      options: TOOL_KINDS.map((value) => ({ value, label: this.i18n.t(`tools.kind.${value}`) })),
    },
    { name: 'name', label: 'tools.name', type: 'text', max: 80, required: true },
    { name: 'identifier', label: 'tools.identifier', type: 'text', max: 40 },
    {
      name: 'worksiteId',
      label: 'tools.site',
      hint: 'tools.placeHint',
      type: 'select',
      options: this.sites()
        .filter((site) => site.state === 'active' || site.id === this.editing()?.worksiteId)
        .map((site) => ({ value: site.id, label: site.label })),
    },
    {
      name: 'vehicleId',
      label: 'tools.vehicle',
      type: 'select',
      options: this.vehicles().map((vehicle) => ({ value: vehicle.id, label: vehicle.label })),
    },
    { name: 'placedOn', label: 'tools.placedOn', type: 'date', max: this.today() },
    {
      name: 'ownership',
      label: 'tools.ownership',
      type: 'select',
      required: true,
      options: OWNERSHIPS.map((value) => ({
        value,
        label: this.i18n.t(`tools.ownership.${value}`),
      })),
    },
    { name: 'owner', label: 'tools.owner', type: 'text', max: 80 },
    { name: 'hiredOn', label: 'tools.hiredOn', type: 'date' },
    { name: 'hireEndsOn', label: 'tools.hireEndsOn', type: 'date' },
    { name: 'dayCostCents', label: 'tools.dayCost', type: 'euro' },
    {
      name: 'goneOn',
      label: 'tools.goneOn',
      hint: 'tools.goneHint',
      type: 'date',
      max: this.today(),
    },
    {
      name: 'nextInspectionOn',
      label: 'tools.nextInspectionOn',
      hint: 'tools.inspectionHint',
      type: 'date',
    },
    {
      name: 'conformity',
      label: 'tools.conformity',
      type: 'select',
      required: true,
      options: CONFORMITIES.map((value) => ({
        value,
        label: this.i18n.t(`tools.conformity.${value}`),
      })),
    },
    { name: 'conformityPlace', label: 'tools.conformityPlace', type: 'text', max: 100 },
  ]);

  protected override async prepare(): Promise<void> {
    const [sites, vehicles] = await Promise.all([
      this.api.get<{ worksites: Worksite[] }>('/worksites'),
      this.api.get<{ vehicles: VehicleView[] }>('/vehicles'),
    ]);
    this.sites.set(sites.worksites);
    this.vehicles.set(vehicles.vehicles);
  }
  /** An own tool keeps no hire facts, also after it was entered as hired by mistake. */
  protected saveTool(fields: FieldValues): Promise<void> {
    // A tool that was just added must be in sight.
    if (this.editing() === null) this.query.set('');
    return this.save(
      fields['ownership'] === 'own'
        ? { ...fields, ...Object.fromEntries(HIRE_FIELDS.map((name) => [name, null])) }
        : fields,
    );
  }
  protected label(tool: Tool): string {
    return tool.identifier === null ? tool.name : `${tool.name} (${tool.identifier})`;
  }
  protected place(tool: Tool): string {
    return (
      this.sites().find((site) => site.id === tool.worksiteId)?.label ??
      this.vehicles().find((vehicle) => vehicle.id === tool.vehicleId)?.label ??
      this.i18n.t('tools.noPlace')
    );
  }
  protected hireEnd(tool: Tool): string {
    if (tool.hireEndsOn === null) return '…';
    const day = this.date(tool.hireEndsOn);
    return dayOff(tool.hireEndsOn) ? `${day}. ${this.i18n.t('office.dayOff')}` : day;
  }
  protected cost(tool: Tool): string {
    const days = hireDays(tool, this.today());
    if (days === null) return '…';
    const counted = this.i18n.t('tools.days', { count: days });
    return tool.dayCostCents === null
      ? counted
      : `${counted}: ${formatEuro(days * tool.dayCostCents, this.i18n.locale())}`;
  }
  protected badges(tool: Tool): { readonly text: string; readonly tone: string }[] {
    if (tool.goneOn !== null)
      return [
        {
          text: this.i18n.t('tools.goneShown', { date: this.date(tool.goneOn) }),
          tone: 'archived',
        },
      ];
    const today = this.today();
    const badge = (
      day: string | null,
      days: number,
      passed: string,
      soon: string,
    ): ReturnType<Tools['badges']> =>
      day === null || day > shiftDays(today, days)
        ? []
        : [{ text: day < today ? passed : soon, tone: day < today ? 'expired' : 'pending' }];
    const site = this.sites().find((one) => one.id === tool.worksiteId);
    return [
      // Easily forgotten there, and a hired machine keeps costing money.
      ...(site === undefined || site.state === 'active'
        ? []
        : [{ text: this.i18n.t('tools.siteClosed'), tone: 'expired' }]),
      ...badge(
        tool.hireEndsOn,
        HIRE_DAYS,
        this.i18n.t('tools.hirePassed'),
        this.i18n.t('tools.hireSoon'),
      ),
      ...badge(
        tool.nextInspectionOn,
        PAPER_DAYS,
        this.i18n.t('tools.inspectionPassed'),
        this.i18n.t('tools.inspectionSoon'),
      ),
    ];
  }
  protected details(tool: Tool): string {
    return [
      this.i18n.t(`tools.kind.${tool.kind}`),
      this.i18n.t(`tools.ownership.${tool.ownership}`),
      tool.owner,
      this.place(tool),
      tool.hireEndsOn === null
        ? null
        : this.i18n.t('tools.hireShown', { date: this.hireEnd(tool) }),
      tool.nextInspectionOn === null
        ? null
        : this.i18n.t('tools.inspectionShown', { date: this.date(tool.nextInspectionOn) }),
      this.i18n.t(`tools.conformity.${tool.conformity}`),
      tool.conformityPlace,
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
}
