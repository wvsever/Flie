import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { LetterMail } from './letter-mail';
import { OfficePaper } from './office-paper';
import { termLetterText, type ProjectTermFacts } from './project-term-rules';

/**
 * The letter to a private customer about the bad-weather days of the term (BC97, ADR 0222 and 0190):
 * it asks to accept the days still open or, when none is open, confirms the accepted ones. To print,
 * or to e-mail while the company choice is on. The office ticks a day only once the customer agreed.
 */
@Component({
  selector: 'flie-project-term-letter',
  imports: [LetterMail, OfficePaper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (letter(); as letter) {
      <section class="card" aria-labelledby="term-letter">
        <h2 id="term-letter">{{ i18n.t('projectTerm.letter') }}</h2>
        <details (toggle)="open.set($any($event.target).open)">
          <summary>
            {{ i18n.t(letter.asks ? 'projectTerm.letter.ask' : 'projectTerm.letter.confirm') }}
          </summary>
          @if (open()) {
            <p class="muted small">{{ i18n.t('projectTerm.letter.hint') }}</p>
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
          }
        </details>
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

  protected readonly open = signal(false);
  protected readonly heading = computed(
    () => `${this.company.name()}\n${this.i18n.formatLocalDate(this.today())}`,
  );
  protected readonly letter = computed(() =>
    termLetterText(this.facts(), this.today(), this.company.name(), this.i18n),
  );
}
