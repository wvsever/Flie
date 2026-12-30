import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatEuro } from '../shared/expense-receipts';
import { FormField as Field, type FieldOption } from '../shared/form-field';
import { formatRate } from '../shared/quotations';
import { REQUEST_LANGUAGES, type RequestLanguage } from './chain-request-text';
import { OfficePaper } from './office-paper';
import { CATEGORY_CODES } from './recognition-rules';
import { certificateRequest } from './reference-letter';
import {
  certificateState,
  classReferences,
  lastFiveYears,
  ownCents,
  type FinishedProject,
  type ProjectReference,
} from './reference-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';

const LOCALES: Readonly<Record<RequestLanguage, string>> = {
  nl: 'nl-BE',
  fr: 'fr-BE',
  en: 'en-GB',
};
const CLASSES = ['2', '3', '4', '5', '6', '7', '8'];

/**
 * Finished works kept as references (BC114, ADR 0224), for administrators: the finished projects
 * Flie still asks about, the list with the certificates that are open, the request letter, the list
 * of the last five years to print, and the works beside what a recognition class asks.
 */
@Component({
  selector: 'flie-project-references',
  imports: [Field, OfficePaper, RegisterForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('references.title') }}</h1>
        <p class="muted">{{ i18n.t('references.hint') }}</p>
        <p>
          <a routerLink="/settings/recognitions">{{ i18n.t('recognitions.title') }}</a>
        </p>
      </header>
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
        @if (waiting().length > 0) {
          <section class="card" aria-labelledby="reference-waiting">
            <h2 id="reference-waiting">{{ i18n.t('references.waiting') }}</h2>
            <ul class="rows">
              @for (one of waiting(); track one.projectId) {
                <li class="row" data-waiting>
                  <div class="row-main">
                    <span class="row-title">{{ one.label }}</span>
                    <span class="row-meta">{{
                      i18n.t('references.endedOn', { day: date(one.endedOn) })
                    }}</span>
                  </div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('references.keepOne', { name: one.label })"
                      (click)="keep(one)"
                    >
                      {{ i18n.t('references.keep') }}
                    </button>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('references.refuseOne', { name: one.label })"
                      (click)="answer(one, true)"
                    >
                      {{ i18n.t('references.refuse') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
          </section>
        }

        <section class="card" aria-labelledby="reference-form">
          <h2 id="reference-form">
            {{ i18n.t(editing() === null ? 'references.add' : 'references.changing') }}
          </h2>
          <flie-register-form
            prefix="reference"
            [fields]="fields()"
            [value]="value()"
            [busy]="busy()"
            [cancellable]="editing() !== null || formProject() !== null"
            (saved)="save($event)"
            (cancelled)="reset()"
          />
        </section>

        <section class="card" aria-labelledby="reference-list">
          <h2 id="reference-list">{{ i18n.t('references.list') }}</h2>
          <ul class="rows">
            @for (one of records(); track one.id) {
              <li class="row" data-reference>
                <div class="row-main">
                  <span class="row-title">
                    {{ one.title }}
                    <span class="badge" [attr.data-status]="tone(one)">{{
                      i18n.t(certificateKey(one))
                    }}</span>
                  </span>
                  <span class="row-meta">{{ details(one) }}</span>
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-label]="i18n.t('references.letterOne', { name: one.title })"
                    (click)="letterFor.set(one.id)"
                  >
                    {{ i18n.t('references.letterShort') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.changeOne', { name: one.title })"
                    (click)="change(one)"
                  >
                    {{ i18n.t('office.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.removeOne', { name: one.title })"
                    (click)="remove(one, one.title)"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li>{{ i18n.t('references.none') }}</li>
            }
          </ul>
        </section>

        @if (letter(); as letter) {
          <section class="card" aria-labelledby="reference-letter">
            <h2 id="reference-letter">{{ i18n.t('references.letter') }}</h2>
            <p class="muted small">{{ i18n.t('references.letterHint') }}</p>
            <flie-form-field
              name="contact"
              [label]="i18n.t('references.contact')"
              [hint]="i18n.t('references.contactHint')"
              [max]="100"
              [value]="contact()"
              (valueChange)="contact.set($event)"
            />
            <flie-form-field
              name="language"
              kind="select"
              [label]="i18n.t('publicAdvance.language')"
              [options]="languages()"
              [value]="language()"
              (valueChange)="setLanguage($event)"
            />
            <flie-office-paper
              [label]="i18n.t('references.letter')"
              [paragraphs]="letter"
              [attr.lang]="language()"
            />
          </section>
        }

        @if (records().length > 0) {
          <section class="card" aria-labelledby="reference-five">
            <h2 id="reference-five">{{ i18n.t('references.five') }}</h2>
            <p class="muted small">{{ i18n.t('references.fiveHint') }}</p>
            @if (letter() === null) {
              <flie-office-paper [label]="i18n.t('references.five')" [paragraphs]="five()" />
            } @else {
              <!-- One paper at a time: printing takes the one on the page. -->
              <p>
                <button type="button" class="btn btn-secondary" (click)="letterFor.set(null)">
                  {{ i18n.t('references.fiveShow') }}
                </button>
              </p>
            }
          </section>

          <section class="card" aria-labelledby="reference-class">
            <h2 id="reference-class">{{ i18n.t('references.class') }}</h2>
            <flie-form-field
              name="class-category"
              kind="select"
              [label]="i18n.t('recognitions.category')"
              [options]="categories"
              [value]="category()"
              (valueChange)="chosenCategory.set($event)"
            />
            <flie-form-field
              name="class"
              kind="select"
              [label]="i18n.t('recognitions.class')"
              [options]="classes"
              [value]="klass()"
              (valueChange)="klass.set($event)"
            />
            <ul data-class>
              @for (line of classLines(); track line) {
                <li>{{ line }}</li>
              }
            </ul>
            <p class="muted small">{{ i18n.t('references.classHint') }}</p>
          </section>
        }

        @if (refused().length > 0) {
          <details class="card">
            <summary>{{ i18n.t('references.refusedList') }}</summary>
            <ul class="rows">
              @for (one of refused(); track one.projectId) {
                <li class="row" data-refused>
                  <div class="row-main">{{ one.label }}</div>
                  <div class="row-actions">
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('references.againOne', { name: one.label })"
                      (click)="answer(one, false)"
                    >
                      {{ i18n.t('references.again') }}
                    </button>
                  </div>
                </li>
              }
            </ul>
          </details>
        }
        <p class="muted small">{{ i18n.t('references.law') }}</p>
      }
    </div>
  `,
})
export default class ProjectReferences extends RegisterPage<ProjectReference> {
  protected readonly path = '/project-references';
  /** The project to begin with, from the acceptance page. */
  readonly project = input<string | undefined>();
  private readonly finished = signal<readonly FinishedProject[]>([]);
  protected readonly waiting = computed(() => this.finished().filter(({ refused }) => !refused));
  protected readonly refused = computed(() => this.finished().filter(({ refused }) => refused));
  /** The project the form is about; null for a work Flie has no project of. */
  protected readonly formProject = signal<string | null>(null);
  protected readonly letterFor = signal<string | null>(null);
  protected readonly contact = signal('');
  private readonly chosenLanguage = signal<RequestLanguage | null>(null);
  protected readonly language = computed(() => this.chosenLanguage() ?? this.i18n.language());
  protected readonly klass = signal('2');
  protected readonly chosenCategory = signal<string | null>(null);
  protected readonly categories: FieldOption[] = CATEGORY_CODES.map((value) => ({
    value,
    label: value,
  }));
  protected readonly classes: FieldOption[] = CLASSES.map((value) => ({ value, label: value }));
  /** The category most recently carried out, until one is chosen. */
  protected readonly category = computed(
    () =>
      this.chosenCategory() ??
      this.records().find(({ category }) => category !== null)?.category ??
      'D',
  );
  private started = false;

  protected readonly fields = computed((): FormField[] => {
    const past = { type: 'date' as const, max: this.today() };
    return [
      { name: 'title', label: 'references.workTitle', type: 'text', max: 120, required: true },
      {
        name: 'client',
        label: 'references.client',
        hint: 'references.clientHint',
        type: 'text',
        max: 120,
      },
      {
        name: 'category',
        label: 'recognitions.category',
        type: 'select',
        options: [{ value: '', label: this.i18n.t('records.unknown') }, ...this.categories],
      },
      {
        name: 'amountCents',
        label: 'references.amount',
        hint: 'references.amountHint',
        type: 'euro',
        required: true,
      },
      // A percentage with two decimals is kept in hundredths, as an amount is in cents.
      {
        name: 'shareBasisPoints',
        label: 'references.share',
        hint: 'references.shareHint',
        type: 'euro',
      },
      { name: 'startedOn', label: 'references.startedOn', ...past },
      { name: 'endedOn', label: 'references.lastDay', ...past, required: true },
      { name: 'certificateAskedOn', label: 'references.askedOn', ...past },
      { name: 'certificateReceivedOn', label: 'references.receivedOn', ...past },
    ];
  });
  protected readonly languages = computed((): FieldOption[] =>
    REQUEST_LANGUAGES.map((value) => ({ value, label: this.i18n.t(`chain.request.${value}`) })),
  );

  /** The list for a tender, with every amount the company's own share. */
  protected readonly five = computed((): string[] => {
    const works = lastFiveYears(this.records(), this.today());
    return [
      `${this.company.name()}\n${this.i18n.t('references.fiveOn', { day: this.date(this.today()) })}`,
      ...(works.length === 0
        ? [this.i18n.t('references.fiveNone')]
        : works.map((one) => `${one.title}\n${this.details(one)}`)),
    ];
  });

  protected readonly letter = computed((): readonly string[] | null => {
    const one = this.records().find(({ id }) => id === this.letterFor());
    if (one === undefined) return null;
    const language = this.language();
    const locale = LOCALES[language];
    const format = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' });
    const long = (day: string): string => format.format(new Date(`${day}T00:00:00Z`));
    return certificateRequest(
      {
        company: this.company.name(),
        client: one.client,
        contact: this.contact(),
        day: long(this.today()),
        title: one.title,
        amount: formatEuro(one.amountCents, locale),
        share: one.shareBasisPoints === null ? null : formatRate(one.shareBasisPoints, locale),
        startedOn: one.startedOn === null ? null : long(one.startedOn),
        endedOn: long(one.endedOn),
      },
      language,
    );
  });

  protected readonly classLines = computed((): string[] => {
    const category = this.category();
    const found = classReferences(this.records(), category, Number(this.klass()), this.today());
    if (found === null) return [];
    return [
      this.i18n.t('references.classWorks', { category, count: found.works }),
      ...found.ways.map(({ needed, minCents, found: count }) =>
        this.i18n.t('references.classWay', { needed, amount: this.euro(minCents), count }),
      ),
      ...(category === 'D23' ? [this.i18n.t('references.classD23')] : []),
    ];
  });

  protected override async load(): Promise<void> {
    const [, { projects }] = await Promise.all([
      super.load(),
      this.api.get<{ projects: FinishedProject[] }>(`${this.path}/finished`),
    ]);
    this.finished.set(projects);
    if (this.started) return;
    this.started = true;
    const first = projects.find(({ projectId }) => projectId === this.project());
    if (first !== undefined) this.fill(first);
  }

  private fill(one: FinishedProject): void {
    super.reset();
    this.formProject.set(one.projectId);
    const { label, client, category, amountCents, shareBasisPoints, startedOn, endedOn } = one;
    this.value.set({
      title: label,
      client,
      category,
      amountCents,
      shareBasisPoints,
      startedOn,
      endedOn,
    });
  }

  /** Fills in the form with what Flie knows of the project; the office checks and saves. */
  protected keep(one: FinishedProject): void {
    this.message.set(null);
    this.fill(one);
    this.focusForm();
  }
  protected change(one: ProjectReference): void {
    this.formProject.set(one.projectId);
    this.edit(one);
  }
  protected override reset(): void {
    super.reset();
    this.formProject.set(null);
  }
  protected override save(fields: FieldValues): Promise<void> {
    return super.save({ ...fields, projectId: this.formProject() });
  }
  protected answer(one: FinishedProject, refused: boolean): Promise<void> {
    return this.run(async () => {
      await this.api.send('PUT', `/projects/${one.projectId}/reference-answer`, { refused });
      return refused ? 'references.refused' : 'references.asksAgain';
    });
  }

  protected setLanguage(value: string): void {
    this.chosenLanguage.set(REQUEST_LANGUAGES.find((language) => language === value) ?? null);
  }
  private euro(cents: number): string {
    return formatEuro(cents, this.i18n.locale());
  }
  protected tone(one: ProjectReference): string {
    return certificateState(one) === 'received' ? 'active' : 'pending';
  }
  protected certificateKey(
    one: ProjectReference,
  ): `references.certificate.${ReturnType<typeof certificateState>}` {
    return `references.certificate.${certificateState(one)}`;
  }
  protected details(one: ProjectReference): string {
    const { client, category, shareBasisPoints, startedOn, endedOn } = one;
    return [
      ...(client === null ? [] : [client]),
      ...(category === null ? [] : [category]),
      shareBasisPoints === null
        ? this.euro(one.amountCents)
        : this.i18n.t('references.shareOf', {
            own: this.euro(ownCents(one)),
            share: formatRate(shareBasisPoints, this.i18n.locale()),
            amount: this.euro(one.amountCents),
          }),
      startedOn === null
        ? this.i18n.t('references.endedOn', { day: this.date(endedOn) })
        : `${this.date(startedOn)} – ${this.date(endedOn)}`,
    ].join(' · ');
  }
}
