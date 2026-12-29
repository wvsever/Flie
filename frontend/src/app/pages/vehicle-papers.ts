import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { VehicleView } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import { RecordFileList, type PaperFiles, type RecordFile } from './record-files';
import {
  REGIONAL_PAGES,
  TRANSPORT_CATEGORIES,
  VEHICLE_PAPER_KINDS,
  paperState,
  type PaperState,
  type TransportCategory,
  type VehiclePaper,
  type VehiclePaperKind,
} from './vehicle-paper-rules';

/** Refusals the server explains; its check is the one that counts. */
/** Royal decree of 2 June 2010, art. 30; Walloon decree of 21 March 2024, art. 35. Help text only. */
const TRANSPORT_BANS: readonly MessageKey[] = [
  'vehiclePapers.bans.day',
  'vehiclePapers.bans.rush',
  'vehiclePapers.bans.weekend',
  'vehiclePapers.bans.holidays',
  'vehiclePapers.bans.weather',
];

const REFUSALS: Readonly<Record<string, MessageKey>> = {
  'vehicle-archived': 'vehiclePapers.archived',
  'too-many-papers': 'vehiclePapers.tooMany',
};

const STATUS: Readonly<Record<PaperState, string>> = {
  valid: 'active',
  ending: 'pending',
  ended: 'expired',
};

/** The name a paper goes by: its kind, and an authorisation's category when typed. */
export function paperName(i18n: I18n, paper: Pick<VehiclePaper, 'kind' | 'category'>): string {
  const kind = i18n.t(`vehiclePapers.kind.${paper.kind}`);
  return paper.category === null
    ? kind
    : i18n.t('vehiclePapers.withCategory', { kind, category: paper.category });
}

/**
 * A vehicle's papers on the Vehicles page (BC45, ADR 0049): the inspection certificate's and an
 * exceptional-transport authorisation's end dates, typed from the paper, with an optional
 * reference, category and scan of the paper itself. Flie computes no interval; the Overview reminds the
 * office and the Plan notes a planned vehicle whose certificate ended, and nothing blocks a trip.
 */
@Component({
  selector: 'flie-vehicle-papers',
  imports: [RecordFileList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    details {
      margin-top: 0.5rem;
    }
    summary {
      cursor: pointer;
      min-height: 44px;
      display: flex;
      align-items: center;
    }
    .papers {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0;
      display: grid;
      gap: 0.5rem;
    }
  `,
  template: `
    <details>
      <summary>{{ i18n.t('vehiclePapers.summary', { status: summary() }) }}</summary>
      <p class="muted small">{{ i18n.t('vehiclePapers.hint') }}</p>
      @if (papers().length > 0) {
        @if (!files().ready) {
          <p class="small muted">{{ i18n.t('attached.noKey') }}</p>
        }
        <ul class="papers">
          @for (paper of papers(); track paper.id) {
            <li class="small">
              <span class="badge" [attr.data-status]="status(paper)">{{
                i18n.t(stateKey(paper))
              }}</span>
              {{
                paper.reference === null
                  ? i18n.t('vehiclePapers.item', {
                      name: name(paper),
                      date: i18n.formatLocalDate(paper.validUntil),
                    })
                  : i18n.t('vehiclePapers.itemRef', {
                      name: name(paper),
                      reference: paper.reference,
                      date: i18n.formatLocalDate(paper.validUntil),
                    })
              }}
              <span class="row-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('vehiclePapers.changeFor', {
                      name: name(paper),
                      vehicle: vehicle().label,
                    })
                  "
                  (click)="edit(paper)"
                >
                  {{ i18n.t('vehiclePapers.change') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="
                    i18n.t('vehiclePapers.removeFor', {
                      name: name(paper),
                      vehicle: vehicle().label,
                    })
                  "
                  (click)="remove(paper)"
                >
                  {{ i18n.t('vehiclePapers.remove') }}
                </button>
              </span>
              <flie-record-files
                base="/vehicle-papers"
                [record]="paper.id"
                [name]="fileName(paper)"
                add="vehiclePapers.addFile"
                [files]="filesOf(paper)"
                [ready]="files().ready"
                (changed)="saved.emit()"
              />
            </li>
          }
        </ul>
      }
      @if (vehicle().state === 'active' || editing() !== null) {
        <form class="form" (submit)="$event.preventDefault(); save()">
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" [for]="'paper-kind-' + vehicle().id">{{
                i18n.t('vehiclePapers.kind')
              }}</label>
              <select
                [id]="'paper-kind-' + vehicle().id"
                [disabled]="editing() !== null"
                (change)="pickKind($any($event.target).value)"
              >
                @for (option of kinds; track option) {
                  <option [value]="option" [selected]="kind() === option">
                    {{ i18n.t(kindKey(option)) }}
                  </option>
                }
              </select>
            </div>
            <div class="field grow">
              <label class="field-label" [for]="'paper-until-' + vehicle().id">{{
                i18n.t('vehiclePapers.validUntil')
              }}</label>
              <input
                [id]="'paper-until-' + vehicle().id"
                type="date"
                required
                [value]="validUntil()"
                (input)="validUntil.set($any($event.target).value)"
              />
            </div>
          </div>
          <div class="form-row">
            <div class="field grow">
              <label class="field-label" [for]="'paper-reference-' + vehicle().id">{{
                i18n.t('vehiclePapers.reference')
              }}</label>
              <input
                [id]="'paper-reference-' + vehicle().id"
                maxlength="40"
                autocomplete="off"
                [value]="reference()"
                (input)="reference.set($any($event.target).value)"
              />
            </div>
            @if (kind() === 'exceptional-transport') {
              <div class="field grow">
                <label class="field-label" [for]="'paper-category-' + vehicle().id">{{
                  i18n.t('vehiclePapers.category')
                }}</label>
                <select
                  [id]="'paper-category-' + vehicle().id"
                  (change)="category.set($any($event.target).value)"
                >
                  <option value="" [selected]="category() === ''">
                    {{ i18n.t('vehiclePapers.noCategory') }}
                  </option>
                  @for (option of categories; track option) {
                    <option [value]="option" [selected]="category() === '' + option">
                      {{ i18n.t('vehiclePapers.categoryOption', { category: option }) }}
                    </option>
                  }
                </select>
              </div>
            }
          </div>
          @if (kind() === 'exceptional-transport') {
            <p class="muted small">{{ i18n.t('vehiclePapers.categoryHint') }}</p>
            <p class="muted small" data-on-board>{{ i18n.t('vehiclePapers.onBoardHint') }}</p>
            <details class="small" data-bans>
              <summary>{{ i18n.t('vehiclePapers.bans.title') }}</summary>
              <p>{{ i18n.t('vehiclePapers.bans.permit') }}</p>
              <ul>
                @for (ban of bans; track ban) {
                  <li>{{ i18n.t(ban) }}</li>
                }
              </ul>
              <p class="muted">{{ i18n.t('vehiclePapers.bans.source') }}</p>
            </details>
          }
          <p class="small" data-regional-pages>
            {{ i18n.t('vehiclePapers.regionalPages') }}
            @for (page of regionalPages[kind()]; track page.region; let last = $last) {
              <a [href]="page.url" rel="noopener noreferrer" target="_blank">{{
                i18n.t(regionKey(page.region))
              }}</a>{{ last ? '' : ' · ' }}
            }
          </p>
          <div class="row-actions">
            <button
              type="submit"
              class="btn btn-secondary"
              [disabled]="busy() || validUntil() === ''"
              [attr.aria-label]="
                i18n.t(editing() === null ? 'vehiclePapers.addFor' : 'vehiclePapers.saveFor', {
                  vehicle: vehicle().label,
                })
              "
            >
              {{ i18n.t(editing() === null ? 'vehiclePapers.add' : 'vehiclePapers.save') }}
            </button>
            @if (editing() !== null) {
              <button type="button" class="btn btn-secondary" (click)="reset()">
                {{ i18n.t('common.cancel') }}
              </button>
            }
          </div>
        </form>
      }
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">
          {{ message.text }}
        </p>
      }
    </details>
  `,
})
export class VehiclePapers {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly today = localToday(inject(CompanyProfile).timeZone());
  readonly vehicle = input.required<VehicleView>();
  /** This vehicle's papers, by last day. */
  readonly papers = input.required<readonly VehiclePaper[]>();
  readonly reminderDays = input.required<number>();
  /** The files of every vehicle's papers. */
  readonly files = input.required<PaperFiles>();
  readonly saved = output();
  protected readonly kinds = VEHICLE_PAPER_KINDS;
  protected readonly categories = TRANSPORT_CATEGORIES;
  protected readonly bans = TRANSPORT_BANS;
  protected readonly regionalPages = REGIONAL_PAGES;
  protected readonly regionKey = (region: 'flanders' | 'brussels' | 'wallonia'): MessageKey =>
    `region.${region}`;
  protected readonly kind = signal<VehiclePaperKind>('inspection-certificate');
  protected readonly validUntil = signal('');
  protected readonly reference = signal('');
  protected readonly category = signal('');
  /** The paper being changed; null while recording a new one. */
  protected readonly editing = signal<VehiclePaper | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  /** The latest certificate's last day, or that none is recorded. */
  protected readonly summary = computed(() => {
    const certificates = this.papers().filter((p) => p.kind === 'inspection-certificate');
    if (certificates.length === 0) return this.i18n.t('vehiclePapers.noCertificate');
    const latest = certificates.reduce((a, b) => (b.validUntil > a.validUntil ? b : a));
    return this.i18n.t(
      latest.validUntil < this.today
        ? 'vehiclePapers.certificateEnded'
        : 'vehiclePapers.certificateUntil',
      { date: this.i18n.formatLocalDate(latest.validUntil) },
    );
  });

  protected name(paper: VehiclePaper): string {
    return paperName(this.i18n, paper);
  }

  /** The paper, its vehicle and last day, so that two papers' files are told apart. */
  protected fileName(paper: VehiclePaper): string {
    return this.i18n.t('vehiclePapers.fileOf', {
      name: this.name(paper),
      vehicle: this.vehicle().label,
      date: this.i18n.formatLocalDate(paper.validUntil),
    });
  }

  protected filesOf(paper: VehiclePaper): readonly RecordFile[] {
    return this.files().files.filter((file) => file.paperId === paper.id);
  }

  protected kindKey(kind: VehiclePaperKind): MessageKey {
    return `vehiclePapers.kind.${kind}`;
  }

  protected status(paper: VehiclePaper): string {
    return STATUS[paperState(paper, this.today, this.reminderDays())];
  }

  protected stateKey(paper: VehiclePaper): MessageKey {
    return `vehiclePapers.state.${paperState(paper, this.today, this.reminderDays())}`;
  }

  protected pickKind(value: string): void {
    this.kind.set(value === 'exceptional-transport' ? value : 'inspection-certificate');
    if (value !== 'exceptional-transport') this.category.set('');
  }

  protected edit(paper: VehiclePaper): void {
    this.message.set(null);
    this.editing.set(paper);
    this.kind.set(paper.kind);
    this.validUntil.set(paper.validUntil);
    this.reference.set(paper.reference ?? '');
    this.category.set(paper.category === null ? '' : String(paper.category));
  }

  protected reset(): void {
    this.editing.set(null);
    this.kind.set('inspection-certificate');
    this.validUntil.set('');
    this.reference.set('');
    this.category.set('');
  }

  protected async save(): Promise<void> {
    const reference = this.reference().trim();
    const category =
      this.kind() === 'exceptional-transport' && this.category() !== ''
        ? (Number(this.category()) as TransportCategory)
        : null;
    const fields = { reference: reference === '' ? null : reference, category };
    const editing = this.editing();
    await this.run(async () => {
      if (editing === null)
        await this.api.send('POST', '/vehicle-papers', {
          id: crypto.randomUUID(),
          vehicleId: this.vehicle().id,
          kind: this.kind(),
          validUntil: this.validUntil(),
          ...fields,
        });
      else
        await this.api.send('PATCH', `/vehicle-papers/${editing.id}`, {
          validUntil: this.validUntil(),
          ...fields,
          version: editing.version,
        });
      this.reset();
      this.message.set({ text: this.i18n.t('vehiclePapers.saved'), error: false });
    });
  }

  protected async remove(paper: VehiclePaper): Promise<void> {
    if (!window.confirm(this.i18n.t('vehiclePapers.confirmRemove', { name: this.name(paper) })))
      return;
    await this.run(async () => {
      await this.api.send('DELETE', `/vehicle-papers/${paper.id}`, { version: paper.version });
      if (this.editing()?.id === paper.id) this.reset();
      this.message.set({ text: this.i18n.t('vehiclePapers.removed'), error: false });
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.message.set(null);
    try {
      await action();
      this.saved.emit();
    } catch (error: unknown) {
      const refusal = error instanceof ApiError ? REFUSALS[error.reason ?? ''] : undefined;
      this.message.set({
        text: this.i18n.t(
          refusal ?? (error instanceof ApiError ? error.messageKey() : 'error.generic'),
        ),
        error: true,
      });
    } finally {
      this.busy.set(false);
    }
  }
}
