import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { ApiError } from '../api/api';
import { I18n } from '../i18n/i18n.service';

/** Somebody an entry is recorded for. */
export interface CrewMember {
  readonly id: string;
  readonly displayName: string;
}

/** What became of one entry recorded for several people, one request each. */
export interface CrewResult {
  readonly added: readonly CrewMember[];
  /** Who already had such an entry that day; nothing changed for them. */
  readonly taken: readonly CrewMember[];
  /** What stopped it; those after it were not tried. */
  readonly error: unknown;
}

/** Sends one person at a time, so each keeps an own record and audit event (BC35). */
export async function recordForEach(
  crew: readonly CrewMember[],
  takenReason: string,
  send: (worker: CrewMember) => Promise<unknown>,
): Promise<CrewResult> {
  const added: CrewMember[] = [];
  const taken: CrewMember[] = [];
  for (const worker of crew) {
    try {
      await send(worker);
      added.push(worker);
    } catch (error: unknown) {
      if (crew.length === 1 || !(error instanceof ApiError) || error.reason !== takenReason)
        return { added, taken, error };
      taken.push(worker);
    }
  }
  return { added, taken, error: null };
}

/** Says for whom it was recorded, for whom not, and what stopped it. */
export function crewNotice(
  i18n: I18n,
  { added, taken, error }: CrewResult,
  value: string,
  errorText: (error: unknown) => string,
): { text: string; error: boolean } {
  const names = (workers: readonly CrewMember[]): string =>
    new Intl.ListFormat(i18n.locale(), { type: 'conjunction' }).format(
      workers.map((worker) => worker.displayName),
    );
  return {
    text: [
      ...(added.length > 0 ? [i18n.t('wageCategories.added', { name: names(added), value })] : []),
      ...(taken.length > 0 ? [i18n.t('payRecords.crewTaken', { names: names(taken) })] : []),
      ...(error === null ? [] : [errorText(error)]),
    ].join(' '),
    error: taken.length > 0 || error !== null,
  };
}

/** Ticks the others of a crew for whom the same day is recorded; nobody is ticked beforehand. */
@Component({
  selector: 'flie-crew-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    fieldset {
      display: grid;
      gap: 0.5rem;
      margin-top: 0.5rem;
      border: 1px solid var(--border);
      border-radius: 0.5rem;
    }
    label {
      display: flex;
      gap: 0.75rem;
      align-items: center;
    }
    input {
      flex: none;
      width: 1.5rem;
      min-height: 1.5rem;
      margin: 0;
    }
  `,
  template: `
    @if (others().length > 0) {
      <details>
        <summary>{{ i18n.t('payRecords.crew', { count: chosen().length }) }}</summary>
        <fieldset>
          <legend class="small">{{ hint() }}</legend>
          @for (worker of others(); track worker.id) {
            <label>
              <input
                type="checkbox"
                [checked]="ticked().has(worker.id)"
                (change)="tick(worker.id, $any($event.target).checked)"
              />
              {{ worker.displayName }}
            </label>
          }
        </fieldset>
      </details>
    }
  `,
})
export class CrewPicker {
  protected readonly i18n = inject(I18n);
  readonly workers = input.required<readonly CrewMember[]>();
  /** The person chosen above, who is not offered again; empty while nobody is. */
  readonly first = input.required<string>();
  readonly hint = input.required<string>();
  readonly crewChange = output<ReadonlySet<string>>();
  protected readonly ticked = signal<ReadonlySet<string>>(new Set());
  protected readonly others = computed(() =>
    this.first() === '' ? [] : this.workers().filter((worker) => worker.id !== this.first()),
  );
  protected readonly chosen = computed(() =>
    this.others().filter((worker) => this.ticked().has(worker.id)),
  );

  protected tick(id: string, on: boolean): void {
    const ticked = new Set(this.ticked());
    if (on) ticked.add(id);
    else ticked.delete(id);
    this.ticked.set(ticked);
    this.crewChange.emit(ticked);
  }
}
