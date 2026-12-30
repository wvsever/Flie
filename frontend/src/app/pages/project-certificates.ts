import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { Project } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { afterPaint, holdFocus } from '../shared/focus';

/** Documents a project has at most once on the checklist, in the order the screen lists them. */
export const LISTED = [
  'electrical-inspection',
  'gas-installer',
  'gas-inspection',
  'energy-performance',
  'airtightness',
  'asbestos',
  'demolition',
] as const;
type ListedKind = (typeof LISTED)[number];
/** The regions whose papers the card explains, in the order the screen lists them. */
const REGIONS = ['flanders', 'wallonia', 'brussels'] as const;
type Region = (typeof REGIONS)[number];
/** What the card on the electrical check says, in reading order. */
const ELECTRICAL_PARTS = ['before', 'change', 'papers', 'faults', 'site', 'again'] as const;
export type CertificateKind = ListedKind | 'warranty' | 'other';

export interface ProjectCertificate {
  readonly id: string;
  readonly projectId: string;
  readonly kind: CertificateKind;
  readonly label: string | null;
  readonly state: 'present' | 'not-applicable';
  readonly reference: string | null;
  readonly issuer: string | null;
  readonly issuedOn: string | null;
  /** The last day of a warranty; null for every other kind (BC65). */
  readonly endsOn: string | null;
}

/** One line of the checklist; `stored` is null while nothing is recorded for a listed kind. */
interface Line {
  readonly key: string;
  readonly kind: CertificateKind;
  readonly stored: ProjectCertificate | null;
}

/**
 * A project's certificate checklist for administrators (BC40, ADR 0079): what others issued, by
 * reference, what does not apply, and what is not recorded. Flie issues no certificate, keeps no
 * copy and does not say which ones a project needs.
 */
@Component({
  selector: 'flie-project-certificates',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
      flex-basis: 100%;
    }
    /* Two summaries sit under each other here, so each is a full touch target. */
    summary {
      padding: 0.5rem 0;
    }
    ul {
      list-style: none;
      padding: 0;
      margin: 0.25rem 0;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    li > span {
      flex: 1 1 14rem;
    }
    form {
      display: grid;
      gap: 0.5rem;
      margin: 0.5rem 0;
    }
    label {
      display: grid;
      gap: 0.25rem;
    }
  `,
  template: `
    <details (toggle)="opened($event)">
      <summary class="small">{{ i18n.t('certificates.title') }}</summary>
      <p class="muted small">{{ i18n.t('certificates.intro') }}</p>
      @if (notice(); as notice) {
        <p
          class="notice small"
          tabindex="-1"
          [class.notice-error]="notice.error"
          [attr.role]="notice.error ? 'alert' : 'status'"
        >
          {{ notice.text }}
        </p>
      }
      @if (stored() !== null) {
        <p class="small" data-summary>{{ summary() }}</p>
        <ul>
          @for (line of lines(); track line.key) {
            <li class="small" [attr.data-kind]="line.kind">
              <span>
                <strong>{{ name(line) }}</strong><br />{{ describe(line) }}
              </span>
              @if (line.stored; as stored) {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('certificates.removeOne', { name: name(line) })"
                  (click)="remove(line, stored)"
                >
                  {{ i18n.t('certificates.remove') }}
                </button>
              } @else {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('certificates.recordOne', { name: name(line) })"
                  (click)="start(line.kind)"
                >
                  {{ i18n.t('certificates.record') }}
                </button>
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  [attr.aria-label]="i18n.t('certificates.notApplicableOne', { name: name(line) })"
                  (click)="notApplicable(line)"
                >
                  {{ i18n.t('certificates.notApplicable') }}
                </button>
              }
            </li>
          }
        </ul>
        @if (electrical()) {
          <div class="small" data-electrical>
            <strong>{{ i18n.t('certificates.electrical.title') }}</strong>
            <ul>
              @for (part of electricalParts; track part) {
                <li>{{ i18n.t(electricalKey(part)) }}</li>
              }
            </ul>
            <p class="muted">{{ i18n.t('certificates.electrical.note') }}</p>
          </div>
        }
        @if (gas(); as regions) {
          <div class="small" data-gas>
            <strong>{{ i18n.t('certificates.gas.title') }}</strong>
            @for (region of regions; track region) {
              <p>
                {{ i18n.t(gasKey(region)) }}
                <span class="muted">{{ i18n.t(gasSource(region)) }}</span>
              </p>
            }
            <p class="muted">{{ i18n.t('certificates.gas.note') }}</p>
          </div>
        }
        @if (energy(); as regions) {
          <div class="small" data-energy>
            <strong>{{ i18n.t('certificates.energy.title') }}</strong>
            @for (region of regions; track region) {
              <p>
                {{ i18n.t(energyKey(region)) }}
                <span class="muted">{{ i18n.t(energySource(region)) }}</span>
              </p>
            }
            @if (regions.includes('flanders')) {
              <p>
                <a [routerLink]="['/projects', project().id, 'energy-declaration']">{{
                  i18n.t('energyDeclaration.open')
                }}</a>
              </p>
            }
            <p class="muted">{{ i18n.t('certificates.energy.note') }}</p>
          </div>
        }
        @if (editing(); as kind) {
          <form (submit)="$event.preventDefault(); save(kind)">
            <strong class="small">{{ i18n.t(kindKey(kind)) }}</strong>
            @if (named(kind)) {
              <label>
                <span class="small">{{ i18n.t('certificates.label') }}</span>
                <input
                  name="label"
                  required
                  maxlength="60"
                  [value]="label()"
                  (input)="label.set(value($event))"
                />
              </label>
            }
            <label>
              <span class="small">{{ i18n.t('certificates.reference') }}</span>
              <input
                name="reference"
                maxlength="60"
                [value]="reference()"
                (input)="reference.set(value($event))"
              />
            </label>
            <label>
              <span class="small">{{ i18n.t('certificates.issuer') }}</span>
              <input
                name="issuer"
                maxlength="80"
                [value]="issuer()"
                (input)="issuer.set(value($event))"
              />
            </label>
            <label>
              <span class="small">{{ i18n.t('certificates.issuedOn') }}</span>
              <input
                type="date"
                name="issuedOn"
                [value]="issuedOn()"
                (input)="issuedOn.set(value($event))"
              />
            </label>
            @if (kind === 'warranty') {
              <label>
                <span class="small">{{ i18n.t('certificates.endsOn') }}</span>
                <input
                  type="date"
                  name="endsOn"
                  [min]="issuedOn()"
                  [value]="endsOn()"
                  (input)="endsOn.set(value($event))"
                />
              </label>
            }
            <p>
              <button type="submit" class="btn btn-primary" [disabled]="busy()">
                {{ i18n.t('certificates.save') }}
              </button>
              <button type="button" class="btn btn-secondary" (click)="editing.set(null)">
                {{ i18n.t('common.cancel') }}
              </button>
            </p>
          </form>
        } @else {
          <p>
            <button type="button" class="btn btn-secondary" (click)="start('warranty')">
              {{ i18n.t('certificates.addWarranty') }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="start('other')">
              {{ i18n.t('certificates.addOther') }}
            </button>
          </p>
        }
      }
    </details>
  `,
})
export class ProjectCertificates {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly project = input.required<Project>();
  /** Null until read. */
  protected readonly stored = signal<readonly ProjectCertificate[] | null>(null);
  private readonly gasRegions = signal<readonly Region[]>([]);
  private readonly energyRegions = signal<readonly Region[]>([]);
  /** The same for energy performance, unless the project has no such declaration. */
  protected readonly energy = computed(() => {
    const none = (this.stored() ?? []).some(
      (line) => line.kind === 'energy-performance' && line.state === 'not-applicable',
    );
    const shown = REGIONS.filter((region) => this.energyRegions().includes(region));
    return shown.length === 0 || none ? null : shown;
  });
  private readonly electricalCheck = signal(false);
  protected readonly electricalParts = ELECTRICAL_PARTS;
  /** Shown when the server says so, unless the project has no electrical inspection. */
  protected readonly electrical = computed(
    () =>
      this.electricalCheck() &&
      !(this.stored() ?? []).some(
        (line) => line.kind === 'electrical-inspection' && line.state === 'not-applicable',
      ),
  );
  /** The regions to explain, or null: the company left them off, or the project has no gas. */
  protected readonly gas = computed(() => {
    const none = (this.stored() ?? []).filter(
      (line) => line.kind.startsWith('gas-') && line.state === 'not-applicable',
    );
    const shown = REGIONS.filter((region) => this.gasRegions().includes(region));
    return shown.length === 0 || none.length === 2 ? null : shown;
  });
  protected readonly notice = signal<{ text: string; error: boolean } | null>(null);
  protected readonly busy = signal(false);
  protected readonly editing = signal<CertificateKind | null>(null);
  protected readonly label = signal('');
  protected readonly reference = signal('');
  protected readonly issuer = signal('');
  protected readonly issuedOn = signal('');
  protected readonly endsOn = signal('');
  private loaded = false;

  protected readonly lines = computed((): Line[] => {
    const stored = this.stored() ?? [];
    const listed = LISTED.map((kind) => ({
      key: kind,
      kind,
      stored: stored.find((line) => line.kind === kind) ?? null,
    }));
    const others = stored
      .filter((line) => this.named(line.kind))
      .map((line) => ({ key: line.id, kind: line.kind, stored: line }));
    return [...listed, ...others];
  });
  protected readonly summary = computed(() => {
    const lines = this.lines();
    return this.i18n.t('certificates.summary', {
      present: lines.filter((line) => line.stored?.state === 'present').length,
      none: lines.filter((line) => line.stored?.state === 'not-applicable').length,
      open: lines.filter((line) => line.stored === null).length,
    });
  });

  protected value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected named(kind: CertificateKind): boolean {
    return kind === 'warranty' || kind === 'other';
  }

  protected kindKey(kind: CertificateKind): MessageKey {
    return `certificates.kind.${kind}`;
  }

  protected electricalKey(part: (typeof ELECTRICAL_PARTS)[number]): MessageKey {
    return `certificates.electrical.${part}`;
  }

  protected energyKey(region: Region): MessageKey {
    return `certificates.energy.${region}`;
  }

  protected energySource(region: Region): MessageKey {
    return `certificates.energy.${region}.source`;
  }

  protected gasKey(region: Region): MessageKey {
    return `certificates.gas.${region}`;
  }

  protected gasSource(region: Region): MessageKey {
    return `certificates.gas.${region}.source`;
  }

  protected name(line: Pick<Line, 'kind' | 'stored'>): string {
    const kind = this.i18n.t(this.kindKey(line.kind));
    const label = line.stored?.label ?? null;
    return label === null ? kind : this.i18n.t('certificates.named', { kind, label });
  }

  protected describe(line: Line): string {
    const stored = line.stored;
    if (stored === null) return this.i18n.t('certificates.notRecorded');
    if (stored.state === 'not-applicable') return this.i18n.t('certificates.notApplicable');
    const details = [
      stored.reference,
      stored.issuer,
      stored.issuedOn === null ? null : this.i18n.formatLocalDate(stored.issuedOn),
      stored.endsOn === null
        ? null
        : this.i18n.t('acceptance.until', { date: this.i18n.formatLocalDate(stored.endsOn) }),
    ].filter((detail) => detail !== null);
    return [this.i18n.t('certificates.present'), ...details].join(' · ');
  }

  /** Read only when opened: most administrators look at a few projects. */
  protected opened(event: Event): void {
    if (!(event.target as HTMLDetailsElement).open || this.loaded) return;
    // Marked before the request, so a second toggle event does not read it twice.
    this.loaded = true;
    void this.load();
  }

  protected start(kind: CertificateKind): void {
    this.label.set('');
    this.reference.set('');
    this.issuer.set('');
    this.issuedOn.set('');
    this.endsOn.set('');
    this.editing.set(kind);
    // The form opens below the list, so the keyboard goes there too.
    afterPaint(() => this.find('form input')?.focus());
  }

  protected async save(kind: CertificateKind): Promise<void> {
    const text = (value: string): string | null => (value.trim() === '' ? null : value.trim());
    const label = this.named(kind) ? text(this.label()) : null;
    if (this.named(kind) && label === null) return;
    const saved = await this.add({
      kind,
      label,
      state: 'present',
      reference: text(this.reference()),
      issuer: text(this.issuer()),
      issuedOn: text(this.issuedOn()),
      endsOn: kind === 'warranty' ? text(this.endsOn()) : null,
    });
    if (saved) this.editing.set(null);
  }

  protected async notApplicable(line: Line): Promise<void> {
    await this.add({
      kind: line.kind,
      label: null,
      state: 'not-applicable',
      reference: null,
      issuer: null,
      issuedOn: null,
      endsOn: null,
    });
  }

  protected async remove(line: Line, stored: ProjectCertificate): Promise<void> {
    const name = this.name(line);
    await this.run(async () => {
      await this.api.send('DELETE', `/project-certificates/${stored.id}`);
      return this.i18n.t('certificates.removed', { name });
    });
  }

  private add(value: Omit<ProjectCertificate, 'id' | 'projectId'>): Promise<boolean> {
    return this.run(async () => {
      await this.api.send('POST', `/projects/${this.project().id}/certificates`, {
        id: crypto.randomUUID(),
        ...value,
      });
      const name = this.i18n.t(this.kindKey(value.kind));
      return this.i18n.t('certificates.saved', {
        name:
          value.label === null
            ? name
            : this.i18n.t('certificates.named', { kind: name, label: value.label }),
      });
    });
  }

  private async run(action: () => Promise<string>): Promise<boolean> {
    const restore = holdFocus(() => this.find('.notice'));
    this.busy.set(true);
    let done = false;
    try {
      this.notice.set({ text: await action(), error: false });
      done = true;
    } catch (error: unknown) {
      this.fail(error);
    }
    await this.load();
    this.busy.set(false);
    restore();
    return done;
  }

  private find(selector: string): HTMLElement | null {
    return this.host.nativeElement.querySelector<HTMLElement>(selector);
  }

  private async load(): Promise<void> {
    try {
      const answer = await this.api.get<{
        certificates: ProjectCertificate[];
        gasRegions?: readonly Region[];
        energyRegions?: readonly Region[];
        electricalCheck?: boolean;
      }>(`/projects/${this.project().id}/certificates`);
      this.gasRegions.set(answer.gasRegions ?? []);
      this.energyRegions.set(answer.energyRegions ?? []);
      this.electricalCheck.set(answer.electricalCheck === true);
      this.stored.set(answer.certificates);
    } catch (error: unknown) {
      this.loaded = false;
      this.fail(error);
    }
  }

  private fail(error: unknown): void {
    let key: MessageKey = 'error.generic';
    if (error instanceof ApiError)
      key = error.reason === 'kind-taken' ? 'certificates.taken' : error.messageKey();
    this.notice.set({ text: this.i18n.t(key), error: true });
  }
}
