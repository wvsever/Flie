import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api } from '../api/api';
import { I18n } from '../i18n/i18n.service';
import { refusalKey } from '../shared/page-run';
import type { FinishedProject } from './reference-rules';

/**
 * Asked once when a project is finally accepted (BC114, ADR 0224): keep it as a reference? "Yes"
 * opens the references with what Flie knows filled in; "no" is kept, so it is not asked again.
 */
@Component({
  selector: 'flie-reference-question',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (asks()) {
      <section class="card" aria-labelledby="reference-question">
        <h2 id="reference-question">{{ i18n.t('references.question') }}</h2>
        <p>{{ i18n.t('references.questionHint') }}</p>
        <p class="row-actions">
          <a
            class="btn btn-primary"
            routerLink="/references"
            [queryParams]="{ project: projectId() }"
            >{{ i18n.t('references.keep') }}</a
          >
          <button type="button" class="btn btn-secondary" [disabled]="busy()" (click)="refuse()">
            {{ i18n.t('references.refuse') }}
          </button>
        </p>
      </section>
    }
    @if (message() !== '') {
      <p role="status">{{ message() }}</p>
    }
  `,
})
export class ReferenceQuestion {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly projectId = input.required<string>();
  /** The recorded day of final acceptance; null while there is none, and then nothing is asked. */
  readonly finalOn = input.required<string | null>();
  protected readonly asks = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal('');

  constructor() {
    effect(() => {
      const [id, day] = [this.projectId(), this.finalOn()];
      untracked(() => {
        this.asks.set(false);
        if (day !== null) void this.load(id);
      });
    });
  }

  private async load(id: string): Promise<void> {
    try {
      const { projects } = await this.api.get<{ projects: FinishedProject[] }>(
        '/project-references/finished',
      );
      if (this.projectId() === id)
        this.asks.set(projects.some((one) => one.projectId === id && !one.refused));
    } catch {
      // The references page asks too; the acceptance dates do not depend on it.
    }
  }

  protected async refuse(): Promise<void> {
    this.busy.set(true);
    try {
      await this.api.send('PUT', `/projects/${this.projectId()}/reference-answer`, {
        refused: true,
      });
      this.asks.set(false);
      this.message.set(this.i18n.t('references.refused'));
    } catch (error: unknown) {
      this.message.set(this.i18n.t(refusalKey(error)));
    } finally {
      this.busy.set(false);
    }
  }
}
