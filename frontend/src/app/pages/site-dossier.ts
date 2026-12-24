import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type {
  DossierKind,
  PostingStatus,
  SiteDossier,
  SiteDossierDocument,
  SiteDossierMember,
} from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import {
  adviserQuestions,
  EMPLOYER_KINDS,
  validity,
  WORKER_KINDS,
  type Validity,
} from './dossier-rules';

const BADGE: Readonly<Record<Validity, string>> = {
  valid: 'active',
  ending: 'pending',
  ended: 'expired',
  future: 'draft',
};

export interface PaperLine {
  readonly kind: DossierKind;
  readonly label: string | null;
  readonly validFrom: string;
  readonly validUntil: string | null;
  readonly validity: Validity;
}

export interface CrewPapers {
  readonly workerId: string;
  readonly workerName: string;
  readonly engagement: SiteDossierMember['engagement'];
  /** True when the engagement has not started on the answer's date. */
  readonly startsLater: boolean;
  readonly papers: readonly PaperLine[];
  /** Worker kinds with no entry at all: shown as not recorded, never as missing. */
  readonly notRecorded: readonly DossierKind[];
  /** For a posted engagement, Limosa or A1 with no valid or ending entry: a question. */
  readonly questions: readonly DossierKind[];
}

export interface EmployerPapers {
  readonly employerId: string;
  readonly employerName: string;
  readonly papers: readonly PaperLine[];
}

function papersOf(
  documents: readonly SiteDossierDocument[],
  kinds: readonly DossierKind[],
  date: string,
): PaperLine[] {
  return documents
    .filter((document) => kinds.includes(document.kind))
    .map((document) => ({
      kind: document.kind,
      label: document.label,
      validFrom: document.validFrom,
      validUntil: document.validUntil,
      validity: validity(document, date),
    }))
    .sort(
      (a, b) =>
        kinds.indexOf(a.kind) - kinds.indexOf(b.kind) || a.validFrom.localeCompare(b.validFrom),
    );
}

/**
 * The section's lines worked out in the browser from the answer (ADR 0031 amendment of
 * 4 December 2026): validity from the company's today, kinds not recorded, and the question for
 * a posted worker. The server only reads; nothing here decides what is required.
 */
export function siteDossierLines(dossier: SiteDossier): {
  readonly crew: readonly CrewPapers[];
  readonly employers: readonly EmployerPapers[];
} {
  const crew = dossier.crew.map((member): CrewPapers => {
    const documents = dossier.documents.filter((document) => document.workerId === member.workerId);
    const papers = papersOf(documents, WORKER_KINDS, dossier.date);
    const engagement = member.engagement;
    const startsLater = engagement !== null && engagement.startsOn > dossier.date;
    const posting: PostingStatus = engagement?.postingStatus ?? 'unknown';
    return {
      workerId: member.workerId,
      workerName: member.workerName,
      engagement,
      startsLater,
      papers,
      notRecorded: WORKER_KINDS.filter((kind) => !papers.some((paper) => paper.kind === kind)),
      // An engagement that starts later is judged on its first day, as on the Dossier page.
      questions: adviserQuestions(
        posting,
        documents,
        startsLater ? engagement.startsOn : dossier.date,
        engagement?.limosaSeenOn,
      ),
    };
  });
  const employers: EmployerPapers[] = [];
  for (const member of dossier.crew) {
    const engagement = member.engagement;
    if (engagement === null) continue;
    if (employers.some((employer) => employer.employerId === engagement.employerId)) continue;
    employers.push({
      employerId: engagement.employerId,
      employerName: engagement.employerName,
      papers: papersOf(
        dossier.documents.filter((document) => document.employerId === engagement.employerId),
        EMPLOYER_KINDS,
        dossier.date,
      ),
    });
  }
  return { crew, employers };
}

/**
 * Papers on file for a site's crew (BC4, ADR 0031 amendment of 4 December 2026): for the site's
 * supervisors and administrators, each crew member's engagement and the kind and days of the
 * papers recorded for them and their employer, with validity worked out here. Read-only, no
 * references, no link to the Dossier page; a question for the office is never a breach.
 */
@Component({
  selector: 'flie-site-dossier',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .papers {
      list-style: none;
      margin: 0.25rem 0 0;
      padding: 0;
      display: grid;
      gap: 0.25rem;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    @if (error(); as error) {
      <section class="card" aria-labelledby="site-dossier-heading">
        <h2 id="site-dossier-heading">{{ i18n.t('siteDossier.title') }}</h2>
        <p class="notice notice-error small" role="alert">{{ error }}</p>
      </section>
    } @else if (dossier(); as dossier) {
      <section class="card" aria-labelledby="site-dossier-heading">
        <h2 id="site-dossier-heading">{{ i18n.t('siteDossier.title') }}</h2>
        <p class="muted small">{{ i18n.t('siteDossier.hint') }}</p>
        @if (lines().crew.length === 0) {
          <p class="small muted">{{ i18n.t('siteDossier.noCrew') }}</p>
        } @else {
          <p class="small">
            {{ i18n.t('siteDossier.asOf', { date: i18n.formatLocalDate(dossier.date) }) }}
          </p>
          <h3 class="small">{{ i18n.t('siteDossier.crew') }}</h3>
          <ul class="rows">
            @for (line of lines().crew; track line.workerId) {
              <li class="row">
                <div class="row-main">
                  <span class="row-title">
                    {{ line.workerName }}
                    @if (line.startsLater && line.engagement; as engagement) {
                      <span class="badge" data-status="pending">{{
                        i18n.t('dossier.startsOn', {
                          date: i18n.formatLocalDate(engagement.startsOn),
                        })
                      }}</span>
                    }
                  </span>
                  <span class="row-meta">
                    @if (line.engagement; as engagement) {
                      {{
                        i18n.t('siteDossier.engagement', {
                          employer: engagement.employerName,
                          posting: i18n.t(postingKey(engagement.postingStatus)),
                        })
                      }}
                    } @else {
                      {{ i18n.t('siteDossier.noEngagement') }}
                    }
                  </span>
                  @if (line.questions.length > 0) {
                    <p class="notice small" role="note">
                      {{
                        i18n.t('siteDossier.askOffice', {
                          kinds: kindList(line.questions, 'disjunction'),
                        })
                      }}
                    </p>
                  }
                  @if (line.papers.length > 0) {
                    <ul
                      class="papers small"
                      [attr.aria-label]="i18n.t('siteDossier.papersOf', { name: line.workerName })"
                    >
                      @for (paper of line.papers; track $index) {
                        <li>
                          {{ paperText(paper) }}
                          <span class="badge" [attr.data-status]="badge[paper.validity]">{{
                            i18n.t(validityKey(paper.validity))
                          }}</span>
                          {{ days(paper) }}
                        </li>
                      }
                    </ul>
                  }
                  @if (line.notRecorded.length > 0) {
                    <p class="small muted">
                      {{
                        i18n.t('siteDossier.notRecorded', {
                          kinds: kindList(line.notRecorded, 'conjunction'),
                        })
                      }}
                    </p>
                  }
                </div>
              </li>
            }
          </ul>
          @if (lines().employers.length > 0) {
            <h3 class="small">{{ i18n.t('siteDossier.employers') }}</h3>
            <ul class="rows">
              @for (employer of lines().employers; track employer.employerId) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ employer.employerName }}</span>
                    @if (employer.papers.length > 0) {
                      <ul
                        class="papers small"
                        [attr.aria-label]="
                          i18n.t('siteDossier.papersOf', { name: employer.employerName })
                        "
                      >
                        @for (paper of employer.papers; track $index) {
                          <li>
                            {{ paperText(paper) }}
                            <span class="badge" [attr.data-status]="badge[paper.validity]">{{
                              i18n.t(validityKey(paper.validity))
                            }}</span>
                            {{ days(paper) }}
                          </li>
                        }
                      </ul>
                    } @else {
                      <span class="row-meta">{{ i18n.t('siteDossier.noPapers') }}</span>
                    }
                  </div>
                </li>
              }
            </ul>
          }
        }
      </section>
    }
  `,
})
export class SiteDossierCard {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  readonly siteId = input.required<string>();

  protected readonly badge = BADGE;
  protected readonly dossier = signal<SiteDossier | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly lines = computed(() => {
    const dossier = this.dossier();
    return dossier === null ? { crew: [], employers: [] } : siteDossierLines(dossier);
  });

  constructor() {
    effect(() => {
      void this.load(this.siteId());
    });
  }

  private async load(siteId: string): Promise<void> {
    try {
      this.dossier.set(await this.api.get<SiteDossier>(`/worksites/${siteId}/dossier`));
      this.error.set(null);
    } catch (error: unknown) {
      // A site the person cannot read shows nothing; the page already says why.
      if (error instanceof ApiError && (error.status === 403 || error.status === 404)) return;
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
    }
  }

  protected postingKey(status: PostingStatus): MessageKey {
    return `dossier.posting.${status}` as MessageKey;
  }

  protected validityKey(state: Validity): MessageKey {
    return `dossier.validity.${state}` as MessageKey;
  }

  protected kindList(kinds: readonly DossierKind[], type: 'conjunction' | 'disjunction'): string {
    return new Intl.ListFormat(this.i18n.locale(), { type }).format(
      kinds.map((kind) => this.i18n.t(`dossier.kind.${kind}` as MessageKey)),
    );
  }

  protected paperText(paper: PaperLine): string {
    const kind = this.i18n.t(`dossier.kind.${paper.kind}` as MessageKey);
    return paper.label === null ? kind : `${kind}: ${paper.label}`;
  }

  protected days(paper: PaperLine): string {
    const from = this.i18n.formatLocalDate(paper.validFrom);
    return paper.validUntil === null
      ? this.i18n.t('dossier.fromOpen', { from })
      : this.i18n.t('dossier.fromTo', { from, to: this.i18n.formatLocalDate(paper.validUntil) });
  }
}
