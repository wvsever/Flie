import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { MessageKey } from '../i18n/messages';
import { I18n } from '../i18n/i18n.service';
import { NEW_API, PeppolOtherApi, type OtherApi } from './peppol-other-api';

interface Field {
  readonly name: string;
  readonly secret: boolean;
}

interface KnownProvider {
  readonly id: string;
  readonly label: string;
  readonly docs: string;
  readonly fields: readonly Field[];
  readonly asks: boolean;
  readonly receives: boolean;
  readonly sameAddress: boolean;
  readonly note: string | null;
}

/** `GET /e-invoice-connection` (BC38, ADR 0205). */
export interface PeppolConnectionView {
  readonly known: readonly KnownProvider[];
  readonly connection: {
    readonly provider: string;
    readonly label: string;
    readonly test: boolean;
    readonly values: Readonly<Record<string, string>>;
    readonly address?: string;
    readonly api?: OtherApi;
    readonly secrets: readonly string[];
    readonly usable: boolean;
    readonly version: number;
  } | null;
  readonly canKeepKeys: boolean;
  readonly canMail: boolean;
  readonly demo: boolean;
}

const OTHERS = ['other', 'mail', 'hand'] as const;
type Texts = Readonly<Record<string, string>>;

/** Which Peppol provider the company uses: a sub-page of Settings, for administrators. */
@Component({
  selector: 'flie-peppol-provider',
  imports: [PeppolOtherApi, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <p class="small">
          <a routerLink="/settings">← {{ i18n.t('settings.title') }}</a>
        </p>
        <h1>{{ i18n.t('peppol.title') }}</h1>
        <p class="muted">{{ i18n.t('peppol.intro') }}</p>
        <p class="muted small">{{ i18n.t('peppol.untested') }}</p>
      </header>
      @if (view(); as view) {
        <section class="card" aria-labelledby="peppol-now">
          <h2 id="peppol-now">{{ i18n.t('peppol.now') }}</h2>
          @if (view.connection; as now) {
            <p data-peppol="now">
              <strong>{{ now.label }}</strong>.
              @if (now.provider !== 'hand') {
                {{ i18n.t(now.test ? 'peppol.testNow' : 'peppol.realNow') }}
              }
            </p>
            @if (!now.usable) {
              <p class="notice notice-error" role="alert">{{ i18n.t('peppol.unusable') }}</p>
            }
            <div class="actions">
              @if (now.usable && now.provider !== 'hand') {
                <button
                  type="button"
                  class="btn btn-secondary"
                  [disabled]="busy()"
                  (click)="check()"
                >
                  {{ i18n.t('peppol.check') }}
                </button>
              }
              <button
                type="button"
                class="btn btn-secondary"
                [disabled]="busy()"
                (click)="remove()"
              >
                {{ i18n.t('peppol.remove') }}
              </button>
            </div>
          } @else {
            <p data-peppol="now">{{ i18n.t('peppol.none') }}</p>
          }
        </section>
        @if (message(); as message) {
          <p
            class="notice"
            [class.notice-error]="message.error"
            [attr.role]="message.error ? 'alert' : 'status'"
          >
            {{ message.text }}
          </p>
        }
        @if (view.demo) {
          <p class="notice">{{ i18n.t('peppol.demo') }}</p>
        } @else {
          <form class="card form" (submit)="$event.preventDefault(); save()">
            <div class="field">
              <label class="field-label" for="peppol-provider">{{ i18n.t('peppol.choose') }}</label>
              <select id="peppol-provider" (change)="choose($any($event.target).value)">
                <option value="" [selected]="provider() === ''">
                  {{ i18n.t('peppol.chooseFirst') }}
                </option>
                <optgroup [label]="i18n.t('peppol.known')">
                  @for (known of view.known; track known.id) {
                    <option [value]="known.id" [selected]="known.id === provider()">
                      {{ known.label }}
                    </option>
                  }
                </optgroup>
                <optgroup [label]="i18n.t('peppol.others')">
                  @for (kind of others; track kind) {
                    <option [value]="kind" [selected]="kind === provider()">
                      {{ i18n.t(kindText('kind', kind)) }}
                    </option>
                  }
                </optgroup>
              </select>
            </div>
            @if (known(); as known) {
              <div>
                <p class="field-label">{{ i18n.t('peppol.can', { label: known.label }) }}</p>
                <ul data-peppol="can">
                  <li>{{ i18n.t('peppol.can.send') }}</li>
                  <li>{{ i18n.t(known.asks ? 'peppol.can.ask' : 'peppol.cannot.ask') }}</li>
                  <li>
                    {{ i18n.t(known.receives ? 'peppol.can.receive' : 'peppol.cannot.receive') }}
                  </li>
                </ul>
                @if (known.note !== null) {
                  <p class="notice">{{ i18n.t(kindText('note', known.note)) }}</p>
                }
                <p class="small">
                  <a [href]="known.docs" target="_blank" rel="noopener noreferrer">{{
                    i18n.t('peppol.docs', { label: known.label })
                  }}</a>
                </p>
              </div>
            } @else if (provider() !== '') {
              <p>{{ i18n.t(kindText('about', provider())) }}</p>
              <div class="field">
                <label class="field-label" for="peppol-label">{{ i18n.t('peppol.label') }}</label>
                <input
                  id="peppol-label"
                  maxlength="80"
                  [value]="label()"
                  (input)="label.set($any($event.target).value)"
                />
              </div>
            }
            @if (provider() === 'mail') {
              @if (!view.canMail) {
                <p class="notice notice-error">{{ i18n.t('peppol.noMail') }}</p>
              }
              <div class="field">
                <label class="field-label" for="peppol-address">{{
                  i18n.t('peppol.address')
                }}</label>
                <input
                  id="peppol-address"
                  type="email"
                  maxlength="200"
                  [value]="address()"
                  (input)="address.set($any($event.target).value)"
                />
              </div>
            }
            @if (connects()) {
              @if (!view.canKeepKeys) {
                <p class="notice notice-error">{{ i18n.t('peppol.noKey') }}</p>
              }
              <div class="field">
                <label class="field-label" for="peppol-environment">{{
                  i18n.t('peppol.environment')
                }}</label>
                <select
                  id="peppol-environment"
                  (change)="test.set($any($event.target).value === 'test')"
                >
                  <option value="test" [selected]="test()">
                    {{ i18n.t('peppol.environment.test') }}
                  </option>
                  <option value="real" [selected]="!test()">
                    {{ i18n.t('peppol.environment.real') }}
                  </option>
                </select>
                @if (known()?.sameAddress) {
                  <span class="muted small">{{ i18n.t('peppol.sameAddress') }}</span>
                }
              </div>
              @if (provider() === 'other') {
                <flie-peppol-other-api [api]="api()" (changed)="api.set($event)" />
              }
              @for (field of fields(); track field.name) {
                <div class="field">
                  <label class="field-label" [for]="'peppol-' + field.name">{{
                    i18n.t(kindText('field', field.name))
                  }}</label>
                  <input
                    [id]="'peppol-' + field.name"
                    [type]="field.secret ? 'password' : 'text'"
                    [autocomplete]="field.secret ? 'new-password' : 'off'"
                    spellcheck="false"
                    [attr.maxlength]="field.secret ? 4000 : 200"
                    [attr.aria-describedby]="kept(field) ? 'peppol-kept-' + field.name : null"
                    [value]="values()[field.name] ?? ''"
                    (input)="type(field.name, $any($event.target).value)"
                  />
                  @if (kept(field)) {
                    <span class="muted small" [id]="'peppol-kept-' + field.name">{{
                      i18n.t('peppol.stored')
                    }}</span>
                  }
                </div>
              }
              <p class="muted small">{{ i18n.t('peppol.secretHint') }}</p>
              @if (marks()) {
                <p class="muted small">{{ i18n.t('peppol.done') }}</p>
              }
            }
            <button type="submit" class="btn btn-primary" [disabled]="busy() || provider() === ''">
              {{ i18n.t(busy() ? 'common.saving' : 'common.save') }}
            </button>
          </form>
        }
      } @else if (message(); as message) {
        <p class="notice notice-error" role="alert">{{ message.text }}</p>
      } @else {
        <p>{{ i18n.t('common.loading') }}</p>
      }
    </div>
  `,
})
export default class PeppolProvider implements OnInit {
  protected readonly i18n = inject(I18n);
  private readonly backend = inject(Api);

  protected readonly others = OTHERS;
  protected readonly view = signal<PeppolConnectionView | null>(null);
  protected readonly provider = signal('');
  protected readonly label = signal('');
  protected readonly address = signal('');
  protected readonly test = signal(true);
  protected readonly api = signal<OtherApi>(NEW_API);
  /** What is typed in the fields, keys included; keys are forgotten once saved. */
  protected readonly values = signal<Texts>({});
  protected readonly busy = signal(false);
  protected readonly message = signal<{ text: string; error: boolean } | null>(null);

  protected readonly known = computed(
    () => this.view()?.known.find((each) => each.id === this.provider()) ?? null,
  );
  /** It has an interface, so an environment and keys. */
  protected readonly connects = computed(
    () => this.known() !== null || this.provider() === 'other',
  );
  protected readonly marks = computed(
    () => this.known()?.receives ?? (this.api()['donePath'] ?? '') !== '',
  );
  protected readonly fields = computed<readonly Field[]>(() => {
    const known = this.known();
    if (known !== null) return known.fields;
    const api = this.api();
    const named = api['auth'] === 'basic' || api['auth'] === 'oauth';
    const second = api['auth'] === 'headers' && (api['secondHeaderName'] ?? '') !== '';
    const account = Object.values(api).some((text) => text.includes('{account}'));
    return [
      ...(account ? [{ name: 'account', secret: false }] : []),
      ...(named ? [{ name: 'user', secret: false }] : []),
      { name: 'key', secret: true },
      ...(second ? [{ name: 'secondKey', secret: true }] : []),
    ];
  });

  ngOnInit(): void {
    void this.run(async () => {
      this.show(await this.backend.get<PeppolConnectionView>('/e-invoice-connection'));
      return undefined;
    });
  }

  protected kindText(sort: 'kind' | 'about' | 'note' | 'field', name: string): MessageKey {
    return `peppol.${sort}.${name}` as MessageKey;
  }

  /** A key that is stored for the provider and environment chosen in the form. */
  protected kept(field: Field): boolean {
    const now = this.view()?.connection;
    return (
      field.secret &&
      now?.provider === this.provider() &&
      now.test === this.test() &&
      now.api?.['baseUrl'] === (this.provider() === 'other' ? this.api()['baseUrl'] : undefined) &&
      now.secrets.includes(field.name)
    );
  }

  protected choose(provider: string): void {
    this.message.set(null);
    this.fill(this.view()?.connection ?? null, provider);
  }

  protected type(name: string, value: string): void {
    this.values.update((values) => ({ ...values, [name]: value }));
  }

  /** The form as stored for this provider, or empty. */
  private fill(now: PeppolConnectionView['connection'], provider: string): void {
    const same = now?.provider === provider ? now : null;
    this.provider.set(provider);
    this.label.set(same?.label ?? '');
    this.address.set(same?.address ?? '');
    this.test.set(same?.test ?? true);
    this.api.set(same?.api ?? NEW_API);
    this.values.set(same?.values ?? {});
  }

  private show(view: PeppolConnectionView): void {
    this.view.set(view);
    this.fill(view.connection, view.connection?.provider ?? '');
  }

  protected async save(): Promise<void> {
    const provider = this.provider();
    const pick = (secret: boolean): Texts =>
      Object.fromEntries(
        this.fields()
          .filter((field) => field.secret === secret)
          .map((field) => [field.name, this.values()[field.name] ?? '']),
      );
    await this.run(async () => {
      this.show(
        await this.backend.send<PeppolConnectionView>('PUT', '/e-invoice-connection', {
          provider,
          version: this.view()?.connection?.version ?? 0,
          ...(this.known() === null ? { label: this.label() } : {}),
          ...(provider === 'mail' ? { address: this.address() } : {}),
          ...(provider === 'other' ? { api: this.api() } : {}),
          ...(this.connects()
            ? { test: this.test(), values: pick(false), secrets: pick(true) }
            : {}),
        }),
      );
      return this.i18n.t('peppol.saved');
    });
  }

  protected async check(): Promise<void> {
    await this.run(async () => {
      const { outcome, waiting } = await this.backend.send<{ outcome: string; waiting?: number }>(
        'POST',
        '/e-invoice-connection/check',
        {},
      );
      const text = this.i18n.t(`peppol.check.${outcome}` as MessageKey, { count: waiting ?? 0 });
      if (outcome === 'reached' || outcome === 'cannot-check') return text;
      this.message.set({ text, error: true });
      return undefined;
    });
  }

  protected async remove(): Promise<void> {
    const now = this.view()?.connection;
    if (now === null || now === undefined) return;
    if (!window.confirm(this.i18n.t('peppol.removeConfirm', { label: now.label }))) return;
    await this.run(async () => {
      this.show(
        await this.backend.send<PeppolConnectionView>('DELETE', '/e-invoice-connection', {
          version: now.version,
        }),
      );
      return this.i18n.t('peppol.removed');
    });
  }

  private async run(action: () => Promise<string | undefined>): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.message.set(null);
    try {
      const done = await action();
      if (typeof done === 'string') this.message.set({ text: done, error: false });
    } catch (error: unknown) {
      this.message.set({ text: this.problem(error), error: true });
    }
    this.busy.set(false);
  }

  private problem(error: unknown): string {
    if (!(error instanceof ApiError)) return this.i18n.t('error.generic');
    if (error.reason === 'stale') return this.i18n.t('peppol.error.stale');
    if (error.reason === 'no-mail') return this.i18n.t('peppol.noMail');
    if (error.reason === 'personal-data-key-missing') return this.i18n.t('peppol.noKey');
    const { field } = error;
    if (field === null) return this.i18n.t(error.messageKey());
    const key = (
      field.startsWith('api.') || field === 'label' || field === 'address'
        ? `peppol.${field}`
        : `peppol.field.${field}`
    ) as MessageKey;
    return this.i18n.t(
      error.reason === 'required' ? 'peppol.error.required' : 'peppol.error.format',
      { field: this.i18n.t(key) },
    );
  }
}
