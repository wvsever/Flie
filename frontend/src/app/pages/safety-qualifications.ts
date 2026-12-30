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
import { Api, ApiError } from '../api/api';
import type {
  ExemptionGround,
  SafetyKind,
  SafetyProfile,
  SafetyQualification,
  TrainingLevel,
} from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import type { Validity } from './dossier-rules';
import {
  SAFETY_KINDS,
  TRAINING_LEVELS,
  exemptionReasonsFor,
  hasFixedValidity,
  isAsbestosKind,
  noExemption,
  pc124Refresher,
  safetyValidity,
  suggestedEnd,
  type Refresher,
} from './safety-rules';
import { safetyKindKey } from './safety-text';

const BADGE: Readonly<Record<Validity, string>> = {
  valid: 'active',
  ending: 'pending',
  ended: 'expired',
  future: 'draft',
};

/**
 * One worker's safety qualifications and exemptions in the dossier, for administrators (BC8,
 * ADR 0039): each with how it stands today, a form to correct its last day or withdraw it, and a
 * form to add one. References and dates only; no copies of certificates. For basic safety
 * training the form offers the decree's exemption grounds, and the PC 124 agreement's for a
 * worker marked as a PC 124 blue-collar worker, each saying it needs proof; it says the decree
 * sets no fixed date; and, for a marked worker, it shows the PC 124 refresher-due date with its
 * source (ADR 0039, amendment of 5 December 2026), unknown for a training before 1 April 2022
 * with the date it would be if that training counts under art. 6 (owner decision of 8 December
 * 2026), unknown for an exemption on a ground outside art. 6 of the PC 124 agreement, and that a
 * new VCA diploma counts as the refresher (art. 11/1, § 4; Fable review, 7 December 2026).
 * Marking a worker is optional. A diisocyanate training carries its level, and the form suggests a
 * last day five years on, which the office may change (BC49, ADR 0114).
 */
@Component({
  selector: 'flie-safety-qualifications',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      margin-top: 0.75rem;
    }
    form {
      display: grid;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }
    summary {
      padding: 0.6rem 0;
    }
  `,
  template: `
    <h4 class="small">{{ i18n.t('safety.title') }}</h4>
    @if (error(); as error) {
      <p class="notice notice-error small" role="alert">{{ error }}</p>
    }
    <ul class="rows">
      @for (record of records(); track record.id) {
        <li class="row">
          <div class="row-main">
            <span class="row-title">
              {{ kindText(record) }}
              <span class="badge" [attr.data-status]="badge(record)">{{
                i18n.t(validityKey(record))
              }}</span>
              @if (record.exemptionReason !== null) {
                <span class="badge">{{ i18n.t('safety.exempt') }}</span>
              }
            </span>
            <span class="row-meta">{{ details(record) }}</span>
            @if (editing() === record.id) {
              <form novalidate (submit)="save($event, record)">
                <label class="small">
                  <span>{{ i18n.t('safety.validUntil') }}</span>
                  <input
                    type="date"
                    name="validUntil"
                    [value]="validUntil()"
                    (input)="validUntil.set(value($event))"
                  />
                </label>
                <div class="row-actions">
                  <button type="submit" class="btn btn-primary" [disabled]="busy()">
                    {{ i18n.t('dossier.save') }}
                  </button>
                  <button type="button" class="btn btn-secondary" (click)="editing.set(null)">
                    {{ i18n.t('dossier.cancel') }}
                  </button>
                </div>
              </form>
            }
          </div>
          @if (editing() !== record.id) {
            <div class="row-actions">
              <button
                type="button"
                class="btn btn-secondary"
                [attr.aria-label]="i18n.t('dossier.changeOf', { document: kindText(record) })"
                (click)="edit(record)"
              >
                {{ i18n.t('dossier.change') }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="i18n.t('dossier.withdrawOf', { document: kindText(record) })"
                (click)="withdraw(record)"
              >
                {{ i18n.t('dossier.withdraw') }}
              </button>
            </div>
          }
        </li>
      } @empty {
        <li class="row small muted">{{ i18n.t('safety.none') }}</li>
      }
    </ul>
    @if (refresher(); as refresher) {
      <p class="small" [class.notice]="refresher.state === 'soon' || refresher.state === 'past'">
        {{ refresherText(refresher) }}
        @if (refresher.state !== 'not-known') {
          <span class="muted">{{ i18n.t('safety.refresher.source') }}</span>
        }
      </p>
    }
    <details>
      <summary class="small">{{ i18n.t('safety.profile') }}</summary>
      <form novalidate (submit)="saveProfile($event)">
        <p class="small muted">{{ i18n.t('safety.profileHint') }}</p>
        <label class="check small">
          <input
            type="checkbox"
            name="pc124"
            [checked]="pc124()"
            (change)="pc124.set(isChecked($event))"
          />
          {{ i18n.t('safety.pc124') }}
        </label>
        <label class="small">
          <span>{{ i18n.t('safety.sectorEntry') }}</span>
          <input
            type="date"
            name="sectorEntryOn"
            [value]="sectorEntry()"
            (input)="sectorEntry.set(value($event))"
          />
        </label>
        <div class="row-actions">
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('dossier.save') }}
          </button>
        </div>
      </form>
    </details>
    <details>
      <summary class="small">{{ i18n.t('safety.add') }}</summary>
      <form
        novalidate
        (submit)="add($event)"
        [attr.aria-label]="i18n.t('safety.addFor', { name: workerName() })"
      >
        <label class="small">
          <span>{{ i18n.t('safety.kind') }}</span>
          <select name="kind" (change)="asKind($event)">
            @for (choice of kinds; track choice) {
              <option [value]="choice" [selected]="choice === kind()">
                {{ i18n.t(kindKey(choice)) }}
              </option>
            }
          </select>
        </label>
        <label class="small">
          <span>{{ i18n.t(kind() === 'other' ? 'safety.labelRequired' : 'safety.label') }}</span>
          <input name="label" maxlength="60" [value]="label()" (input)="label.set(value($event))" />
        </label>
        @if (kind() === 'diisocyanate-training') {
          <label class="small">
            <span>{{ i18n.t('safety.level') }}</span>
            <select name="trainingLevel" (change)="asLevel($event)">
              <option value="" [selected]="level() === null">
                {{ i18n.t('safety.level.none') }}
              </option>
              @for (choice of levels; track choice) {
                <option [value]="choice" [selected]="choice === level()">
                  {{ i18n.t(levelKey(choice)) }}
                </option>
              }
            </select>
          </label>
        }
        @if (!noExemption(kind())) {
          <label class="check small">
            <input
              type="checkbox"
              name="exempt"
              [checked]="exempt()"
              (change)="exempt.set(isChecked($event))"
            />
            {{ i18n.t('safety.exemption') }}
          </label>
        }
        @if (exempt() && reasons().length > 0) {
          <label class="small">
            <span>{{ i18n.t('safety.exemptionChoice') }}</span>
            <select name="exemptionChoice" (change)="chooseReason($event)">
              <option value="" [selected]="ground() === null">
                {{ i18n.t('safety.exemptionChoice.own') }}
              </option>
              @for (choice of reasons(); track choice) {
                <option [value]="choice" [selected]="ground() === choice">
                  {{ i18n.t(reasonKey(choice)) }}
                </option>
              }
            </select>
          </label>
        }
        @if (exempt()) {
          <label class="small">
            <span>{{ i18n.t('safety.exemptionReason') }}</span>
            <input
              name="exemptionReason"
              maxlength="160"
              [value]="reason()"
              (input)="reason.set(value($event))"
            />
          </label>
        } @else {
          <label class="small">
            <span>{{ i18n.t('safety.issuer') }}</span>
            <input
              name="issuer"
              maxlength="60"
              [value]="issuer()"
              (input)="issuer.set(value($event))"
            />
          </label>
          <label class="small">
            <span>{{ i18n.t('safety.reference') }}</span>
            <input
              name="reference"
              maxlength="40"
              [value]="reference()"
              (input)="reference.set(value($event))"
            />
          </label>
        }
        <label class="small">
          <span>{{ i18n.t(exempt() ? 'safety.exemptFrom' : 'safety.obtainedOn') }}</span>
          <input
            type="date"
            name="obtainedOn"
            [value]="obtainedOn()"
            (input)="setObtained(value($event))"
          />
        </label>
        <label class="small">
          <span>{{ i18n.t('safety.validUntil') }}</span>
          <input
            type="date"
            name="newValidUntil"
            [value]="newValidUntil()"
            (input)="newValidUntil.set(value($event))"
          />
        </label>
        @if (kind() === 'basic-safety' && !exempt()) {
          <p class="small muted">{{ i18n.t('safety.attestationDate') }}</p>
        }
        @if (mayCount()) {
          <p class="notice small" role="note" data-may-count>{{ i18n.t('safety.mayCount') }}</p>
        }
        @if (kind() === 'basic-safety' && profile()?.pc124BlueCollar === true) {
          <p class="small muted">{{ i18n.t('safety.basicSafetyWhere') }}</p>
          <p class="small muted">{{ i18n.t('safety.refresher.newVca') }}</p>
        }
        @if (kind() === 'diisocyanate-training') {
          <p class="small muted">{{ i18n.t('safety.fiveYears') }}</p>
        }
        @if (kind() === 'dust-instruction') {
          <p class="small muted">{{ i18n.t('safety.dustYear') }}</p>
        }
        @if (isAsbestosKind(kind())) {
          <p class="small muted">{{ i18n.t('safety.asbestosYear') }}</p>
        }
        @if (kind() === 'first-aid') {
          <p class="small muted">{{ i18n.t('safety.firstAidYear') }}</p>
        }
        @if (!fixedValidity()) {
          <p class="small muted">{{ i18n.t('safety.noFixedValidity') }}</p>
        }
        <div class="row-actions">
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('dossier.addButton') }}
          </button>
        </div>
      </form>
    </details>
  `,
})
export class SafetyQualifications {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly records = input.required<readonly SafetyQualification[]>();
  /** Whether the company marked the worker as a PC 124 blue-collar worker; null when not. */
  readonly profile = input<SafetyProfile | null>(null);
  readonly workerId = input.required<string>();
  readonly workerName = input.required<string>();
  readonly today = input.required<string>();
  /** After a change, so the page reads the records again. */
  readonly changed = output();

  protected readonly kinds = SAFETY_KINDS;
  protected readonly levels = TRAINING_LEVELS;
  protected readonly level = signal<TrainingLevel | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly editing = signal<string | null>(null);
  protected readonly validUntil = signal('');

  protected readonly kind = signal<SafetyKind>('basic-safety');
  protected readonly label = signal('');
  protected readonly exempt = signal(false);
  protected readonly reason = signal('');
  protected readonly issuer = signal('');
  protected readonly reference = signal('');
  protected readonly obtainedOn = signal('');
  protected readonly newValidUntil = signal('');

  protected readonly kindKey = safetyKindKey;
  protected readonly noExemption = noExemption;
  protected readonly isAsbestosKind = isAsbestosKind;
  /** The decree's exemption reasons for the chosen kind; none for most kinds. */
  protected readonly reasons = computed(() =>
    exemptionReasonsFor(this.kind(), this.profile()?.pc124BlueCollar === true),
  );
  protected readonly fixedValidity = computed(() => hasFixedValidity(this.kind()));
  protected readonly ground = signal<ExemptionGround | null>(null);
  /** A first basic safety training of a PC 124 worker, when an earlier one may count instead. */
  protected readonly mayCount = computed(
    () =>
      this.kind() === 'basic-safety' &&
      !this.exempt() &&
      this.profile()?.pc124BlueCollar === true &&
      !this.records().some((record) => record.kind === 'basic-safety'),
  );
  protected readonly refresher = computed(() =>
    pc124Refresher(this.records(), this.profile(), this.today()),
  );
  /** The profile form, set from what is stored whenever it is read again. */
  protected readonly pc124 = signal(false);
  protected readonly sectorEntry = signal('');

  constructor() {
    effect(() => {
      const profile = this.profile();
      untracked(() => {
        this.pc124.set(profile?.pc124BlueCollar ?? false);
        this.sectorEntry.set(profile?.sectorEntryOn ?? '');
      });
    });
  }

  protected refresherText(refresher: Refresher): string {
    if (refresher.state === 'not-known') return this.i18n.t('safety.refresher.not-known');
    if (refresher.state === 'not-art6') return this.i18n.t('safety.refresher.not-art6');
    if (refresher.state === 'unknown-entry') return this.i18n.t('safety.refresher.unknown-entry');
    if (refresher.state === 'early')
      return this.i18n.t(`safety.refresher.early.${refresher.basis}` as MessageKey, {
        date: refresher.on === null ? '' : this.i18n.formatLocalDate(refresher.on),
      });
    return this.i18n.t(`safety.refresher.${refresher.state}` as MessageKey, {
      date: this.i18n.formatLocalDate(refresher.on),
    });
  }

  protected async saveProfile(event: Event): Promise<void> {
    event.preventDefault();
    await this.send(() =>
      this.api.send('PUT', `/workers/${this.workerId()}/safety-profile`, {
        pc124BlueCollar: this.pc124(),
        sectorEntryOn: this.sectorEntry() === '' ? null : this.sectorEntry(),
      }),
    );
  }

  protected reasonKey(choice: ExemptionGround): MessageKey {
    return `safety.exemptionChoice.${choice}` as MessageKey;
  }

  /** A reason from the decree fills in the reason, which the office may still change. */
  protected chooseReason(event: Event): void {
    const value = this.value(event);
    const choice = this.reasons().find((reason) => reason === value);
    this.ground.set(choice ?? null);
    this.reason.set(choice === undefined ? '' : this.i18n.t(this.reasonKey(choice)));
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected isChecked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  protected asKind(event: Event): void {
    const value = this.value(event);
    const kind = SAFETY_KINDS.find((known) => known === value) ?? 'basic-safety';
    // A suggested last day belongs to the kind it was suggested for.
    if (this.newValidUntil() === this.suggested()) this.newValidUntil.set('');
    this.kind.set(kind);
    if (noExemption(kind)) this.exempt.set(false);
    if (this.newValidUntil() === '') this.newValidUntil.set(this.suggested());
  }

  /** The last day the form fills in for this kind and day; '' for none. */
  private suggested(): string {
    return suggestedEnd(this.kind(), this.obtainedOn());
  }

  /** A last day the office typed itself stays. */
  protected setObtained(day: string): void {
    const untouched = this.newValidUntil() === '' || this.newValidUntil() === this.suggested();
    this.obtainedOn.set(day);
    if (untouched) this.newValidUntil.set(this.suggested());
  }

  protected asLevel(event: Event): void {
    const value = this.value(event);
    this.level.set(TRAINING_LEVELS.find((level) => level === value) ?? null);
  }

  protected levelKey(level: TrainingLevel): MessageKey {
    return `safety.level.${level}`;
  }

  protected validityKey(record: SafetyQualification): MessageKey {
    return `dossier.validity.${safetyValidity(record, this.today())}` as MessageKey;
  }

  protected badge(record: SafetyQualification): string {
    return BADGE[safetyValidity(record, this.today())];
  }

  protected kindText(record: SafetyQualification): string {
    const kind = this.i18n.t(safetyKindKey(record.kind));
    return record.label === null ? kind : `${kind}: ${record.label}`;
  }

  protected details(record: SafetyQualification): string {
    const parts: string[] = [];
    if (record.exemptionReason !== null)
      parts.push(this.i18n.t('safety.exemptBecause', { reason: record.exemptionReason }));
    if (record.trainingLevel) parts.push(this.i18n.t(this.levelKey(record.trainingLevel)));
    if (record.issuer !== null) parts.push(record.issuer);
    if (record.reference !== null) parts.push(record.reference);
    const from = this.i18n.formatLocalDate(record.obtainedOn);
    // Point 6 of the amendment: no fixed date in the decree, never "valid for good".
    if (
      record.kind === 'basic-safety' &&
      record.validUntil === null &&
      record.exemptionReason === null
    )
      parts.push(this.i18n.t('safety.noFixedDate'));
    parts.push(
      record.validUntil === null
        ? this.i18n.t('dossier.fromOpen', { from })
        : this.i18n.t('dossier.fromTo', { from, to: this.i18n.formatLocalDate(record.validUntil) }),
    );
    return parts.join(' · ');
  }

  protected edit(record: SafetyQualification): void {
    this.editing.set(record.id);
    this.validUntil.set(record.validUntil ?? '');
  }

  protected async save(event: Event, record: SafetyQualification): Promise<void> {
    event.preventDefault();
    await this.send(async () => {
      await this.api.send('PATCH', `/safety-qualifications/${record.id}`, {
        version: record.version,
        validUntil: this.validUntil(),
      });
      this.editing.set(null);
    });
  }

  protected async withdraw(record: SafetyQualification): Promise<void> {
    await this.send(() =>
      this.api.send('PATCH', `/safety-qualifications/${record.id}`, {
        version: record.version,
        withdrawnOn: this.today(),
      }),
    );
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    const exempt = this.exempt();
    // Without a reason the server would keep it as a plain record, not an exemption.
    if (exempt && this.reason().trim() === '') {
      this.error.set(this.i18n.t('safety.refused.exemptionReason'));
      return;
    }
    // The ground picked, if it is still one offered for the kind and the worker.
    const ground = this.ground();
    const offered = exempt && ground !== null && this.reasons().includes(ground);
    await this.send(async () => {
      await this.api.send('POST', '/safety-qualifications', {
        id: crypto.randomUUID(),
        workerId: this.workerId(),
        kind: this.kind(),
        label: this.label(),
        issuer: exempt ? null : this.issuer(),
        reference: exempt ? null : this.reference(),
        exemptionReason: exempt ? this.reason() : null,
        exemptionGround: offered ? ground : null,
        ...(this.kind() === 'diisocyanate-training' ? { trainingLevel: this.level() } : {}),
        obtainedOn: this.obtainedOn(),
        validUntil: this.newValidUntil(),
      });
      for (const field of [
        this.label,
        this.reason,
        this.issuer,
        this.reference,
        this.obtainedOn,
        this.newValidUntil,
      ])
        field.set('');
      this.exempt.set(false);
      this.ground.set(null);
      this.level.set(null);
    });
  }

  private async send(run: () => Promise<unknown>): Promise<void> {
    this.busy.set(true);
    try {
      await run();
      this.error.set(null);
      this.changed.emit();
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
  }

  private fail(error: unknown): void {
    const reason = error instanceof ApiError ? error.reason : null;
    const field = error instanceof ApiError ? error.field : null;
    const key: MessageKey | null =
      reason === 'too-many-qualifications'
        ? 'safety.refused.too-many'
        : reason === 'stale-version' || reason === 'withdrawn'
          ? (`dossier.refused.${reason}` as MessageKey)
          : field === 'label' || field === 'obtainedOn' || field === 'exemptionReason'
            ? (`safety.refused.${field}` as MessageKey)
            : field === 'validUntil'
              ? 'dossier.refused.validUntil'
              : field !== null
                ? 'dossier.refused.field'
                : null;
    this.error.set(
      this.i18n.t(key ?? (error instanceof ApiError ? error.messageKey() : 'error.generic')),
    );
  }
}
