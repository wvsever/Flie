import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  type Signal,
} from '@angular/core';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import { FormField, sameStored, type FieldOption } from '../shared/form-field';
import { snagsPath, type Snag } from '../shared/snags';
import {
  AUTHORITIES,
  LETTER_KINDS,
  LINE_KINDS,
  PLACES,
  type InspectionVisit,
  type InspectionVisitFields,
} from './inspection-visit-rules';
import { itemText } from './inspection-visit-text';

const LINE = {
  kind: 'papers',
  ordered: 'no',
  text: '',
  when: 'none',
  dueOn: '',
  doneOn: '',
  place: '',
  itemId: '',
};
const LETTER = {
  kind: 'proposal',
  presentedOn: '',
  remindedOn: '',
  dueOn: '',
  answeredOn: '',
  paidOn: '',
};
const VISIT = {
  worksiteId: '',
  visitedOn: '',
  authority: 'labour',
  authorityName: '',
  reference: '',
  stop: 'no',
  stopOn: '',
  part: '',
  writtenOn: '',
  liftedOn: '',
  closedOn: '',
};
type Texts<T> = Readonly<Record<keyof T, string>>;
type DraftLine = Texts<typeof LINE> & { readonly id: string };
type DraftLetter = Texts<typeof LETTER> & { readonly id: string };
type Draft = Texts<typeof VISIT>;

const known = <T extends string>(values: readonly T[], value: string, other: T): T =>
  values.find((one) => one === value) ?? other;
const change = <T extends { readonly id: string }>(
  items: readonly T[],
  id: string,
  field: keyof T,
  value: string,
): T[] => items.map((item) => (item.id === id ? { ...item, [field]: value } : item));

/** A site's snags or the register of equipment inspections, of which one is read at a time. */
interface ProofLists {
  readonly snags?: readonly Pick<Snag, 'id' | 'location' | 'description'>[];
  readonly inspections?: readonly {
    readonly id: string;
    readonly equipment: string;
    readonly identifier: string | null;
    readonly inspectedOn: string;
  }[];
}

const MOST_LINES = 30;
const MOST_LETTERS = 10;

/** The form of one visit by an inspectorate (BC92, ADR 0159). It only says what to save. */
@Component({
  selector: 'flie-inspection-visit-form',
  imports: [FormField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      display: grid;
      gap: 0.75rem;
      min-width: 0;
      margin: 0;
      padding: 0.75rem;
      border: 1px solid var(--border);
    }
  `,
  template: `
    <form class="form" (submit)="send($event)">
      <flie-form-field
        name="visit-site"
        kind="select"
        [label]="i18n.t('visitsBy.site')"
        [required]="true"
        [options]="siteOptions()"
        [value]="draft().worksiteId"
        (valueChange)="set('worksiteId', $event)"
      />
      <flie-form-field
        name="visit-day"
        kind="date"
        [label]="i18n.t('visitsBy.visitedOn')"
        [required]="true"
        [max]="today()"
        [value]="draft().visitedOn"
        (valueChange)="set('visitedOn', $event)"
      />
      <flie-form-field
        name="visit-authority"
        kind="select"
        [label]="i18n.t('visitsBy.authority')"
        [options]="options.authority()"
        [value]="draft().authority"
        (valueChange)="set('authority', $event)"
      />
      <flie-form-field
        name="visit-service"
        [label]="i18n.t('visitsBy.authorityName')"
        [hint]="i18n.t('visitsBy.authorityHint')"
        [max]="120"
        [value]="draft().authorityName"
        (valueChange)="set('authorityName', $event)"
      />
      <flie-form-field
        name="visit-reference"
        [label]="i18n.t('visitsBy.reference')"
        [max]="60"
        [value]="draft().reference"
        (valueChange)="set('reference', $event)"
      />

      <h3>{{ i18n.t('visitsBy.lines') }}</h3>
      <p class="muted small">{{ i18n.t('visitsBy.linesHint') }}</p>
      @for (line of lines(); track line.id; let n = $index) {
        <fieldset>
          <legend>{{ i18n.t('visitsBy.line', { number: n + 1 }) }}</legend>
          <flie-form-field
            [name]="'line-kind-' + n"
            kind="select"
            [label]="i18n.t('visitsBy.lineKind')"
            [options]="options.lineKind()"
            [value]="line.kind"
            (valueChange)="setLine(line.id, 'kind', $event)"
          />
          <flie-form-field
            [name]="'line-text-' + n"
            [label]="i18n.t('visitsBy.text')"
            [required]="true"
            [max]="200"
            [value]="line.text"
            (valueChange)="setLine(line.id, 'text', $event)"
          />
          <flie-form-field
            [name]="'line-ordered-' + n"
            kind="select"
            [label]="i18n.t('visitsBy.ordered')"
            [options]="options.ordered()"
            [value]="line.ordered"
            (valueChange)="setLine(line.id, 'ordered', $event)"
          />
          <flie-form-field
            [name]="'line-when-' + n"
            kind="select"
            [label]="i18n.t('visitsBy.when')"
            [options]="options.when()"
            [value]="line.when"
            (valueChange)="setLine(line.id, 'when', $event)"
          />
          @if (line.when === 'day') {
            <flie-form-field
              [name]="'line-due-' + n"
              kind="date"
              [label]="i18n.t('visitsBy.dueOn')"
              [required]="true"
              [min]="draft().visitedOn"
              [value]="line.dueOn"
              (valueChange)="setLine(line.id, 'dueOn', $event)"
            />
          }
          <flie-form-field
            [name]="'line-done-' + n"
            kind="date"
            [label]="i18n.t('visitsBy.doneOn')"
            [min]="draft().visitedOn"
            [max]="today()"
            [value]="line.doneOn"
            (valueChange)="setLine(line.id, 'doneOn', $event)"
          />
          <flie-form-field
            [name]="'line-place-' + n"
            kind="select"
            [label]="i18n.t('visitsBy.place')"
            [options]="options.place()"
            [value]="line.place"
            (valueChange)="setPlace(line.id, $event)"
          />
          @if (itemOptions(line); as options) {
            <flie-form-field
              [name]="'line-item-' + n"
              kind="select"
              [label]="
                i18n.t(line.place === 'snags' ? 'visitsBy.item.snags' : 'visitsBy.item.equipment')
              "
              [options]="options"
              [value]="line.itemId"
              (valueChange)="setLine(line.id, 'itemId', $event)"
            />
          }
          <p>
            <button type="button" class="btn btn-secondary" (click)="dropLine(line.id)">
              {{ i18n.t('visitsBy.dropLine', { number: n + 1 }) }}
            </button>
          </p>
        </fieldset>
      }
      @if (lines().length < mostLines) {
        <p>
          <button type="button" class="btn btn-secondary" (click)="addLine()">
            {{ i18n.t('visitsBy.addLine') }}
          </button>
        </p>
      }

      <h3>{{ i18n.t('visitsBy.stop') }}</h3>
      <flie-form-field
        name="visit-stop"
        kind="select"
        [label]="i18n.t('visitsBy.stop')"
        [options]="options.stop()"
        [value]="draft().stop"
        (valueChange)="set('stop', $event)"
      />
      @if (draft().stop !== 'no') {
        <flie-form-field
          name="visit-stop-day"
          kind="date"
          [label]="i18n.t('visitsBy.stopOn')"
          [required]="true"
          [max]="today()"
          [value]="draft().stopOn"
          (valueChange)="set('stopOn', $event)"
        />
        <flie-form-field
          name="visit-stop-part"
          [label]="i18n.t('visitsBy.part')"
          [max]="200"
          [value]="draft().part"
          (valueChange)="set('part', $event)"
        />
        <flie-form-field
          name="visit-stop-paper"
          kind="date"
          [label]="i18n.t('visitsBy.writtenOn')"
          [min]="draft().stopOn"
          [max]="today()"
          [value]="draft().writtenOn"
          (valueChange)="set('writtenOn', $event)"
        />
        <flie-form-field
          name="visit-stop-lifted"
          kind="date"
          [label]="i18n.t('visitsBy.liftedOn')"
          [hint]="i18n.t('visitsBy.liftedHint')"
          [min]="draft().stopOn"
          [max]="today()"
          [value]="draft().liftedOn"
          (valueChange)="set('liftedOn', $event)"
        />
      }

      <h3>{{ i18n.t('visitsBy.letters') }}</h3>
      <p class="muted small">{{ i18n.t('visitsBy.lettersHint') }}</p>
      @for (letter of letters(); track letter.id; let n = $index) {
        <fieldset>
          <legend>{{ i18n.t('visitsBy.letter', { number: n + 1 }) }}</legend>
          <flie-form-field
            [name]="'letter-kind-' + n"
            kind="select"
            [label]="i18n.t('visitsBy.letterKind')"
            [options]="options.letterKind()"
            [value]="letter.kind"
            (valueChange)="setLetter(letter.id, 'kind', $event)"
          />
          @for (field of letterDays; track field.id) {
            <flie-form-field
              [name]="'letter-' + field.id + '-' + n"
              kind="date"
              [label]="i18n.t(field.label)"
              [hint]="field.hint === null ? '' : i18n.t(field.hint)"
              [required]="field.id === 'presentedOn'"
              [min]="field.id === 'presentedOn' ? null : letter.presentedOn"
              [max]="field.id === 'dueOn' ? null : today()"
              [value]="letter[field.id]"
              (valueChange)="setLetter(letter.id, field.id, $event)"
            />
          }
          <p>
            <button type="button" class="btn btn-secondary" (click)="dropLetter(letter.id)">
              {{ i18n.t('visitsBy.dropLetter', { number: n + 1 }) }}
            </button>
          </p>
        </fieldset>
      }
      @if (letters().length < mostLetters) {
        <p>
          <button type="button" class="btn btn-secondary" (click)="addLetter()">
            {{ i18n.t('visitsBy.addLetter') }}
          </button>
        </p>
      }

      <flie-form-field
        name="visit-closed"
        kind="date"
        [label]="i18n.t('visitsBy.closedOn')"
        [hint]="i18n.t('visitsBy.closedHint')"
        [min]="draft().visitedOn"
        [max]="today()"
        [value]="draft().closedOn"
        (valueChange)="set('closedOn', $event)"
      />
      <p>
        <button type="submit" class="btn btn-primary" [disabled]="busy()">
          {{ i18n.t('common.save') }}
        </button>
        @if (visit() !== null) {
          <button type="button" class="btn btn-secondary" (click)="cancelled.emit()">
            {{ i18n.t('common.cancel') }}
          </button>
        }
      </p>
    </form>
  `,
})
export class InspectionVisitForm {
  protected readonly i18n = inject(I18n);
  /** The visit being changed; null for a new one. */
  readonly visit = input.required<InspectionVisit | null>();
  readonly sites = input.required<readonly Worksite[]>();
  readonly today = input.required<string>();
  readonly busy = input.required<boolean>();
  readonly saved = output<InspectionVisitFields>();
  readonly cancelled = output();

  protected readonly mostLines = MOST_LINES;
  protected readonly mostLetters = MOST_LETTERS;
  private readonly api = inject(Api);
  /** What can be picked as proof, by the path it was read from. */
  private readonly items = signal<Readonly<Record<string, readonly FieldOption[]>>>({});
  protected readonly draft = signal<Draft>(VISIT);
  protected readonly lines = signal<readonly DraftLine[]>([]);
  protected readonly letters = signal<readonly DraftLetter[]>([]);

  protected readonly letterDays: readonly {
    readonly id: Exclude<keyof typeof LETTER, 'kind'>;
    readonly label: MessageKey;
    readonly hint: MessageKey | null;
  }[] = [
    { id: 'presentedOn', label: 'visitsBy.presentedOn', hint: 'visitsBy.presentedHint' },
    { id: 'remindedOn', label: 'visitsBy.remindedOn', hint: null },
    { id: 'dueOn', label: 'visitsBy.letterDueOn', hint: 'visitsBy.letterDueHint' },
    { id: 'answeredOn', label: 'visitsBy.answeredOn', hint: null },
    { id: 'paidOn', label: 'visitsBy.paidOn', hint: null },
  ];
  protected readonly options = {
    authority: this.choices(AUTHORITIES.map((one) => [one, `visitsBy.authority.${one}`])),
    lineKind: this.choices(LINE_KINDS.map((one) => [one, `visitsBy.lineKind.${one}`])),
    letterKind: this.choices(LETTER_KINDS.map((one) => [one, `visitsBy.letterKind.${one}`])),
    place: this.choices([
      ['', 'visitsBy.place.none'],
      ...PLACES.map((one) => [one, `visitsBy.place.${one}`] as const),
    ]),
    ordered: this.choices([
      ['no', 'visitsBy.ordered.no'],
      ['yes', 'visitsBy.ordered.yes'],
    ]),
    when: this.choices([
      ['none', 'visitsBy.when.none'],
      ['once', 'visitsBy.when.once'],
      ['day', 'visitsBy.when.day'],
    ]),
    stop: this.choices([
      ['no', 'visitsBy.stop.no'],
      ['oral', 'visitsBy.stop.oral'],
      ['written', 'visitsBy.stop.written'],
    ]),
  };
  /** The sites in use, and the one of this visit when it is archived. */
  protected readonly siteOptions = computed((): FieldOption[] => [
    { value: '', label: this.i18n.t('visitsBy.chooseSite') },
    ...this.sites()
      .filter(({ id, state }) => state === 'active' || id === this.visit()?.worksiteId)
      .map(({ id, label }) => ({ value: id, label })),
  ]);

  constructor() {
    let before: InspectionVisit | null = null;
    let first = true;
    // What was typed stays while the same version is shown: a refused save loses nothing.
    effect(() => {
      const visit = this.visit();
      if (!first && (sameStored(visit, before) || (visit === null && before === null))) return;
      first = false;
      before = visit;
      untracked(() => {
        this.fill(visit);
      });
    });
    effect(() => {
      const paths = this.lines().flatMap(({ place }) => this.itemPath(place) ?? []);
      untracked(() => {
        for (const path of new Set(paths)) void this.readItems(path);
      });
    });
  }

  private itemPath(place: string): string | null {
    const site = this.draft().worksiteId;
    if (place === 'equipment') return '/equipment-inspections';
    return place === 'snags' && site !== '' ? snagsPath(site) : null;
  }

  /** Reads a list once; when it cannot be read, the line keeps naming only the page. */
  private async readItems(path: string): Promise<void> {
    if (path in this.items()) return;
    this.items.update((items) => ({ ...items, [path]: [] }));
    try {
      const read = await this.api.get<ProofLists>(path);
      const options = [
        ...(read.snags ?? []).map(({ id, location, description }) => ({
          id,
          label: `${location}: ${description.slice(0, 80)}`,
          day: null,
        })),
        ...(read.inspections ?? []).map(({ id, equipment, identifier, inspectedOn }) => ({
          id,
          label: [equipment, identifier ?? ''].join(' ').trim(),
          day: inspectedOn,
        })),
      ].map((item) => ({ value: item.id, label: itemText(item, this.i18n) }));
      this.items.update((items) => ({ ...items, [path]: options }));
    } catch {
      this.items.update((items) =>
        Object.fromEntries(Object.entries(items).filter(([read]) => read !== path)),
      );
    }
  }

  /** What a line can name, the one it names already included; null when there is nothing. */
  protected itemOptions(line: DraftLine): FieldOption[] | null {
    const path = this.itemPath(line.place);
    if (path === null) return null;
    const options = this.items()[path] ?? [];
    const stored = this.visit()?.lines.find(({ id }) => id === line.id);
    const named =
      line.itemId !== '' &&
      stored?.itemId === line.itemId &&
      stored.item !== null &&
      !options.some(({ value }) => value === line.itemId)
        ? [{ value: line.itemId, label: itemText(stored.item, this.i18n) }]
        : [];
    if (options.length + named.length === 0) return null;
    return [{ value: '', label: this.i18n.t('visitsBy.item.none') }, ...named, ...options];
  }

  private choices(rows: readonly (readonly [string, MessageKey])[]): Signal<FieldOption[]> {
    return computed((): FieldOption[] =>
      rows.map(([value, key]) => ({ value, label: this.i18n.t(key) })),
    );
  }

  /** Empties the form after a new visit was saved. */
  clear(): void {
    this.fill(null);
  }

  private fill(visit: InspectionVisit | null): void {
    const stop = visit?.stop ?? null;
    this.draft.set(
      visit === null
        ? VISIT
        : {
            worksiteId: visit.worksiteId,
            visitedOn: visit.visitedOn,
            authority: visit.authority,
            authorityName: visit.authorityName ?? '',
            reference: visit.reference ?? '',
            stop: stop === null ? 'no' : stop.oral ? 'oral' : 'written',
            stopOn: stop?.orderedOn ?? '',
            part: stop?.part ?? '',
            writtenOn: stop?.writtenOn ?? '',
            liftedOn: stop?.liftedOn ?? '',
            closedOn: visit.closedOn ?? '',
          },
    );
    this.lines.set(
      (visit?.lines ?? []).map((line) => ({
        id: line.id,
        kind: line.kind,
        ordered: line.ordered ? 'yes' : 'no',
        text: line.text,
        when: line.atOnce ? 'once' : line.dueOn === null ? 'none' : 'day',
        dueOn: line.dueOn ?? '',
        doneOn: line.doneOn ?? '',
        place: line.place ?? '',
        itemId: line.itemId ?? '',
      })),
    );
    this.letters.set(
      (visit?.letters ?? []).map((letter) => ({
        id: letter.id,
        kind: letter.kind,
        presentedOn: letter.presentedOn,
        remindedOn: letter.remindedOn ?? '',
        dueOn: letter.dueOn ?? '',
        answeredOn: letter.answeredOn ?? '',
        paidOn: letter.paidOn ?? '',
      })),
    );
  }

  protected set(field: keyof Draft, value: string): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
    // A snag belongs to one site.
    if (field === 'worksiteId')
      this.lines.update((lines) =>
        lines.map((line) => (line.place === 'snags' ? { ...line, itemId: '' } : line)),
      );
  }
  protected setPlace(id: string, place: string): void {
    this.setLine(id, 'place', place);
    this.setLine(id, 'itemId', '');
  }
  protected setLine(id: string, field: keyof typeof LINE, value: string): void {
    this.lines.update((lines) => change(lines, id, field, value));
  }
  protected addLine(): void {
    this.lines.update((lines) => [...lines, { ...LINE, id: crypto.randomUUID() }]);
  }
  protected dropLine(id: string): void {
    this.lines.update((lines) => lines.filter((line) => line.id !== id));
  }
  protected setLetter(id: string, field: keyof typeof LETTER, value: string): void {
    this.letters.update((letters) => change(letters, id, field, value));
  }
  protected addLetter(): void {
    this.letters.update((letters) => [...letters, { ...LETTER, id: crypto.randomUUID() }]);
  }
  protected dropLetter(id: string): void {
    this.letters.update((letters) => letters.filter((letter) => letter.id !== id));
  }

  protected send(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    this.saved.emit({
      worksiteId: draft.worksiteId,
      visitedOn: draft.visitedOn,
      authority: known(AUTHORITIES, draft.authority, 'other'),
      authorityName: draft.authorityName.trim() || null,
      reference: draft.reference.trim() || null,
      lines: this.lines().map((line) => ({
        id: line.id,
        kind: known(LINE_KINDS, line.kind, 'other'),
        ordered: line.ordered === 'yes',
        text: line.text.trim(),
        atOnce: line.when === 'once',
        dueOn: line.when === 'day' ? line.dueOn || null : null,
        doneOn: line.doneOn || null,
        place: PLACES.find((place) => place === line.place) ?? null,
        itemId: line.itemId || null,
      })),
      letters: this.letters().map((letter) => ({
        id: letter.id,
        kind: known(LETTER_KINDS, letter.kind, 'other'),
        presentedOn: letter.presentedOn,
        remindedOn: letter.remindedOn || null,
        dueOn: letter.dueOn || null,
        answeredOn: letter.answeredOn || null,
        paidOn: letter.paidOn || null,
      })),
      stop:
        draft.stop === 'no'
          ? null
          : {
              orderedOn: draft.stopOn,
              oral: draft.stop === 'oral',
              part: draft.part.trim() || null,
              writtenOn: draft.writtenOn || null,
              liftedOn: draft.liftedOn || null,
            },
      closedOn: draft.closedOn || null,
    });
  }
}
