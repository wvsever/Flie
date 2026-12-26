import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { FormField, type FieldOption } from '../shared/form-field';
import { resizeForUpload } from '../shared/photo-resize';
import { shiftDays } from '../shared/today';
import { KNOWN, PROTECTION, type Protection } from './accident-rules';
import { DAMAGE_KINDS } from './office-rules';

interface ReportForm {
  readonly siteLabel: string;
  readonly today: string;
  readonly accident: boolean;
  readonly damage: boolean;
  readonly crew: readonly { readonly id: string; readonly displayName: string }[];
}
type Kind = 'accident' | 'damage';
type Values = Readonly<Record<string, string>>;

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'switched-off': 'siteReport.error.off',
  'site-archived': 'siteReport.error.archived',
  'too-many-records': 'siteReport.error.full',
  'too-many-photos': 'siteReport.error.photos',
  'storage-budget': 'siteReport.error.storage',
  'not-supervised': 'siteReport.error.notSupervised',
  'not-on-site': 'siteReport.error.notOnSite',
  'not-after-today': 'siteReport.error.future',
  'personal-data-key-missing': 'records.error.noKey',
};

/**
 * A supervisor enters an accident, or damage and theft, from the site (BC37, BC73, ADR 0200). The
 * line goes to the office's log or file, which the supervisor does not read back. Nothing is kept
 * on the phone: an accident is about somebody's health, so sending needs a connection.
 */
@Component({
  selector: 'flie-site-report',
  imports: [FormField, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 0;
    }
    .worn {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr));
      gap: 0 1rem;
    }
    .worn label {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 2.75rem;
    }
    .worn input {
      flex: none;
      width: 1.25rem;
      height: 1.25rem;
      min-height: 0;
      margin: 0;
    }
  `,
  template: `
    <div class="page">
      <a class="back-link" [routerLink]="['/sites', id()]">← {{ i18n.t('siteCondition.back') }}</a>
      <header class="page-header">
        <h1>{{ i18n.t('siteReport.title') }}</h1>
        @if (form(); as form) {
          <p class="muted">{{ form.siteLabel }}</p>
        }
        <p class="muted">{{ i18n.t('siteReport.hint') }}</p>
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
      @if (form(); as form) {
        @if (!form.accident && !form.damage) {
          <p class="notice" role="note">{{ i18n.t('siteReport.error.off') }}</p>
        }
        @if (form.accident) {
          <section class="card" aria-labelledby="report-accident">
            <h2 id="report-accident">{{ i18n.t('siteReport.accident') }}</h2>
            <p class="notice small" role="note">{{ i18n.t('siteReport.call') }}</p>
            <form class="form" (submit)="send($event, 'accident')">
              <div class="form-row">
                <flie-form-field
                  class="grow"
                  name="accident-day"
                  kind="date"
                  [label]="i18n.t('accidents.day')"
                  [required]="true"
                  [min]="firstDay()"
                  [max]="form.today"
                  [value]="day()"
                  (valueChange)="pickDay($event)"
                />
                <flie-form-field
                  class="grow"
                  name="accident-time"
                  kind="time"
                  [label]="i18n.t('accidents.time')"
                  [required]="true"
                  [value]="value('accident', 'happenedAt')"
                  (valueChange)="set('accident', 'happenedAt', $event.slice(0, 5))"
                />
              </div>
              <flie-form-field
                name="accident-worker"
                kind="select"
                [label]="i18n.t('accidents.worker')"
                [hint]="i18n.t('siteReport.crewHint')"
                [required]="true"
                [options]="crew()"
                [value]="value('accident', 'workerId')"
                (valueChange)="set('accident', 'workerId', $event)"
              />
              <flie-form-field
                name="accident-activity"
                kind="area"
                [max]="300"
                [label]="i18n.t('accidents.activity')"
                [required]="true"
                [value]="value('accident', 'activity')"
                (valueChange)="set('accident', 'activity', $event)"
              />
              <flie-form-field
                name="accident-event"
                kind="area"
                [max]="500"
                [label]="i18n.t('accidents.event')"
                [hint]="i18n.t('accidents.eventHint')"
                [required]="true"
                [value]="value('accident', 'event')"
                (valueChange)="set('accident', 'event', $event)"
              />
              <fieldset>
                <legend class="field-label">{{ i18n.t('accidents.protection') }}</legend>
                <div class="worn">
                  @for (item of protection; track item) {
                    <label>
                      <input
                        type="checkbox"
                        [checked]="worn().includes(item)"
                        (change)="wear(item, $any($event.target).checked)"
                      />
                      {{ i18n.t(protectionKey(item)) }}
                    </label>
                  }
                </div>
              </fieldset>
              <div class="form-row">
                @for (question of questions; track question) {
                  <flie-form-field
                    class="grow"
                    kind="select"
                    [name]="'accident-' + question"
                    [label]="i18n.t(questionKey(question))"
                    [options]="answers()"
                    [value]="value('accident', question) || 'unknown'"
                    (valueChange)="set('accident', question, $event)"
                  />
                }
              </div>
              <flie-form-field
                name="accident-measures"
                kind="area"
                [max]="300"
                [label]="i18n.t('accidents.measures')"
                [value]="value('accident', 'measures')"
                (valueChange)="set('accident', 'measures', $event)"
              />
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('siteReport.send') }}
              </button>
            </form>
          </section>
        }
        @if (form.damage) {
          <section class="card" aria-labelledby="report-damage">
            <h2 id="report-damage">{{ i18n.t('siteReport.damage') }}</h2>
            <p class="notice small" role="note">{{ i18n.t('damage.never') }}</p>
            <form class="form" (submit)="send($event, 'damage')">
              <div class="form-row">
                <flie-form-field
                  class="grow"
                  name="damage-kind"
                  kind="select"
                  [label]="i18n.t('damage.kind')"
                  [required]="true"
                  [options]="kinds()"
                  [value]="value('damage', 'kind')"
                  (valueChange)="set('damage', 'kind', $event)"
                />
                <flie-form-field
                  class="grow"
                  name="damage-day"
                  kind="date"
                  [label]="i18n.t('damage.happenedOn')"
                  [required]="true"
                  [min]="firstDay()"
                  [max]="form.today"
                  [value]="value('damage', 'happenedOn') || form.today"
                  (valueChange)="set('damage', 'happenedOn', $event)"
                />
                <flie-form-field
                  class="grow"
                  name="damage-time"
                  kind="time"
                  [label]="i18n.t('damage.happenedAt')"
                  [value]="value('damage', 'happenedAt')"
                  (valueChange)="set('damage', 'happenedAt', $event.slice(0, 5))"
                />
              </div>
              <flie-form-field
                name="damage-place"
                [max]="160"
                [label]="i18n.t('damage.place')"
                [required]="true"
                [value]="values().damage['place'] ?? form.siteLabel"
                (valueChange)="set('damage', 'place', $event)"
              />
              <flie-form-field
                name="damage-description"
                kind="area"
                [max]="1500"
                [label]="i18n.t('damage.description')"
                [hint]="i18n.t('damage.descriptionHint')"
                [required]="true"
                [value]="value('damage', 'description')"
                (valueChange)="set('damage', 'description', $event)"
              />
              @if (tools().length > 1) {
                <flie-form-field
                  name="damage-tool"
                  kind="select"
                  [label]="i18n.t('damage.tool')"
                  [options]="tools()"
                  [value]="value('damage', 'toolId')"
                  (valueChange)="set('damage', 'toolId', $event)"
                />
              }
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('siteReport.send') }}
              </button>
            </form>
            @if (file() !== null) {
              <div class="field" data-photos>
                <label class="field-label" for="damage-photo">{{
                  i18n.t('siteReport.photo')
                }}</label>
                <input
                  id="damage-photo"
                  type="file"
                  accept="image/*"
                  aria-describedby="damage-photo-hint"
                  [disabled]="busy()"
                  (change)="upload($any($event.target))"
                />
                <span id="damage-photo-hint" class="muted small">{{
                  i18n.t('siteReport.photoHint')
                }}</span>
              </div>
            }
          </section>
        }
      }
    </div>
  `,
})
export default class SiteReport implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The site, from the address. */
  readonly id = input.required<string>();

  protected readonly protection = PROTECTION;
  protected readonly questions = ['police', 'thirdParty', 'witnesses'] as const;
  protected readonly form = signal<ReportForm | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ key: MessageKey; error: boolean } | null>(null);
  protected readonly values = signal<Readonly<Record<Kind, Values>>>({ accident: {}, damage: {} });
  protected readonly worn = signal<readonly Protection[]>([]);
  /** The day of the accident; the crew to choose from is that of this day. */
  protected readonly day = signal('');
  /** The damage file just sent, which can still get photos. */
  protected readonly file = signal<string | null>(null);
  private readonly siteTools = signal<readonly { readonly id: string; readonly name: string }[]>(
    [],
  );
  /** The last report sent and its id: sending the very same one again adds it once. */
  private last = { id: '', body: '' };

  protected readonly firstDay = computed(() => shiftDays(this.form()?.today ?? '', -6));
  protected readonly crew = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('accidents.chooseWorker') },
    ...(this.form()?.crew ?? []).map(({ id, displayName }) => ({ value: id, label: displayName })),
  ]);
  protected readonly tools = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('siteReport.noTool') },
    ...this.siteTools().map(({ id, name }) => ({ value: id, label: name })),
  ]);
  protected readonly kinds = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('siteReport.choose') },
    ...DAMAGE_KINDS.map((value) => ({ value, label: this.i18n.t(`damage.kind.${value}`) })),
  ]);
  protected readonly answers = computed((): FieldOption[] =>
    KNOWN.map((value) => ({ value, label: this.i18n.t(`accidents.known.${value}`) })),
  );

  ngOnInit(): void {
    void this.run(async () => {
      const form = await this.api.get<ReportForm>(`/worksites/${this.id()}/site-reports`);
      if (form.damage)
        this.siteTools.set(
          (
            await this.api.get<{ tools: { id: string; name: string }[] }>(
              `/worksites/${this.id()}/tools`,
            )
          ).tools,
        );
      this.day.set(form.today);
      this.form.set(form);
      return null;
    });
  }

  protected value(kind: Kind, field: string): string {
    return this.values()[kind][field] ?? '';
  }
  protected set(kind: Kind, field: string, value: string): void {
    this.values.update((all) => ({ ...all, [kind]: { ...all[kind], [field]: value } }));
  }
  protected wear(item: Protection, on: boolean): void {
    const now = this.worn();
    this.worn.set(PROTECTION.filter((code) => (code === item ? on : now.includes(code))));
  }
  protected protectionKey(item: Protection): MessageKey {
    return `accidents.protection.${item}`;
  }
  protected questionKey(question: 'police' | 'thirdParty' | 'witnesses'): MessageKey {
    return `accidents.${question}`;
  }

  protected pickDay(day: string): void {
    this.day.set(day);
    const { today } = this.form() ?? { today: '' };
    if (day < this.firstDay() || day > today) return;
    void this.run(async () => {
      const form = await this.api.get<ReportForm>(
        `/worksites/${this.id()}/site-reports?day=${day}`,
      );
      if (this.day() !== day) return null;
      this.form.set(form);
      // Somebody of another day's crew is no longer chosen.
      if (!form.crew.some(({ id }) => id === this.value('accident', 'workerId')))
        this.set('accident', 'workerId', '');
      return null;
    });
  }

  protected send(event: Event, kind: Kind): void {
    event.preventDefault();
    const optional = (field: string): string | null => this.value(kind, field).trim() || null;
    const fields =
      kind === 'accident'
        ? {
            kind,
            workerId: this.value(kind, 'workerId'),
            happenedOn: this.day(),
            happenedAt: this.value(kind, 'happenedAt'),
            activity: this.value(kind, 'activity').trim(),
            event: this.value(kind, 'event').trim(),
            protection: this.worn(),
            police: optional('police') ?? 'unknown',
            thirdParty: optional('thirdParty') ?? 'unknown',
            witnesses: optional('witnesses') ?? 'unknown',
            measures: optional('measures'),
          }
        : {
            kind: this.value(kind, 'kind'),
            happenedOn: optional('happenedOn') ?? this.form()?.today,
            happenedAt: optional('happenedAt'),
            place: (this.values().damage['place'] ?? this.form()?.siteLabel ?? '').trim(),
            description: this.value(kind, 'description').trim(),
            toolId: optional('toolId'),
          };
    const body = JSON.stringify(fields);
    if (this.last.body !== body) this.last = { id: crypto.randomUUID(), body };
    const { id } = this.last;
    void this.run(async () => {
      await this.api.send('POST', `/worksites/${this.id()}/site-reports`, { id, ...fields });
      this.last = { id: '', body: '' };
      this.values.update((all) => ({ ...all, [kind]: {} }));
      if (kind === 'accident') this.worn.set([]);
      else this.file.set(id);
      return kind === 'accident' ? 'siteReport.sentAccident' : 'siteReport.sentDamage';
    });
  }

  protected upload(input: HTMLInputElement): void {
    const image = input.files?.[0];
    const file = this.file();
    input.value = '';
    if (image === undefined || file === null) return;
    void this.run(async () => {
      let small: Blob;
      try {
        small = await resizeForUpload(image);
      } catch {
        throw new ApiError(422, 'type', 'image');
      }
      await this.api.send('PUT', `/damage-files/${file}/photos/${crypto.randomUUID()}`, small);
      return 'siteReport.photoSent';
    });
  }

  private async run(action: () => Promise<MessageKey | null>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      const key = await action();
      if (key !== null) this.message.set({ key, error: false });
    } catch (error: unknown) {
      const known = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
      this.message.set({
        key: known ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
