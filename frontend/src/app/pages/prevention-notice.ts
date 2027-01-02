import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Employer, Worksite } from '../api/models';
import type { CrewMessageDraft } from '../shared/crew-message-draft';
import {
  languageName,
  MAX_TRANSLATIONS,
  MESSAGE_LANGUAGES,
  type MessageLanguage,
} from '../shared/crew-messages';
import {
  CONTACT_KINDS,
  contactsMark,
  missingKinds,
  NOTICE_MESSAGES,
  noticeMessage,
  NOTICE_TEXT,
  sortedContacts,
  tellInPerson,
  yearLater,
  type ContactKind,
  type PreventionContact,
  type PrintedNotice,
} from '../shared/prevention-notice';
import { PrintPaper } from '../shared/print-paper';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import type { MessageKey } from '../i18n/messages';
import {
  RegisterActions,
  registerErrorKey,
  RegisterHead,
  RegisterPage,
  type Stored,
} from './people-register-page';

interface Draft {
  readonly kind: ContactKind;
  readonly name: string;
  readonly phone: string;
  readonly email: string;
  readonly workerId: string;
}
const BLANK: Draft = { kind: 'physician', name: '', phone: '', email: '', workerId: '' };

/**
 * The yearly notice about the company doctor (BC110, ADR 0235), for administrators, once the
 * company switched it on: whom workers can turn to, encrypted; the sheet to hang up in the crew's
 * languages; when it was last printed; and whom to tell in person. Its text can start a crew message,
 * without the contacts, which the office then reads and sends from a site's page.
 */
@Component({
  selector: 'flie-prevention-notice',
  imports: [PrintPaper, RegisterActions, RegisterHead, RouterLink, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <flie-register-head
        [heading]="i18n.t('preventionNotice.title')"
        [intro]="i18n.t('preventionNotice.intro')"
        [notice]="notice()"
        [enabled]="enabled()"
        back="/settings/prevention"
        [backLabel]="i18n.t('prevention.title')"
      />
      @if (enabled()) {
        <section class="card" aria-labelledby="contact-form">
          <h2 id="contact-form">
            {{ i18n.t(editing() === null ? 'preventionNotice.add' : 'preventionNotice.change') }}
          </h2>
          <form class="form" (submit)="$event.preventDefault(); save()">
            <flie-select-field
              fieldId="contact-kind"
              [label]="i18n.t('preventionNotice.kind')"
              [options]="kinds()"
              [required]="true"
              [value]="draft().kind"
              (valueChange)="set({ kind: $any($event) })"
            />
            <flie-text-field
              fieldId="contact-name"
              [label]="i18n.t('preventionNotice.name')"
              [required]="true"
              [maxlength]="80"
              [value]="draft().name"
              (valueChange)="set({ name: $event })"
            />
            <flie-text-field
              fieldId="contact-phone"
              [label]="i18n.t('preventionNotice.phone')"
              [maxlength]="30"
              [value]="draft().phone"
              (valueChange)="set({ phone: $event })"
            />
            <flie-text-field
              fieldId="contact-email"
              [label]="i18n.t('preventionNotice.email')"
              [hint]="i18n.t('preventionNotice.reach')"
              [maxlength]="254"
              [value]="draft().email"
              (valueChange)="set({ email: $event })"
            />
            @if (draft().kind === 'confidential' || draft().kind === 'adviser') {
              <flie-select-field
                fieldId="contact-worker"
                [label]="i18n.t('preventionNotice.worker')"
                [hint]="i18n.t('preventionNotice.workerHint')"
                [options]="own()"
                [value]="draft().workerId"
                (valueChange)="set({ workerId: $event })"
              />
            }
            <div class="row-actions">
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('officeRecords.save') }}
              </button>
              @if (editing() !== null) {
                <button type="button" class="btn btn-secondary" (click)="cancel()">
                  {{ i18n.t('officeRecords.cancel') }}
                </button>
              }
            </div>
          </form>
        </section>
        <section class="card" aria-labelledby="contact-list">
          <h2 id="contact-list">{{ i18n.t('preventionNotice.list') }}</h2>
          <ul class="rows">
            @for (contact of contacts(); track contact.id) {
              <li class="row" data-contact>
                <div class="row-main">
                  <span class="row-title">{{ contact.name }}</span>
                  <span class="row-meta">{{ i18n.t(kindKey(contact.kind)) }}</span>
                  <span class="small">{{ reach(contact) }}</span>
                </div>
                <flie-register-actions
                  [what]="contact.name"
                  [busy]="busy()"
                  (edit)="open(contact)"
                  (removed)="remove(contact)"
                />
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('preventionNotice.none') }}</li>
            }
          </ul>
          @if (missing(); as missing) {
            <p class="notice" role="note" data-missing>{{ missing }}</p>
          }
        </section>
        @if (contacts().length > 0) {
          <section class="card" aria-labelledby="notice-sheet">
            <h2 id="notice-sheet">{{ i18n.t('preventionNotice.sheet') }}</h2>
            <p class="notice" role="note" data-state>{{ state() }}</p>
            <fieldset class="chooser">
              <legend>{{ i18n.t('preventionNotice.languages') }}</legend>
              @for (language of languages; track language) {
                <label class="choice">
                  <input
                    type="checkbox"
                    [checked]="chosen().includes(language)"
                    (change)="toggle(language)"
                  />
                  {{ languageName(language) }}
                </label>
              }
            </fieldset>
            <p class="small muted">{{ i18n.t('preventionNotice.translated') }}</p>
            <flie-print-paper />
            <article class="paper-doc" [attr.aria-label]="i18n.t('preventionNotice.sheet')">
              @for (language of chosen(); track language) {
                <section [attr.lang]="language" data-sheet>
                  <h3>{{ text[language].title }}</h3>
                  @for (paragraph of text[language].paragraphs; track $index) {
                    <p>{{ paragraph }}</p>
                  }
                  <h4>{{ text[language].contacts }}</h4>
                  <ul>
                    @for (contact of contacts(); track contact.id) {
                      <li>
                        {{ text[language].kinds[contact.kind] }}: {{ contact.name }},
                        {{ reach(contact) }}
                      </li>
                    }
                  </ul>
                </section>
              }
              <p>{{ date(today()) }}</p>
            </article>
            <p>{{ i18n.t('preventionNotice.hang') }}</p>
            <button
              type="button"
              class="btn btn-primary"
              [disabled]="busy()"
              (click)="printedToday()"
            >
              {{ i18n.t('preventionNotice.printedToday') }}
            </button>
            @if (printed().length > 0) {
              <ul class="rows">
                @for (one of printed(); track one.id) {
                  <li class="row" data-printed>
                    <span class="row-main">{{ shownPrint(one) }}</span>
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('officeRecords.removeOne', { what: shownPrint(one) })
                      "
                      (click)="removePrint(one)"
                    >
                      {{ i18n.t('officeRecords.remove') }}
                    </button>
                  </li>
                }
              </ul>
            }
          </section>
          <section class="card" aria-labelledby="notice-message">
            <h2 id="notice-message">{{ i18n.t('preventionNotice.message') }}</h2>
            <p>{{ i18n.t('preventionNotice.messageHint') }}</p>
            @if (sites().length === 0) {
              <p class="muted">{{ i18n.t('preventionNotice.messageNoSite') }}</p>
            } @else if (messages().length === 0) {
              <p class="muted">{{ i18n.t('preventionNotice.messageNoLanguage') }}</p>
            } @else {
              <flie-select-field
                fieldId="notice-site"
                [label]="i18n.t('preventionNotice.messageSite')"
                [options]="siteOptions()"
                [value]="site()"
                (valueChange)="site.set($event)"
              />
              @if (chosen().length > mostLanguages) {
                <p class="notice small" role="note" data-too-many>
                  {{ i18n.t('preventionNotice.messageMost', { languages: messageLanguages() }) }}
                </p>
              }
              <div class="row-actions">
                @for (one of messages(); track one.part) {
                  <a
                    class="btn btn-secondary"
                    [routerLink]="['/sites', site()]"
                    [state]="{ crewMessage: one.draft }"
                    [attr.data-message]="one.part"
                    >{{ one.label }}</a
                  >
                }
              </div>
            }
          </section>
          <section class="card" aria-labelledby="notice-tell">
            <h2 id="notice-tell">{{ i18n.t('preventionNotice.tell') }}</h2>
            <p class="small muted">{{ i18n.t('preventionNotice.tellHint') }}</p>
            <ul>
              @for (name of inPerson(); track $index) {
                <li data-tell>{{ name }}</li>
              } @empty {
                <li class="muted">{{ i18n.t('preventionNotice.tellNone') }}</li>
              }
            </ul>
          </section>
        }
        <p class="small muted">{{ i18n.t('preventionNotice.law') }}</p>
      }
    </div>
  `,
})
export default class PreventionNoticePage extends RegisterPage<PreventionContact> {
  protected readonly path = '/prevention-contacts';
  protected readonly languages = MESSAGE_LANGUAGES;
  protected readonly text = NOTICE_TEXT;
  protected readonly draft = signal<Draft>(BLANK);
  protected readonly chosen = signal<readonly MessageLanguage[]>([]);
  protected readonly printed = signal<readonly PrintedNotice[]>([]);
  protected readonly sites = signal<readonly Worksite[]>([]);
  /** The site whose page the message starts on. */
  protected readonly site = signal('');
  /** The languages one crew message holds. */
  protected readonly mostLanguages = MAX_TRANSLATIONS + 1;
  private readonly employers = signal<readonly Employer[]>([]);

  protected readonly contacts = computed(() => sortedContacts(this.records()));
  protected readonly kinds = computed((): SelectOption[] =>
    CONTACT_KINDS.map((kind) => ({ value: kind, label: this.i18n.t(this.kindKey(kind)) })),
  );
  protected readonly own = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('preventionNotice.noWorker') },
    ...this.workerOptions().slice(1),
  ]);
  protected readonly missing = computed(() => {
    const kinds = missingKinds(this.records());
    return kinds.length === 0
      ? null
      : this.i18n.t('preventionNotice.missing', {
          kinds: kinds.map((kind) => this.i18n.t(this.kindKey(kind))).join(', '),
        });
  });
  protected readonly state = computed(() => {
    const [last] = this.printed();
    if (last === undefined) return this.i18n.t('preventionNotice.never');
    if (last.contacts !== contactsMark(this.records()))
      return this.i18n.t('preventionNotice.again', { day: this.date(last.printedOn) });
    return this.i18n.t('preventionNotice.next', {
      day: this.date(last.printedOn),
      next: this.date(yearLater(last.printedOn)),
    });
  });
  protected readonly inPerson = computed(() =>
    tellInPerson(this.workers(), this.employers(), this.today()),
  );

  protected readonly siteOptions = computed((): SelectOption[] =>
    this.sites().map(({ id, label }) => ({ value: id, label })),
  );
  /** The app's language first if it is chosen: the office can read that one. */
  private readonly inMessage = computed(() => {
    const own = this.i18n.language();
    return [...this.chosen()]
      .sort((a, b) => Number(b === own) - Number(a === own))
      .slice(0, this.mostLanguages);
  });
  protected readonly messageLanguages = computed(() =>
    this.inMessage()
      .map((language) => this.languageName(language))
      .join(', '),
  );
  protected readonly messages = computed(() => {
    const [language, ...others] = this.inMessage();
    if (language === undefined) return [];
    return NOTICE_MESSAGES.map((part) => ({
      part,
      label: this.i18n.t(`preventionNotice.message.${part}`),
      draft: {
        kind: 'instruction',
        tomorrow: false,
        language,
        body: noticeMessage(part, language),
        translations: others.map((other) => ({
          language: other,
          body: noticeMessage(part, other),
        })),
      } satisfies CrewMessageDraft,
    }));
  });

  constructor() {
    super();
    this.chosen.set([this.i18n.language()]);
    this.start();
    void this.api
      .get<{ employers: Employer[] }>('/employers')
      .then(({ employers }) => {
        this.employers.set(employers);
      })
      .catch((error: unknown) => {
        this.fail(error);
      });
  }

  protected override async read(): Promise<void> {
    await super.read();
    if (this.enabled() !== true) return;
    const { records } = await this.api.get<{ records: PrintedNotice[] }>('/prevention-notices');
    this.printed.set(records);
    const { worksites } = await this.api.get<{ worksites: Worksite[] }>('/worksites');
    this.sites.set(
      worksites
        .filter(({ state }) => state === 'active')
        .sort((a, b) => a.label.localeCompare(b.label)),
    );
    if (!this.sites().some(({ id }) => id === this.site()))
      this.site.set(this.sites()[0]?.id ?? '');
  }
  protected clear(): void {
    this.draft.set(BLANK);
  }
  protected set(change: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...change }));
  }
  protected open(contact: Stored<PreventionContact>): void {
    this.editing.set(contact);
    this.draft.set({
      kind: contact.kind,
      name: contact.name,
      phone: contact.phone ?? '',
      email: contact.email ?? '',
      workerId: contact.workerId ?? '',
    });
    document.getElementById('contact-name')?.focus();
  }
  protected async save(): Promise<void> {
    const { kind, name, phone, email, workerId } = this.draft();
    const own = kind === 'confidential' || kind === 'adviser';
    await this.store({
      kind,
      name: name.trim(),
      phone: phone.trim() === '' ? null : phone.trim(),
      email: email.trim() === '' ? null : email.trim(),
      workerId: own && workerId !== '' ? workerId : null,
    });
  }
  protected kindKey(kind: ContactKind): MessageKey {
    return `preventionNotice.kind.${kind}`;
  }
  protected reach({ phone, email }: PreventionContact): string {
    return [phone, email].filter((part) => part !== null).join(' · ');
  }
  protected languageName(language: MessageLanguage): string {
    return languageName(language, this.i18n.locale());
  }
  protected toggle(language: MessageLanguage): void {
    this.chosen.update((chosen) =>
      this.languages.filter((one) => chosen.includes(one) !== (one === language)),
    );
  }
  protected shownPrint({ printedOn }: PrintedNotice): string {
    return this.i18n.t('preventionNotice.printed', { day: this.date(printedOn) });
  }
  protected printedToday(): Promise<void> {
    return this.act(() =>
      this.api.send('POST', '/prevention-notices', {
        id: crypto.randomUUID(),
        printedOn: this.today(),
        contacts: contactsMark(this.records()),
      }),
    );
  }
  protected removePrint({ id }: PrintedNotice): Promise<void> {
    return this.act(() => this.api.send('DELETE', `/prevention-notices/${id}`));
  }
  private async act(action: () => Promise<unknown>): Promise<void> {
    this.busy.set(true);
    try {
      await action();
      this.notice.set({ text: this.i18n.t('officeRecords.saved'), error: false });
    } catch (error: unknown) {
      this.notice.set({ text: this.i18n.t(registerErrorKey(error)), error: true });
    } finally {
      this.busy.set(false);
    }
    await this.load();
  }
}
