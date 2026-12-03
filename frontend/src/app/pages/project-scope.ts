import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { ContractRole, Project } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { levelsKey, roleKey } from './compliance-summary';

const LEVELS: readonly number[] = [0, 1, 2];
const CONTRACT_ROLES: readonly ContractRole[] = ['main-contractor', 'subcontractor'];

/**
 * A euro amount as typed, in cents; null when empty; 'invalid' when it is not an amount of at
 * most two decimals. Accepts a decimal comma. The server checks it again.
 */
export function readEuro(text: string): number | null | 'invalid' {
  const trimmed = text.trim().replace(',', '.');
  if (trimmed === '') return null;
  if (!/^\d{1,11}(\.\d{1,2})?$/.test(trimmed)) return 'invalid';
  const [whole = '0', fraction = ''] = trimmed.split('.');
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return cents > 1_000_000_000_000 ? 'invalid' : cents;
}

/**
 * A project's contract value excluding VAT, its place in the subcontracting chain and whether
 * its works need a prior notice, for administrators on the Sites page (BC1, ADR 0025 second
 * amendment; ADR 0042). Each stays not recorded until set; the declaration-of-works rule that
 * reads them then stays unknown.
 */
@Component({
  selector: 'flie-project-scope',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    details {
      margin-top: 0.5rem;
    }
    summary {
      min-height: 1.5rem;
    }
  `,
  template: `
    <details [open]="open()" (toggle)="open.set($any($event.target).open)">
      <summary class="small">{{ i18n.t('projectScope.title') }}</summary>
      <p class="muted small">{{ i18n.t('projectScope.hint') }}</p>
      <form class="form" (submit)="$event.preventDefault(); save()">
        <div class="field">
          <label class="field-label" [for]="ids().value">{{ i18n.t('projectScope.value') }}</label>
          <input
            type="text"
            inputmode="decimal"
            autocomplete="off"
            data-scope="value"
            [id]="ids().value"
            [value]="value()"
            [attr.aria-invalid]="valueInvalid()"
            [attr.aria-describedby]="
              valueInvalid() ? ids().error + ' ' + ids().valueHint : ids().valueHint
            "
            (input)="value.set($any($event.target).value)"
          />
          <p class="muted small" [id]="ids().valueHint">{{ i18n.t('projectScope.valueHint') }}</p>
          @if (valueInvalid()) {
            <p class="notice notice-error" role="alert" [id]="ids().error">
              {{ i18n.t('projectScope.valueInvalid') }}
            </p>
          }
        </div>
        <div class="form-row">
          <div class="field">
            <label class="field-label" [for]="ids().role">{{ i18n.t('projectScope.role') }}</label>
            <select
              data-scope="role"
              [id]="ids().role"
              (change)="role.set($any($event.target).value)"
            >
              <option value="" [selected]="role() === ''">
                {{ i18n.t('projectScope.notRecorded') }}
              </option>
              @for (option of roles; track option) {
                <option [value]="option" [selected]="role() === option">
                  {{ i18n.t(roleKey(option)) }}
                </option>
              }
            </select>
          </div>
          <div class="field grow">
            <label class="field-label" [for]="ids().levels">{{
              i18n.t('projectScope.levels')
            }}</label>
            <select
              data-scope="levels"
              [id]="ids().levels"
              (change)="levels.set($any($event.target).value)"
            >
              <option value="" [selected]="levels() === ''">
                {{ i18n.t('projectScope.notRecorded') }}
              </option>
              @for (option of levelOptions; track option) {
                <option [value]="option" [selected]="levels() === '' + option">
                  {{ i18n.t(levelsKey(option)) }}
                </option>
              }
            </select>
          </div>
        </div>
        <div class="field">
          <label class="field-label" [for]="ids().priorNotice">{{
            i18n.t('projectScope.priorNotice')
          }}</label>
          <select
            data-scope="prior-notice"
            [id]="ids().priorNotice"
            [attr.aria-describedby]="ids().priorNoticeHint"
            (change)="priorNotice.set($any($event.target).value)"
          >
            <option value="" [selected]="priorNotice() === ''">
              {{ i18n.t('projectScope.notRecorded') }}
            </option>
            <option value="yes" [selected]="priorNotice() === 'yes'">
              {{ i18n.t('projectScope.yes') }}
            </option>
            <option value="no" [selected]="priorNotice() === 'no'">
              {{ i18n.t('projectScope.no') }}
            </option>
          </select>
          <p class="muted small" [id]="ids().priorNoticeHint">
            {{ i18n.t('projectScope.priorNoticeHint') }}
          </p>
        </div>
        <div class="row-actions">
          <button type="submit" class="btn btn-secondary" [disabled]="busy()">
            {{ i18n.t('projectScope.save') }}
          </button>
        </div>
      </form>
      @if (message(); as message) {
        <p class="notice" [class.notice-error]="message.error" role="status">{{ message.text }}</p>
      }
    </details>
  `,
})
export class ProjectScope {
  protected readonly i18n = inject(I18n);
  private readonly api = inject(Api);

  readonly project = input.required<Project>();
  readonly saved = output<Project>();

  protected readonly ids = computed(() => {
    const id = this.project().id;
    return {
      value: `scope-value-${id}`,
      error: `scope-value-error-${id}`,
      role: `scope-role-${id}`,
      levels: `scope-levels-${id}`,
      priorNotice: `scope-prior-notice-${id}`,
      valueHint: `scope-value-hint-${id}`,
      priorNoticeHint: `scope-prior-notice-hint-${id}`,
    };
  });
  protected readonly open = signal(false);
  protected readonly value = signal('');
  protected readonly role = signal<ContractRole | ''>('');
  protected readonly levels = signal('');
  protected readonly priorNotice = signal<'' | 'yes' | 'no'>('');
  protected readonly valueInvalid = signal(false);
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);
  protected readonly roles = CONTRACT_ROLES;
  protected readonly levelOptions = LEVELS;
  protected readonly roleKey = roleKey;
  protected readonly levelsKey = levelsKey;

  constructor() {
    effect(() => {
      const project = this.project();
      const cents = project.contractValueExclVatCents;
      this.value.set(cents === null ? '' : (cents / 100).toFixed(2));
      this.role.set(project.contractRole ?? '');
      this.levels.set(
        project.subcontractingLevels === null ? '' : String(project.subcontractingLevels),
      );
      this.priorNotice.set(project.priorNotice === null ? '' : project.priorNotice ? 'yes' : 'no');
    });
  }

  protected async save(): Promise<void> {
    const project = this.project();
    const cents = readEuro(this.value());
    this.valueInvalid.set(cents === 'invalid');
    this.message.set(null);
    if (cents === 'invalid') return;
    const role = this.role();
    const levels = this.levels();
    this.busy.set(true);
    try {
      const updated = await this.api.send<Project>('PATCH', `/projects/${project.id}`, {
        contractValueExclVatEur: cents === null ? null : cents / 100,
        contractRole: role === '' ? null : role,
        subcontractingLevels: levels === '' ? null : Number(levels),
        priorNotice: this.priorNotice() === '' ? null : this.priorNotice() === 'yes',
        version: project.version,
      });
      this.saved.emit(updated);
      this.message.set({ text: this.i18n.t('projectScope.saved'), error: false });
    } catch (error: unknown) {
      if (error instanceof ApiError && error.field === 'contractValueExclVatEur') {
        this.valueInvalid.set(true);
      } else {
        this.message.set({
          text: this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
          error: true,
        });
      }
    } finally {
      this.busy.set(false);
    }
  }
}
