import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { SelectField, TextField, type SelectOption } from '../shared/text-field';
import { RegisterActions, registerErrorKey } from './people-register-page';
import { FITNESS_OUTCOMES, type PaperField, type PaperFieldName } from './people-papers-rules';

/** One recorded line as the dossier shows it. */
export interface PaperLine {
  readonly id: string;
  readonly version: number;
  readonly title: string;
  readonly meta: string;
  readonly note: string | null;
  readonly phone?: string | null;
  readonly email?: string | null;
  /** The record's own fields, to fill the form for a change. */
  readonly values: Readonly<Partial<Record<PaperFieldName, string | boolean | null>>>;
}

/** Numbers the forms, so that every input on the page has its own id. */
let forms = 0;

/**
 * One register of encrypted papers for one engagement or one company in the dossier (ADRs 0202,
 * 0203 and 0210): the lines, a form to add or change one, and removing one for good. The server checks and
 * encrypts; this only sends what was typed.
 */
@Component({
  selector: 'flie-people-papers',
  imports: [RegisterActions, SelectField, TextField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      margin-top: 0.75rem;
    }
    h4 {
      margin: 0;
    }
    .row-main a {
      display: inline-flex;
      align-items: center;
      min-height: 2.75rem;
    }
    form {
      display: grid;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
    .check {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 2.75rem;
    }
  `,
  template: `
    <h4 class="small">{{ heading() }}</h4>
    @if (error(); as error) {
      <p class="notice notice-error small" role="alert">{{ error }}</p>
    }
    <ul class="rows">
      @for (line of lines(); track line.id) {
        <li class="row">
          <div class="row-main">
            <span class="row-title">{{ line.title }}</span>
            <span class="row-meta">{{ line.meta }}</span>
            @if (line.phone; as phone) {
              <a class="small" [href]="'tel:' + dial(phone)">{{ phone }}</a>
            }
            @if (line.email; as email) {
              <a class="small" [href]="'mailto:' + email">{{ email }}</a>
            }
            @if (line.note; as note) {
              <span class="notice small" data-paper-note>{{ note }}</span>
            }
          </div>
          <flie-register-actions
            [what]="line.title + ', ' + owner()"
            [busy]="busy()"
            (edit)="edit(line)"
            (removed)="remove(line)"
          />
        </li>
      } @empty {
        <li class="row small muted">{{ i18n.t('peoplePapers.none') }}</li>
      }
    </ul>
    @if (open()) {
      <form
        novalidate
        (submit)="$event.preventDefault(); save()"
        [attr.aria-label]="heading() + ', ' + owner()"
      >
        @for (field of fields(); track field.name) {
          @switch (field.kind) {
            @case ('check') {
              <label class="check small">
                <input
                  type="checkbox"
                  [checked]="draft()[field.name] === true"
                  (change)="set(field.name, $any($event.target).checked)"
                />
                {{ label(field.name) }}
              </label>
            }
            @case ('role') {
              <flie-select-field
                [fieldId]="prefix + field.name"
                [label]="label(field.name)"
                [options]="roles()"
                [value]="typed(field.name) || 'partner'"
                (valueChange)="set(field.name, $event)"
              />
            }
            @case ('outcome') {
              <flie-select-field
                [fieldId]="prefix + field.name"
                [label]="label(field.name)"
                [hint]="i18n.t('peoplePapers.hint.outcome')"
                [required]="true"
                [options]="outcomes()"
                [value]="typed(field.name)"
                (valueChange)="set(field.name, $event)"
              />
            }
            @default {
              <flie-text-field
                [fieldId]="prefix + field.name"
                [type]="field.kind === 'date' ? 'date' : 'text'"
                [label]="label(field.name)"
                [hint]="field.hint === undefined ? null : i18n.t(hintKey(field.hint))"
                [required]="field.required === true"
                [max]="field.past === true ? today() : null"
                [maxlength]="field.max ?? null"
                [value]="typed(field.name)"
                (valueChange)="set(field.name, $event)"
              />
            }
          }
        }
        <div class="row-actions">
          <button type="submit" class="btn btn-primary" [disabled]="busy()">
            {{ i18n.t('officeRecords.save') }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="close()">
            {{ i18n.t('officeRecords.cancel') }}
          </button>
        </div>
      </form>
    } @else if (!single() || lines().length === 0) {
      <button
        type="button"
        class="btn btn-secondary"
        [attr.aria-label]="add() + ', ' + owner()"
        (click)="start()"
      >
        {{ add() }}
      </button>
    }
  `,
})
export class PeoplePapersCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly heading = input.required<string>();
  readonly add = input.required<string>();
  /** Whose lines these are, for the names of the buttons. */
  readonly owner = input.required<string>();
  readonly path = input.required<string>();
  /** The ids a new line is filed under. */
  readonly ids = input.required<Readonly<Record<string, string>>>();
  readonly fields = input.required<readonly (PaperField & { readonly name: PaperFieldName })[]>();
  readonly lines = input.required<readonly PaperLine[]>();
  readonly today = input.required<string>();
  /** At most one line, such as an engagement's Dimona reference. */
  readonly single = input(false);
  readonly changed = output();

  protected readonly prefix = `paper-${String(++forms)}-`;
  protected readonly open = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly draft = signal<PaperLine['values']>({});
  private readonly editing = signal<PaperLine | null>(null);
  /** Chosen once per form, so a repeated save makes no second record. */
  private newId = '';
  protected readonly roles = computed((): SelectOption[] =>
    (['partner', 'helper'] as const).map((role) => ({
      value: role,
      label: this.i18n.t(`peoplePapers.role.${role}`),
    })),
  );

  /** Starts empty: nobody's health is answered by a default. */
  protected readonly outcomes = computed((): SelectOption[] => [
    { value: '', label: this.i18n.t('peoplePapers.outcome.choose') },
    ...FITNESS_OUTCOMES.map((outcome) => ({
      value: outcome,
      label: this.i18n.t(`peoplePapers.outcome.${outcome}`),
    })),
  ]);

  protected label(name: PaperFieldName): string {
    return this.i18n.t(`peoplePapers.field.${name}`);
  }

  protected hintKey(hint: NonNullable<PaperField['hint']>): MessageKey {
    return `peoplePapers.hint.${hint}`;
  }

  /** What a phone link dials: the digits and a leading plus, without a trunk zero in brackets. */
  protected dial(phone: string): string {
    return phone.replace('(0)', '').replace(/[^\d+]/g, '');
  }

  protected typed(name: PaperFieldName): string {
    const value = this.draft()[name];
    return typeof value === 'string' ? value : '';
  }

  protected set(name: PaperFieldName, value: string | boolean): void {
    this.draft.update((draft) => ({ ...draft, [name]: value }));
  }

  protected start(): void {
    this.newId = crypto.randomUUID();
    this.show(null, {});
  }

  protected edit(line: PaperLine): void {
    this.show(line, line.values);
  }

  protected close(): void {
    this.open.set(false);
    this.error.set(null);
  }

  private show(line: PaperLine | null, values: PaperLine['values']): void {
    this.editing.set(line);
    this.draft.set(values);
    this.error.set(null);
    this.open.set(true);
  }

  protected async save(): Promise<void> {
    const editing = this.editing();
    const body = {
      ...Object.fromEntries(this.fields().map((field) => [field.name, this.valueOf(field)])),
      ...this.ids(),
    };
    await this.run(async () => {
      if (editing === null) await this.api.send('POST', this.path(), { ...body, id: this.newId });
      else
        await this.api.send('PUT', `${this.path()}/${editing.id}`, {
          ...body,
          version: editing.version,
        });
    });
  }

  private valueOf(field: PaperField & { readonly name: PaperFieldName }): string | boolean | null {
    if (field.kind === 'check') return this.draft()[field.name] === true;
    if (field.kind === 'role') return this.typed(field.name) || 'partner';
    return this.typed(field.name) || null;
  }

  protected async remove(line: PaperLine): Promise<void> {
    await this.run(() => this.api.send('DELETE', `${this.path()}/${line.id}`));
  }

  private async run(action: () => Promise<unknown>): Promise<void> {
    this.busy.set(true);
    try {
      await action();
      this.close();
      this.changed.emit();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(registerErrorKey(error)));
    } finally {
      this.busy.set(false);
    }
  }
}
