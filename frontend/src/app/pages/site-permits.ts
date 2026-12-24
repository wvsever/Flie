import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { SiteRegion } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { PrintPaper } from '../shared/print-paper';
import { localToday } from '../shared/today';
import { GuidingTraffic } from './guiding-traffic';
import {
  PERMIT_FILE_MAX_BYTES,
  SITE_PERMIT_KINDS,
  asksGipod,
  permitState,
  signallingNotes,
  type PermitState,
  type SitePermit,
  type SitePermitAnswer,
  type SitePermitKind,
} from './site-permit-rules';

/** Refusals the server explains; its check is the one that counts. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'site-archived': 'sitePermits.siteArchived',
  'too-many-permits': 'sitePermits.tooMany',
  'validUntil:before-start': 'sitePermits.endBeforeStart',
  'file:size': 'products.refused.size',
  'file:type': 'products.refused.type',
  'storage-budget': 'products.refused.budget',
  'no-photo-storage': 'sitePermits.file.noStorage',
  'demo-disabled': 'products.refused.demo',
  'personal-data-key-missing': 'records.error.noKey',
  'stale-version': 'sitePermits.file.stale',
};

const STATUS: Readonly<Record<PermitState, string>> = {
  'not-yet': 'pending',
  valid: 'active',
  ending: 'pending',
  ended: 'expired',
};

type OfficeFieldKey =
  | 'noticePostedOn'
  | 'startLetterSentOn'
  | 'mustStartBy'
  | 'gipodReference'
  | 'gipodRequestedOn'
  | 'gipodEnteredOn';
type OfficeFields = Readonly<Record<OfficeFieldKey, string>>;
const NO_FIELDS: OfficeFields = {
  noticePostedOn: '',
  startLetterSentOn: '',
  mustStartBy: '',
  gipodReference: '',
  gipodRequestedOn: '',
  gipodEnteredOn: '',
};
interface OfficeField {
  key: OfficeFieldKey;
  label: MessageKey;
  hint: MessageKey;
  shown: MessageKey;
  /** Only for a permit on the road of a Flemish site (ADR 0036, 23 December 2026). */
  gipod?: true;
  /** A line of text rather than a day. */
  text?: true;
}
const OFFICE_FIELDS: readonly OfficeField[] = [
  {
    key: 'noticePostedOn',
    label: 'sitePermits.noticePostedOn',
    hint: 'sitePermits.noticePostedHint',
    shown: 'sitePermits.noticePostedShown',
  },
  {
    key: 'startLetterSentOn',
    label: 'sitePermits.startLetterSentOn',
    hint: 'sitePermits.startLetterHint',
    shown: 'sitePermits.startLetterShown',
  },
  {
    key: 'mustStartBy',
    label: 'sitePermits.mustStartBy',
    hint: 'sitePermits.mustStartHint',
    shown: 'sitePermits.mustStartShown',
  },
  {
    key: 'gipodReference',
    label: 'sitePermits.gipodReference',
    hint: 'sitePermits.gipodReferenceHint',
    shown: 'sitePermits.gipodReferenceShown',
    gipod: true,
    text: true,
  },
  {
    key: 'gipodRequestedOn',
    label: 'sitePermits.gipodRequestedOn',
    hint: 'sitePermits.gipodRequestedHint',
    shown: 'sitePermits.gipodRequestedShown',
    gipod: true,
  },
  {
    key: 'gipodEnteredOn',
    label: 'sitePermits.gipodEnteredOn',
    hint: 'sitePermits.gipodEnteredHint',
    shown: 'sitePermits.gipodEnteredShown',
    gipod: true,
  },
];
/** The fields shown, each sent as none when empty; one that is not shown is not sent. */
const fieldsBody = (
  fields: readonly OfficeField[],
  values: OfficeFields,
): Partial<Record<OfficeFieldKey, string | null>> =>
  Object.fromEntries(
    fields.map(({ key }) => [key, values[key].trim() === '' ? null : values[key].trim()]),
  );

/** The name a permit goes by: its kind, or the name given to another kind. */
export function permitName(i18n: I18n, permit: Pick<SitePermit, 'kind' | 'label'>): string {
  return permit.kind === 'other' && permit.label !== null
    ? permit.label
    : i18n.t(`sitePermits.kind.${permit.kind}`);
}

/**
 * A site's municipal and road-authority permits (BC16, ADR 0036) on its page: administrators
 * record, extend and remove them, and type three optional follow-up dates with a short regional
 * explanation, and may store the permit itself as a PDF (ADR 0167); the site's supervisor reads
 * all of it. With the company's choice, the signal person's checklist can be printed. A site with no permit recorded says only that.
 */
@Component({
  selector: 'flie-site-permits',
  imports: [GuidingTraffic, PrintPaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .conditions {
      white-space: pre-line;
    }
    .signalling {
      margin: 0.25rem 0 0;
      padding-left: 1.1rem;
    }
    fieldset {
      display: grid;
      gap: 0.75rem;
      margin: 0;
      padding: 0;
      border: 0;
    }
    fieldset p {
      margin: 0;
    }
    summary,
    .file {
      min-height: 44px;
      padding-block: 0.625rem;
    }
    .file {
      display: inline-block;
    }
    summary {
      cursor: pointer;
    }
  `,
  template: `
    <section class="card" aria-labelledby="permits-heading">
      <h2 id="permits-heading">{{ i18n.t('sitePermits.title') }}</h2>
      <p class="small muted">{{ i18n.t('sitePermits.hint') }}</p>
      @if (answer(); as answer) {
        <ul class="rows">
          @for (permit of answer.permits; track permit.id) {
            <li class="row" [class.row-inactive]="state(permit) === 'ended'">
              <div class="row-main">
                <span class="row-title">
                  {{ name(permit) }}
                  <span class="badge" [attr.data-status]="status(permit)">{{
                    i18n.t(stateKey(permit))
                  }}</span>
                </span>
                <span class="row-meta">
                  {{
                    i18n.t('common.fromTo', {
                      from: i18n.formatLocalDate(permit.validFrom),
                      to: i18n.formatLocalDate(permit.validUntil),
                    })
                  }}
                  @if (permit.authority !== null) {
                    · {{ i18n.t('sitePermits.issuedBy', { authority: permit.authority }) }}
                  }
                  @if (permit.reference !== null) {
                    · {{ i18n.t('sitePermits.referenceShown', { reference: permit.reference }) }}
                  }
                </span>
                @if (permit.conditions !== null) {
                  <span class="row-meta conditions">{{ permit.conditions }}</span>
                }
                @if (followUp(permit); as followUp) {
                  <span class="row-meta">{{ followUp }}</span>
                }
                @if (permit.hasFile) {
                  <span class="row-meta">
                    <a
                      class="file"
                      [href]="'/api/v1/site-permits/' + permit.id + '/file'"
                      download
                      [attr.aria-label]="i18n.t('sitePermits.file.openOne', { name: name(permit) })"
                      >{{ i18n.t('sitePermits.file.open') }}</a
                    >
                  </span>
                }
                @if (canManage()) {
                  <label class="small">
                    {{
                      i18n.t(permit.hasFile ? 'sitePermits.file.replace' : 'sitePermits.file.add')
                    }}
                    <input
                      type="file"
                      accept="application/pdf"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('sitePermits.file.of', { name: name(permit) })"
                      (change)="upload(permit, $any($event.target))"
                    />
                  </label>
                }
                @if (signalling(permit); as notes) {
                  <ul class="small signalling">
                    @for (note of notes; track note) {
                      <li>{{ i18n.t(note) }}</li>
                    }
                    <li class="muted">{{ i18n.t('sitePermits.signalling.about') }}</li>
                  </ul>
                }
              </div>
              @if (canManage()) {
                <div class="row-actions">
                  @if (dating() === permit.id) {
                    <form class="form" (submit)="saveDates($event, permit)">
                      <p class="field-label">
                        {{ i18n.t('sitePermits.editDatesOne', { name: name(permit) }) }}
                      </p>
                      <div class="form-row">
                        @for (field of officeFields(permit.kind); track field.key) {
                          <div class="field grow">
                            <label class="field-label" [for]="field.key + '-' + permit.id">{{
                              i18n.t(field.label)
                            }}</label>
                            <input
                              [id]="field.key + '-' + permit.id"
                              [type]="field.text ? 'text' : 'date'"
                              [attr.maxlength]="field.text ? 40 : null"
                              [value]="edited()[field.key]"
                              (input)="editDate(field.key, $any($event.target).value)"
                            />
                          </div>
                        }
                      </div>
                      <div class="form-row">
                        <button type="submit" class="btn btn-primary" [disabled]="busy()">
                          {{ i18n.t('sitePermits.saveDates') }}
                        </button>
                        <button type="button" class="btn btn-secondary" (click)="dating.set(null)">
                          {{ i18n.t('common.cancel') }}
                        </button>
                      </div>
                    </form>
                  } @else if (extending() === permit.id) {
                    <form class="form" (submit)="extend($event, permit)">
                      <label class="field-label" [for]="'permit-until-' + permit.id">{{
                        i18n.t('sitePermits.extendLabel', { name: name(permit) })
                      }}</label>
                      <div class="form-row">
                        <input
                          [id]="'permit-until-' + permit.id"
                          type="date"
                          required
                          [min]="permit.validFrom"
                          [value]="newUntil()"
                          (input)="newUntil.set($any($event.target).value)"
                        />
                        <button
                          type="submit"
                          class="btn btn-primary"
                          [disabled]="busy() || newUntil() === ''"
                        >
                          {{ i18n.t('sitePermits.extendSave') }}
                        </button>
                        <button
                          type="button"
                          class="btn btn-secondary"
                          (click)="extending.set(null)"
                        >
                          {{ i18n.t('common.cancel') }}
                        </button>
                      </div>
                    </form>
                  } @else {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('sitePermits.extendOne', { name: name(permit) })"
                      (click)="startExtending(permit)"
                    >
                      {{ i18n.t('sitePermits.extend') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('sitePermits.editDatesOne', { name: name(permit) })"
                      (click)="startDating(permit)"
                    >
                      {{ i18n.t('sitePermits.editDates') }}
                    </button>
                    @if (permit.hasFile) {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        [attr.aria-label]="
                          i18n.t('sitePermits.file.removeOne', { name: name(permit) })
                        "
                        (click)="removeFile(permit)"
                      >
                        {{ i18n.t('sitePermits.file.remove') }}
                      </button>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('sitePermits.removeOne', { name: name(permit) })"
                      (click)="remove(permit)"
                    >
                      {{ i18n.t('sitePermits.remove') }}
                    </button>
                  }
                </div>
              }
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('sitePermits.none') }}</li>
          }
        </ul>
        @if (withFile()) {
          <p class="small muted" data-file-note>{{ i18n.t('sitePermits.file.copy') }}</p>
        }
        @if (answer.signalChecklist) {
          <details data-guiding>
            <summary>{{ i18n.t('guiding.open') }}</summary>
            <flie-print-paper />
            <flie-guiding-traffic class="paper-doc" [region]="region()" />
          </details>
        }
      }

      @if (canManage() && siteActive()) {
        <form class="form" (submit)="add($event)">
          <h3 class="small">{{ i18n.t('sitePermits.add') }}</h3>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="permit-kind">{{
                i18n.t('sitePermits.kindField')
              }}</label>
              <select id="permit-kind" (change)="kind.set($any($event.target).value)">
                @for (option of kinds; track option) {
                  <option [value]="option" [selected]="option === kind()">
                    {{ i18n.t(kindKey(option)) }}
                  </option>
                }
              </select>
            </div>
            @if (kind() === 'other') {
              <div class="field grow">
                <label class="field-label" for="permit-label">{{
                  i18n.t('sitePermits.label')
                }}</label>
                <input
                  id="permit-label"
                  required
                  maxlength="60"
                  [value]="label()"
                  (input)="label.set($any($event.target).value)"
                />
              </div>
            }
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="permit-authority">{{
                i18n.t('sitePermits.authority')
              }}</label>
              <input
                id="permit-authority"
                maxlength="80"
                aria-describedby="permit-authority-hint"
                [value]="authority()"
                (input)="authority.set($any($event.target).value)"
              />
              <span id="permit-authority-hint" class="muted small">{{
                i18n.t('sitePermits.authorityHint')
              }}</span>
            </div>
            <div class="field grow">
              <label class="field-label" for="permit-reference">{{
                i18n.t('sitePermits.reference')
              }}</label>
              <input
                id="permit-reference"
                maxlength="40"
                spellcheck="false"
                [value]="reference()"
                (input)="reference.set($any($event.target).value)"
              />
            </div>
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" for="permit-from">{{
                i18n.t('sitePermits.validFrom')
              }}</label>
              <input
                id="permit-from"
                type="date"
                required
                [value]="validFrom()"
                (input)="validFrom.set($any($event.target).value)"
              />
            </div>
            <div class="field grow">
              <label class="field-label" for="permit-until">{{
                i18n.t('sitePermits.validUntil')
              }}</label>
              <input
                id="permit-until"
                type="date"
                required
                [min]="validFrom()"
                [value]="validUntil()"
                (input)="validUntil.set($any($event.target).value)"
              />
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="permit-conditions">{{
              i18n.t('sitePermits.conditions')
            }}</label>
            <textarea
              id="permit-conditions"
              rows="3"
              maxlength="500"
              aria-describedby="permit-conditions-hint"
              [value]="conditions()"
              (input)="conditions.set($any($event.target).value)"
            ></textarea>
            <span id="permit-conditions-hint" class="muted small">{{
              i18n.t('sitePermits.conditionsHint')
            }}</span>
          </div>
          <fieldset>
            <legend class="field-label">{{ i18n.t('sitePermits.officeDates') }}</legend>
            <p class="muted small">{{ i18n.t('sitePermits.officeDatesHint') }}</p>
            @for (field of officeFields(kind()); track field.key) {
              <div class="field">
                <label class="field-label" [for]="'permit-' + field.key">{{
                  i18n.t(field.label)
                }}</label>
                <input
                  [id]="'permit-' + field.key"
                  [type]="field.text ? 'text' : 'date'"
                  [attr.maxlength]="field.text ? 40 : null"
                  [attr.aria-describedby]="'permit-' + field.key + '-hint'"
                  [value]="added()[field.key]"
                  (input)="addDate(field.key, $any($event.target).value)"
                />
                <span [id]="'permit-' + field.key + '-hint'" class="muted small">{{
                  i18n.t(field.hint)
                }}</span>
              </div>
            }
          </fieldset>
          <button type="submit" class="btn btn-primary" [disabled]="busy() || !complete()">
            {{ i18n.t('sitePermits.save') }}
          </button>
        </form>
      }
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
    </section>
  `,
})
export class SitePermits implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly siteId = input.required<string>();
  /** Administrators record, extend and remove; a supervisor only reads. */
  readonly canManage = input(false);
  readonly siteActive = input(true);
  /** The site's recorded region; it picks the signalling notes (null: every region's). */
  readonly region = input<SiteRegion | null>(null);

  protected readonly kinds = SITE_PERMIT_KINDS;
  protected readonly answer = signal<SitePermitAnswer | null>(null);
  private loads = 0;
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly kind = signal<SitePermitKind>('container');
  protected readonly label = signal('');
  protected readonly authority = signal('');
  protected readonly reference = signal('');
  protected readonly validFrom = signal('');
  protected readonly validUntil = signal('');
  protected readonly conditions = signal('');
  protected readonly extending = signal<string | null>(null);
  /** The office's own follow-up dates, typed and never counted (ADR 0036 amendment). */
  protected readonly added = signal<OfficeFields>(NO_FIELDS);
  protected readonly dating = signal<string | null>(null);
  protected readonly edited = signal<OfficeFields>(NO_FIELDS);
  protected readonly newUntil = signal('');
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly withFile = computed(
    () => this.answer()?.permits.some((permit) => permit.hasFile) ?? false,
  );
  protected readonly complete = computed(
    () =>
      this.validFrom() !== '' &&
      this.validUntil() !== '' &&
      (this.kind() !== 'other' || this.label().trim() !== ''),
  );

  ngOnInit(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    const load = ++this.loads;
    try {
      const answer = await this.api.get<SitePermitAnswer>(
        `/site-permits?worksiteId=${this.siteId()}`,
      );
      if (load === this.loads) this.answer.set(answer);
    } catch (error: unknown) {
      if (load === this.loads) this.fail(error);
    }
  }

  protected name(permit: SitePermit): string {
    return permitName(this.i18n, permit);
  }

  protected kindKey(kind: SitePermitKind): MessageKey {
    return `sitePermits.kind.${kind}`;
  }

  protected state(permit: SitePermit): PermitState {
    return permitState(permit, this.today(), this.answer()?.reminderDays ?? 14);
  }

  protected stateKey(permit: SitePermit): MessageKey {
    return `sitePermits.state.${this.state(permit)}`;
  }

  protected status(permit: SitePermit): string {
    return STATUS[this.state(permit)];
  }

  /** The dated, regional notes for a signalling authorisation; null for any other kind. */
  protected signalling(permit: SitePermit): MessageKey[] | null {
    const notes = signallingNotes(permit, this.region());
    return notes.length === 0
      ? null
      : notes.map((note): MessageKey => `sitePermits.signalling.${note}`);
  }

  /** The follow-up fields for a kind of permit here; the GIPOD ones only in Flanders. */
  protected officeFields(kind: SitePermitKind): OfficeField[] {
    const gipod = asksGipod(kind, this.region());
    return OFFICE_FIELDS.filter((field) => field.gipod !== true || gipod);
  }

  /** What the office recorded for its follow-up, on one line; null when there is nothing. */
  protected followUp(permit: SitePermit): string | null {
    const parts = OFFICE_FIELDS.flatMap((field) => {
      const value = permit[field.key];
      if (value === null) return [];
      return [
        field.text === true
          ? this.i18n.t(field.shown, { reference: value })
          : this.i18n.t(field.shown, { date: this.i18n.formatLocalDate(value) }),
      ];
    });
    return parts.length === 0 ? null : parts.join(' · ');
  }

  protected addDate(key: OfficeFieldKey, value: string): void {
    this.added.update((dates) => ({ ...dates, [key]: value }));
  }

  protected editDate(key: OfficeFieldKey, value: string): void {
    this.edited.update((dates) => ({ ...dates, [key]: value }));
  }

  protected startDating(permit: SitePermit): void {
    this.extending.set(null);
    this.edited.set({
      noticePostedOn: permit.noticePostedOn ?? '',
      startLetterSentOn: permit.startLetterSentOn ?? '',
      mustStartBy: permit.mustStartBy ?? '',
      gipodReference: permit.gipodReference ?? '',
      gipodRequestedOn: permit.gipodRequestedOn ?? '',
      gipodEnteredOn: permit.gipodEnteredOn ?? '',
    });
    this.dating.set(permit.id);
  }

  protected async saveDates(event: Event, permit: SitePermit): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      await this.api.send('PATCH', `/site-permits/${permit.id}`, {
        ...fieldsBody(this.officeFields(permit.kind), this.edited()),
        version: permit.version,
      });
      this.dating.set(null);
      this.message.set({ text: this.i18n.t('sitePermits.datesSaved'), error: false });
    });
  }

  protected startExtending(permit: SitePermit): void {
    this.dating.set(null);
    this.newUntil.set(permit.validUntil);
    this.extending.set(permit.id);
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    const optional = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    await this.run(async () => {
      await this.api.send('POST', '/site-permits', {
        id: crypto.randomUUID(),
        worksiteId: this.siteId(),
        kind: this.kind(),
        label: this.kind() === 'other' ? this.label().trim() : null,
        authority: optional(this.authority()),
        reference: optional(this.reference()),
        validFrom: this.validFrom(),
        validUntil: this.validUntil(),
        conditions: optional(this.conditions()),
        ...fieldsBody(this.officeFields(this.kind()), this.added()),
      });
      this.added.set(NO_FIELDS);
      this.label.set('');
      this.reference.set('');
      this.validFrom.set('');
      this.validUntil.set('');
      this.conditions.set('');
      this.message.set({ text: this.i18n.t('sitePermits.saved'), error: false });
    });
  }

  protected async extend(event: Event, permit: SitePermit): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      await this.api.send('PATCH', `/site-permits/${permit.id}`, {
        validUntil: this.newUntil(),
        version: permit.version,
      });
      this.extending.set(null);
      this.message.set({ text: this.i18n.t('sitePermits.extended'), error: false });
    });
  }

  protected async remove(permit: SitePermit): Promise<void> {
    if (!window.confirm(this.i18n.t('sitePermits.confirmRemove', { name: this.name(permit) })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/site-permits/${permit.id}`, { version: permit.version });
      this.message.set({ text: this.i18n.t('sitePermits.removed'), error: false });
    });
  }

  /** Stores the permit itself, or replaces the file there; the server checks it again. */
  protected async upload(permit: SitePermit, input: HTMLInputElement): Promise<void> {
    const file = input.files?.[0];
    input.value = '';
    if (file === undefined) return;
    if (file.size > PERMIT_FILE_MAX_BYTES) {
      this.message.set({ text: this.i18n.t('products.refused.size'), error: true });
      return;
    }
    await this.run(async () => {
      await this.api.send(
        'PUT',
        `/site-permits/${permit.id}/file`,
        new Blob([file], { type: 'application/pdf' }),
      );
      this.message.set({ text: this.i18n.t('sitePermits.file.saved'), error: false });
    });
  }

  protected async removeFile(permit: SitePermit): Promise<void> {
    if (!window.confirm(this.i18n.t('sitePermits.file.confirmRemove', { name: this.name(permit) })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/site-permits/${permit.id}/file`);
      this.message.set({ text: this.i18n.t('sitePermits.file.removed'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      await this.load();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const refusal =
      error instanceof ApiError
        ? (REFUSALS[`${error.field ?? ''}:${error.reason ?? ''}`] ?? REFUSALS[error.reason ?? ''])
        : undefined;
    this.message.set({
      text: this.i18n.t(
        refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
      ),
      error: true,
    });
  }
}
