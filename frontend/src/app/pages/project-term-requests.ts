import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { ApprovedExtra } from './project-term-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';

/** Extra days asked of the customer; both answer fields are null while there is no answer. */
export interface TermRequest {
  readonly id: string;
  readonly version: number;
  readonly projectId: string;
  readonly askedOn: string;
  readonly days: number;
  readonly reason: string | null;
  /** 0 when the customer refused. */
  readonly agreedDays: number | null;
  readonly answeredOn: string | null;
  /** The extra work it is about, by its quotation. */
  readonly extraId: string | null;
}

/**
 * The extra days asked of a private customer, or of the authority of a public contract, and the
 * answers (BC97, ADR 0222 amendments of 1 January 2027), for administrators. The term never follows the list: the office fills in the agreed days
 * itself, and the list says when it holds more days than the term.
 */
@Component({
  selector: 'flie-project-term-requests',
  imports: [RegisterForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="term-requests">
      <h2 id="term-requests">{{ i18n.t('termRequests.title') }}</h2>
      <p class="muted small">
        {{ i18n.t(authority() ? 'termRequests.authority.hint' : 'termRequests.hint') }}
      </p>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled()) {
        @if (agreed() > extraDays()) {
          <p class="notice" data-more-agreed>
            {{
              i18n.t(authority() ? 'termRequests.authority.more' : 'termRequests.more', {
                agreed: agreed(),
                term: extraDays(),
              })
            }}
          </p>
        }
        <ul class="rows">
          @for (one of own(); track one.id) {
            <li class="row" data-request>
              <div class="row-main" [id]="'request-' + one.id">
                <p>{{ name(one) }}</p>
                @if (titleOf(one); as title) {
                  <p class="small">{{ i18n.t('termRequests.about', { title }) }}</p>
                }
                @if (one.reason) {
                  <p class="small">{{ one.reason }}</p>
                }
                <p class="small muted">{{ answer(one) }}</p>
              </div>
              <div class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('office.changeOne', { name: name(one) })"
                  (click)="edit(one)"
                >
                  {{ i18n.t('office.change') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('office.removeOne', { name: name(one) })"
                  (click)="remove(one, name(one))"
                >
                  {{ i18n.t('office.remove') }}
                </button>
              </div>
            </li>
          } @empty {
            <li>{{ i18n.t('termRequests.none') }}</li>
          }
        </ul>
        <h3>{{ i18n.t(editing() === null ? 'termRequests.add' : 'termRequests.change') }}</h3>
        <flie-register-form
          prefix="term-request"
          [fields]="fields()"
          [value]="value()"
          [busy]="busy()"
          [cancellable]="editing() !== null"
          (saved)="save($event)"
          (cancelled)="reset()"
        />
      }
    </section>
  `,
})
export class ProjectTermRequests extends RegisterPage<TermRequest> {
  protected readonly path = '/term-requests';
  readonly projectId = input.required<string>();
  /** The extra days filled in with the term. */
  readonly extraDays = input.required<number>();
  /** Whether the authority of a public contract answers, and not a private customer. */
  readonly authority = input(false);
  /** The approved extra work a request can be about; a public contract's page gives none. */
  readonly extras = input<readonly ApprovedExtra[]>([]);

  /** This project's requests, those without an answer first. */
  readonly own = computed(() => {
    const own = this.records().filter(({ projectId }) => projectId === this.projectId());
    return [
      ...own.filter(({ answeredOn }) => answeredOn === null),
      ...own.filter(({ answeredOn }) => answeredOn !== null),
    ];
  });
  protected readonly agreed = computed(() =>
    this.own().reduce((sum, { agreedDays }) => sum + (agreedDays ?? 0), 0),
  );
  protected readonly fields = computed((): FormField[] => {
    const past = { type: 'date' as const, max: this.today() };
    const days = { type: 'number' as const, max: 3650 };
    return [
      { name: 'askedOn', label: 'termRequests.askedOn', ...past, required: true },
      { name: 'days', label: 'termRequests.days', ...days, min: 1, required: true },
      {
        name: 'reason',
        label: 'termRequests.reason',
        hint: 'termRequests.reasonHint',
        type: 'lines',
        max: 1000,
      },
      {
        name: 'agreedDays',
        label: this.authority() ? 'termRequests.authority.agreedDays' : 'termRequests.agreedDays',
        hint: this.authority() ? 'termRequests.authority.agreedHint' : 'termRequests.agreedHint',
        ...days,
        min: 0,
      },
      { name: 'answeredOn', label: 'termRequests.answeredOn', ...past },
      ...(this.choices().length === 0
        ? []
        : [
            {
              name: 'extraId',
              label: 'termRequests.extra' as const,
              type: 'select' as const,
              options: this.choices(),
            },
          ]),
    ];
  });

  /** The extras to choose from, with the one a changed request already names. */
  private readonly choices = computed(() => {
    const listed = this.extras().map(({ id, title }) => ({ value: id, label: title }));
    const named = this.editing()?.extraId ?? null;
    return named === null || listed.some(({ value }) => value === named)
      ? listed
      : [...listed, { value: named, label: this.i18n.t('termRequests.extraOther') }];
  });

  /** Fills the form with what the letter asks for; the office still saves it. */
  note(asked: {
    readonly reason: string;
    readonly days: number;
    readonly extraId: string | null;
  }): void {
    this.message.set(null);
    this.editing.set(null);
    this.value.set({ askedOn: this.today(), ...asked });
    this.focusForm();
  }

  protected titleOf({ extraId }: TermRequest): string | null {
    return this.extras().find(({ id }) => id === extraId)?.title ?? null;
  }
  protected name({ days, askedOn }: TermRequest): string {
    return this.i18n.t('termRequests.line', { days, day: this.date(askedOn) });
  }
  protected answer({ agreedDays, answeredOn }: TermRequest): string {
    if (agreedDays === null || answeredOn === null) return this.i18n.t('termRequests.open');
    const day = this.date(answeredOn);
    return agreedDays === 0
      ? this.i18n.t('termRequests.refused', { day })
      : this.i18n.t('termRequests.agreed', { days: agreedDays, day });
  }

  protected override save(fields: FieldValues): Promise<void> {
    if ((fields['agreedDays'] === null) !== (fields['answeredOn'] === null)) {
      const key = this.authority() ? 'termRequests.authority.both' : 'termRequests.both';
      this.message.set({ text: this.i18n.t(key), error: true });
      return Promise.resolve();
    }
    return super.save({ ...fields, projectId: this.projectId() });
  }
}
