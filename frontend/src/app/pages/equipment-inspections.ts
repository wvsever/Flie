import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { scrollToHash } from '../shared/scroll-to-hash';
import { localToday } from '../shared/today';
import {
  EQUIPMENT_KINDS,
  INSPECTION_RESULTS,
  latestInspections,
  type EquipmentInspection,
  type EquipmentKind,
  type InspectionResult,
} from './inspection-rules';
import type { Tool } from './office-rules';
import { RecordFileList, type InspectionFiles, type RecordFile } from './record-files';
import type { Register } from './register-page';

interface Draft {
  kind: EquipmentKind;
  equipment: string;
  identifier: string;
  worksiteId: string;
  inspectedOn: string;
  inspectedBy: string;
  result: InspectionResult;
  reference: string;
  nextOn: string;
}

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'switched-off': 'equipment.off',
  'too-many-records': 'equipment.tooMany',
  'not-after-today': 'equipment.future',
  order: 'equipment.nextOrder',
};

/**
 * The register of equipment inspections (BC37, ADR 0111), for administrators, while the company
 * keeps one: what was inspected, by which company, what the report concluded and where it is.
 * The next day is typed from the report; Flie knows no interval and blocks nothing.
 */
@Component({
  selector: 'flie-equipment-inspections',
  imports: [RecordFileList, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('equipment.title') }}</h1>
        <p class="muted">{{ i18n.t('equipment.hint') }}</p>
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
      @if (enabled() === false) {
        <p class="notice" role="note">
          {{ i18n.t('equipment.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      }
      @if (enabled()) {
        <section class="card" aria-labelledby="equipment-add">
          <h2 id="equipment-add">{{ i18n.t('equipment.add') }}</h2>
          <form class="form" (submit)="add($event)">
            @if (tools().length > 0) {
              <div class="field">
                <label class="field-label" for="equipment-tool">{{
                  i18n.t('equipment.tool')
                }}</label>
                <select
                  id="equipment-tool"
                  aria-describedby="equipment-tool-hint"
                  (change)="pick($any($event.target).value)"
                >
                  <option value="" [selected]="tool() === null">
                    {{ i18n.t('equipment.noTool') }}
                  </option>
                  @for (one of tools(); track one.id) {
                    <option [value]="one.id" [selected]="one.id === tool()?.id">
                      {{
                        one.identifier === null ? one.name : one.name + ' (' + one.identifier + ')'
                      }}
                    </option>
                  }
                </select>
                <span id="equipment-tool-hint" class="muted small">{{
                  i18n.t('equipment.toolHint')
                }}</span>
              </div>
            }
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="equipment-kind">{{
                  i18n.t('equipment.kind')
                }}</label>
                <select id="equipment-kind" (change)="set('kind', $any($event.target).value)">
                  @for (kind of kinds; track kind) {
                    <option [value]="kind" [selected]="kind === draft().kind">
                      {{ i18n.t(kindKey(kind)) }}
                    </option>
                  }
                </select>
              </div>
              <div class="field grow">
                <label class="field-label" for="equipment-name">{{
                  i18n.t('equipment.name')
                }}</label>
                <input
                  id="equipment-name"
                  required
                  maxlength="80"
                  [value]="draft().equipment"
                  (input)="set('equipment', $any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="equipment-identifier">{{
                  i18n.t('equipment.identifier')
                }}</label>
                <input
                  id="equipment-identifier"
                  maxlength="40"
                  spellcheck="false"
                  [value]="draft().identifier"
                  (input)="set('identifier', $any($event.target).value)"
                />
              </div>
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="equipment-day">{{
                  i18n.t('equipment.inspectedOn')
                }}</label>
                <input
                  id="equipment-day"
                  type="date"
                  required
                  [max]="today()"
                  [value]="draft().inspectedOn"
                  (input)="set('inspectedOn', $any($event.target).value)"
                />
              </div>
              <div class="field grow">
                <label class="field-label" for="equipment-next">{{
                  i18n.t('equipment.nextOn')
                }}</label>
                <input
                  id="equipment-next"
                  type="date"
                  aria-describedby="equipment-next-hint"
                  [value]="draft().nextOn"
                  (input)="set('nextOn', $any($event.target).value)"
                />
                <span id="equipment-next-hint" class="muted small">{{
                  i18n.t('equipment.nextHint')
                }}</span>
                @if (draft().kind === 'lifting') {
                  <p class="muted small" data-lifting>{{ i18n.t('equipment.liftingHint') }}</p>
                }
              </div>
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="equipment-by">{{
                  i18n.t('equipment.inspectedBy')
                }}</label>
                <input
                  id="equipment-by"
                  required
                  maxlength="80"
                  aria-describedby="equipment-by-hint"
                  [value]="draft().inspectedBy"
                  (input)="set('inspectedBy', $any($event.target).value)"
                />
                <span id="equipment-by-hint" class="muted small">{{
                  i18n.t('equipment.inspectedByHint')
                }}</span>
              </div>
              <div class="field grow">
                <label class="field-label" for="equipment-result">{{
                  i18n.t('equipment.result')
                }}</label>
                <select id="equipment-result" (change)="set('result', $any($event.target).value)">
                  @for (result of results; track result) {
                    <option [value]="result" [selected]="result === draft().result">
                      {{ i18n.t(resultKey(result)) }}
                    </option>
                  }
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="field grow">
                <label class="field-label" for="equipment-site">{{
                  i18n.t('equipment.site')
                }}</label>
                <select id="equipment-site" (change)="set('worksiteId', $any($event.target).value)">
                  <option value="" [selected]="draft().worksiteId === ''">
                    {{ i18n.t('equipment.noSite') }}
                  </option>
                  @for (site of activeSites(); track site.id) {
                    <option [value]="site.id" [selected]="site.id === draft().worksiteId">
                      {{ site.label }}
                    </option>
                  }
                </select>
              </div>
              <div class="field grow">
                <label class="field-label" for="equipment-reference">{{
                  i18n.t('equipment.reference')
                }}</label>
                <input
                  id="equipment-reference"
                  maxlength="60"
                  spellcheck="false"
                  [value]="draft().reference"
                  (input)="set('reference', $any($event.target).value)"
                />
              </div>
            </div>
            <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
              {{ i18n.t('equipment.save') }}
            </button>
          </form>
        </section>

        <section class="card" aria-labelledby="equipment-list">
          <h2 id="equipment-list">{{ i18n.t('equipment.list') }}</h2>
          @if (!files().ready) {
            <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
          }
          <ul class="rows">
            @for (line of lines(); track line.inspection.id) {
              <li class="row" [id]="'inspection-' + line.inspection.id">
                <div class="row-main">
                  <span class="row-title">
                    {{ name(line.inspection) }}
                    @if (line.passed) {
                      <span class="badge" data-status="expired">{{
                        i18n.t('equipment.nextPassed')
                      }}</span>
                    }
                    @if (line.latest && line.inspection.result !== 'clear') {
                      <span class="badge" data-status="pending">{{
                        i18n.t(resultKey(line.inspection.result))
                      }}</span>
                    }
                  </span>
                  <span class="row-meta">{{ details(line.inspection) }}</span>
                  <flie-record-files
                    base="/equipment-inspections"
                    [record]="line.inspection.id"
                    [name]="named(line.inspection)"
                    add="equipment.addReport"
                    [files]="filesOf(line.inspection)"
                    [ready]="files().ready"
                    (changed)="refresh()"
                  />
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('equipment.removeOne', {
                        name: name(line.inspection),
                        date: i18n.formatLocalDate(line.inspection.inspectedOn),
                      })
                    "
                    (click)="remove(line.inspection)"
                  >
                    {{ i18n.t('equipment.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('equipment.none') }}</li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export class EquipmentInspections implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);

  protected readonly kinds = EQUIPMENT_KINDS;
  protected readonly results = INSPECTION_RESULTS;
  /** Null until the server answered. */
  protected readonly enabled = signal<boolean | null>(null);
  private readonly inspections = signal<readonly EquipmentInspection[]>([]);
  /** The reports themselves, by inspection. */
  protected readonly files = signal<InspectionFiles>({ files: [], ready: true });
  private readonly sites = signal<readonly Worksite[]>([]);
  protected readonly activeSites = computed(() =>
    this.sites().filter((site) => site.state === 'active'),
  );
  /** The company's tools it still has, to start a line from (BC72, ADR 0138). */
  protected readonly tools = signal<readonly Tool[]>([]);
  protected readonly tool = signal<Tool | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly draft = signal<Draft>(this.empty());
  protected readonly complete = computed(() => {
    const draft = this.draft();
    return (
      draft.equipment.trim() !== '' && draft.inspectedBy.trim() !== '' && draft.inspectedOn !== ''
    );
  });
  /** Latest inspection first; only an equipment's latest one can be past its next day. */
  protected readonly lines = computed(() => {
    const latest = new Set(latestInspections(this.inspections()).map(({ id }) => id));
    return this.inspections().map((inspection) => ({
      inspection,
      latest: latest.has(inspection.id),
      passed:
        latest.has(inspection.id) && inspection.nextOn !== null && inspection.nextOn < this.today(),
    }));
  });
  /** Kept until the line is saved or edited, so sending the same line again adds it once. */
  private sendId: string = crypto.randomUUID();

  ngOnInit(): void {
    void this.run(async () => {
      this.sites.set((await this.api.get<{ worksites: Worksite[] }>('/worksites')).worksites);
      await this.loadTools();
    }).then(() => {
      scrollToHash('inspection-');
    });
  }

  private async loadTools(): Promise<void> {
    const { records } = await this.api.get<Register<Tool>>('/tools');
    this.tools.set(records.filter(({ goneOn }) => goneOn === null));
  }

  /** Fills in what the tools list already says; everything can still be changed. */
  protected pick(id: string): void {
    const tool = this.tools().find((one) => one.id === id) ?? null;
    this.tool.set(tool);
    if (tool === null) return;
    this.sendId = crypto.randomUUID();
    const here = this.activeSites().some((site) => site.id === tool.worksiteId);
    this.draft.update((draft) => ({
      ...draft,
      kind: tool.kind === 'scaffold' ? 'scaffold' : draft.kind,
      equipment: tool.name,
      identifier: tool.identifier ?? '',
      worksiteId: here ? (tool.worksiteId ?? '') : '',
    }));
  }

  /**
   * Puts the report's next day on the tool, so nobody types it twice. An older report than the
   * latest one changes nothing. False when the tool could not be changed; the inspection stands.
   */
  private async passOn(tool: Tool, inspectedOn: string, nextOn: string | null): Promise<boolean> {
    const newer = this.inspections().some(
      (one) =>
        one.inspectedOn > inspectedOn &&
        one.equipment.toLowerCase() === tool.name.toLowerCase() &&
        (one.identifier ?? '').toLowerCase() === (tool.identifier ?? '').toLowerCase(),
    );
    if (newer || tool.nextInspectionOn === nextOn) return true;
    try {
      await this.api.send('PUT', `/tools/${tool.id}`, { ...tool, nextInspectionOn: nextOn });
      return true;
    } catch {
      return false;
    }
  }

  private empty(): Draft {
    return {
      kind: 'lifting',
      equipment: '',
      identifier: '',
      worksiteId: '',
      inspectedOn: localToday(this.company.timeZone()),
      inspectedBy: '',
      result: 'clear',
      reference: '',
      nextOn: '',
    };
  }

  protected set(field: keyof Draft, value: string): void {
    this.sendId = crypto.randomUUID();
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected kindKey(kind: EquipmentKind): MessageKey {
    return `equipment.kind.${kind}`;
  }

  protected resultKey(result: InspectionResult): MessageKey {
    return `equipment.result.${result}`;
  }

  protected name(inspection: EquipmentInspection): string {
    return inspection.identifier === null
      ? inspection.equipment
      : `${inspection.equipment} (${inspection.identifier})`;
  }

  /** With its day, because one piece of equipment has many reports. */
  protected named(inspection: EquipmentInspection): string {
    return `${this.name(inspection)}, ${this.i18n.formatLocalDate(inspection.inspectedOn)}`;
  }

  protected filesOf(inspection: EquipmentInspection): RecordFile[] {
    return this.files().files.filter(({ inspectionId }) => inspectionId === inspection.id);
  }

  protected details(inspection: EquipmentInspection): string {
    const day = (value: string): string => this.i18n.formatLocalDate(value);
    return [
      this.i18n.t(this.kindKey(inspection.kind)),
      this.i18n.t('equipment.inspectedShown', {
        date: day(inspection.inspectedOn),
        company: inspection.inspectedBy,
      }),
      this.i18n.t(this.resultKey(inspection.result)),
      inspection.nextOn === null
        ? ''
        : this.i18n.t('equipment.nextShown', { date: day(inspection.nextOn) }),
      this.sites().find((site) => site.id === inspection.worksiteId)?.label ?? '',
      inspection.reference === null
        ? ''
        : this.i18n.t('safetyRecords.referenceShown', { reference: inspection.reference }),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    const draft = this.draft();
    const optional = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    await this.run(async () => {
      await this.api.send('POST', '/equipment-inspections', {
        id: this.sendId,
        kind: draft.kind,
        equipment: draft.equipment.trim(),
        identifier: optional(draft.identifier),
        worksiteId: optional(draft.worksiteId),
        inspectedOn: draft.inspectedOn,
        inspectedBy: draft.inspectedBy.trim(),
        result: draft.result,
        reference: optional(draft.reference),
        nextOn: optional(draft.nextOn),
      });
      this.sendId = crypto.randomUUID();
      this.draft.set(this.empty());
      const tool = this.tool();
      this.tool.set(null);
      const passed =
        tool === null || (await this.passOn(tool, draft.inspectedOn, optional(draft.nextOn)));
      this.message.set({
        text: this.i18n.t(
          tool === null
            ? 'equipment.saved'
            : passed
              ? 'equipment.savedTool'
              : 'equipment.savedToolFailed',
        ),
        error: !passed,
      });
      if (tool !== null) await this.loadTools();
    });
  }

  protected async remove(inspection: EquipmentInspection): Promise<void> {
    if (!window.confirm(this.i18n.t('equipment.confirmRemove', { name: this.name(inspection) })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/equipment-inspections/${inspection.id}`);
      this.message.set({ text: this.i18n.t('equipment.removed'), error: false });
    });
  }

  /** After a file was added or removed; its own line says how that went. */
  protected refresh(): void {
    void this.run(() => Promise.resolve());
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      const [register, files] = await Promise.all([
        this.api.get<{ enabled: boolean; inspections: EquipmentInspection[] }>(
          '/equipment-inspections',
        ),
        this.api.get<InspectionFiles>('/equipment-inspection-files'),
      ]);
      this.files.set(files);
      this.inspections.set(register.inspections);
      this.enabled.set(register.enabled);
    } catch (error: unknown) {
      const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
      this.message.set({
        text: this.i18n.t(
          refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
