import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  type OnInit,
} from '@angular/core';
import { CustomerApi } from '../api/customers';
import type { CustomerHandoverPage, DossierLine } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { dossierChanges, dossierCsv } from '../pages/handover-rules';
import { FileBundle, type Bundle } from '../shared/file-bundle';
import { downloadCsv, HandoverText } from '../shared/handover-text';
import { PageRun, RunMessage } from '../shared/page-run';
import { localToday } from '../shared/today';

/**
 * The handover file the office shared, for the customer (BC40, BC18, ADR 0164): its lines by
 * part, what changed since the version before, a download, and "I have received this file", which
 * accepts nothing. Without a shared file nothing is shown.
 */
@Component({
  selector: 'flie-customer-handover',
  imports: [FileBundle, RunMessage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .sheet {
      display: grid;
      gap: 0.75rem;
    }
    .sheet > * {
      margin: 0;
    }
  `,
  template: `
    @if (page().handover; as handover) {
      <section class="card sheet" [attr.aria-labelledby]="'handover-' + handover.id">
        <h3 [id]="'handover-' + handover.id">
          {{
            i18n.t('customerHandover.title', {
              version: handover.number,
              day: day(handover.sharedAt),
            })
          }}
        </h3>
        <p class="muted small">
          {{ i18n.t('customerHandover.intro', { company: company.name() }) }}
        </p>
        @if (changes(); as changes) {
          <details>
            <summary>
              {{
                i18n.t('customerHandover.changes', {
                  count: changes.length,
                  version: page().previous?.number ?? 0,
                })
              }}
            </summary>
            <ul class="rows">
              @for (change of changes; track change.kind + change.line.section + change.line.key) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ text.name(change.line) }}</span>
                    <span class="row-meta">{{ text.change(change) }}</span>
                  </div>
                </li>
              }
            </ul>
          </details>
        }
        @for (group of groups(); track group.section) {
          <details>
            <summary>
              {{ i18n.t(text.sectionKey(group.section)) }} ({{ group.lines.length }})
            </summary>
            <ul class="rows">
              @for (line of group.lines; track line.key) {
                <li class="row">
                  <div class="row-main">
                    @if (opens(line)) {
                      <a class="row-title" [href]="documentUrl(line)" download>{{
                        text.name(line)
                      }}</a>
                    } @else {
                      <span class="row-title">{{ text.name(line) }}</span>
                    }
                    <span class="row-meta">{{
                      gone(line) ? i18n.t('documents.gone') : text.status(line)
                    }}</span>
                  </div>
                </li>
              } @empty {
                <li class="muted">{{ i18n.t('handover.none') }}</li>
              }
            </ul>
          </details>
        }
        <div class="form-row">
          <button type="button" class="btn btn-secondary" (click)="download()">
            {{ i18n.t('handover.download') }}
          </button>
          @if (handover.receivedAt === null) {
            <button
              type="button"
              class="btn btn-primary"
              [disabled]="run.busy()"
              (click)="receive(handover.id)"
            >
              {{ i18n.t('customerHandover.receive') }}
            </button>
          }
        </div>
        @if (openable().length > 0) {
          <div>
            <p class="small">
              {{ i18n.t('customerHandover.bundleHint', { count: openable().length }) }}
            </p>
            <flie-file-bundle [fileName]="fileName('zip')" [gather]="gather" />
          </div>
        }
        @if (handover.receivedAt; as at) {
          <p data-received>
            {{
              i18n.t('customerHandover.received', {
                day: day(at),
              })
            }}
          </p>
        }
        <p class="muted small">{{ i18n.t('customerHandover.receiveHint') }}</p>
      </section>
    }
    <flie-run-message [run]="run" />
  `,
})
export class CustomerHandover implements OnInit {
  readonly projectId = input.required<string>();
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(CustomerApi);
  protected readonly text = new HandoverText(this.i18n);
  protected readonly page = signal<CustomerHandoverPage>({ handover: null, previous: null });
  protected readonly run = new PageRun(this.i18n, async () => {
    this.page.set(await this.api.customerHandover(this.projectId()));
  });
  protected readonly groups = computed(() => {
    const handover = this.page().handover;
    return (handover?.sections ?? []).map((section) => ({
      section,
      lines: handover?.lines.filter((line) => line.section === section) ?? [],
    }));
  });
  protected readonly changes = computed(() => {
    const { handover, previous } = this.page();
    return handover === null || previous === null
      ? null
      : dossierChanges(previous.lines, handover.lines);
  });

  ngOnInit(): void {
    void this.run.refresh();
  }

  /** The documents of this version the company still has. */
  protected readonly openable = computed(() =>
    (this.page().handover?.lines ?? []).filter((line) => this.opens(line)),
  );
  protected readonly gather = (): Promise<Bundle> =>
    Promise.resolve({
      csv: { name: 'dossier.csv', text: this.csv() },
      files: this.openable().map((line) => ({
        section: 'documents',
        name: line.name,
        url: this.documentUrl(line),
      })),
    });

  /** Whether the line is about a document that can be opened. */
  protected opens(line: DossierLine): boolean {
    return (
      line.section === 'documents' && (this.page().handover?.documents ?? []).includes(line.key)
    );
  }
  /** A document the office removed after sharing this version. */
  protected gone(line: DossierLine): boolean {
    return line.section === 'documents' && line.state === 'present' && !this.opens(line);
  }
  protected documentUrl(line: DossierLine): string {
    return `/api/v1/customer/projects/${this.projectId()}/documents/${line.key}`;
  }

  protected day(at: string): string {
    return this.i18n.formatLocalDate(localToday(this.company.timeZone(), new Date(at)));
  }

  private csv(): string {
    const handover = this.page().handover;
    return handover === null
      ? ''
      : dossierCsv(this.projectId(), handover.sharedAt.slice(0, 10), handover.lines);
  }
  protected fileName(extension: string): string {
    const handover = this.page().handover;
    return `flie-handover-${String(handover?.number ?? 0)}-${handover?.sharedAt.slice(0, 10) ?? ''}.${extension}`;
  }
  protected download(): void {
    downloadCsv(this.csv(), this.fileName('csv'));
  }

  protected async receive(id: string): Promise<void> {
    await this.run.do(() => this.api.receiveHandover(id));
  }
}
