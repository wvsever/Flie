import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
  signal,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { EvidenceStatus, KeptEvaluation, ObligationId, SiteCompliance } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { CompanyProfile } from '../company/company.service';
import { Session } from '../session/session.service';
import { changedFactKeys } from './compliance-summary';

/** What a person may record next, after the status a kept evaluation has now. */
const NEXT: Readonly<Record<EvidenceStatus, readonly EvidenceStatus[]>> = {
  pending: ['confirmed', 'remarks', 'refused'],
  remarks: ['confirmed', 'refused'],
  confirmed: [],
  refused: [],
};

/** Same pattern as the server; checked here only to say so before sending. */
const REFERENCE = /^[\p{L}\p{N}][\p{L}\p{N} ./:#_-]{0,63}$/u;

/**
 * Kept evaluations of one site and day (BC1, ADR 0025 amendment). An administrator keeps what
 * needs attention as evidence and records what they learned about a required obligation.
 * Supervisors read. The server evaluates and checks everything; the page only asks.
 */
@Component({
  selector: 'flie-compliance-evidence',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .badge[data-compliance='stale'] {
      background: var(--warn-soft);
      color: var(--warn);
    }
    .kept {
      list-style: none;
      padding-left: 0;
    }
    .kept li {
      border-left: 3px solid var(--surface-2);
      padding-left: 0.5rem;
      margin-bottom: 0.5rem;
    }
    .status-form {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: end;
      margin-top: 0.25rem;
    }
    .status-form label {
      display: grid;
      gap: 0.125rem;
    }
  `,
  template: `
    @if (session.isAdmin() && keepable().length > 0) {
      <p>
        <button
          type="button"
          class="btn btn-secondary"
          [disabled]="busy() || !online()"
          (click)="keep()"
        >
          {{ i18n.t('compliance.keep') }}
        </button>
      </p>
    }
    @if (session.isAdmin() && !online()) {
      <p class="small muted">{{ i18n.t('compliance.offline') }}</p>
    }
    @if (message(); as m) {
      <p class="small" [class.notice-error]="m.error" [attr.role]="m.error ? 'alert' : 'status'">
        {{ m.text }}
      </p>
    }
    @if (site().kept.length > 0) {
      <details [open]="session.isAdmin()">
        <summary class="small">
          {{ i18n.t('compliance.keptTitle', { count: site().kept.length }) }}
        </summary>
        <ul class="kept">
          @for (row of site().kept; track row.id) {
            <li class="small" [attr.data-kept]="row.id">
              <strong>{{ i18n.t(obligationKey(row.evaluation.obligation)) }}</strong>:
              {{ i18n.t(stateKey(row)) }}
              @if (row.stale) {
                <span class="badge" data-compliance="stale">{{ i18n.t('compliance.stale') }}</span>
                <br />
                {{ changedText(row) }}
              }
              <br />
              {{
                i18n.t('compliance.keptBy', {
                  name: row.recordedByName ?? '',
                  time: when(row.recordedAt),
                  version: row.evaluation.ruleVersion ?? '–',
                })
              }}
              <br />
              {{ statusText(row) }}
              @if (session.isAdmin() && choices(row).length > 0) {
                <form class="status-form" (submit)="$event.preventDefault(); record(row)">
                  <label>
                    <span>{{ i18n.t('compliance.statusLabel') }}</span>
                    <select
                      #choice
                      [value]="draftStatus(row)"
                      (change)="setDraftStatus(row, choice.value)"
                    >
                      @for (status of choices(row); track status) {
                        <option [value]="status">{{ i18n.t(statusKey(status)) }}</option>
                      }
                    </select>
                  </label>
                  <label>
                    <span>{{ i18n.t('compliance.reference') }}</span>
                    <input
                      #reference
                      type="text"
                      maxlength="64"
                      autocomplete="off"
                      [value]="draftReference(row)"
                      (input)="setDraftReference(row, reference.value)"
                    />
                  </label>
                  <button type="submit" class="btn btn-secondary" [disabled]="busy() || !online()">
                    {{ i18n.t('compliance.record') }}
                  </button>
                </form>
              }
            </li>
          }
        </ul>
        <p class="muted">{{ i18n.t('compliance.statusNote') }}</p>
      </details>
    }
  `,
})
export class ComplianceEvidence implements OnInit, OnDestroy {
  readonly site = input.required<SiteCompliance>();
  readonly date = input.required<string>();
  /** Asks the card to read the overview again after a change. */
  readonly changed = output();

  protected readonly i18n = inject(I18n);
  protected readonly session = inject(Session);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly busy = signal(false);
  protected readonly online = signal(navigator.onLine);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  /** Ids of a keep whose answer never arrived, sent again unchanged so nothing is kept twice. */
  private pendingKeep: { readonly obligation: ObligationId; readonly id: string }[] | null = null;
  private readonly drafts = new Map<
    string,
    { status: EvidenceStatus; reference: string; mutationId: string }
  >();
  private readonly onOnline = (): void => {
    this.online.set(true);
  };
  private readonly onOffline = (): void => {
    this.online.set(false);
  };

  ngOnInit(): void {
    window.addEventListener('online', this.onOnline);
    window.addEventListener('offline', this.onOffline);
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onOnline);
    window.removeEventListener('offline', this.onOffline);
  }

  /** The obligations worth keeping: everything that is required or unknown. */
  protected keepable(): ObligationId[] {
    return this.site()
      .evaluations.filter((row) => row.state !== 'not-applicable')
      .map((row) => row.obligation);
  }

  async keep(): Promise<void> {
    const obligations = this.keepable();
    const batch =
      this.pendingKeep !== null &&
      this.pendingKeep.length === obligations.length &&
      this.pendingKeep.every((item, index) => item.obligation === obligations[index])
        ? this.pendingKeep
        : obligations.map((obligation) => ({ obligation, id: crypto.randomUUID() }));
    this.pendingKeep = batch;
    this.busy.set(true);
    try {
      for (const item of batch) {
        await this.api.send('POST', '/compliance/evidence', {
          id: item.id,
          worksiteId: this.site().worksiteId,
          date: this.date(),
          obligation: item.obligation,
        });
      }
      this.pendingKeep = null;
      this.message.set({ text: this.i18n.t('compliance.kept'), error: false });
      this.changed.emit();
    } catch (error: unknown) {
      this.message.set({ text: this.failure(error), error: true });
    } finally {
      this.busy.set(false);
    }
  }

  async record(row: KeptEvaluation): Promise<void> {
    const draft = this.draft(row);
    const reference = draft.reference.trim();
    if (reference !== '' && !REFERENCE.test(reference)) {
      this.message.set({ text: this.i18n.t('compliance.referenceInvalid'), error: true });
      return;
    }
    this.busy.set(true);
    try {
      await this.api.send('POST', `/compliance/evidence/${row.id}/status`, {
        mutationId: draft.mutationId,
        version: row.version,
        status: draft.status,
        reference: reference === '' ? null : reference,
      });
      this.drafts.delete(row.id);
      this.message.set({ text: this.i18n.t('compliance.recorded'), error: false });
      this.changed.emit();
    } catch (error: unknown) {
      this.message.set({ text: this.failure(error), error: true });
      // A refused change gets a new id; a lost answer keeps it, so it is never recorded twice.
      if (error instanceof ApiError && error.status !== 0)
        this.drafts.set(row.id, { ...draft, mutationId: crypto.randomUUID() });
    } finally {
      this.busy.set(false);
    }
  }

  private failure(error: unknown): string {
    return this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic');
  }

  private draft(row: KeptEvaluation): {
    status: EvidenceStatus;
    reference: string;
    mutationId: string;
  } {
    let draft = this.drafts.get(row.id);
    if (draft === undefined) {
      draft = {
        status: this.choices(row)[0] ?? 'confirmed',
        reference: row.statusReference ?? '',
        mutationId: crypto.randomUUID(),
      };
      this.drafts.set(row.id, draft);
    }
    return draft;
  }

  protected draftStatus(row: KeptEvaluation): EvidenceStatus {
    return this.draft(row).status;
  }

  protected draftReference(row: KeptEvaluation): string {
    return this.draft(row).reference;
  }

  protected setDraftStatus(row: KeptEvaluation, value: string): void {
    const status = this.choices(row).find((choice) => choice === value);
    if (status !== undefined) this.draft(row).status = status;
  }

  protected setDraftReference(row: KeptEvaluation, value: string): void {
    this.draft(row).reference = value;
  }

  /** Only a required obligation takes a status, and only in the allowed order. */
  protected choices(row: KeptEvaluation): readonly EvidenceStatus[] {
    return row.evaluation.state === 'required' ? NEXT[row.status] : [];
  }

  protected statusText(row: KeptEvaluation): string {
    if (row.evaluation.state !== 'required') return this.i18n.t('compliance.noStatus');
    if (row.status === 'pending') return this.i18n.t('compliance.status.pending');
    return this.i18n.t('compliance.statusBy', {
      status: this.i18n.t(this.statusKey(row.status)),
      name: row.statusByName ?? '',
      time: row.statusAt === null ? '' : this.when(row.statusAt),
      reference: row.statusReference ?? this.i18n.t('compliance.noReference'),
    });
  }

  /** What made a kept record stale: the facts that differ now, or else the rule or result. */
  protected changedText(row: KeptEvaluation): string {
    const keys = changedFactKeys(row.inputs, this.site().inputs);
    return keys.length === 0
      ? this.i18n.t('compliance.changedRule')
      : this.i18n.t('compliance.changed', {
          facts: keys.map((key) => this.i18n.t(key)).join(', '),
        });
  }

  protected obligationKey(obligation: ObligationId): MessageKey {
    return `compliance.obligation.${obligation}` as MessageKey;
  }

  protected stateKey(row: KeptEvaluation): MessageKey {
    return `compliance.state.${row.evaluation.state}` as MessageKey;
  }

  protected statusKey(status: EvidenceStatus): MessageKey {
    return `compliance.status.${status}` as MessageKey;
  }

  protected when(iso: string): string {
    return `${this.i18n.formatDate(iso, this.company.timeZone(), 'short')} ${new Intl.DateTimeFormat(
      this.i18n.locale(),
      { hour: '2-digit', minute: '2-digit', timeZone: this.company.timeZone() },
    ).format(new Date(iso))}`;
  }
}
