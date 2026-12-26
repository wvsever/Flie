import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  ViewEncapsulation,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Project } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { localToday } from '../shared/today';
import { ProjectDocumentList } from './project-documents';
import type { ProjectDocuments } from './project-document-rules';
import {
  choices,
  ENERGY_PARTS,
  imageUrl,
  linkKey,
  shownLinks,
  type EnergyEvidence,
  type EnergyFile,
  type EnergyPart,
  type EvidenceKind,
  type EvidenceRecord,
  type PartEvidence,
} from './energy-rules';

const EMPTY: EnergyFile = { askedOn: null, givenOn: null, parts: [], version: 0 };

/**
 * What a project's trades used that counts for its energy performance declaration (BC62, ADR
 * 0117), for administrators, while the company collects it: per part a product, a thickness and
 * links to what Flie already holds, and a sheet to print. Flie calculates nothing, sends nothing
 * and does not say that a requirement is met; a gap is named, never refused.
 */
@Component({
  selector: 'flie-project-energy',
  imports: [ProjectDocumentList, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .energy-part {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 2.75rem;
    }
    .energy-part input {
      flex: none;
      width: 1.25rem;
      height: 1.25rem;
      min-height: 0;
    }
    .energy-parts {
      border: 0;
      margin: 0;
      padding: 0;
      min-width: 0;
    }
    .energy-photos {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .energy-photos img {
      max-width: 100%;
      width: 14rem;
      height: auto;
    }
    @media print {
      body.printing-energy * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-energy:has(.energy-sheet)
        :not(:has(.energy-sheet), .energy-sheet, .energy-sheet *) {
        display: none;
      }
      body.printing-energy .energy-sheet,
      body.printing-energy .energy-sheet * {
        visibility: visible;
      }
      body.printing-energy .energy-sheet {
        position: absolute;
        inset: 0 0 auto 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" routerLink="/sites">← {{ i18n.t('energy.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('energy.title') }}</h1>
        <p class="muted">{{ label() }}</p>
        <p class="muted">{{ i18n.t('energy.intro') }}</p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ i18n.t(message.key) }}
        </p>
      }
      @if (stored(); as stored) {
        @if (!stored.enabled) {
          <p class="notice" role="note">
            {{ i18n.t('energy.off') }}
            <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
          </p>
        } @else if (stored.file === null) {
          <section class="card">
            <p>{{ i18n.t('energy.startHint') }}</p>
            <button type="button" class="btn btn-primary" [disabled]="busy()" (click)="save()">
              {{ i18n.t('energy.start') }}
            </button>
          </section>
        } @else {
          <form class="stack" (submit)="$event.preventDefault(); save()">
            <section class="card">
              <fieldset class="energy-parts">
                <legend class="field-label">{{ i18n.t('energy.parts') }}</legend>
                @for (part of parts; track part) {
                  <label class="energy-part">
                    <input
                      type="checkbox"
                      [checked]="chosen().has(part)"
                      (change)="toggle(part, $any($event.target).checked)"
                    />
                    {{ i18n.t(partKey(part)) }}
                  </label>
                }
              </fieldset>
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="energy-asked">{{
                    i18n.t('energy.askedOn')
                  }}</label>
                  <input
                    id="energy-asked"
                    type="date"
                    [max]="today()"
                    [value]="draft().askedOn ?? ''"
                    (input)="setDay('askedOn', $any($event.target).value)"
                  />
                </div>
                <div class="field grow">
                  <label class="field-label" for="energy-given">{{
                    i18n.t('energy.givenOn')
                  }}</label>
                  <input
                    id="energy-given"
                    type="date"
                    [max]="today()"
                    [value]="draft().givenOn ?? ''"
                    (input)="setDay('givenOn', $any($event.target).value)"
                  />
                </div>
              </div>
            </section>
            @if (stored.records.length === 0) {
              <p class="notice" role="note">{{ i18n.t('energy.noRecords') }}</p>
            }
            @for (line of draft().parts; track line.part) {
              <section class="card" [attr.aria-labelledby]="'energy-' + line.part">
                <h2 [id]="'energy-' + line.part">{{ i18n.t(partKey(line.part)) }}</h2>
                @if (line.part === 'insulation') {
                  <p class="muted small">{{ i18n.t('energy.photoTip') }}</p>
                }
                <div class="form-row">
                  <div class="field grow">
                    <label class="field-label" [for]="'energy-product-' + line.part">{{
                      i18n.t('energy.product')
                    }}</label>
                    <input
                      [id]="'energy-product-' + line.part"
                      maxlength="120"
                      [value]="line.product ?? ''"
                      (input)="setProduct(line.part, $any($event.target).value)"
                    />
                  </div>
                  @if (line.part === 'insulation') {
                    <div class="field">
                      <label class="field-label" for="energy-thickness">{{
                        i18n.t('energy.thickness')
                      }}</label>
                      <input
                        id="energy-thickness"
                        type="number"
                        min="1"
                        max="2000"
                        step="1"
                        [value]="line.thicknessMm ?? ''"
                        (input)="setThickness(line.part, $any($event.target).valueAsNumber)"
                      />
                    </div>
                  }
                </div>
                <h3>{{ i18n.t('energy.evidence') }}</h3>
                <ul class="rows">
                  @for (link of links(line); track link.key) {
                    <li class="row">
                      <div class="row-main">
                        @if (link.record; as record) {
                          <span class="row-title">{{ record.label }}</span>
                          <span class="row-meta">{{ details(record) }}</span>
                        } @else {
                          <span class="muted">{{ i18n.t('energy.gone') }}</span>
                        }
                      </div>
                      <div class="row-actions">
                        <button
                          type="button"
                          class="btn btn-secondary"
                          [attr.aria-label]="
                            i18n.t('energy.unlinkOne', {
                              name: link.record?.label ?? i18n.t('energy.gone'),
                            })
                          "
                          (click)="unlink(line.part, link.key)"
                        >
                          {{ i18n.t('energy.unlink') }}
                        </button>
                      </div>
                    </li>
                  } @empty {
                    <li class="muted">{{ i18n.t('energy.evidenceNone') }}</li>
                  }
                </ul>
                @if (groups(line).length > 0 && line.links.length < 20) {
                  <div class="field">
                    <label class="field-label" [for]="'energy-link-' + line.part">{{
                      i18n.t('energy.linkFor', { part: i18n.t(partKey(line.part)) })
                    }}</label>
                    <select
                      [id]="'energy-link-' + line.part"
                      (change)="link(line.part, $any($event.target))"
                    >
                      <option value="">{{ i18n.t('energy.choose') }}</option>
                      @for (group of groups(line); track group.kind) {
                        <optgroup [label]="i18n.t(kindKey(group.kind))">
                          @for (record of group.records; track key(record)) {
                            <option [value]="key(record)">
                              {{ record.label }} · {{ details(record) }}
                            </option>
                          }
                        </optgroup>
                      }
                    </select>
                  </div>
                }
              </section>
            }
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy() || !changed()">
                {{ i18n.t('energy.save') }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="remove()"
              >
                {{ i18n.t('energy.remove') }}
              </button>
            </div>
          </form>

          <section class="card" aria-labelledby="energy-documents">
            <h2 id="energy-documents">{{ i18n.t('energy.documents') }}</h2>
            <p class="muted small">{{ i18n.t('energy.documentsHint') }}</p>
            <flie-project-documents
              [projectId]="id()"
              [stored]="documents()"
              [parts]="partsNamed()"
              (changed)="readDocuments()"
            />
          </section>

          <section class="card" aria-labelledby="energy-preview">
            <h2 id="energy-preview">{{ i18n.t('energy.preview') }}</h2>
            @if (changed()) {
              <p class="muted">{{ i18n.t('energy.unsaved') }}</p>
            }
            <button
              type="button"
              class="btn btn-secondary"
              [disabled]="changed() || stored.file.parts.length === 0"
              (click)="print()"
            >
              {{ i18n.t('energy.print') }}
            </button>
            <article class="energy-sheet stack">
              <h3>{{ i18n.t('energy.sheetTitle', { project: label() }) }}</h3>
              <p>
                {{
                  i18n.t('energy.sheetMade', {
                    company: company.name(),
                    date: i18n.formatLocalDate(today()),
                  })
                }}
              </p>
              @for (line of stored.file.parts; track line.part) {
                <section>
                  <h4>{{ i18n.t(partKey(line.part)) }}</h4>
                  <p>
                    {{ line.product ?? i18n.t('energy.noProduct') }}
                    @if (line.part === 'insulation') {
                      · {{ i18n.t('energy.thickness') }}:
                      {{ line.thicknessMm ?? i18n.t('energy.notRecorded') }}
                    }
                  </p>
                  <ul>
                    @for (link of links(line); track link.key) {
                      @if (link.record; as record) {
                        <li>{{ record.label }} · {{ details(record) }}</li>
                      } @else {
                        <li>{{ i18n.t('energy.gone') }}</li>
                      }
                    } @empty {
                      <li>{{ i18n.t('energy.evidenceNone') }}</li>
                    }
                    @for (sheet of sheets(line.part); track sheet.id) {
                      <li>{{ i18n.t('energy.dataSheet', { name: sheet.title }) }}</li>
                    }
                  </ul>
                  <div class="energy-photos">
                    @for (link of links(line); track link.key) {
                      @if (link.record; as record) {
                        @if (image(record); as url) {
                          <img
                            [src]="url"
                            [alt]="
                              i18n.t('energy.photoAlt', {
                                name: record.label,
                                date: i18n.formatLocalDate(record.day),
                              })
                            "
                          />
                        }
                      }
                    }
                  </div>
                </section>
              }
              <p>{{ i18n.t('energy.sheetNote') }}</p>
            </article>
          </section>
        }
      }
    </div>
  `,
})
export class ProjectEnergy implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  /** Bound from the route parameter. */
  readonly id = input.required<string>();

  protected readonly parts = ENERGY_PARTS;
  protected readonly key = linkKey;
  protected readonly image = imageUrl;
  protected readonly label = signal('');
  /** Null until the server answered. */
  protected readonly stored = signal<EnergyEvidence | null>(null);
  protected readonly documents = signal<ProjectDocuments>({ documents: [], ready: false });
  protected readonly partsNamed = computed(
    () => this.stored()?.file?.parts.map(({ part }) => part) ?? [],
  );
  protected readonly draft = signal<EnergyFile>(EMPTY);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ key: MessageKey; error: boolean } | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly chosen = computed(() => new Set(this.draft().parts.map((line) => line.part)));
  protected readonly changed = computed(
    () => JSON.stringify(this.draft()) !== JSON.stringify(this.stored()?.file ?? EMPTY),
  );

  ngOnInit(): void {
    void this.run(async () => {
      const { projects } = await this.api.get<{ projects: Project[] }>('/projects');
      this.label.set(projects.find((project) => project.id === this.id())?.label ?? '');
      await this.load();
    });
  }

  private path(): string {
    return `/projects/${this.id()}/energy-evidence`;
  }

  private async load(): Promise<void> {
    const stored = await this.api.get<EnergyEvidence>(this.path());
    this.stored.set(stored);
    this.draft.set(stored.file ?? EMPTY);
    if (stored.enabled && stored.file !== null) await this.readDocuments();
  }

  protected async readDocuments(): Promise<void> {
    this.documents.set(await this.api.get<ProjectDocuments>(`/projects/${this.id()}/documents`));
  }

  /** The product documents added for a part, to name on the printed sheet. */
  protected sheets(part: EnergyPart): ProjectDocuments['documents'] {
    return this.documents().documents.filter((one) => one.part === part);
  }

  protected partKey(part: EnergyPart): MessageKey {
    return `energy.part.${part}`;
  }

  protected kindKey(kind: EvidenceKind): MessageKey {
    return `energy.kind.${kind}`;
  }

  protected links(line: PartEvidence): ReturnType<typeof shownLinks> {
    return shownLinks(line, this.stored()?.records ?? []);
  }

  protected groups(line: PartEvidence): ReturnType<typeof choices> {
    return choices(line, this.stored()?.records ?? []);
  }

  protected details(record: EvidenceRecord): string {
    const { quantityThousandths, unit } = record;
    const unitKey = `materials.unit.${unit ?? ''}`;
    const word = this.i18n.t(unitKey as MessageKey);
    return [
      this.i18n.t(`energy.one.${record.kind}`),
      this.i18n.formatLocalDate(record.day),
      quantityThousandths === null
        ? ''
        : `${(quantityThousandths / 1000).toLocaleString(this.i18n.locale())} ${
            word === unitKey ? (unit ?? '') : word
          }`.trim(),
    ]
      .filter((part) => part !== '')
      .join(' · ');
  }

  protected toggle(part: EnergyPart, on: boolean): void {
    this.draft.update((file) => ({
      ...file,
      parts: ENERGY_PARTS.flatMap((known): PartEvidence[] => {
        const line = file.parts.find((one) => one.part === known);
        if (known !== part) return line === undefined ? [] : [line];
        return on ? [line ?? { part, product: null, thicknessMm: null, links: [] }] : [];
      }),
    }));
  }

  private change(part: EnergyPart, next: (line: PartEvidence) => PartEvidence): void {
    this.draft.update((file) => ({
      ...file,
      parts: file.parts.map((line) => (line.part === part ? next(line) : line)),
    }));
  }

  protected setDay(field: 'askedOn' | 'givenOn', value: string): void {
    this.draft.update((file) => ({ ...file, [field]: value === '' ? null : value }));
  }

  protected setProduct(part: EnergyPart, value: string): void {
    this.change(part, (line) => ({ ...line, product: value.trim() === '' ? null : value }));
  }

  protected setThickness(part: EnergyPart, value: number): void {
    this.change(part, (line) => ({ ...line, thicknessMm: Number.isNaN(value) ? null : value }));
  }

  protected link(part: EnergyPart, select: HTMLSelectElement): void {
    const record = this.stored()?.records.find((one) => linkKey(one) === select.value);
    select.value = '';
    if (record === undefined) return;
    const { kind, recordId, line } = record;
    this.change(part, (one) => ({ ...one, links: [...one.links, { kind, recordId, line }] }));
  }

  protected unlink(part: EnergyPart, key: string): void {
    this.change(part, (line) => ({
      ...line,
      links: line.links.filter((link) => linkKey(link) !== key),
    }));
  }

  protected async save(): Promise<void> {
    await this.run(async () => {
      try {
        await this.api.send('PUT', this.path(), this.draft());
      } catch (error: unknown) {
        if (!(error instanceof ApiError) || error.reason !== 'stale-version') throw error;
        await this.load();
        this.message.set({ key: 'energy.stale', error: true });
        return;
      }
      await this.load();
      this.message.set({ key: 'energy.saved', error: false });
    });
  }

  protected async remove(): Promise<void> {
    if (!window.confirm(this.i18n.t('energy.confirmRemove'))) return;
    await this.run(async () => {
      await this.api.send('DELETE', this.path());
      await this.load();
      this.message.set({ key: 'energy.removed', error: false });
    });
  }

  /** Prints the sheet alone, as stored; the browser can save it as a PDF. */
  protected print(): void {
    document.body.classList.add('printing-energy');
    const done = (): void => {
      document.body.classList.remove('printing-energy');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.message.set({
        key:
          error instanceof ApiError && error.reason === 'switched-off'
            ? 'energy.off'
            : error instanceof ApiError
              ? error.messageKey()
              : 'error.generic',
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
