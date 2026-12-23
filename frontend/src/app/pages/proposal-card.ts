import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { DossierKind } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { A1_COUNTRIES, EMPLOYER_KINDS, WORKER_KINDS } from './dossier-rules';

interface CurrentPaper {
  readonly id: string;
  readonly label: string | null;
  readonly reference: string | null;
  readonly validFrom: string;
  readonly validUntil: string | null;
  readonly looksSame: boolean;
}

/** One of `GET /agent-proposals` (ADR 0071). */
export interface ProposalToReview {
  readonly id: string;
  readonly agentName: string;
  readonly source: string;
  readonly createdAt: string;
  readonly workerId: string | null;
  readonly employerId: string | null;
  readonly subjectName: string;
  readonly workerEmployerName: string | null;
  readonly kind: DossierKind;
  readonly label: string | null;
  readonly reference: string | null;
  readonly issuingCountry: string | null;
  readonly validFrom: string | null;
  readonly validUntil: string | null;
  readonly current: readonly CurrentPaper[];
}

/**
 * One proposal: whose paper, where the agent found it, what the dossier already holds, and the
 * values to check, correct and record. Everything from the agent is shown as plain text.
 */
@Component({
  selector: 'flie-proposal-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
    }
    blockquote {
      margin: 0.25rem 0 0.75rem;
      padding-left: 0.75rem;
      border-left: 3px solid var(--border);
      overflow-wrap: anywhere;
    }
    .choice input {
      flex: none;
    }
  `,
  template: `
    <form
      class="card form"
      novalidate
      [attr.aria-labelledby]="'proposal-' + proposal().id"
      (submit)="$event.preventDefault(); record()"
    >
      <div>
        <h2 [id]="'proposal-' + proposal().id">{{ title() }}</h2>
        <p class="small muted">{{ meta() }}</p>
      </div>
      <div>
        <span class="small">{{ i18n.t('review.source') }}</span>
        <blockquote dir="auto">{{ proposal().source }}</blockquote>
        <span class="small">{{ i18n.t('review.current') }}</span>
        <ul class="rows">
          @for (paper of proposal().current; track paper.id) {
            <li class="row">
              <div class="row-main">
                <span class="row-meta">{{ describe(paper) }}</span>
                @if (paper.looksSame) {
                  <span class="badge" data-status="pending">{{ i18n.t('review.same') }}</span>
                }
              </div>
            </li>
          } @empty {
            <li class="row small muted">{{ i18n.t('review.currentNone') }}</li>
          }
        </ul>
      </div>
      <p class="small">{{ i18n.t('review.check') }}</p>
      <label class="field">
        <span class="field-label">{{ i18n.t('dossier.kind') }}</span>
        <select name="kind" (change)="kind.set($any($event.target).value)">
          @for (choice of kinds(); track choice) {
            <option [value]="choice" [selected]="choice === kind()">{{ kindName(choice) }}</option>
          }
        </select>
      </label>
      @if (labelled()) {
        <label class="field">
          <span class="field-label">{{ i18n.t('dossier.label') }}</span>
          <input
            name="label"
            maxlength="60"
            autocomplete="off"
            [value]="label()"
            (input)="label.set($any($event.target).value)"
          />
        </label>
      }
      <label class="field">
        <span class="field-label">{{ i18n.t('dossier.reference') }}</span>
        <input
          name="reference"
          maxlength="40"
          autocomplete="off"
          [value]="reference()"
          (input)="reference.set($any($event.target).value)"
        />
      </label>
      @if (kind() === 'a1') {
        <label class="field">
          <span class="field-label">{{ i18n.t('dossier.country') }}</span>
          <select name="country" (change)="country.set($any($event.target).value)">
            <option value="" [selected]="country() === ''">
              {{ i18n.t('dossier.countryUnknown') }}
            </option>
            @for (code of countries; track code) {
              <option [value]="code" [selected]="code === country()">
                {{ countryName(code) }}
              </option>
            }
          </select>
        </label>
      }
      <label class="field">
        <span class="field-label">{{ i18n.t('dossier.validFrom') }}</span>
        <input
          type="date"
          name="validFrom"
          [value]="validFrom()"
          (input)="validFrom.set($any($event.target).value)"
        />
        @if (proposal().validFrom === null) {
          <span class="small muted">{{ i18n.t('review.unread') }}</span>
        }
      </label>
      <label class="field">
        <span class="field-label">{{ i18n.t('dossier.validUntil') }}</span>
        <input
          type="date"
          name="validUntil"
          [value]="validUntil()"
          (input)="validUntil.set($any($event.target).value)"
        />
      </label>
      <label class="choice">
        <input
          type="checkbox"
          name="seen"
          [checked]="seen()"
          (change)="seen.set($any($event.target).checked)"
        />
        <span>{{ i18n.t('dossier.checkedToday') }}</span>
      </label>
      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      <div class="row-actions">
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('review.record') }}
        </button>
        <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="reject()">
          {{ i18n.t('review.reject') }}
        </button>
      </div>
    </form>
  `,
})
export class ProposalCard implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  readonly proposal = input.required<ProposalToReview>();
  /** What to tell the person once it is recorded or rejected. */
  readonly decided = output<string>();
  /** Someone else decided it, or the agent withdrew it. */
  readonly gone = output();

  protected readonly countries = A1_COUNTRIES;
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly kind = signal<DossierKind>('other');
  protected readonly label = signal('');
  protected readonly reference = signal('');
  protected readonly country = signal('');
  protected readonly validFrom = signal('');
  protected readonly validUntil = signal('');
  /** Empty at first: only a person can say they saw the original. */
  protected readonly seen = signal(false);

  protected readonly kinds = computed(() =>
    this.proposal().workerId === null ? EMPLOYER_KINDS : WORKER_KINDS,
  );
  protected readonly labelled = computed(
    () => this.kind() === 'qualification' || this.kind() === 'other',
  );
  protected readonly title = computed(() =>
    this.i18n.t('review.paperOf', {
      paper: this.kindName(this.proposal().kind),
      name: this.proposal().subjectName,
    }),
  );
  protected readonly meta = computed(() => {
    const { workerEmployerName, agentName, createdAt } = this.proposal();
    return [
      ...(workerEmployerName === null
        ? []
        : [this.i18n.t('review.worksFor', { name: workerEmployerName })]),
      this.i18n.t('review.by', {
        name: agentName,
        date: this.i18n.formatDate(createdAt, this.company.timeZone()),
      }),
    ].join(' · ');
  });

  ngOnInit(): void {
    const proposal = this.proposal();
    this.kind.set(proposal.kind);
    this.label.set(proposal.label ?? '');
    this.reference.set(proposal.reference ?? '');
    this.country.set(proposal.issuingCountry ?? '');
    this.validFrom.set(proposal.validFrom ?? '');
    this.validUntil.set(proposal.validUntil ?? '');
  }

  protected kindName(kind: DossierKind): string {
    return this.i18n.t(`dossier.kind.${kind}` as MessageKey);
  }

  protected countryName(code: string): string {
    return new Intl.DisplayNames([this.i18n.locale()], { type: 'region' }).of(code) ?? code;
  }

  protected describe(paper: CurrentPaper): string {
    const from = this.i18n.formatLocalDate(paper.validFrom);
    return [
      ...(paper.label === null ? [] : [paper.label]),
      ...(paper.reference === null ? [] : [paper.reference]),
      paper.validUntil === null
        ? this.i18n.t('dossier.fromOpen', { from })
        : this.i18n.t('dossier.fromTo', {
            from,
            to: this.i18n.formatLocalDate(paper.validUntil),
          }),
    ].join(' · ');
  }

  protected async record(): Promise<void> {
    const { id } = this.proposal();
    await this.decide(async () => {
      await this.api.send('POST', `/agent-proposals/${id}/record`, {
        kind: this.kind(),
        label: this.labelled() ? this.label() : null,
        reference: this.reference(),
        issuingCountry: this.kind() === 'a1' && this.country() !== '' ? this.country() : null,
        validFrom: this.validFrom(),
        validUntil: this.validUntil(),
        checkedOn: this.seen() ? localToday(this.company.timeZone()) : null,
      });
      return this.i18n.t('review.recorded', { paper: this.title() });
    });
  }

  protected async reject(): Promise<void> {
    if (!window.confirm(this.i18n.t('review.confirmReject', { paper: this.title() }))) return;
    const { id } = this.proposal();
    await this.decide(async () => {
      await this.api.send('POST', `/agent-proposals/${id}/reject`, {});
      return this.i18n.t('review.rejected', { paper: this.title() });
    });
  }

  private async decide(run: () => Promise<string>): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set(null);
    try {
      this.decided.emit(await run());
    } catch (error: unknown) {
      const { reason, field } = error instanceof ApiError ? error : { reason: null, field: null };
      if (reason === 'proposal-decided' || (error instanceof ApiError && error.status === 404)) {
        this.gone.emit();
        return;
      }
      const known = ['label', 'validFrom', 'validUntil'].find((name) => name === field);
      this.error.set(
        this.i18n.t(
          reason === 'too-many-documents'
            ? 'dossier.refused.too-many-documents'
            : known !== undefined
              ? (`dossier.refused.${known}` as MessageKey)
              : field != null
                ? 'dossier.refused.field'
                : error instanceof ApiError
                  ? error.messageKey()
                  : 'error.generic',
        ),
      );
    } finally {
      this.busy.set(false);
    }
  }
}
