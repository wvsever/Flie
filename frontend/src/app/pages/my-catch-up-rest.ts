import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { CARD_HEAD_STYLES } from '../shared/card-styles';
import { Icon } from '../shared/icon';
import type { RestOwed } from '../shared/working-time';
import { ledgerOf } from './catch-up-ledger';
import { dayName, owedText, shortText, workedText } from './catch-up-text';

interface MyCatchUp {
  readonly enabled: boolean;
  readonly today: string;
  readonly weeks: readonly { readonly monday: string; readonly dailyMs: readonly number[] }[];
  readonly restDays: readonly string[];
  /** The rest days that cover only a morning or an afternoon. */
  readonly halfRestDays?: readonly string[];
  readonly holidays: readonly {
    readonly name: string;
    readonly startsOn: string;
    readonly endsOn: string;
    readonly replaces: readonly string[];
  }[];
}

/**
 * The signed-in worker's own catch-up rest for Sunday and public-holiday work (BC22, ADR 0044
 * amendment of 24 December 2026), while the company shows it. Rest that was given and is past is
 * left out. Hidden while there is none, and offline.
 */
@Component({
  selector: 'flie-my-catch-up-rest',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  styles: [CARD_HEAD_STYLES],
  template: `
    @if (lines().length > 0) {
      <section class="card" aria-labelledby="my-rest-heading">
        <div class="card-head">
          <span class="card-icon"><flie-icon name="hours" /></span>
          <h2 id="my-rest-heading">{{ i18n.t('catchUp.title') }}</h2>
        </div>
        <ul class="rows">
          @for (line of lines(); track line.kind + line.date) {
            <li class="row" data-rest>
              <div class="row-main">
                <span class="row-title">{{ worked(line) }}</span>
                <span class="row-meta">{{ rest(line) }}</span>
                @if (short(line); as short) {
                  <span class="row-meta">{{ short }}</span>
                }
              </div>
            </li>
          }
        </ul>
        <p class="muted small">{{ i18n.t('myCatchUp.hint') }}</p>
      </section>
    }
  `,
})
export class MyCatchUpRest implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  protected readonly lines = signal<readonly RestOwed[]>([]);

  ngOnInit(): void {
    void this.load();
  }

  protected worked(line: RestOwed): string {
    return workedText(line, this.i18n);
  }

  /** The rest day planned for it, or until when it is due. */
  protected rest(line: RestOwed): string {
    return line.grantedOn === null
      ? owedText(line, this.i18n)
      : this.i18n.t('myCatchUp.planned', { date: dayName(line.grantedOn, this.i18n) });
  }

  protected short(line: RestOwed): string | null {
    return shortText(line, this.i18n);
  }

  private async load(): Promise<void> {
    try {
      const { enabled, today, weeks, restDays, halfRestDays, holidays } =
        await this.api.get<MyCatchUp>('/me/catch-up-rest');
      if (!enabled) return;
      const me = { workerId: 'me', workerName: '' };
      const lines = ledgerOf(
        weeks.map(({ monday, dailyMs }) => ({ monday, rows: [{ ...me, dailyMs }] })),
        restDays.map((date) => ({
          workerId: me.workerId,
          date,
          half: halfRestDays?.includes(date) ?? false,
        })),
        holidays.map(({ replaces, ...holiday }) => ({
          ...holiday,
          id: holiday.startsOn,
          kind: 'public-holiday',
          origin: replaces.join(' '),
        })),
        today,
        this.i18n,
      );
      this.lines.set(lines.filter(({ grantedOn }) => grantedOn === null || grantedOn >= today));
    } catch {
      // Offline or refused: the card stays hidden.
    }
  }
}
