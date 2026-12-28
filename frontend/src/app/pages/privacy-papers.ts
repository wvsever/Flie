import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  ViewEncapsulation,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { afterPaint, holdFocus } from '../shared/focus';
import { localToday } from '../shared/today';
import {
  changesSince,
  kindsKept,
  paperHtml,
  writePaper,
  type PrivacyAnswers,
  type PrivacyRecipient,
  type SettingChange,
} from '../shared/privacy-papers';
import {
  KINDS,
  PAPER_IDS,
  PAPER_LANGUAGES,
  type KindId,
  type PaperId,
  type PaperLanguage,
  type PrivacySettings,
} from './privacy-papers-data';

interface PapersView {
  readonly settings: PrivacySettings;
  readonly answers: PrivacyAnswers;
  readonly draft: {
    readonly settings: PrivacySettings;
    readonly at: string;
    readonly byName: string | null;
  } | null;
  readonly version: number;
}

const FIELDS = ['contact', 'officer', 'transfers', 'duty', 'customerDuty', 'measures'] as const;
const ABOUT = ['workers', 'customers', 'both'] as const;
const ROLES = ['processor', 'own'] as const;
const NEW_RECIPIENT: PrivacyRecipient = {
  name: '',
  purpose: '',
  about: 'workers',
  role: null,
  agreementOn: null,
};
/** As many as the server keeps. */
const RECIPIENTS_MAX = 30;
const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'stale-version': 'privacyPapers.stale',
  'settings-changed': 'privacyPapers.settingsChanged',
};

/**
 * Drafts of the company's processing record and privacy notices, written from what the
 * installation keeps (BC63, ADR 0119), for administrators. What Flie does not know stays a marked
 * blank. Flie judges nothing, hands nothing out and does not store the papers.
 */
@Component({
  selector: 'flie-privacy-papers',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .privacy-paper {
      padding: 1rem;
      margin-top: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow-wrap: anywhere;
    }
    .recipient {
      display: grid;
      gap: 0.75rem;
      min-width: 0;
      margin: 0;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .recipient .btn {
      justify-self: start;
    }
    .privacy-paper mark {
      color: #000;
      background: #ffe58a;
    }
    @media print {
      body.printing-paper * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-paper:has(.privacy-paper)
        :not(:has(.privacy-paper), .privacy-paper, .privacy-paper *) {
        display: none;
      }
      body.printing-paper .privacy-paper,
      body.printing-paper .privacy-paper * {
        visibility: visible;
      }
      body.printing-paper .privacy-paper {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('settings.title') }}</a>
        </p>
        <h1>{{ i18n.t('privacyPapers.title') }}</h1>
        <p class="muted">{{ i18n.t('privacyPapers.intro') }}</p>
      </header>
      @if (notice(); as notice) {
        <p
          id="papers-notice"
          tabindex="-1"
          class="notice"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (view(); as view) {
        @if (view.draft; as draft) {
          @if (changes().length > 0) {
            <section class="notice" aria-labelledby="papers-changed">
              <h2 id="papers-changed">{{ i18n.t('privacyPapers.changed') }}</h2>
              <ul>
                @for (change of changes(); track change.key) {
                  <li>{{ describe(change) }}</li>
                }
              </ul>
            </section>
          }
          <p class="muted small" data-drafted>{{ drafted(draft) }}</p>
        }
        <section class="card" aria-labelledby="papers-answers">
          <h2 id="papers-answers">{{ i18n.t('privacyPapers.answers') }}</h2>
          <p class="muted">{{ i18n.t('privacyPapers.answersHint') }}</p>
          <form class="form" (submit)="$event.preventDefault(); save(false)">
            @for (field of fields; track field) {
              <div class="field">
                <label class="field-label" [attr.for]="'papers-' + field">{{
                  i18n.t(fieldKey(field))
                }}</label>
                <textarea
                  [id]="'papers-' + field"
                  rows="2"
                  maxlength="1000"
                  [value]="answers()[field]"
                  (input)="answer(field, $any($event.target).value)"
                ></textarea>
              </div>
            }
            <h3>{{ i18n.t('privacyPapers.recipients') }}</h3>
            <p class="muted">{{ i18n.t('privacyPapers.recipientsHint') }}</p>
            @for (one of recipients(); track $index; let n = $index) {
              <fieldset class="recipient">
                <legend>{{ i18n.t('privacyPapers.recipient', { number: n + 1 }) }}</legend>
                <div class="field">
                  <label class="field-label" [attr.for]="'recipient-name-' + n">{{
                    i18n.t('privacyPapers.recipientName')
                  }}</label>
                  <input
                    [id]="'recipient-name-' + n"
                    type="text"
                    maxlength="200"
                    [value]="one.name"
                    (input)="change(n, { name: $any($event.target).value })"
                  />
                </div>
                <div class="field">
                  <label class="field-label" [attr.for]="'recipient-purpose-' + n">{{
                    i18n.t('privacyPapers.recipientPurpose')
                  }}</label>
                  <input
                    [id]="'recipient-purpose-' + n"
                    type="text"
                    maxlength="200"
                    [value]="one.purpose"
                    (input)="change(n, { purpose: $any($event.target).value })"
                  />
                </div>
                <div class="field">
                  <label class="field-label" [attr.for]="'recipient-about-' + n">{{
                    i18n.t('privacyPapers.recipientAbout')
                  }}</label>
                  <select
                    [id]="'recipient-about-' + n"
                    (change)="change(n, { about: $any($event.target).value })"
                  >
                    @for (option of abouts; track option) {
                      <option [value]="option" [selected]="option === one.about">
                        {{ i18n.t(aboutKey(option)) }}
                      </option>
                    }
                  </select>
                </div>
                <div class="field">
                  <label class="field-label" [attr.for]="'recipient-role-' + n">{{
                    i18n.t('privacyPapers.recipientRole')
                  }}</label>
                  <select
                    [id]="'recipient-role-' + n"
                    (change)="setRole(n, $any($event.target).value)"
                  >
                    <option value="" [selected]="one.role === null">
                      {{ i18n.t('privacyPapers.role.unknown') }}
                    </option>
                    @for (option of roles; track option) {
                      <option [value]="option" [selected]="option === one.role">
                        {{ i18n.t(roleKey(option)) }}
                      </option>
                    }
                  </select>
                </div>
                @if (one.role === 'processor') {
                  <div class="field">
                    <label class="field-label" [attr.for]="'recipient-agreement-' + n">{{
                      i18n.t('privacyPapers.agreementOn')
                    }}</label>
                    <input
                      [id]="'recipient-agreement-' + n"
                      type="date"
                      [max]="today()"
                      [attr.aria-describedby]="'recipient-agreement-hint-' + n"
                      [value]="one.agreementOn ?? ''"
                      (change)="change(n, { agreementOn: $any($event.target).value || null })"
                    />
                    <p [id]="'recipient-agreement-hint-' + n" class="small muted">
                      {{ i18n.t('privacyPapers.agreementHint') }}
                    </p>
                  </div>
                }
                <button
                  type="button"
                  class="btn btn-secondary"
                  [attr.aria-label]="i18n.t('privacyPapers.removeRecipient', { number: n + 1 })"
                  (click)="remove(n)"
                >
                  {{ i18n.t('privacyPapers.remove') }}
                </button>
              </fieldset>
            }
            @if (recipients().length < most) {
              <button id="recipient-add" type="button" class="btn btn-secondary" (click)="add()">
                {{ i18n.t('privacyPapers.addRecipient') }}
              </button>
            }
            <h3>{{ i18n.t('privacyPapers.bases') }}</h3>
            <p class="muted">{{ i18n.t('privacyPapers.basesHint') }}</p>
            @for (kind of kinds(); track kind) {
              <div class="field">
                <label class="field-label" [attr.for]="'papers-basis-' + kind">{{
                  kindName(kind)
                }}</label>
                <input
                  [id]="'papers-basis-' + kind"
                  type="text"
                  maxlength="300"
                  [value]="answers().bases[kind] ?? ''"
                  (input)="basis(kind, $any($event.target).value)"
                />
              </div>
            }
            <button type="submit" class="btn btn-secondary" [disabled]="busy()">
              {{ i18n.t('privacyPapers.save') }}
            </button>
          </form>
        </section>
        <section class="card" aria-labelledby="papers-draft">
          <h2 id="papers-draft">{{ i18n.t('privacyPapers.draft') }}</h2>
          <div class="field">
            <label class="field-label" for="papers-paper">{{
              i18n.t('privacyPapers.paper')
            }}</label>
            <select id="papers-paper" (change)="paperId.set($any($event.target).value)">
              @for (id of papers; track id) {
                <option [value]="id" [selected]="id === paperId()">
                  {{ i18n.t(paperKey(id)) }}
                </option>
              }
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="papers-language">{{
              i18n.t('privacyPapers.language')
            }}</label>
            <select id="papers-language" (change)="chosen.set($any($event.target).value)">
              @for (option of languages; track option) {
                <option [value]="option" [selected]="option === language()">
                  {{ i18n.t(languageKey(option)) }}
                </option>
              }
            </select>
          </div>
          <div class="row-actions">
            <button type="button" class="btn btn-secondary" (click)="print()">
              {{ i18n.t('privacyPapers.print') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="download()">
              {{ i18n.t('privacyPapers.download') }}
            </button>
            <button type="button" class="btn btn-primary" [disabled]="busy()" (click)="save(true)">
              {{ i18n.t('privacyPapers.keep') }}
            </button>
          </div>
          <p class="muted small">{{ i18n.t('privacyPapers.keepHint') }}</p>
          @if (paper(); as paper) {
            <article
              class="privacy-paper"
              data-testid="privacy-paper"
              aria-labelledby="paper-title"
              [attr.lang]="paper.language"
            >
              <p>
                <strong>{{ paper.draft }}</strong>
              </p>
              <h3 id="paper-title">{{ paper.title }}</h3>
              <p>{{ paper.intro }}</p>
              @for (block of paper.blocks; track block.heading) {
                <h4>{{ block.heading }}</h4>
                @if (block.type === 'lines') {
                  @for (line of block.lines; track $index) {
                    <p>
                      @if (line.todo) {
                        <mark>[{{ line.text }}]</mark>
                      } @else {
                        {{ line.text }}
                      }
                    </p>
                  }
                } @else {
                  @for (kind of block.kinds; track kind.name) {
                    <h5>{{ kind.name }}</h5>
                    <ul>
                      @for (row of kind.rows; track row.label) {
                        <li>
                          <strong>{{ row.label }}:</strong>&ngsp;
                          @if (row.value.todo) {
                            <mark>[{{ row.value.text }}]</mark>
                          } @else {
                            {{ row.value.text }}
                          }
                        </li>
                      }
                    </ul>
                  }
                }
              }
              <p class="small">{{ paper.foot }}</p>
            </article>
          }
        </section>
        <p>
          <a routerLink="/settings">{{ i18n.t('privacyPapers.periods') }}</a> ·
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a> ·
          <a routerLink="/settings/privacy-log">{{ i18n.t('privacyLog.title') }}</a>
        </p>
      } @else if (notice() === null) {
        <p class="muted">{{ i18n.t('common.loading') }}</p>
      }
      <p class="muted small">{{ i18n.t('privacyPapers.source') }}</p>
    </div>
  `,
})
export class PrivacyPapersPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  protected readonly fields = FIELDS;
  protected readonly abouts = ABOUT;
  protected readonly roles = ROLES;
  protected readonly most = RECIPIENTS_MAX;
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly papers = PAPER_IDS;
  protected readonly languages = PAPER_LANGUAGES;
  protected readonly view = signal<PapersView | null>(null);
  protected readonly answers = signal<PrivacyAnswers>({
    contact: '',
    officer: '',
    transfers: '',
    duty: '',
    customerDuty: '',
    measures: '',
    recipients: [],
    bases: {},
  });
  protected readonly recipients = computed(() => this.answers().recipients ?? []);
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly paperId = signal<PaperId>('record');
  /** Null follows the screen's language. */
  protected readonly chosen = signal<PaperLanguage | null>(null);
  protected readonly language = computed(() => this.chosen() ?? this.i18n.language());
  protected readonly kinds = computed(() => {
    const view = this.view();
    return view === null ? [] : kindsKept(view.settings);
  });
  protected readonly paper = computed(() => {
    const view = this.view();
    return view === null
      ? null
      : writePaper(
          this.paperId(),
          this.language(),
          this.company.name(),
          view.settings,
          this.answers(),
        );
  });
  protected readonly changes = computed(() => {
    const view = this.view();
    return view?.draft == null
      ? []
      : changesSince(view.draft.settings, view.settings, this.i18n.language());
  });

  ngOnInit(): void {
    void this.load();
  }

  protected fieldKey(field: (typeof FIELDS)[number]): MessageKey {
    return `privacyPapers.${field}`;
  }

  protected paperKey(id: PaperId): MessageKey {
    return `privacyPapers.paper.${id}`;
  }

  protected languageKey(language: PaperLanguage): MessageKey {
    return `privacyPapers.language.${language}`;
  }

  protected kindName(kind: KindId): string {
    return KINDS[kind].name[this.i18n.language()];
  }

  protected describe({ name, before, after }: SettingChange): string {
    return this.i18n.t('privacyPapers.change', {
      name: name ?? this.i18n.t('privacyPapers.changeOther'),
      before: this.value(before),
      after: this.value(after),
    });
  }

  private value(value: SettingChange['before']): string {
    if (typeof value === 'boolean')
      return this.i18n.t(value ? 'privacyPapers.yes' : 'privacyPapers.no');
    return value === null ? this.i18n.t('privacyPapers.unset') : String(value);
  }

  protected drafted(draft: NonNullable<PapersView['draft']>): string {
    return this.i18n.t('privacyPapers.drafted', {
      date: this.i18n.formatDate(draft.at, this.company.timeZone()),
      name: draft.byName ?? '–',
    });
  }

  protected answer(field: (typeof FIELDS)[number], value: string): void {
    this.answers.update((answers) => ({ ...answers, [field]: value }));
  }

  protected basis(kind: KindId, value: string): void {
    this.answers.update((answers) => ({ ...answers, bases: { ...answers.bases, [kind]: value } }));
  }

  protected aboutKey(about: (typeof ABOUT)[number]): MessageKey {
    return `privacyPapers.about.${about}`;
  }

  protected roleKey(role: (typeof ROLES)[number]): MessageKey {
    return `privacyPapers.role.${role}`;
  }

  protected change(index: number, part: Partial<PrivacyRecipient>): void {
    this.setRecipients(
      this.recipients().map((one, at) => (at === index ? { ...one, ...part } : one)),
    );
  }

  /** Only a processor has an agreement, so another role drops the day. */
  protected setRole(index: number, value: string): void {
    const role = ROLES.find((one) => one === value) ?? null;
    this.change(index, role === 'processor' ? { role } : { role, agreementOn: null });
  }

  protected add(): void {
    const index = this.recipients().length;
    this.setRecipients([...this.recipients(), NEW_RECIPIENT]);
    afterPaint(() => document.getElementById(`recipient-name-${String(index)}`)?.focus());
  }

  protected remove(index: number): void {
    this.setRecipients(this.recipients().filter((_, at) => at !== index));
    afterPaint(() => document.getElementById('recipient-add')?.focus());
  }

  private setRecipients(recipients: readonly PrivacyRecipient[]): void {
    this.answers.update((answers) => ({ ...answers, recipients }));
  }

  /** Saves the answers; `keep` also remembers today's settings as those of the company's draft. */
  protected async save(keep: boolean): Promise<void> {
    const view = this.view();
    if (view === null) return;
    if (
      this.recipients().some(({ name, purpose }) => name.trim() === '' || purpose.trim() === '')
    ) {
      this.notice.set({ text: this.i18n.t('privacyPapers.recipientIncomplete'), error: true });
      afterPaint(() => document.getElementById('papers-notice')?.focus());
      return;
    }
    const restore = holdFocus(() => document.getElementById('papers-notice'));
    this.busy.set(true);
    try {
      this.show(
        await this.api.send<PapersView>('PUT', '/privacy-papers', {
          answers: this.answers(),
          version: view.version,
          ...(keep ? { draftOf: view.settings } : {}),
        }),
      );
      this.notice.set({
        text: this.i18n.t(keep ? 'privacyPapers.kept' : 'privacyPapers.saved'),
        error: false,
      });
    } catch (error: unknown) {
      this.fail(error);
    } finally {
      this.busy.set(false);
    }
    restore();
  }

  /** Shows only the paper while the browser's print dialog is open. */
  protected print(): void {
    document.body.classList.add('printing-paper');
    const done = (): void => {
      document.body.classList.remove('printing-paper');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }

  protected download(): void {
    const paper = this.paper();
    if (paper === null) return;
    const url = URL.createObjectURL(
      new Blob([paperHtml(paper)], { type: 'text/html;charset=utf-8' }),
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = `flie-privacy-${this.paperId()}-${paper.language}.html`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 0);
  }

  private async load(): Promise<void> {
    try {
      this.show(await this.api.get<PapersView>('/privacy-papers'));
    } catch (error: unknown) {
      this.fail(error);
    }
  }

  private show(view: PapersView): void {
    this.view.set(view);
    this.answers.set(view.answers);
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError) key = REFUSALS[error.reason ?? ''] ?? error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
