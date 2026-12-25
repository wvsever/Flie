import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { I18n } from '../i18n/i18n.service';
import { acceptedCents, lineCents, statementCents, type ClaimLine } from './claim-statement-rules';
import { formatMoney, parseDecimal, plainAmount } from './invoice-rules';

/**
 * What the authority's record accepts for each line of a saved statement (BC25, ADR 0094; royal
 * decree of 14 January 2013, art. 95, § 2). The office types the corrected lines only; the claim
 * and its document stay as they were handed over.
 */
@Component({
  selector: 'flie-claim-accepted',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="card" aria-labelledby="claim-accepted">
      <h2 id="claim-accepted">{{ i18n.t('claimAccepted.title') }}</h2>
      <p class="small muted">{{ i18n.t('claimAccepted.hint') }}</p>
      <form (submit)="$event.preventDefault(); submit()">
        @for (row of rows(); track $index; let index = $index) {
          <div class="field">
            <label class="small" [attr.for]="'claim-accepted-' + index">{{ row.label }}</label>
            <input
              [id]="'claim-accepted-' + index"
              type="text"
              inputmode="decimal"
              autocomplete="off"
              [attr.aria-invalid]="row.bad"
              [value]="typed()[index]"
              (input)="set(index, $event)"
            />
            @if (row.difference; as difference) {
              <p class="small">{{ difference }}</p>
            }
          </div>
        }
        <p aria-live="polite" data-accepted>{{ summary() }}</p>
        <button type="submit" class="btn btn-secondary" [disabled]="busy() || unreadable()">
          {{ i18n.t('claimAccepted.save') }}
        </button>
      </form>
    </section>
  `,
})
export class ClaimAccepted {
  protected readonly i18n = inject(I18n);
  /** The statement as saved. */
  readonly lines = input.required<readonly ClaimLine[]>();
  readonly busy = input(false);
  /** The same lines with what is typed here. */
  readonly save = output<readonly ClaimLine[]>();

  protected readonly typed = linkedSignal(() =>
    this.lines().map(({ acceptedCents: cents }) => (cents == null ? '' : plainAmount(cents))),
  );

  /** An amount equal to the claimed one is no correction. */
  private readonly read = computed(() =>
    this.lines().map((line, index) => {
      const text = this.typed()[index]?.trim() ?? '';
      const cents = text === '' ? null : parseDecimal(text, 2, true);
      return {
        line,
        bad: text !== '' && cents === null,
        cents: cents === lineCents(line) ? null : cents,
      };
    }),
  );
  protected readonly unreadable = computed(() => this.read().some(({ bad }) => bad));

  protected readonly rows = computed(() =>
    this.read().map(({ line, bad, cents }) => ({
      bad,
      label: this.i18n.t('claimAccepted.line', {
        name: line.description,
        amount: this.money(lineCents(line)),
      }),
      difference: bad
        ? this.i18n.t('claimAccepted.bad')
        : cents === null
          ? null
          : this.compared(cents - lineCents(line)),
    })),
  );

  protected readonly summary = computed(() => {
    const read = this.read();
    if (this.unreadable() || read.every(({ cents }) => cents === null))
      return this.i18n.t('claimAccepted.none');
    const total = acceptedCents(read.map(({ line, cents }) => ({ ...line, acceptedCents: cents })));
    return this.i18n.t('claimAccepted.total', {
      amount: this.money(total),
      difference: this.compared(total - statementCents(this.lines())),
    });
  });

  protected set(index: number, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.typed.update((all) => all.map((text, at) => (at === index ? value : text)));
  }

  protected submit(): void {
    if (this.unreadable()) return;
    this.save.emit(this.read().map(({ line, cents }) => ({ ...line, acceptedCents: cents })));
  }

  private compared(cents: number): string {
    if (cents === 0) return this.i18n.t('claimAccepted.same');
    return this.i18n.t(cents < 0 ? 'claimAccepted.less' : 'claimAccepted.more', {
      amount: this.money(Math.abs(cents)),
    });
  }

  private money(cents: number): string {
    return formatMoney(cents, this.i18n.locale());
  }
}
