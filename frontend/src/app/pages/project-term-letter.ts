import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { FormField } from '../shared/form-field';
import { LetterMail } from './letter-mail';
import { OfficePaper } from './office-paper';
import type { TermRequest } from './project-term-requests';
import {
  extraTimeText,
  MAX_EXTRA_DAYS,
  termLetterText,
  type ProjectTermFacts,
} from './project-term-rules';

type Letter = 'weather' | 'extra';

/**
 * The letters to a private customer about the term (BC97, ADR 0222 and 0190), to print, or to e-mail
 * while the company choice is on. One is about the bad-weather days: it asks to accept the days still
 * open or, when none is open, confirms the accepted ones. The other asks for extra days for a reason
 * that the office types and that is kept only when the office notes it in the list of requests.
 * Neither changes the term: the office does that once the customer agreed. One letter is open at a time, because both write about the same record.
 */
@Component({
  selector: 'flie-project-term-letter',
  imports: [FormField, LetterMail, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (facts().term !== null) {
      <section class="card" aria-labelledby="term-letter">
        <h2 id="term-letter">{{ i18n.t('projectTerm.letter') }}</h2>
        @if (weather(); as letter) {
          <details [open]="open() === 'weather'" (toggle)="toggled('weather', $event)">
            <summary>
              {{ i18n.t(letter.asks ? 'projectTerm.letter.ask' : 'projectTerm.letter.confirm') }}
            </summary>
            @if (open() === 'weather') {
              <p class="muted small">{{ i18n.t('projectTerm.letter.hint') }}</p>
            }
          </details>
        }
        <details [open]="open() === 'extra'" (toggle)="toggled('extra', $event)">
          <summary>{{ i18n.t('projectTerm.extra') }}</summary>
          @if (open() === 'extra') {
            <p class="muted small">{{ i18n.t('projectTerm.extra.hint') }}</p>
            @if (facts().extras.length > 0) {
              <p id="approved-extras" class="small">{{ i18n.t('projectTerm.extra.approved') }}</p>
              <ul aria-labelledby="approved-extras">
                @for (extra of approved(); track extra.id) {
                  <li>
                    <p [id]="'approved-' + $index">{{ extra.reason }}</p>
                    @for (one of extra.asked; track one.id) {
                      <p class="small muted" data-asked-before>
                        {{
                          i18n.t('termRequests.line', {
                            days: one.days,
                            day: i18n.formatLocalDate(one.askedOn),
                          })
                        }}
                      </p>
                    }
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-describedby]="'approved-' + $index"
                      (click)="take(extra.reason)"
                    >
                      {{ i18n.t('projectTerm.extra.take') }}
                    </button>
                  </li>
                }
              </ul>
            }
            <flie-form-field
              name="extra-reason"
              kind="area"
              [max]="1000"
              [label]="i18n.t('projectTerm.extra.reason')"
              [value]="reason()"
              (valueChange)="reason.set($event)"
            />
            <flie-form-field
              name="extra-asked"
              kind="number"
              [min]="1"
              [max]="maxDays"
              [label]="i18n.t('projectTerm.extra.days')"
              [value]="days()"
              (valueChange)="days.set($event)"
            />
          }
        </details>
        @if (letter(); as letter) {
          <flie-office-paper
            [label]="i18n.t('projectTerm.letter')"
            [paragraphs]="[heading(), letter.subject].concat(letter.text)"
          />
          <flie-letter-mail
            kind="contract-term"
            whenOff="letterMail.off"
            [subjectId]="projectId()"
            [title]="letter.subject"
            [paragraphs]="letter.text"
            [writtenOn]="today()"
          />
          @if (open() === 'extra') {
            <p>
              <button type="button" class="btn btn-secondary" (click)="note()">
                {{ i18n.t('projectTerm.extra.note') }}
              </button>
            </p>
          }
        }
      </section>
    }
  `,
})
export class ProjectTermLetter {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  readonly projectId = input.required<string>();
  readonly facts = input.required<ProjectTermFacts>();
  readonly today = input.required<string>();
  /** The requests noted for this project, to say what was asked before about an extra. */
  readonly requests = input<readonly TermRequest[]>([]);
  /** What the letter for another reason asks, to note in the list of requests. */
  readonly noted = output<{
    readonly reason: string;
    readonly days: number;
    readonly extraId: string | null;
  }>();

  protected readonly maxDays = MAX_EXTRA_DAYS;
  protected readonly open = signal<Letter | null>(null);
  protected readonly reason = signal('');
  protected readonly days = signal('');
  protected readonly heading = computed(
    () => `${this.company.name()}\n${this.i18n.formatLocalDate(this.today())}`,
  );
  protected readonly weather = computed(() =>
    termLetterText(this.facts(), this.today(), this.company.name(), this.i18n),
  );
  protected readonly letter = computed(() => {
    const open = this.open();
    if (open === 'weather') return this.weather();
    if (open === null) return null;
    const asked = { reason: this.reason(), days: this.days() };
    return extraTimeText(this.facts(), this.today(), asked, this.company.name(), this.i18n);
  });

  /** One sentence for the letter per extra work the customer approved. */
  protected readonly approved = computed(() =>
    this.facts().extras.map(({ id, title, approvedOn }) => ({
      id,
      reason: this.i18n.t('projectTerm.extra.because', {
        title,
        day: this.i18n.formatLocalDate(approvedOn),
      }),
      asked: this.requests().filter(({ extraId }) => extraId === id),
    })),
  );

  /** Puts the sentence under what the office typed, once. */
  protected take(sentence: string): void {
    const typed = this.reason().trim();
    if (!typed.includes(sentence))
      this.reason.set(typed === '' ? sentence : `${typed}\n${sentence}`);
  }

  protected note(): void {
    const reason = this.reason().trim();
    // A request is about one extra at most; with two in the reason the office chooses.
    const [extra, second] = this.approved().filter((one) => reason.includes(one.reason));
    const extraId = second === undefined ? (extra?.id ?? null) : null;
    this.noted.emit({ reason, days: Number(this.days()), extraId });
  }

  protected toggled(letter: Letter, event: Event): void {
    if ((event.target as HTMLDetailsElement).open) this.open.set(letter);
    else if (this.open() === letter) this.open.set(null);
  }
}
