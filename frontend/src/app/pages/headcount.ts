import { ChangeDetectionStrategy, Component, computed, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import {
  shownLines,
  type Headcount,
  type HeadcountLine,
  type HeadcountTick,
} from './headcount-rules';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';

/**
 * What may change when the company nears 20 or 50 people (BC115, ADR 0232), for administrators and
 * a company choice: an estimate from the engagements, and per duty whom to ask and what was
 * arranged. Counts only; nothing here says that a law applies.
 */
@Component({
  selector: 'flie-headcount',
  imports: [RouterLink, RegisterForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('headcount.title') }}</h1>
        <p class="muted">{{ i18n.t('headcount.hint') }}</p>
        <p>
          <a routerLink="/office-year">{{ i18n.t('officeYear.title') }}</a>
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
      @if (enabled() === false) {
        <p class="notice" role="note">
          {{ i18n.t('headcount.off') }}
          <a routerLink="/settings/choices">{{ i18n.t('choices.title') }}</a>
        </p>
      }
      @if (found(); as count) {
        <section class="card" aria-labelledby="count-now">
          <h2 id="count-now">{{ i18n.t('headcount.estimate') }}</h2>
          <p data-average>
            <strong>{{ i18n.t('headcount.average', { count: average() }) }}</strong>
          </p>
          <p>{{ i18n.t('headcount.today', { count: count.today }) }}</p>
          <ul>
            @for (one of count.limits; track one.limit) {
              <li [attr.data-limit]="one.limit">
                {{ i18n.t(stateKey(one.state), { limit: one.limit }) }}
              </li>
            }
          </ul>
          <p class="small muted">{{ i18n.t('headcount.counting') }}</p>
        </section>
        <section class="card" aria-labelledby="count-lines">
          <h2 id="count-lines">{{ i18n.t('headcount.lines') }}</h2>
          <ul class="rows">
            @for (line of lines(); track line.line) {
              <li class="row" [attr.data-line]="line.line">
                <div class="row-main">
                  <span class="row-title">
                    {{ line.name }}
                    <span class="badge" [attr.data-status]="line.tick ? 'active' : 'pending'">{{
                      i18n.t(
                        line.tick === null
                          ? 'officeYear.open'
                          : line.tick.outcome === 'done'
                            ? 'officeYear.done'
                            : 'officeYear.not-needed'
                      )
                    }}</span>
                  </span>
                  <span class="row-meta">{{ line.what }}</span>
                  @if (line.tick; as tick) {
                    <span class="small">{{ ticked(tick) }}</span>
                  }
                  @if (ticking() === line.line) {
                    <flie-register-form
                      prefix="tick"
                      [fields]="fields()"
                      [value]="start()"
                      [busy]="busy()"
                      [cancellable]="true"
                      (saved)="tick(line.line, $event)"
                      (cancelled)="ticking.set(null)"
                    />
                  }
                </div>
                <div class="row-actions">
                  @if (line.tick; as tick) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="i18n.t('officeYear.untickOne', { name: line.name })"
                      (click)="remove(tick, line.name)"
                    >
                      {{ i18n.t('officeYear.untick') }}
                    </button>
                  } @else {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-expanded]="ticking() === line.line"
                      [attr.aria-label]="i18n.t('officeYear.tickOne', { name: line.name })"
                      (click)="ticking.set(ticking() === line.line ? null : line.line)"
                    >
                      {{ i18n.t('officeYear.tick') }}
                    </button>
                  }
                </div>
              </li>
            } @empty {
              <li class="muted">{{ i18n.t('headcount.none') }}</li>
            }
          </ul>
          <p class="small muted">{{ i18n.t('headcount.incomplete') }}</p>
        </section>
      }
    </div>
  `,
})
export default class HeadcountPage extends RegisterPage<HeadcountTick> {
  protected readonly path = '/headcount-ticks';
  /** Null while the choice is off. */
  protected readonly found = signal<Headcount | null>(null);
  protected readonly average = computed(() =>
    new Intl.NumberFormat(this.i18n.locale()).format(this.found()?.average ?? 0),
  );
  protected readonly ticking = linkedSignal<readonly HeadcountTick[], HeadcountLine | null>({
    source: this.records,
    computation: () => null,
  });
  protected readonly start = computed((): FieldValues => ({ doneOn: this.today() }));
  protected readonly lines = computed(() =>
    shownLines(this.found() ?? { limits: [] }, this.records()).map(({ line }) => ({
      line,
      name: this.i18n.t(`headcount.line.${line}`),
      what: this.i18n.t(`headcount.what.${line}`),
      tick: this.records().find((tick) => tick.line === line) ?? null,
    })),
  );
  protected readonly fields = computed((): FormField[] => [
    {
      name: 'outcome',
      label: 'officeYear.outcome',
      type: 'select',
      required: true,
      options: [
        { value: 'done', label: this.i18n.t('officeYear.done') },
        { value: 'not-needed', label: this.i18n.t('officeYear.not-needed') },
      ],
    },
    { name: 'doneOn', label: 'officeYear.doneOn', type: 'date', max: this.today(), required: true },
    { name: 'note', label: 'headcount.note', hint: 'premises.noNames', type: 'text', max: 160 },
  ]);

  protected stateKey(state: Headcount['limits'][number]['state']): MessageKey {
    return `headcount.state.${state}`;
  }
  protected ticked({ doneOn, note }: HeadcountTick): string {
    return [this.date(doneOn), note].filter((part) => part !== null).join(' · ');
  }
  protected override async load(): Promise<void> {
    const [found] = await Promise.all([this.api.get<Headcount>('/headcount'), super.load()]);
    this.found.set(found.enabled ? found : null);
  }
  protected tick(line: HeadcountLine, fields: FieldValues): Promise<void> {
    return this.run(async () => {
      await this.store(this.path, null, { ...fields, line });
      return 'office.saved';
    });
  }
}
