import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type {
  ChainParty,
  Employer,
  LendingNote,
  LendingReferenceKind,
  Worker,
  Worksite,
} from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { formatCompanyNumber } from './chain';
import {
  instructionProjects,
  plannedInstructions,
  type PlannedInstructions,
} from './instructions-note';
import {
  lendingQuestions,
  longerThanAllowed,
  notesFor,
  projectsToRead,
  type LendingQuestion,
  type LendingShift,
} from './lending-rules';

/** Refusals the server explains; its check is the one that counts. */
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'not-own-employee': 'planLending.notOwnEmployee',
  'own-company': 'planLending.ownCompany',
  'unknown-employer': 'planLending.ownCompany',
  'too-many-notes': 'planLending.tooMany',
  'worker-erased': 'planLending.notOwnEmployee',
};

/** The note being written: for which question, and the note it corrects (null for a new one). */
interface Draft {
  readonly question: LendingQuestion;
  readonly note: LendingNote | null;
}

/**
 * On the Plan page (BC26, ADR 0047 and its amendment of 6 December 2026): "Is this worker lent
 * to another company?" for an own employee planned on a site whose project has a recorded chain
 * without the own company in it. Worked out in the browser from the plan, the engagements, the
 * employers and the chains; shown only when there is such a shift. An administrator can record a
 * lending note for the worker (the borrowing company, the days and the permission's or notice's
 * reference); a note covering the planned days answers the question for them. It never blocks
 * the plan or publishing, and decides and files nothing (Act of 24 July 1987, art. 32).
 *
 * The other way round (amendment of 23 December 2026): another company's workers planned at a
 * site whose chain records no instructions clause, with what art. 31 of the same Act asks. The
 * office reads it before publishing; the plan publishes either way.
 */
@Component({
  selector: 'flie-plan-lending',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .items {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.75rem;
    }
    .item {
      border-left: 4px solid var(--warn);
      padding: 0.25rem 0 0.25rem 0.75rem;
    }
    .item.answered {
      border-left-color: var(--ok);
    }
    .item p {
      margin: 0;
    }
    .notes {
      list-style: none;
      padding: 0;
      margin: 0.25rem 0;
      display: grid;
      gap: 0.25rem;
    }
  `,
  template: `
    @if (questions().length > 0) {
      <section class="card" aria-labelledby="plan-lending-heading">
        <h2 id="plan-lending-heading">{{ i18n.t('planLending.title') }}</h2>
        <ul class="items">
          @for (question of questions(); track question.key) {
            <li class="item" [class.answered]="question.openDays === 0">
              <p>
                <strong>{{ i18n.t('planLending.question', { name: question.workerName }) }}</strong>
              </p>
              <p class="small">{{ text(question) }}</p>
              @if (question.openDays === 0) {
                <p class="small">{{ i18n.t('planLending.answered') }}</p>
              } @else if (question.openDays < question.days) {
                <p class="small">
                  {{
                    i18n.t('planLending.partly', { open: question.openDays, days: question.days })
                  }}
                </p>
              }
              @if (notesOf(question); as notes) {
                @if (notes.length > 0) {
                  <ul class="notes">
                    @for (note of notes; track note.id) {
                      <li class="small">
                        {{ noteText(note) }}
                        @if (longerThanAllowed(note)) {
                          <span data-lending-long>{{ i18n.t('planLending.long') }}</span>
                        }
                        <span class="row-actions">
                          <button
                            type="button"
                            class="btn btn-secondary"
                            [disabled]="busy()"
                            [attr.aria-label]="
                              i18n.t('planLending.changeFor', { name: question.workerName })
                            "
                            (click)="edit(question, note)"
                          >
                            {{ i18n.t('planLending.change') }}
                          </button>
                          <button
                            type="button"
                            class="btn btn-secondary"
                            [disabled]="busy()"
                            [attr.aria-label]="
                              i18n.t('planLending.removeFor', { name: question.workerName })
                            "
                            (click)="remove(note)"
                          >
                            {{ i18n.t('planLending.remove') }}
                          </button>
                        </span>
                      </li>
                    }
                  </ul>
                }
              }
              @if (draft()?.question?.key === question.key) {
                <form class="form" (submit)="$event.preventDefault(); save()">
                  <div class="form-row">
                    <div class="field grow">
                      <label class="field-label" [for]="'lending-borrower-' + question.key">{{
                        i18n.t('planLending.borrower')
                      }}</label>
                      <select
                        [id]="'lending-borrower-' + question.key"
                        (change)="borrower.set($any($event.target).value)"
                      >
                        @for (employer of borrowers(); track employer.id) {
                          <option [value]="employer.id" [selected]="borrower() === employer.id">
                            {{ employer.displayName }}
                          </option>
                        }
                        <option value="" [selected]="borrower() === ''">
                          {{ i18n.t('planLending.byNumber') }}
                        </option>
                      </select>
                    </div>
                    @if (borrower() === '') {
                      <div class="field grow">
                        <label class="field-label" [for]="'lending-number-' + question.key">{{
                          i18n.t('planLending.companyNumber')
                        }}</label>
                        <input
                          [id]="'lending-number-' + question.key"
                          autocomplete="off"
                          inputmode="numeric"
                          required
                          [value]="companyNumber()"
                          (input)="companyNumber.set($any($event.target).value)"
                        />
                      </div>
                    }
                  </div>
                  <div class="form-row">
                    <div class="field grow">
                      <label class="field-label" [for]="'lending-from-' + question.key">{{
                        i18n.t('planLending.startsOn')
                      }}</label>
                      <input
                        [id]="'lending-from-' + question.key"
                        type="date"
                        required
                        [value]="startsOn()"
                        (input)="startsOn.set($any($event.target).value)"
                      />
                    </div>
                    <div class="field grow">
                      <label class="field-label" [for]="'lending-to-' + question.key">{{
                        i18n.t('planLending.endsOn')
                      }}</label>
                      <input
                        [id]="'lending-to-' + question.key"
                        type="date"
                        required
                        [value]="endsOn()"
                        (input)="endsOn.set($any($event.target).value)"
                      />
                    </div>
                  </div>
                  <div class="form-row">
                    <div class="field grow">
                      <label class="field-label" [for]="'lending-kind-' + question.key">{{
                        i18n.t('planLending.referenceKind')
                      }}</label>
                      <select
                        [id]="'lending-kind-' + question.key"
                        (change)="referenceKind.set($any($event.target).value)"
                      >
                        <option value="" [selected]="referenceKind() === ''">
                          {{ i18n.t('planLending.kind.none') }}
                        </option>
                        <option value="permission" [selected]="referenceKind() === 'permission'">
                          {{ i18n.t('planLending.kind.permission') }}
                        </option>
                        <option value="notice" [selected]="referenceKind() === 'notice'">
                          {{ i18n.t('planLending.kind.notice') }}
                        </option>
                      </select>
                    </div>
                    @if (referenceKind() !== '') {
                      <div class="field grow">
                        <label class="field-label" [for]="'lending-reference-' + question.key">{{
                          i18n.t('planLending.reference')
                        }}</label>
                        <input
                          [id]="'lending-reference-' + question.key"
                          maxlength="40"
                          autocomplete="off"
                          [value]="reference()"
                          (input)="reference.set($any($event.target).value)"
                        />
                      </div>
                    }
                  </div>
                  <p class="muted small">{{ i18n.t('planLending.noteHint') }}</p>
                  <div class="row-actions">
                    <button type="submit" class="btn" [disabled]="busy() || !complete()">
                      {{ i18n.t('planLending.save') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="cancel()">
                      {{ i18n.t('common.cancel') }}
                    </button>
                  </div>
                </form>
              } @else if (question.openDays > 0) {
                <p class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="
                      i18n.t('planLending.recordFor', { name: question.workerName })
                    "
                    (click)="edit(question, null)"
                  >
                    {{ i18n.t('planLending.record') }}
                  </button>
                </p>
              }
            </li>
          }
        </ul>
        @if (message(); as message) {
          <p class="notice" [class.notice-error]="message.error" role="status">
            {{ message.text }}
          </p>
        }
        <p class="small muted">{{ i18n.t('planLending.hint') }}</p>
        <p class="small muted">{{ i18n.t('planLending.sector') }}</p>
        <p class="small">
          <a routerLink="/sites">{{ i18n.t('planLending.openChain') }}</a>
        </p>
      </section>
    }
    @if (instructions().length > 0) {
      <section class="card" aria-labelledby="plan-instructions-heading">
        <h2 id="plan-instructions-heading">{{ i18n.t('planInstructions.title') }}</h2>
        <ul class="small">
          @for (line of instructions(); track line.key) {
            <li>{{ instructionsText(line) }}</li>
          }
        </ul>
        <p class="small">{{ i18n.t('planInstructions.rule') }}</p>
        <p class="small">
          <a routerLink="/sites">{{ i18n.t('planLending.openChain') }}</a>
        </p>
      </section>
    }
  `,
})
export class PlanLending {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  /** The week's planned shifts, as the Plan page shows them. */
  readonly shifts = input.required<readonly LendingShift[]>();
  readonly workers = input.required<readonly Worker[]>();
  readonly sites = input.required<readonly Worksite[]>();

  private readonly employers = signal<readonly Employer[]>([]);
  /** Each project's chain, read once per page; a chain that failed to read stays unknown. */
  private readonly chains = signal<ReadonlyMap<string, readonly ChainParty[]>>(new Map());
  /** Lending notes; none when they could not be read, so every question stays open. */
  private readonly notes = signal<readonly LendingNote[]>([]);
  private readonly asked = new Set<string>();
  protected readonly questions = computed(() =>
    lendingQuestions(
      this.shifts(),
      this.workers(),
      this.employers(),
      this.sites(),
      this.chains(),
      this.notes(),
    ),
  );
  protected readonly instructions = computed(() =>
    plannedInstructions(
      this.shifts(),
      this.workers(),
      this.employers(),
      this.sites(),
      this.chains(),
    ),
  );
  /** Other companies the office recorded, which a worker can be lent to. */
  protected readonly borrowers = computed(() =>
    this.employers().filter((employer) => !employer.ownCompany && employer.state === 'active'),
  );

  protected readonly draft = signal<Draft | null>(null);
  protected readonly longerThanAllowed = longerThanAllowed;
  /** An employer's id, or '' for a company number. */
  protected readonly borrower = signal('');
  protected readonly companyNumber = signal('');
  protected readonly startsOn = signal('');
  protected readonly endsOn = signal('');
  protected readonly referenceKind = signal<LendingReferenceKind | ''>('');
  protected readonly reference = signal('');
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly complete = computed(
    () =>
      this.startsOn() !== '' &&
      this.endsOn() !== '' &&
      (this.borrower() !== '' || this.companyNumber().trim() !== ''),
  );

  constructor() {
    void this.api
      .get<{ employers: Employer[] }>('/employers')
      .then(({ employers }) => {
        this.employers.set(employers);
      })
      .catch(() => {
        // Unknown: the plan works without it, and no question is shown.
      });
    effect(() => {
      const plan = [this.shifts(), this.workers(), this.employers(), this.sites()] as const;
      for (const projectId of [...projectsToRead(...plan), ...instructionProjects(...plan)])
        void this.readChain(projectId);
    });
    void this.readNotes();
  }

  private async readNotes(): Promise<void> {
    try {
      const { notes } = await this.api.get<{ notes: LendingNote[] }>('/lending-notes');
      this.notes.set(notes);
    } catch {
      // Unknown: the questions stay open.
    }
  }

  private async readChain(projectId: string): Promise<void> {
    if (this.asked.has(projectId)) return;
    this.asked.add(projectId);
    try {
      const { parties } = await this.api.get<{ parties: ChainParty[] }>(
        `/projects/${projectId}/chain`,
      );
      this.chains.update((chains) => new Map([...chains, [projectId, parties]]));
    } catch {
      // Unknown: no question is shown for this project.
    }
  }

  protected text(question: LendingQuestion): string {
    const date = (day: string): string => this.i18n.formatLocalDate(day);
    return question.days === 1
      ? this.i18n.t('planLending.item', {
          site: question.worksiteLabel,
          date: date(question.from),
        })
      : this.i18n.t('planLending.itemDays', {
          site: question.worksiteLabel,
          days: question.days,
          from: date(question.from),
          to: date(question.to),
        });
  }

  protected instructionsText(line: PlannedInstructions): string {
    return this.i18n.t('planInstructions.item', {
      site: line.worksiteLabel,
      employer: line.employerName,
      count: line.workers,
      from: this.i18n.formatLocalDate(line.from),
      to: this.i18n.formatLocalDate(line.to),
    });
  }

  protected notesOf(question: LendingQuestion): LendingNote[] {
    return notesFor(this.notes(), question.workerId, question.from, question.to);
  }

  protected noteText(note: LendingNote): string {
    const company =
      note.borrowerCompanyNumber !== null
        ? this.i18n.t('planLending.numbered', {
            number: formatCompanyNumber(note.borrowerCompanyNumber),
          })
        : (this.employers().find((employer) => employer.id === note.borrowerEmployerId)
            ?.displayName ?? '');
    const lent = this.i18n.t('planLending.note', {
      company,
      from: this.i18n.formatLocalDate(note.startsOn),
      to: this.i18n.formatLocalDate(note.endsOn),
    });
    if (note.referenceKind === null) return lent;
    const kind = this.i18n.t(`planLending.kind.${note.referenceKind}`);
    return note.reference === null
      ? `${lent} ${this.i18n.t('planLending.noteKind', { kind })}`
      : `${lent} ${this.i18n.t('planLending.noteReference', { kind, reference: note.reference })}`;
  }

  protected edit(question: LendingQuestion, note: LendingNote | null): void {
    this.message.set(null);
    this.draft.set({ question, note });
    this.borrower.set(
      note === null ? (this.borrowers()[0]?.id ?? '') : (note.borrowerEmployerId ?? ''),
    );
    this.companyNumber.set(
      note === null || note.borrowerCompanyNumber === null
        ? ''
        : formatCompanyNumber(note.borrowerCompanyNumber),
    );
    this.startsOn.set(note?.startsOn ?? question.from);
    this.endsOn.set(note?.endsOn ?? question.to);
    this.referenceKind.set(note?.referenceKind ?? '');
    this.reference.set(note?.reference ?? '');
  }

  protected cancel(): void {
    this.draft.set(null);
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    if (draft === null) return;
    const kind = this.referenceKind();
    const reference = this.reference().trim();
    const fields = {
      borrowerEmployerId: this.borrower() === '' ? null : this.borrower(),
      borrowerCompanyNumber: this.borrower() === '' ? this.companyNumber().trim() : null,
      startsOn: this.startsOn(),
      endsOn: this.endsOn(),
      referenceKind: kind === '' ? null : kind,
      reference: kind === '' || reference === '' ? null : reference,
    };
    await this.run(async () => {
      if (draft.note === null)
        await this.api.send('POST', '/lending-notes', {
          id: crypto.randomUUID(),
          workerId: draft.question.workerId,
          ...fields,
        });
      else
        await this.api.send('PATCH', `/lending-notes/${draft.note.id}`, {
          ...fields,
          version: draft.note.version,
        });
      this.draft.set(null);
      this.message.set({ text: this.i18n.t('planLending.saved'), error: false });
    });
  }

  protected async remove(note: LendingNote): Promise<void> {
    if (!window.confirm(this.i18n.t('planLending.confirmRemove'))) return;
    await this.run(async () => {
      await this.api.send('DELETE', `/lending-notes/${note.id}`, { version: note.version });
      if (this.draft()?.note?.id === note.id) this.draft.set(null);
      this.message.set({ text: this.i18n.t('planLending.removed'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      await this.readNotes();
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
