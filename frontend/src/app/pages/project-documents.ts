import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { preparedDocument } from '../shared/file-upload';
import type { CrewMessageDraft } from '../shared/crew-message-draft';
import { FormField, type FieldOption } from '../shared/form-field';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';
import { ENERGY_PARTS, type EnergyPart } from './energy-rules';
import {
  DOCUMENT_KINDS,
  DOCUMENT_TITLE_MAX,
  SITE_ACCESS,
  type DocumentKind,
  type ProjectDocument,
  type ProjectDocuments,
} from './project-document-rules';

/**
 * A project's documents for administrators (BC40, BC62, ADR 0188): the list with each file to
 * download or remove, and a form to add one. With `parts` it shows only product documents, to add
 * per part of the energy evidence. The page that holds it reads the list again after a change.
 */
@Component({
  selector: 'flie-project-documents',
  imports: [FormField, RouterLink, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    /* The list of choices may not push the row under the Remove button on a phone. */
    [data-document] .row-main {
      flex-basis: 18rem;
      grid-template-columns: minmax(0, 1fr);
    }
    [data-document] .row-actions {
      margin-top: 0.5rem;
    }
    select {
      max-width: 100%;
    }
    fieldset {
      border: 0;
      margin: 0;
      padding: 0;
    }
  `,
  template: `
    <ul class="rows">
      @for (one of shown(); track one.id) {
        <li class="row" data-document>
          <div class="row-main">
            <a
              class="row-title"
              [href]="'/api/v1/project-documents/' + one.id + '/file'"
              download
              >{{ one.title }}</a
            >
            <span class="row-meta">{{ details(one) }}</span>
            @if (parts() === null && one.replaced !== true) {
              <label class="row-meta">
                {{ i18n.t('documents.onSite') }}
                <select
                  [attr.aria-label]="i18n.t('documents.onSiteOf', { name: one.title })"
                  [disabled]="run.busy()"
                  (change)="open(one, $any($event.target).value)"
                >
                  @for (option of accessOptions(); track option.value) {
                    <option
                      [value]="option.value"
                      [selected]="option.value === (one.siteAccess ?? '')"
                    >
                      {{ option.label }}
                    </option>
                  }
                </select>
              </label>
              @if (siteOptions(one); as options) {
                <label class="row-meta">
                  {{ i18n.t('documents.forSite') }}
                  <select
                    [attr.aria-label]="i18n.t('documents.forSiteOf', { name: one.title })"
                    [disabled]="run.busy()"
                    (change)="forSite(one, $any($event.target).value)"
                  >
                    @for (option of options; track option.value) {
                      <option
                        [value]="option.value"
                        [selected]="option.value === (one.onlyWorksiteId ?? '')"
                      >
                        {{ option.label }}
                      </option>
                    }
                  </select>
                </label>
              }
              @if (furtherSites(one); as further) {
                <fieldset>
                  <legend class="row-meta">{{ i18n.t('documents.alsoFor') }}</legend>
                  @for (site of further; track site.id) {
                    <label class="check">
                      <input
                        type="checkbox"
                        [checked]="(one.alsoWorksiteIds ?? []).includes(site.id)"
                        [disabled]="run.busy()"
                        (change)="alsoFor(one, site.id, $any($event.target))"
                      />
                      <span>{{ site.label }}</span>
                    </label>
                  }
                </fieldset>
              }
            }
            @if (parts() === null && one.replaced !== true && one.siteAccess === 'crew') {
              <div class="row-actions">
                @for (site of crewSites(one); track site.id) {
                  <a
                    class="btn btn-secondary"
                    [routerLink]="['/sites', site.id]"
                    [state]="{ crewMessage: crewMessage(one) }"
                    [attr.aria-label]="
                      i18n.t('documents.tellCrewOf', { name: one.title, site: site.label })
                    "
                    >{{ i18n.t('documents.tellCrew', { site: site.label }) }}</a
                  >
                }
              </div>
            }
          </div>
          <button
            type="button"
            class="btn btn-secondary"
            [attr.aria-label]="i18n.t('certificates.removeOne', { name: one.title })"
            [disabled]="run.busy()"
            (click)="remove(one)"
          >
            {{ i18n.t('certificates.remove') }}
          </button>
        </li>
      } @empty {
        <li class="muted">{{ i18n.t('documents.none') }}</li>
      }
    </ul>
    <flie-run-message [run]="run" />
    @if (!stored().ready) {
      <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
    } @else {
      <form class="form" (submit)="$event.preventDefault(); add()">
        @if (parts() === null) {
          <flie-form-field
            name="document-kind"
            kind="select"
            [label]="i18n.t('documents.kind')"
            [options]="kindOptions()"
            [value]="kind()"
            (valueChange)="kind.set($any($event))"
          />
          @if (replaceOptions().length > 1) {
            <flie-form-field
              name="document-replaces"
              kind="select"
              [label]="i18n.t('documents.replaces')"
              [hint]="i18n.t('documents.replacesHint')"
              [options]="replaceOptions()"
              [value]="replaces()"
              (valueChange)="replace($event)"
            />
          }
        } @else {
          <flie-form-field
            name="document-part"
            kind="select"
            [label]="i18n.t('documents.part')"
            [options]="partOptions()"
            [value]="part()"
            (valueChange)="part.set($event)"
          />
        }
        <flie-form-field
          name="document-title"
          [label]="i18n.t('documents.name')"
          [hint]="i18n.t('documents.nameHint')"
          [required]="true"
          [max]="titleMax"
          [value]="title()"
          (valueChange)="title.set($event)"
        />
        <div class="field">
          <label class="field-label" for="document-file">{{ i18n.t('documents.file') }}</label>
          <input
            id="document-file"
            type="file"
            accept="application/pdf,image/*"
            aria-describedby="document-file-hint"
            (change)="pick($event)"
          />
          <p id="document-file-hint" class="small muted">{{ i18n.t('documents.fileHint') }}</p>
        </div>
        <button
          type="submit"
          class="btn btn-primary"
          [disabled]="run.busy() || file() === null || title().trim() === ''"
        >
          {{ i18n.t('documents.add') }}
        </button>
      </form>
    }
  `,
})
export class ProjectDocumentList {
  readonly projectId = input.required<string>();
  readonly stored = input.required<ProjectDocuments>();
  /** Only product documents, for these parts of the energy evidence; null shows every document. */
  readonly parts = input<readonly EnergyPart[] | null>(null);
  /** The project's sites, whose crews can be told about a document they may open. */
  readonly sites = input<readonly Worksite[]>([]);
  readonly changed = output();
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly titleMax = DOCUMENT_TITLE_MAX;

  protected readonly kind = signal<DocumentKind>('product');
  protected readonly part = signal('');
  protected readonly title = signal('');
  /** The id of the document that the new one replaces; empty for none. */
  protected readonly replaces = signal('');
  protected readonly file = signal<File | null>(null);
  protected readonly run = new PageRun(this.i18n, () => {
    this.changed.emit();
    return Promise.resolve();
  });
  /** Kept until its file is stored, so trying again after a lost answer adds nothing twice. */
  private request: { readonly id: string; readonly facts: string; readonly file: File } | null =
    null;

  protected readonly shown = computed(() =>
    this.stored().documents.filter(({ kind }) => this.parts() === null || kind === 'product'),
  );
  protected readonly kindOptions = computed((): FieldOption[] =>
    DOCUMENT_KINDS.map((kind) => ({ value: kind, label: this.i18n.t(`documents.kind.${kind}`) })),
  );
  protected readonly partOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('documents.noPart') },
    ...(this.parts() ?? []).map((part) => ({
      value: part,
      label: this.i18n.t(`energy.part.${part}`),
    })),
  ]);

  /** Only documents that are still the newest can be replaced. */
  protected readonly replaceOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('documents.replacesNone') },
    ...this.stored()
      .documents.filter(({ replaced }) => replaced !== true)
      .map((one) => ({ value: one.id, label: `${one.title} (${this.added(one)})` })),
  ]);

  protected readonly accessOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('documents.access.office') },
    ...SITE_ACCESS.map((value) => ({ value, label: this.i18n.t(`documents.access.${value}`) })),
  ]);

  /** A new version starts with the kind of the older one, and with its name unless one was typed. */
  protected replace(id: string): void {
    this.replaces.set(id);
    const older = this.stored().documents.find((one) => one.id === id);
    if (older === undefined) return;
    this.kind.set(older.kind);
    if (this.title().trim() === '') this.title.set(older.title);
  }

  /** The active sites whose crew may open it. */
  protected crewSites(one: ProjectDocument): Worksite[] {
    const only = one.onlyWorksiteId ?? null;
    const further = one.alsoWorksiteIds ?? [];
    return this.sites().filter(
      ({ id, state }) =>
        state === 'active' && (only === null || id === only || further.includes(id)),
    );
  }

  /** The sites to add to the first one; null while there is no choice beside "every site". */
  protected furtherSites(one: ProjectDocument): Worksite[] | null {
    const only = one.onlyWorksiteId ?? null;
    if (only === null) return null;
    const ticked = one.alsoWorksiteIds ?? [];
    const sites = this.sites().filter(
      ({ id, state }) => id !== only && (state === 'active' || ticked.includes(id)),
    );
    return sites.length > 1 || ticked.length > 0 ? sites : null;
  }

  /** Adds a site or takes it away at once; who may open the document stays. */
  protected async alsoFor(
    one: ProjectDocument,
    site: string,
    box: HTMLInputElement,
  ): Promise<void> {
    // A site that left the project goes from the list with the next change.
    const others = (one.alsoWorksiteIds ?? []).filter(
      (id) => id !== site && this.sites().some((own) => own.id === id),
    );
    const saved = await this.run.do(
      () =>
        this.api.send('PUT', `/project-documents/${one.id}/site-access`, {
          siteAccess: one.siteAccess ?? null,
          alsoWorksiteIds: box.checked ? [...others, site] : others,
        }),
      'documents.siteSaved',
    );
    if (!saved) box.checked = !box.checked;
  }

  /** Every site or one of them; null with a single site, where there is nothing to choose. */
  protected siteOptions(one: ProjectDocument): FieldOption[] | null {
    const only = one.onlyWorksiteId ?? null;
    const sites = this.sites().filter(({ id, state }) => state === 'active' || id === only);
    if (only === null && sites.length < 2) return null;
    return [
      { value: '', label: this.i18n.t('documents.everySite') },
      ...sites.map(({ id, label }) => ({ value: id, label })),
      // Its site was deleted or left the project: nobody on the other sites sees it.
      ...(only === null || sites.some(({ id }) => id === only)
        ? []
        : [{ value: only, label: this.i18n.t('documents.siteGone') }]),
    ];
  }

  /**
   * Keeps a document to one site, to which others can be added, or gives it to every site again; who
   * may open it stays.
   */
  protected async forSite(one: ProjectDocument, value: string): Promise<void> {
    await this.run.do(
      () =>
        this.api.send('PUT', `/project-documents/${one.id}/site-access`, {
          siteAccess: one.siteAccess ?? null,
          onlyWorksiteId: value === '' ? null : value,
        }),
      'documents.siteSaved',
    );
  }

  /** Opens a document to the project's sites, or closes it there (BC40). */
  protected async open(one: ProjectDocument, value: string): Promise<void> {
    await this.run.do(
      () =>
        this.api.send('PUT', `/project-documents/${one.id}/site-access`, {
          siteAccess: value === '' ? null : value,
        }),
      'documents.accessSaved',
    );
  }

  /** The start of a message to a site's crew; the sender reads, changes and sends it there. */
  protected crewMessage(one: ProjectDocument): CrewMessageDraft {
    const older = this.stored().documents.find(({ id }) => id === one.replacesId);
    return {
      kind: 'instruction',
      tomorrow: false,
      body:
        older === undefined
          ? this.i18n.t('documents.crewNew', { name: one.title })
          : this.i18n.t('documents.crewNewVersion', {
              name: one.title,
              older: older.title,
              day: this.added(older),
            }),
    };
  }

  protected details(one: ProjectDocument): string {
    return [
      one.replaced === true ? this.i18n.t('documents.replaced') : null,
      this.i18n.t(`documents.kind.${one.kind}`),
      one.part === null ? null : this.i18n.t(`energy.part.${one.part}`),
      `${one.contentType === 'application/pdf' ? 'PDF' : this.i18n.t('documents.photo')}, ${this.size(one.sizeBytes)}`,
      this.added(one),
    ]
      .filter((text) => text !== null)
      .join(' · ');
  }

  private added(one: ProjectDocument): string {
    return this.i18n.formatLocalDate(localToday(this.company.timeZone(), new Date(one.addedAt)));
  }

  private size(bytes: number): string {
    return `${Math.max(1, Math.round(bytes / 1024)).toLocaleString(this.i18n.locale())} kB`;
  }

  protected pick(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0] ?? null;
    this.file.set(file);
    // The file's own name is a fair first title; it can be changed before adding.
    if (file !== null && this.title().trim() === '')
      this.title.set(file.name.replace(/\.[^.]*$/, '').slice(0, DOCUMENT_TITLE_MAX));
  }

  protected async add(): Promise<void> {
    const file = this.file();
    if (file === null || this.run.busy()) return;
    const bytes = await preparedDocument(file);
    if (typeof bytes === 'string') {
      this.run.message.set({ text: this.i18n.t(bytes), error: true });
      return;
    }
    const older = this.stored().documents.find((one) => one.id === this.replaces());
    const facts = {
      kind: this.parts() === null ? this.kind() : 'product',
      title: this.title().trim(),
      part: ENERGY_PARTS.find((part) => this.parts() !== null && part === this.part()) ?? null,
      ...(this.parts() === null && older !== undefined ? { replacesId: older.id } : {}),
    };
    const same = JSON.stringify(facts);
    if (this.request?.file !== file || this.request.facts !== same)
      this.request = { id: crypto.randomUUID(), facts: same, file };
    const { id } = this.request;
    const added = await this.run.do(async () => {
      await this.api.send('POST', `/projects/${this.projectId()}/documents`, { id, ...facts });
      await this.api.send('PUT', `/project-documents/${id}/file`, bytes);
    }, 'documents.added');
    if (!added) return;
    this.request = null;
    this.replaces.set('');
    this.title.set('');
    this.file.set(null);
    const chooser = document.querySelector<HTMLInputElement>('#document-file');
    if (chooser !== null) chooser.value = '';
  }

  protected async remove(one: ProjectDocument): Promise<void> {
    // Without the newest version, the one before it is the newest again.
    const back = one.replaced !== true && (one.replacesId ?? null) !== null;
    const question = back ? 'documents.confirmRemoveNewest' : 'documents.confirmRemove';
    if (!window.confirm(this.i18n.t(question, { name: one.title }))) return;
    await this.run.do(
      () => this.api.send('DELETE', `/project-documents/${one.id}`),
      'records.removed',
    );
  }
}
