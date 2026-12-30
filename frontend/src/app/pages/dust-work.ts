import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Employer, SafetyAnswer, SafetyQualification, Worker } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import {
  DUST_KINDS,
  DUST_MASKS,
  DUST_NOTE,
  dustMeasures,
  lastInstruction,
  NOTE_LANGUAGES,
  type DustKind,
  type NoteLanguage,
} from '../shared/dust-note';
import { languageName } from '../shared/crew-messages';
import { PrintPaper } from '../shared/print-paper';
import { currentEngagement } from './dossier-rules';
import { RegisterForm, type FormField } from './register-form';
import { RegisterPage } from './register-page';
import { yearlyEnd } from './safety-rules';

/**
 * Harmful dust (BC94, ADR 0238), for administrators: which of quartz, hardwood dust and diesel
 * exhaust the work makes, with the measures the company chose and the last risk analysis; the note
 * for each worker; and who had the yearly instruction. Nothing ticked here, nothing asked anywhere.
 * It never says who was exposed.
 */
@Component({
  selector: 'flie-dust-work',
  imports: [PrintPaper, RegisterForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings/prevention">← {{ i18n.t('prevention.title') }}</a>
        </p>
        <h1>{{ i18n.t('dust.title') }}</h1>
        <p class="muted">{{ i18n.t('dust.intro') }}</p>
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
        <section class="card" aria-labelledby="dust-kinds">
          <h2 id="dust-kinds">{{ i18n.t('dust.kinds') }}</h2>
          <ul class="rows">
            @for (kind of records(); track kind.id) {
              <li class="row" [attr.data-dust]="kind.kind">
                <div class="row-main">
                  <span class="row-title">{{ i18n.t(kindKey(kind)) }}</span>
                  @if (kind.work) {
                    <span class="row-meta">{{ kind.work }}</span>
                  }
                  <span class="small" data-analysis>{{ analysisText(kind) }}</span>
                </div>
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('dust.changeOne', { kind: i18n.t(kindKey(kind)) })"
                    (click)="edit(kind)"
                  >
                    {{ i18n.t('officeRecords.change') }}
                  </button>
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('dust.removeOne', { kind: i18n.t(kindKey(kind)) })"
                    (click)="remove(kind, i18n.t(kindKey(kind)))"
                  >
                    {{ i18n.t('officeRecords.remove') }}
                  </button>
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('dust.none') }}</li>
            }
          </ul>
          @if (fields(); as fields) {
            <flie-register-form
              prefix="dust"
              [fields]="fields"
              [value]="value()"
              [busy]="busy()"
              [cancellable]="editing() !== null"
              (saved)="save($event)"
              (cancelled)="reset()"
            />
          }
          <p class="small muted">{{ i18n.t('dust.analysisLaw') }}</p>
        </section>
        @if (records().length > 0) {
          <section class="card" aria-labelledby="dust-note">
            <h2 id="dust-note">{{ i18n.t('dust.note') }}</h2>
            <p class="small muted">{{ i18n.t('dust.noteHint') }}</p>
            <fieldset class="chooser">
              <legend>{{ i18n.t('preventionNotice.languages') }}</legend>
              @for (language of languages; track language) {
                <label class="choice">
                  <input
                    type="radio"
                    name="dust-language"
                    [value]="language"
                    [checked]="noteLanguage() === language"
                    (change)="noteLanguage.set(language)"
                  />
                  {{ languageName(language) }}
                </label>
              }
            </fieldset>
            <flie-print-paper />
            <article
              class="paper-doc"
              [attr.lang]="noteLanguage()"
              [attr.aria-label]="i18n.t('dust.note')"
            >
              <h3>{{ text().title }}</h3>
              @for (kind of records(); track kind.id) {
                <h4>{{ text().names[kind.kind] }}</h4>
                @if (kind.work) {
                  <p>{{ kind.work }}</p>
                }
                <p>
                  <strong>{{ text().health }}.</strong> {{ text().risk[kind.kind] }}
                </p>
                <p>
                  <strong>{{ text().measures }}</strong>
                </p>
                <ul>
                  @for (line of measures(kind); track line) {
                    <li>{{ line }}</li>
                  }
                </ul>
              }
              <p>{{ text().smoking }}</p>
              <h4>{{ text().hygiene }}</h4>
              <ul>
                @for (line of text().hygieneRules; track line) {
                  <li>{{ line }}</li>
                }
              </ul>
              <h4>{{ text().protection }}</h4>
              <ul>
                @for (line of text().protectionRules; track line) {
                  <li>{{ line }}</li>
                }
              </ul>
              <h4>{{ text().incident }}</h4>
              <ul>
                @for (line of text().incidentRules; track line) {
                  <li>{{ line }}</li>
                }
              </ul>
              <p>{{ text().received }}</p>
              <p>………………………………………………………………………………</p>
            </article>
          </section>
          <section class="card" aria-labelledby="dust-people">
            <h2 id="dust-people">{{ i18n.t('dust.people') }}</h2>
            <p class="small muted">{{ i18n.t('dust.peopleHint') }}</p>
            <form class="form" (submit)="$event.preventDefault(); instruct()">
              <div class="field">
                <label class="field-label" for="dust-day">{{ i18n.t('dust.day') }}</label>
                <input
                  id="dust-day"
                  type="date"
                  required
                  [max]="today()"
                  [value]="day() || today()"
                  (input)="day.set($any($event.target).value)"
                />
              </div>
              <fieldset class="chooser">
                <legend>{{ i18n.t('dust.who') }}</legend>
                @for (person of people(); track person.id) {
                  <label class="choice" data-person>
                    <input
                      type="checkbox"
                      [checked]="chosen().has(person.id)"
                      (change)="toggle(person.id)"
                    />
                    {{ person.name }}: {{ person.last }}
                  </label>
                }
              </fieldset>
              <p>
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="busy() || chosen().size === 0"
                >
                  {{ i18n.t('dust.record') }}
                </button>
              </p>
            </form>
            <p class="small muted">{{ i18n.t('dust.young') }}</p>
            <p class="small muted">{{ i18n.t('dust.nameList') }}</p>
          </section>
        }
        <p class="small muted">{{ i18n.t('dust.law') }}</p>
      }
    </div>
  `,
})
export default class DustWork extends RegisterPage<DustKind> {
  protected readonly path = '/dust-kinds';
  protected readonly languages = NOTE_LANGUAGES;
  protected readonly noteLanguage = signal<NoteLanguage>('nl');
  protected readonly day = signal('');
  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  private readonly workers = signal<readonly Worker[]>([]);
  private readonly employers = signal<readonly Employer[]>([]);
  private readonly qualifications = signal<readonly SafetyQualification[]>([]);

  protected readonly text = computed(() => DUST_NOTE[this.noteLanguage()]);
  /** The company's own people of today; a subcontractor instructs its own. */
  protected readonly people = computed(() => {
    const own = new Set(
      this.employers()
        .filter(({ ownCompany }) => ownCompany)
        .map(({ id }) => id),
    );
    return this.workers()
      .filter(({ active, erased, engagements }) => {
        const now = active && !erased ? currentEngagement(engagements, this.today()) : null;
        return now !== null && own.has(now.employerId);
      })
      .map(({ id, displayName }) => {
        const last = lastInstruction(this.qualifications(), id);
        return {
          id,
          name: displayName,
          last:
            last === null
              ? this.i18n.t('dust.never')
              : this.i18n.t('dust.last', { day: this.date(last) }),
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  });
  /** Null once all three kinds are on the list and none is being changed. */
  protected readonly fields = computed((): FormField[] | null => {
    const editing = this.editing();
    const free = DUST_KINDS.filter(
      (kind) => kind === editing?.kind || !this.records().some((record) => record.kind === kind),
    );
    if (free.length === 0) return null;
    const yesNo = (['yes', 'no'] as const).map((value) => ({
      value,
      label: this.i18n.t(`siteCondition.${value}`),
    }));
    return [
      {
        name: 'kind',
        label: 'dust.kind',
        type: 'select',
        required: true,
        options: (editing === null ? free : [editing.kind]).map((kind) => ({
          value: kind,
          label: this.i18n.t(`dust.kind.${kind}`),
        })),
      },
      { name: 'work', label: 'dust.work', hint: 'dust.workHint', type: 'text', max: 200 },
      { name: 'water', label: 'dust.water', type: 'select', options: yesNo },
      { name: 'extraction', label: 'dust.extraction', type: 'select', options: yesNo },
      { name: 'vacuum', label: 'dust.vacuum', type: 'select', options: yesNo },
      {
        name: 'mask',
        label: 'dust.mask',
        hint: 'dust.maskHint',
        type: 'select',
        options: DUST_MASKS.map((mask) => ({
          value: mask,
          label: this.i18n.t(`dust.mask.${mask}`),
        })),
      },
      {
        name: 'analysisOn',
        label: 'dust.analysisOn',
        hint: 'dust.analysisHint',
        type: 'date',
        max: this.today(),
      },
    ];
  });

  constructor() {
    super();
    const own = this.i18n.language();
    this.noteLanguage.set(NOTE_LANGUAGES.find((language) => language === own) ?? 'nl');
  }

  protected override async load(): Promise<void> {
    await super.load();
    if (this.records().length === 0) return;
    const [{ workers }, { employers }, { qualifications }] = await Promise.all([
      this.api.get<{ workers: Worker[] }>('/workers'),
      this.api.get<{ employers: Employer[] }>('/employers'),
      this.api.get<SafetyAnswer>('/safety'),
    ]);
    this.workers.set(workers);
    this.employers.set(employers);
    this.qualifications.set(qualifications);
  }

  protected kindKey({ kind }: DustKind): MessageKey {
    return `dust.kind.${kind}`;
  }
  protected languageName(language: NoteLanguage): string {
    return languageName(language, this.i18n.locale());
  }
  protected measures(kind: DustKind): string[] {
    return dustMeasures(kind, this.noteLanguage());
  }
  /** A day not recorded is never called late. */
  protected analysisText({ analysisOn }: DustKind): string {
    if (analysisOn === null) return this.i18n.t('dust.analysisNone');
    const until = yearlyEnd(analysisOn);
    return this.i18n.t(until < this.today() ? 'dust.analysisPast' : 'dust.analysisLast', {
      day: this.date(analysisOn),
      until: this.date(until),
    });
  }
  protected toggle(id: string): void {
    this.chosen.update((chosen) => {
      const next = new Set(chosen);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  /** One record per person who had the instruction that day; whoever is saved is unticked. */
  protected instruct(): Promise<void> {
    const obtainedOn = this.day() || this.today();
    return this.run(async () => {
      for (const workerId of this.chosen()) {
        await this.api.send('POST', '/safety-qualifications', {
          id: crypto.randomUUID(),
          workerId,
          kind: 'dust-instruction',
          label: null,
          issuer: null,
          reference: null,
          exemptionReason: null,
          exemptionGround: null,
          obtainedOn,
          validUntil: yearlyEnd(obtainedOn),
        });
        this.toggle(workerId);
      }
      return 'office.saved';
    });
  }
}
