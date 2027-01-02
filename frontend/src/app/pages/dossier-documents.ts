import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { DossierDocument, DossierKind } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { registerErrorKey } from './people-register-page';
import {
  A1_COUNTRIES,
  ownWords,
  limosaAtMostUntil,
  renewPermitBy,
  validity,
  type OwnWordsKind,
  type Validity,
} from './dossier-rules';

const BADGE: Readonly<Record<Validity, string>> = {
  valid: 'active',
  ending: 'pending',
  ended: 'expired',
  future: 'draft',
};

/** Deletes a work permit for good after a second press (ADR 0209). */
@Component({
  selector: 'flie-remove-permit',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="btn btn-secondary"
      [disabled]="busy()"
      [attr.aria-label]="
        i18n.t(asked() ? 'officeRecords.removeSure' : 'officeRecords.removeOne', {
          what: i18n.t('dossier.kind.work-permit'),
        })
      "
      (click)="press()"
    >
      {{ i18n.t(asked() ? 'officeRecords.sure' : 'officeRecords.remove') }}
    </button>
  `,
})
export class RemovePermit {
  protected readonly i18n = inject(I18n);
  readonly busy = input(false);
  readonly confirmed = output();
  protected readonly asked = signal(false);

  protected press(): void {
    if (this.asked()) this.confirmed.emit();
    this.asked.update((asked) => !asked);
  }
}

/**
 * The documents of one worker or one employer in the dossier (BC4, ADR 0031): each with how it
 * stands today, a form to correct or withdraw it, and a form to add one. References and dates
 * only; no copies.
 */
@Component({
  selector: 'flie-dossier-documents',
  imports: [RemovePermit],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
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
    details {
      margin-top: 0.5rem;
    }
  `,
  template: `
    @if (error(); as error) {
      <p class="notice notice-error small" role="alert">{{ error }}</p>
    }
    <ul class="rows">
      @for (document of documents(); track document.id) {
        <li class="row">
          <div class="row-main">
            <span class="row-title">
              {{ kindText(document) }}
              <span class="badge" [attr.data-status]="badge(document)">{{
                i18n.t(validityKey(document))
              }}</span>
            </span>
            <span class="row-meta">{{ details(document) }}</span>
            @if (renewBy(document); as day) {
              <span class="row-meta">{{
                i18n.t('dossier.renewPermitBy', { day: i18n.formatLocalDate(day) })
              }}</span>
            }
            @if (limosaUntil(document); as day) {
              <span class="row-meta" data-limosa-months>{{
                i18n.t('dossier.limosaMonths', { day: i18n.formatLocalDate(day) })
              }}</span>
            }
            @if (editing() === document.id) {
              <form novalidate (submit)="save($event, document)">
                <label class="small">
                  <span>{{ i18n.t('dossier.reference') }}</span>
                  <input
                    name="reference"
                    maxlength="40"
                    [value]="reference()"
                    (input)="reference.set(value($event))"
                  />
                </label>
                <label class="small">
                  <span>{{ i18n.t('dossier.validUntil') }}</span>
                  <input
                    type="date"
                    name="validUntil"
                    [value]="validUntil()"
                    (input)="validUntil.set(value($event))"
                  />
                </label>
                <label class="check small">
                  <input
                    type="checkbox"
                    name="checked"
                    [checked]="checked()"
                    (change)="checked.set(isChecked($event))"
                  />
                  {{ i18n.t('dossier.checkedToday') }}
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
          @if (editing() !== document.id) {
            <div class="row-actions">
              <button
                type="button"
                class="btn btn-secondary"
                [attr.aria-label]="i18n.t('dossier.changeOf', { document: kindText(document) })"
                (click)="edit(document)"
              >
                {{ i18n.t('dossier.change') }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                [attr.aria-label]="i18n.t('dossier.withdrawOf', { document: kindText(document) })"
                (click)="withdraw(document)"
              >
                {{ i18n.t('dossier.withdraw') }}
              </button>
              @if (document.kind === 'work-permit') {
                <flie-remove-permit [busy]="busy()" (confirmed)="remove(document.id)" />
              }
            </div>
          }
        </li>
      } @empty {
        @if (unreadable().length === 0) {
          <li class="row small muted">{{ i18n.t('dossier.none') }}</li>
        }
      }
      @for (id of unreadable(); track id) {
        <li class="row" data-unreadable>
          <div class="row-main">
            <span class="row-title">{{ i18n.t('dossier.kind.work-permit') }}</span>
            <span class="notice notice-error small">{{ i18n.t('dossier.unreadable') }}</span>
          </div>
          <div class="row-actions">
            <flie-remove-permit [busy]="busy()" (confirmed)="remove(id)" />
          </div>
        </li>
      }
    </ul>
    <details>
      <summary class="small">{{ i18n.t('dossier.add') }}</summary>
      <form novalidate (submit)="add($event)" [attr.aria-label]="i18n.t('dossier.add')">
        <label class="small">
          <span>{{ i18n.t('dossier.kind') }}</span>
          <select name="kind" (change)="asKind($event)">
            @for (choice of kinds(); track choice) {
              <option [value]="choice" [selected]="choice === kind()">
                {{ i18n.t(kindKey(choice)) }}
              </option>
            }
          </select>
        </label>
        @if (own(); as own) {
          <p class="small muted">{{ i18n.t(hintKey(own)) }}</p>
        }
        @if (hasLabel()) {
          <label class="small">
            <span>{{ i18n.t(labelKey()) }}</span>
            <input
              name="label"
              maxlength="60"
              [value]="label()"
              (input)="label.set(value($event))"
            />
          </label>
        }
        <label class="small">
          <span>{{ i18n.t(referenceKey()) }}</span>
          <input
            name="reference"
            maxlength="40"
            [value]="newReference()"
            (input)="newReference.set(value($event))"
          />
        </label>
        @if (kind() === 'a1') {
          <label class="small">
            <span>{{ i18n.t('dossier.country') }}</span>
            <select name="country" (change)="country.set(value($event))">
              <option value="">{{ i18n.t('dossier.countryUnknown') }}</option>
              @for (code of countries; track code) {
                <option [value]="code" [selected]="code === country()">
                  {{ countryName(code) }}
                </option>
              }
            </select>
          </label>
        }
        <label class="small">
          <span>{{ i18n.t('dossier.validFrom') }}</span>
          <input
            type="date"
            name="validFrom"
            [value]="validFrom()"
            (input)="enteredFrom.set(value($event))"
          />
        </label>
        <label class="small">
          <span>{{ i18n.t('dossier.validUntil') }}</span>
          <input
            type="date"
            name="newValidUntil"
            [value]="newValidUntil()"
            (input)="newValidUntil.set(value($event))"
          />
        </label>
        <label class="check small">
          <input
            type="checkbox"
            name="newChecked"
            [checked]="newChecked()"
            (change)="newChecked.set(isChecked($event))"
          />
          {{ i18n.t('dossier.checkedToday') }}
        </label>
        <div class="row-actions">
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('dossier.addButton') }}
          </button>
        </div>
      </form>
    </details>
  `,
})
export class DossierDocuments {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly documents = input.required<readonly DossierDocument[]>();
  /** Work permits the installation's key does not open (ADR 0209): only removing them works. */
  readonly unreadable = input<readonly string[]>([]);
  readonly kinds = input.required<readonly DossierKind[]>();
  /** Whose documents: exactly one of the two. */
  readonly workerId = input<string | null>(null);
  readonly employerId = input<string | null>(null);
  readonly today = input.required<string>();
  /** After a change, so the page reads the dossier again. */
  readonly changed = output();

  protected readonly countries = A1_COUNTRIES;
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly editing = signal<string | null>(null);
  protected readonly reference = signal('');
  protected readonly validUntil = signal('');
  protected readonly checked = signal(false);

  protected readonly chosenKind = signal<DossierKind | null>(null);
  protected readonly kind = computed(() => this.chosenKind() ?? this.kinds()[0] ?? 'other');
  protected readonly own = computed(() => ownWords(this.kind()));
  protected readonly hasLabel = computed(
    () => this.own() !== null || this.kind() === 'qualification' || this.kind() === 'other',
  );
  protected readonly labelKey = computed<MessageKey>(() => {
    const own = this.own();
    return own === null ? 'dossier.label' : `dossier.label.${own}`;
  });
  protected readonly referenceKey = computed<MessageKey>(() => {
    const own = this.own();
    return own === null ? 'dossier.reference' : `dossier.reference.${own}`;
  });
  protected readonly label = signal('');
  protected readonly newReference = signal('');
  protected readonly country = signal('');
  protected readonly enteredFrom = signal<string | null>(null);
  protected readonly validFrom = computed(() => this.enteredFrom() ?? this.today());
  protected readonly newValidUntil = signal('');
  protected readonly newChecked = signal(false);

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected isChecked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  protected asKind(event: Event): DossierKind {
    const value = this.value(event);
    const known = this.kinds().find((kind) => kind === value);
    this.chosenKind.set(known ?? null);
    return this.kind();
  }

  protected hintKey(kind: OwnWordsKind): MessageKey {
    return `dossier.hint.${kind}`;
  }

  protected kindKey(kind: DossierKind): MessageKey {
    return `dossier.kind.${kind}` as MessageKey;
  }

  protected validityKey(document: DossierDocument): MessageKey {
    return `dossier.validity.${validity(document, this.today())}` as MessageKey;
  }

  /** The day to ask for a permit's renewal, once its end comes near. */
  protected renewBy(document: DossierDocument): string | null {
    return validity(document, this.today()) === 'ending' ? renewPermitBy(document) : null;
  }

  protected limosaUntil(document: DossierDocument): string | null {
    return document.withdrawnOn === null && validity(document, this.today()) !== 'ended'
      ? limosaAtMostUntil(document)
      : null;
  }

  protected badge(document: DossierDocument): string {
    return BADGE[validity(document, this.today())];
  }

  protected countryName(code: string): string {
    return new Intl.DisplayNames([this.i18n.locale()], { type: 'region' }).of(code) ?? code;
  }

  protected kindText(document: DossierDocument): string {
    const kind = this.i18n.t(this.kindKey(document.kind));
    return document.label === null ? kind : `${kind}: ${document.label}`;
  }

  protected details(document: DossierDocument): string {
    const parts: string[] = [];
    if (document.reference !== null) parts.push(document.reference);
    if (document.issuingCountry !== null)
      parts.push(
        this.i18n.t('dossier.issuedIn', { country: this.countryName(document.issuingCountry) }),
      );
    const from = this.i18n.formatLocalDate(document.validFrom);
    parts.push(
      document.validUntil === null
        ? this.i18n.t('dossier.fromOpen', { from })
        : this.i18n.t('dossier.fromTo', {
            from,
            to: this.i18n.formatLocalDate(document.validUntil),
          }),
    );
    parts.push(
      document.checkedOn === null
        ? this.i18n.t('dossier.notChecked')
        : this.i18n.t('dossier.checkedOn', {
            date: this.i18n.formatLocalDate(document.checkedOn),
          }),
    );
    return parts.join(' · ');
  }

  protected edit(document: DossierDocument): void {
    this.editing.set(document.id);
    this.reference.set(document.reference ?? '');
    this.validUntil.set(document.validUntil ?? '');
    this.checked.set(document.checkedOn !== null);
  }

  protected async save(event: Event, document: DossierDocument): Promise<void> {
    event.preventDefault();
    await this.send(async () => {
      await this.api.send('PATCH', `/dossier-documents/${document.id}`, {
        version: document.version,
        reference: this.reference(),
        validUntil: this.validUntil(),
        // Kept as recorded while still ticked; ticked anew, today.
        checkedOn: this.checked() ? (document.checkedOn ?? this.today()) : null,
      });
      this.editing.set(null);
    });
  }

  protected async withdraw(document: DossierDocument): Promise<void> {
    await this.send(() =>
      this.api.send('PATCH', `/dossier-documents/${document.id}`, {
        version: document.version,
        withdrawnOn: this.today(),
      }),
    );
  }

  /** Deletes a work permit for good (ADR 0209); any other document is only withdrawn. */
  protected async remove(id: string): Promise<void> {
    await this.send(() => this.api.send('DELETE', `/dossier-documents/${id}`));
  }

  protected async add(event: Event): Promise<void> {
    event.preventDefault();
    const kind = this.kind();
    await this.send(async () => {
      await this.api.send('POST', '/dossier-documents', {
        id: crypto.randomUUID(),
        ...(this.workerId() === null
          ? { employerId: this.employerId() }
          : { workerId: this.workerId() }),
        kind,
        label: this.hasLabel() ? this.label() : null,
        reference: this.newReference(),
        issuingCountry: kind === 'a1' && this.country() !== '' ? this.country() : null,
        validFrom: this.validFrom(),
        validUntil: this.newValidUntil(),
        checkedOn: this.newChecked() ? this.today() : null,
      });
      this.label.set('');
      this.newReference.set('');
      this.country.set('');
      this.enteredFrom.set(null);
      this.newValidUntil.set('');
      this.newChecked.set(false);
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
    const known = ['too-many-documents', 'stale-version', 'withdrawn'];
    const key =
      reason !== null && known.includes(reason)
        ? reason
        : field === 'label' || field === 'validFrom' || field === 'validUntil'
          ? field
          : null;
    this.error.set(
      key !== null
        ? this.i18n.t(`dossier.refused.${key}` as MessageKey)
        : field !== null
          ? this.i18n.t('dossier.refused.field')
          : this.i18n.t(registerErrorKey(error)),
    );
  }
}
