import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { TextField } from '../shared/text-field';
import { LetterMail } from './letter-mail';
import type { Appliance, MaintenanceTask } from './maintenance-rules';
import { OfficePaper } from './office-paper';

/**
 * The letter that tells a customer their boiler or cooling is due (BC57, ADR 0116 and 0190), with a
 * day the company proposes. To print, or to e-mail while the company choice is on. It says when the
 * next visit falls as far as Flie knows it, and never that an appliance is safe or in order.
 */
@Component({
  selector: 'flie-appliance-letter',
  imports: [LetterMail, OfficePaper, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="appliance-letter">
      <h2 id="appliance-letter">{{ i18n.t('serviceDue.title') }}</h2>
      <details (toggle)="open.set($any($event.target).open)">
        <summary>{{ i18n.t('serviceDue.open') }}</summary>
        @if (open()) {
          <p class="muted small">{{ i18n.t('serviceDue.hint') }}</p>
          <flie-text-field
            fieldId="service-due-day"
            type="date"
            [min]="today()"
            [label]="i18n.t('serviceDue.day')"
            [hint]="i18n.t('serviceDue.dayHint')"
            [value]="day()"
            (valueChange)="day.set($event)"
          />
          <flie-office-paper
            [label]="i18n.t('serviceDue.title')"
            [paragraphs]="[heading(), subject()].concat(text())"
          />
          <flie-letter-mail
            kind="service-due"
            whenOff="letterMail.off"
            [subjectId]="appliance().id"
            [title]="subject()"
            [paragraphs]="text()"
            [writtenOn]="today()"
          />
        }
      </details>
    </section>
  `,
})
export class ApplianceLetter {
  protected readonly i18n = inject(I18n);
  private readonly company = inject(CompanyProfile);
  readonly appliance = input.required<Appliance>();
  /** What is next for it; its day is null when Flie cannot work it out. */
  readonly task = input<MaintenanceTask>();
  readonly address = input.required<string>();
  readonly today = input.required<string>();

  protected readonly open = signal(false);
  protected readonly day = signal('');

  protected readonly heading = computed(
    () => `${this.company.name()}\n${this.i18n.formatLocalDate(this.today())}`,
  );
  protected readonly subject = computed(() =>
    this.i18n.t('serviceDue.doc.subject', { appliance: this.appliance().label }),
  );
  protected readonly text = computed((): string[] => {
    const { label, identifier } = this.appliance();
    const name = identifier === null ? label : `${label} (${identifier})`;
    const address = this.address().trim();
    const day = this.day();
    return [
      this.i18n.t('serviceDue.doc.dear'),
      address === ''
        ? this.i18n.t('serviceDue.doc.about', { appliance: name })
        : this.i18n.t('serviceDue.doc.aboutAt', { appliance: name, address }),
      this.due(),
      day === ''
        ? this.i18n.t('serviceDue.doc.ask')
        : this.i18n.t('serviceDue.doc.propose', { date: this.i18n.formatLocalDate(day) }),
      this.company.name(),
    ];
  });

  private due(): string {
    const task = this.task();
    if (!task || task.by === null || task.kind === 'unknown' || task.kind === 'report')
      return this.i18n.t('serviceDue.doc.unknown');
    return this.i18n.t(
      task.by < this.today()
        ? `serviceDue.doc.${task.kind}.passed`
        : `serviceDue.doc.${task.kind}.due`,
      { date: this.i18n.formatLocalDate(task.by) },
    );
  }
}
