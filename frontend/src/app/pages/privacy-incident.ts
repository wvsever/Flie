import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { INCIDENT_PAPERS, incidentPaper, type IncidentPaperId } from '../shared/incident-papers';
import type { IncidentLine, PrivacyLogLine } from '../shared/privacy-log';
import { downloadPaper, printPaper, PrivacyPaperSheet } from '../shared/privacy-paper-sheet';
import type { PrivacyAnswers } from '../shared/privacy-papers';
import { PAPER_LANGUAGES, type PaperLanguage } from './privacy-papers-data';

/**
 * Drafts for one data incident from the log (BC63, ADR 0119), for administrators: for the
 * authority and for the people concerned. The company completes them outside Flie, which stores
 * no draft and sends nothing.
 */
@Component({
  selector: 'flie-privacy-incident',
  imports: [PrivacyPaperSheet, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .row-actions {
      margin-top: 0.75rem;
    }
  `,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings/privacy-log">← {{ i18n.t('privacyLog.title') }}</a>
        </p>
        <h1>{{ i18n.t('privacyIncident.title') }}</h1>
        <p class="muted">{{ i18n.t('privacyIncident.intro') }}</p>
      </header>
      @if (problem(); as key) {
        <p class="notice notice-error" role="alert">{{ i18n.t(key) }}</p>
      } @else if (paper(); as paper) {
        <section class="card" aria-labelledby="incident-draft">
          <h2 id="incident-draft">{{ i18n.t('privacyPapers.draft') }}</h2>
          <div class="field">
            <label class="field-label" for="incident-paper">{{
              i18n.t('privacyPapers.paper')
            }}</label>
            <select id="incident-paper" (change)="paperId.set($any($event.target).value)">
              @for (id of papers; track id) {
                <option [value]="id" [selected]="id === paperId()">
                  {{ i18n.t(paperKey(id)) }}
                </option>
              }
            </select>
          </div>
          <div class="field">
            <label class="field-label" for="incident-language">{{
              i18n.t('privacyPapers.language')
            }}</label>
            <select id="incident-language" (change)="chosen.set($any($event.target).value)">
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
          </div>
          <flie-privacy-paper [paper]="paper" />
        </section>
      } @else {
        <p class="muted">{{ i18n.t('common.loading') }}</p>
      }
      <p class="muted small">{{ i18n.t('privacyIncident.source') }}</p>
    </div>
  `,
})
export class PrivacyIncidentPage implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly company = inject(CompanyProfile);
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id');
  protected readonly papers = INCIDENT_PAPERS;
  protected readonly languages = PAPER_LANGUAGES;
  protected readonly problem = signal<MessageKey | null>(null);
  protected readonly paperId = signal<IncidentPaperId>('authority');
  /** Null follows the screen's language. */
  protected readonly chosen = signal<PaperLanguage | null>(null);
  protected readonly language = computed(() => this.chosen() ?? this.i18n.language());
  private readonly data = signal<{
    readonly line: IncidentLine;
    readonly answers: PrivacyAnswers;
    readonly now: string;
  } | null>(null);
  protected readonly paper = computed(() => {
    const data = this.data();
    return data === null
      ? null
      : incidentPaper(
          this.paperId(),
          this.language(),
          this.company.name(),
          this.company.timeZone(),
          data.line,
          data.answers,
          data.now,
        );
  });
  protected readonly print = printPaper;

  ngOnInit(): void {
    void this.load();
  }

  protected paperKey(id: IncidentPaperId): MessageKey {
    return `privacyIncident.paper.${id}`;
  }

  protected languageKey(language: PaperLanguage): MessageKey {
    return `privacyPapers.language.${language}`;
  }

  protected download(): void {
    const paper = this.paper();
    if (paper !== null) downloadPaper(paper, `incident-${this.paperId()}`);
  }

  private async load(): Promise<void> {
    try {
      const [log, papers] = await Promise.all([
        this.api.get<{ enabled: boolean; entries: readonly PrivacyLogLine[] }>('/privacy-log'),
        this.api.get<{ answers: PrivacyAnswers }>('/privacy-papers'),
      ]);
      const line = log.entries.find(({ id }) => id === this.id);
      if (!log.enabled) this.problem.set('privacyLog.off');
      else if (line?.kind !== 'incident') this.problem.set('privacyIncident.gone');
      else this.data.set({ line, answers: papers.answers, now: new Date().toISOString() });
    } catch (error: unknown) {
      this.problem.set(error instanceof ApiError ? error.messageKey() : 'error.generic');
    }
  }
}
