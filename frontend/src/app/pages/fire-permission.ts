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
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { CrewMessageDraft } from '../shared/crew-message-draft';
import { shiftDays } from '../shared/today';
import { PhotoQueue } from '../offline/photo-queue';
import { sendOwnedPhotos } from '../offline/send-owned-photos';
import {
  FIRE_KINDS,
  FIRE_PLACE_MAX,
  FIRE_TEXT_MAX,
  fireAdvice,
  NO_FIRE_PERMISSION,
  SIGNED_COPY_PHOTOS,
  type FireKind,
  type FirePermission,
  type FirePermissionFields,
  type FirePermissionPage,
} from './fire-permission-rules';
import { FirePermissionSheet } from './fire-permission-sheet';
import { SiteLogPhotos } from './site-log-photos';
import type { SiteSafetyRecord } from './site-safety-records';

const REASONS: Readonly<Record<string, MessageKey>> = {
  'stale-version': 'fire.error.stale',
  future: 'fire.error.future',
  'before-start': 'fire.error.beforeStart',
};

const DONE_DAYS = [
  { field: 'risksSentOn', label: 'fire.risksSentOn' },
  { field: 'informationReceivedOn', label: 'fire.informationReceivedOn' },
  { field: 'crewToldOn', label: 'fire.crewToldOn' },
] as const;

/**
 * Fire permission and safety information of a work order in a customer's business (BC61,
 * ADR 0121). Two marks first; only for a business that stays in use do the rest and the paper for
 * the customer appear. The office or the site's supervisor records what went back and forth. The
 * customer decides whether its permission is needed; nothing here holds the work.
 */
@Component({
  selector: 'flie-fire-permission',
  imports: [RouterLink, FirePermissionSheet, SiteLogPhotos],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      border: 0;
      padding: 0;
      margin: 0;
    }
    textarea {
      width: 100%;
      min-height: 5rem;
      padding: 0.75rem;
      font: inherit;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--muted);
      border-radius: 8px;
      resize: vertical;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        @if (page(); as p) {
          <p>
            <a [routerLink]="['/sites', p.workOrder.worksiteId]">{{ i18n.t('fire.back') }}</a>
          </p>
        }
        <h1>{{ i18n.t('fire.title') }}</h1>
        @if (page(); as p) {
          <p class="muted">
            {{ p.workOrder.title }} · {{ p.workOrder.worksiteLabel }} ·
            {{
              i18n.t('workOrders.planned', { date: i18n.formatLocalDate(p.workOrder.plannedOn) })
            }}
          </p>
        }
      </header>

      @if (message(); as m) {
        <p class="notice" [class.notice-error]="m.error" [attr.role]="m.error ? 'alert' : 'status'">
          {{ m.text }}
        </p>
      }

      @if (page(); as p) {
        <section class="card" aria-labelledby="fire-record-heading">
          <h2 id="fire-record-heading">{{ i18n.t('fire.recordTitle') }}</h2>
          <form class="form" (submit)="save($event)">
            <label class="choice">
              <input
                type="checkbox"
                [checked]="fields().inBusiness"
                (change)="set({ inBusiness: $any($event.target).checked })"
              />
              {{ i18n.t('fire.inBusiness') }}
            </label>
            <label class="choice">
              <input
                type="checkbox"
                [checked]="fields().fireRisk"
                (change)="set({ fireRisk: $any($event.target).checked })"
              />
              {{ i18n.t('fire.fireRisk') }}
            </label>
            @if (advice().length > 0) {
              <div class="notice small" role="note" data-fire-advice>
                @for (key of advice(); track key) {
                  <p>{{ i18n.t(key) }}</p>
                }
              </div>
            }
            @if (fields().inBusiness) {
              <fieldset class="field">
                <legend class="field-label">{{ i18n.t('fire.employs') }}</legend>
                @for (answer of answers; track answer) {
                  <label class="choice">
                    <input
                      type="radio"
                      name="fire-employs"
                      [value]="answer"
                      [checked]="fields().customerEmploys === answer"
                      (change)="set({ customerEmploys: answer })"
                    />
                    {{ i18n.t(answerKey(answer)) }}
                  </label>
                }
              </fieldset>
              @if (fields().fireRisk) {
                <fieldset class="field">
                  <legend class="field-label">{{ i18n.t('fire.kinds') }}</legend>
                  @for (kind of kinds; track kind) {
                    <label class="choice">
                      <input
                        type="checkbox"
                        [checked]="fields().kinds.includes(kind)"
                        (change)="toggle(kind)"
                      />
                      {{ i18n.t(kindKey(kind)) }}
                    </label>
                  }
                </fieldset>
              }
              <div class="field">
                <label class="field-label" for="fire-risks">{{ i18n.t('fire.risks') }}</label>
                <textarea
                  id="fire-risks"
                  [attr.maxlength]="textMax"
                  [value]="fields().risks ?? ''"
                  (input)="set({ risks: $any($event.target).value })"
                ></textarea>
              </div>
              <div class="field">
                <label class="field-label" for="fire-measures">{{ i18n.t('fire.measures') }}</label>
                <textarea
                  id="fire-measures"
                  [attr.maxlength]="textMax"
                  [value]="fields().measures ?? ''"
                  (input)="set({ measures: $any($event.target).value })"
                ></textarea>
              </div>
              @if (assessment(); as a) {
                <p>
                  <button type="button" class="btn btn-secondary" (click)="refer(a)">
                    {{ i18n.t('fire.addAssessment', { subject: a.subject }) }}
                  </button>
                </p>
              }
              <h3>{{ i18n.t('fire.papers') }}</h3>
              <div class="form-row">
                @for (day of doneDays; track day.field) {
                  <div class="field grow">
                    <label class="field-label" [for]="'fire-' + day.field">{{
                      i18n.t(day.label)
                    }}</label>
                    <input
                      [id]="'fire-' + day.field"
                      type="date"
                      [max]="today()"
                      [value]="fields()[day.field] ?? ''"
                      (input)="setDay(day.field, $any($event.target).value)"
                    />
                  </div>
                }
              </div>
              @if (crewMessage(); as draft) {
                <p>
                  <a
                    class="btn btn-secondary"
                    [routerLink]="['/sites', p.workOrder.worksiteId]"
                    [state]="{ crewMessage: draft }"
                    >{{ i18n.t('fire.tellCrew') }}</a
                  >
                </p>
                <p class="small muted">{{ i18n.t('fire.tellCrewHint') }}</p>
              }
              <div class="form-row">
                <div class="field grow">
                  <label class="field-label" for="fire-signedOn">{{
                    i18n.t(fields().fireRisk ? 'fire.signedOn' : 'fire.signedInfoOn')
                  }}</label>
                  <input
                    id="fire-signedOn"
                    type="date"
                    [max]="today()"
                    [value]="fields().signedOn ?? ''"
                    (input)="setDay('signedOn', $any($event.target).value)"
                  />
                </div>
                @if (fields().fireRisk) {
                  <div class="field grow">
                    <label class="field-label" for="fire-validFrom">{{
                      i18n.t('fire.validFrom')
                    }}</label>
                    <input
                      id="fire-validFrom"
                      type="date"
                      [value]="fields().validFrom ?? ''"
                      (input)="setDay('validFrom', $any($event.target).value)"
                    />
                  </div>
                  <div class="field grow">
                    <label class="field-label" for="fire-validUntil">{{
                      i18n.t('fire.validUntil')
                    }}</label>
                    <input
                      id="fire-validUntil"
                      type="date"
                      [value]="fields().validUntil ?? ''"
                      (input)="setDay('validUntil', $any($event.target).value)"
                    />
                  </div>
                }
              </div>
              @if (fields().fireRisk) {
                <p class="small muted">{{ i18n.t('fire.validHint') }}</p>
              }
              <div class="field">
                <label class="field-label" for="fire-place">{{ i18n.t('fire.paperPlace') }}</label>
                <input
                  id="fire-place"
                  autocomplete="off"
                  [maxLength]="placeMax"
                  [value]="fields().paperPlace ?? ''"
                  (input)="set({ paperPlace: $any($event.target).value })"
                />
              </div>
            }
            <button type="submit" class="btn btn-primary" [disabled]="busy()">
              {{ i18n.t('fire.save') }}
            </button>
          </form>
          @if (p.record; as r) {
            <p class="small muted">
              {{ i18n.t('fire.updated', { name: r.updatedByName, date: moment(r.updatedAt) }) }}
            </p>
          }
          <p class="small muted">{{ i18n.t('fire.noHold') }}</p>
        </section>
        @if (p.signedCopy; as copy) {
          <section class="card" aria-labelledby="fire-copy-heading">
            <h2 id="fire-copy-heading">{{ i18n.t('fire.copy.title') }}</h2>
            <p class="small muted">{{ i18n.t('fire.copy.hint') }}</p>
            @if (p.record === null) {
              <p>{{ i18n.t('fire.copy.saveFirst') }}</p>
            } @else {
              <flie-site-log-photos
                [owner]="path()"
                [name]="i18n.t('fire.copy.title')"
                [photos]="copy.photos"
                [most]="most"
                [ready]="copy.ready"
                (changed)="copiesChanged()"
              />
            }
          </section>
        }
        @if (fields().inBusiness) {
          <section class="card" aria-labelledby="fire-sheet-heading">
            <h2 id="fire-sheet-heading">{{ i18n.t('fire.sheet.title') }}</h2>
            <p class="small muted">{{ i18n.t('fire.sheet.hint') }}</p>
            <flie-fire-permission-sheet [page]="p" [fields]="fields()" />
          </section>
        }
      }
    </div>
  `,
})
export default class FirePermissionPageComponent implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly queue = inject(PhotoQueue);

  /** The work order, from the route. */
  readonly id = input.required<string>();

  protected readonly kinds = FIRE_KINDS;
  protected readonly most = SIGNED_COPY_PHOTOS;
  protected readonly answers = ['yes', 'no', 'unknown'] as const;
  protected readonly doneDays = DONE_DAYS;
  protected readonly textMax = FIRE_TEXT_MAX;
  protected readonly placeMax = FIRE_PLACE_MAX;

  protected readonly page = signal<FirePermissionPage | null>(null);
  protected readonly fields = signal<FirePermissionFields>(NO_FIRE_PERMISSION);
  /** The site's latest recorded risk assessment (ADR 0089), to refer to it. */
  protected readonly assessment = signal<SiteSafetyRecord | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly today = computed(() =>
    new Intl.DateTimeFormat('en-CA', { timeZone: this.company.timeZone() }).format(new Date()),
  );
  protected readonly advice = computed(() => {
    const p = this.page();
    return p === null ? [] : fireAdvice(this.fields(), p.workOrder.country, p.otherContractors);
  });

  /** The start of a crew message; one can only be sent for today or tomorrow. */
  protected readonly crewMessage = computed<CrewMessageDraft | null>(() => {
    const order = this.page()?.workOrder;
    const tomorrow = order?.plannedOn === shiftDays(this.today(), 1);
    if (order === undefined || (!tomorrow && order.plannedOn !== this.today())) return null;
    return { body: this.i18n.t('fire.crewMessage', { work: order.title }), tomorrow };
  });

  ngOnInit(): void {
    void this.load()
      .then(() => this.queue.load())
      .then(async () => {
        if (this.page()?.signedCopy && (await this.sendCopies()) === 'sent')
          await this.readCopies();
      });
  }

  private sendCopies(): ReturnType<typeof sendOwnedPhotos> {
    return sendOwnedPhotos(this.queue, new Set([this.path()]));
  }

  /** One was added on this device, or removed at the server. */
  protected async copiesChanged(): Promise<void> {
    await this.sendCopies();
    await this.readCopies();
  }

  /** Reads the photos again; what is typed on the form stays. */
  private async readCopies(): Promise<void> {
    try {
      const { signedCopy } = await this.api.get<FirePermissionPage>(this.path());
      this.page.update((page) => (page === null ? page : { ...page, signedCopy }));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async load(): Promise<void> {
    try {
      const page = await this.api.get<FirePermissionPage>(this.path());
      this.page.set(page);
      this.fields.set(page.record ?? NO_FIRE_PERMISSION);
      await this.loadAssessment(page.workOrder.worksiteId);
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private async loadAssessment(worksiteId: string): Promise<void> {
    try {
      const { records } = await this.api.get<{ records: SiteSafetyRecord[] }>(
        `/worksites/${worksiteId}/safety-records`,
      );
      this.assessment.set(records.find((record) => record.kind === 'risk-assessment') ?? null);
    } catch {
      // Only the shortcut is missing; the text can still be typed.
    }
  }

  protected path(): string {
    return `/work-orders/${this.id()}/fire-permission`;
  }

  protected set(patch: Partial<FirePermissionFields>): void {
    this.fields.update((fields) => ({ ...fields, ...patch }));
  }

  protected setDay(field: keyof FirePermissionFields, value: string): void {
    this.set({ [field]: value === '' ? null : value });
  }

  protected toggle(kind: FireKind): void {
    const chosen = this.fields().kinds;
    this.set({
      kinds: FIRE_KINDS.filter((each) => (each === kind) !== chosen.includes(each)),
    });
  }

  /** Adds a line below what is typed; nothing typed is replaced. */
  protected refer(assessment: SiteSafetyRecord): void {
    const line = this.i18n.t('fire.assessmentLine', {
      subject: assessment.subject,
      date: this.i18n.formatLocalDate(assessment.doneOn),
    });
    const typed = (this.fields().measures ?? '').trimEnd();
    if (typed.includes(line)) return;
    this.set({ measures: (typed === '' ? line : `${typed}\n${line}`).slice(0, FIRE_TEXT_MAX) });
  }

  protected answerKey(answer: FirePermissionFields['customerEmploys']): MessageKey {
    return `fire.employs.${answer}`;
  }

  protected kindKey(kind: FireKind): MessageKey {
    return `fire.kind.${kind}`;
  }

  protected moment(iso: string): string {
    return this.i18n.formatDate(iso, this.company.timeZone());
  }

  protected async save(event: Event): Promise<void> {
    event.preventDefault();
    this.message.set(null);
    this.busy.set(true);
    try {
      const { inBusiness, customerEmploys, fireRisk, kinds, risks, measures } = this.fields();
      const { risksSentOn, informationReceivedOn, crewToldOn, signedOn } = this.fields();
      const { validFrom, validUntil, paperPlace } = this.fields();
      const saved = await this.api.send<FirePermission>('PUT', this.path(), {
        version: this.page()?.record?.version ?? 0,
        inBusiness,
        customerEmploys,
        fireRisk,
        kinds,
        risks,
        measures,
        risksSentOn,
        informationReceivedOn,
        crewToldOn,
        signedOn,
        validFrom,
        validUntil,
        paperPlace,
      });
      this.page.update((page) => (page === null ? page : { ...page, record: saved }));
      this.fields.set(saved);
      this.message.set({ text: this.i18n.t('fire.saved'), error: false });
    } catch (error: unknown) {
      // Someone else saved first: show what they saved, so the next save starts from it.
      if (error instanceof ApiError && error.reason === 'stale-version') await this.load();
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const key =
      error instanceof ApiError
        ? (REASONS[error.reason ?? ''] ?? error.messageKey())
        : 'error.generic';
    this.message.set({ text: this.i18n.t(key), error: true });
  }
}
