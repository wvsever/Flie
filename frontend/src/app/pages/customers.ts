import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { CustomerApi } from '../api/customers';
import type { Customer, CustomerProjectAccess, Project } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { EndDate } from '../shared/end-date';
import { localToday } from '../shared/today';

interface CreatedInvitation {
  readonly customerId: string;
  readonly name: string;
  readonly url: string;
}

/**
 * Administrators manage customers (ADR 0029): who they are, their invitation, and which projects
 * they may follow. Customers are not members and never appear among the people.
 */
@Component({
  selector: 'flie-customers',
  imports: [EndDate],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .customer-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .customer-head h3 {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .customer-email {
      margin: 0.25rem 0 0;
      overflow-wrap: anywhere;
    }

    .customer-facts {
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem 0.75rem;
      margin: 0.5rem 0 0;
      padding: 0;
      list-style: none;
      color: var(--muted);
      font-size: 0.875rem;
    }

    .customer-card h4 {
      margin: 1rem 0 0.25rem;
      font-size: 1rem;
    }

    .customer-card .form {
      margin-top: 0.75rem;
    }

    .customer-actions {
      margin-top: 0.75rem;
    }

    .erase-panel {
      flex-basis: 100%;
      margin-top: 0.5rem;
      padding-top: 0.5rem;
      border-top: 1px solid var(--border);
    }
  `,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('customers.title') }}</h1>
        <p class="muted">{{ i18n.t('customers.intro') }}</p>
      </header>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }
      @if (notice(); as notice) {
        <p class="notice" role="status">{{ notice }}</p>
      }

      <div class="col col-side col-sticky">
        <section class="card" aria-labelledby="customer-add-heading">
          <h2 id="customer-add-heading">{{ i18n.t('customers.add') }}</h2>
          <form class="form" (submit)="create($event)">
            <div class="field">
              <label class="field-label" for="customer-name">{{ i18n.t('customers.name') }}</label>
              <input
                id="customer-name"
                autocomplete="off"
                maxlength="120"
                required
                [value]="newName()"
                (input)="newName.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="customer-email">{{
                i18n.t('customers.email')
              }}</label>
              <input
                id="customer-email"
                type="email"
                autocomplete="off"
                maxlength="254"
                required
                aria-describedby="customer-email-hint"
                [value]="newEmail()"
                (input)="newEmail.set($any($event.target).value)"
              />
              <p id="customer-email-hint" class="muted small">
                {{ i18n.t('customers.emailHint') }}
              </p>
            </div>
            <button type="submit" class="btn btn-primary" [disabled]="busy() || !canCreate()">
              {{ i18n.t('customers.create') }}
            </button>
          </form>
        </section>
      </div>

      <div class="col col-main">
        <section aria-labelledby="customer-list-heading" class="stack">
          <h2 id="customer-list-heading">
            {{ i18n.t('customers.list') }}
            <span class="muted count">{{
              i18n.t('customers.count', { count: customers().length })
            }}</span>
          </h2>
          @if (loaded() && customers().length === 0) {
            <p class="muted">{{ i18n.t('customers.none') }}</p>
          }
          @for (customer of customers(); track customer.id) {
            <article
              class="card customer-card"
              [class.row-inactive]="customer.state === 'deactivated'"
              [attr.aria-labelledby]="'customer-' + customer.id"
            >
              <div class="customer-head">
                <h3 [id]="'customer-' + customer.id">{{ customer.displayName }}</h3>
                @if (customer.erased) {
                  <span class="badge" data-status="deactivated">{{
                    i18n.t('customers.erased')
                  }}</span>
                } @else {
                  <span class="badge" [attr.data-status]="customer.state">{{
                    i18n.memberStatus(customer.state)
                  }}</span>
                }
              </div>
              @if (!customer.erased) {
                <p class="customer-email muted">{{ customer.email }}</p>
              }
              <ul class="customer-facts">
                <li>
                  {{ i18n.t(customer.signedIn ? 'customers.signedIn' : 'customers.notSignedIn') }}
                </li>
                @if (customer.pendingInvitation; as invitation) {
                  <li>
                    {{
                      i18n.t('customers.invitationPending', {
                        date: i18n.formatDate(invitation.expiresAt, company.timeZone(), 'short'),
                      })
                    }}
                  </li>
                }
              </ul>

              @if (created(); as created) {
                @if (created.customerId === customer.id) {
                  <div class="link-box" role="status">
                    <p>{{ i18n.t('customers.inviteReady', { name: created.name }) }}</p>
                    <div class="form-row">
                      <input
                        class="grow mono"
                        readonly
                        [value]="created.url"
                        [attr.aria-label]="i18n.t('customers.inviteLink', { name: created.name })"
                        (focus)="$any($event.target).select()"
                      />
                      <button type="button" class="btn btn-secondary" (click)="copy(created.url)">
                        {{ copied() ? i18n.t('common.copied') : i18n.t('common.copy') }}
                      </button>
                    </div>
                  </div>
                }
              }

              @if (editing() === customer.id) {
                <form class="form" (submit)="saveEdit($event, customer)">
                  <div class="field">
                    <label class="field-label" [for]="'edit-name-' + customer.id">{{
                      i18n.t('customers.name')
                    }}</label>
                    <input
                      [id]="'edit-name-' + customer.id"
                      maxlength="120"
                      required
                      [value]="editName()"
                      (input)="editName.set($any($event.target).value)"
                    />
                  </div>
                  <div class="field">
                    <label class="field-label" [for]="'edit-email-' + customer.id">{{
                      i18n.t('customers.email')
                    }}</label>
                    <input
                      [id]="'edit-email-' + customer.id"
                      type="email"
                      maxlength="254"
                      required
                      [value]="editEmail()"
                      (input)="editEmail.set($any($event.target).value)"
                    />
                  </div>
                  <div class="form-row">
                    <button
                      type="submit"
                      class="btn btn-primary"
                      [disabled]="busy() || !validName(editName()) || !validEmail(editEmail())"
                    >
                      {{ i18n.t('common.save') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="editing.set(null)">
                      {{ i18n.t('common.cancel') }}
                    </button>
                  </div>
                </form>
              }

              <h4>{{ i18n.t('customers.projects') }}</h4>
              @if (customer.projects.length === 0) {
                <p class="muted">{{ i18n.t('customers.noProjects') }}</p>
              } @else {
                <ul class="rows">
                  @for (access of customer.projects; track access.accessId) {
                    <li class="row" [class.row-inactive]="isEnded(access)">
                      <div class="row-main">
                        <span class="row-title">{{ access.projectLabel }}</span>
                        <span class="row-meta">{{ period(access) }}</span>
                      </div>
                      @if (customer.state === 'active' && !isEnded(access)) {
                        <div class="row-actions">
                          <flie-end-date
                            [label]="
                              i18n.t('customers.endAccess', {
                                name: customer.displayName,
                                project: access.projectLabel,
                              })
                            "
                            [min]="access.startsOn"
                            [defaultDate]="today()"
                            [disabled]="busy()"
                            (endConfirmed)="endAccess(access, $event)"
                          />
                        </div>
                      }
                    </li>
                  }
                </ul>
              }

              @if (customer.state === 'deactivated' && !customer.erased) {
                <p class="muted small">{{ i18n.t('customers.reactivateHint') }}</p>
              }

              @if (!customer.erased && granting() === customer.id) {
                <form
                  class="form"
                  (submit)="grant($event, customer)"
                  [attr.aria-label]="i18n.t('customers.grantFor', { name: customer.displayName })"
                >
                  <div class="field">
                    <label class="field-label" [for]="'grant-project-' + customer.id">{{
                      i18n.t('customers.project')
                    }}</label>
                    <select
                      [id]="'grant-project-' + customer.id"
                      required
                      (change)="grantProject.set($any($event.target).value)"
                    >
                      <option value="" disabled [selected]="grantProject() === ''">—</option>
                      @for (project of activeProjects(); track project.id) {
                        <option [value]="project.id" [selected]="project.id === grantProject()">
                          {{ project.label }}
                        </option>
                      }
                    </select>
                  </div>
                  <div class="form-row">
                    <div class="field grow">
                      <label class="field-label" [for]="'grant-start-' + customer.id">{{
                        i18n.t('customers.startsOn')
                      }}</label>
                      <input
                        [id]="'grant-start-' + customer.id"
                        type="date"
                        required
                        [value]="grantStart()"
                        (input)="grantStart.set($any($event.target).value)"
                      />
                    </div>
                    <div class="field grow">
                      <label class="field-label" [for]="'grant-end-' + customer.id">{{
                        i18n.t('customers.endsOn')
                      }}</label>
                      <input
                        [id]="'grant-end-' + customer.id"
                        type="date"
                        [min]="grantStart()"
                        [value]="grantEnd()"
                        (input)="grantEnd.set($any($event.target).value)"
                      />
                    </div>
                  </div>
                  <div class="form-row">
                    <button
                      type="submit"
                      class="btn btn-primary"
                      [disabled]="busy() || grantProject() === '' || grantStart() === ''"
                    >
                      {{ i18n.t('customers.grantButton') }}
                    </button>
                    <button type="button" class="btn btn-secondary" (click)="granting.set(null)">
                      {{ i18n.t('common.cancel') }}
                    </button>
                  </div>
                </form>
              }

              <div class="row-actions customer-actions">
                @if (customer.state === 'active') {
                  @if (granting() !== customer.id) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="startGrant(customer)"
                    >
                      {{ i18n.t('customers.grant') }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    (click)="invite(customer)"
                  >
                    {{
                      i18n.t(
                        customer.pendingInvitation === null && !customer.signedIn
                          ? 'customers.invite'
                          : 'customers.inviteAgain'
                      )
                    }}
                  </button>
                  @if (customer.pendingInvitation; as invitation) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="revoke(customer, invitation.id)"
                    >
                      {{ i18n.t('customers.revoke') }}
                    </button>
                  }
                  @if (editing() !== customer.id) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      [attr.aria-label]="
                        i18n.t('customers.editFor', { name: customer.displayName })
                      "
                      (click)="startEdit(customer)"
                    >
                      {{ i18n.t('customers.edit') }}
                    </button>
                  }
                  <button
                    type="button"
                    class="btn btn-danger"
                    [disabled]="busy()"
                    (click)="deactivate(customer)"
                  >
                    {{ i18n.t('customers.deactivate') }}
                  </button>
                } @else if (!customer.erased) {
                  @if (granting() !== customer.id) {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [disabled]="busy()"
                      (click)="startGrant(customer)"
                    >
                      {{ i18n.t('customers.grantAgain') }}
                    </button>
                  }
                }
                <a
                  class="btn btn-secondary"
                  [href]="'/api/v1/customers/' + customer.id + '/export'"
                  download
                  [attr.aria-label]="
                    i18n.t('customers.exportDataFor', { name: customer.displayName })
                  "
                >
                  {{ i18n.t('customers.exportData') }}
                </a>
                @if (customer.state === 'deactivated' && !customer.erased) {
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [attr.aria-expanded]="erasing() === customer.id"
                    [attr.aria-controls]="'erase-' + customer.id"
                    [attr.aria-label]="i18n.t('customers.eraseFor', { name: customer.displayName })"
                    (click)="toggleErase(customer)"
                  >
                    {{ i18n.t('customers.erase') }}
                  </button>
                  @if (erasing() === customer.id) {
                    <form
                      class="erase-panel form"
                      [id]="'erase-' + customer.id"
                      [attr.aria-label]="
                        i18n.t('customers.eraseFor', { name: customer.displayName })
                      "
                      (keydown.escape)="toggleErase(customer)"
                      (submit)="$event.preventDefault(); erase(customer)"
                    >
                      <p class="small">{{ i18n.t('customers.eraseExplain') }}</p>
                      <div class="field">
                        <label class="field-label" [for]="'erase-name-' + customer.id">{{
                          i18n.t('customers.eraseConfirmLabel', { name: customer.displayName })
                        }}</label>
                        <input
                          [id]="'erase-name-' + customer.id"
                          autocomplete="off"
                          required
                          [value]="eraseTyped()"
                          (input)="eraseTyped.set($any($event.target).value)"
                        />
                      </div>
                      @if (eraseError(); as eraseError) {
                        <p class="notice notice-error" role="alert">{{ eraseError }}</p>
                      }
                      <div class="row-actions">
                        <button
                          type="submit"
                          class="btn btn-danger"
                          [disabled]="busy() || eraseTyped().trim() === ''"
                        >
                          {{ i18n.t('customers.eraseConfirm') }}
                        </button>
                        <button
                          type="button"
                          class="btn btn-secondary"
                          (click)="toggleErase(customer)"
                        >
                          {{ i18n.t('common.cancel') }}
                        </button>
                      </div>
                    </form>
                  }
                }
              </div>
            </article>
          }
        </section>
      </div>
    </div>
  `,
})
export class Customers implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly customerApi = inject(CustomerApi);

  protected readonly customers = signal<Customer[]>([]);
  protected readonly projects = signal<Project[]>([]);
  protected readonly activeProjects = computed(() =>
    this.projects().filter((project) => project.state === 'active'),
  );
  protected readonly loaded = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly today = computed(() => localToday(this.company.timeZone()));

  protected readonly newName = signal('');
  protected readonly newEmail = signal('');
  /** Kept until the customer is created, so a retry after a lost answer is the same request. */
  private newId = crypto.randomUUID();
  protected readonly canCreate = computed(
    () => this.validName(this.newName()) && this.validEmail(this.newEmail()),
  );

  protected readonly editing = signal<string | null>(null);
  protected readonly editName = signal('');
  protected readonly editEmail = signal('');

  protected readonly granting = signal<string | null>(null);
  protected readonly grantProject = signal('');
  protected readonly grantStart = signal('');
  protected readonly grantEnd = signal('');
  private grantId = crypto.randomUUID();

  protected readonly created = signal<CreatedInvitation | null>(null);
  protected readonly copied = signal(false);

  protected readonly notice = signal<string | null>(null);
  protected readonly erasing = signal<string | null>(null);
  protected readonly eraseTyped = signal('');
  protected readonly eraseError = signal<string | null>(null);

  ngOnInit(): void {
    void this.run(() => this.load());
  }

  private async load(): Promise<void> {
    const [customers, projects] = await Promise.all([
      this.customerApi.listCustomers(),
      this.api.get<{ projects: Project[] }>('/projects'),
    ]);
    this.customers.set(customers);
    this.projects.set(projects.projects);
    this.loaded.set(true);
  }

  protected validName(name: string): boolean {
    const trimmed = name.trim();
    return trimmed.length >= 1 && trimmed.length <= 120;
  }

  protected validEmail(email: string): boolean {
    const trimmed = email.trim();
    return trimmed.length >= 3 && trimmed.length <= 254 && trimmed.includes('@');
  }

  protected isEnded(access: CustomerProjectAccess): boolean {
    return access.endsOn !== null && access.endsOn < this.today();
  }

  protected period(access: CustomerProjectAccess): string {
    const from = this.i18n.formatLocalDate(access.startsOn);
    return access.endsOn === null
      ? this.i18n.t('common.from', { date: from })
      : this.i18n.t('common.fromTo', { from, to: this.i18n.formatLocalDate(access.endsOn) });
  }

  protected async create(event: Event): Promise<void> {
    event.preventDefault();
    if (!this.canCreate()) return;
    await this.run(async () => {
      await this.customerApi.createCustomer({
        id: this.newId,
        displayName: this.newName().trim(),
        email: this.newEmail().trim(),
      });
      this.newId = crypto.randomUUID();
      this.newName.set('');
      this.newEmail.set('');
      await this.load();
    });
  }

  protected startEdit(customer: Customer): void {
    this.editName.set(customer.displayName);
    this.editEmail.set(customer.email);
    this.editing.set(customer.id);
  }

  protected async saveEdit(event: Event, customer: Customer): Promise<void> {
    event.preventDefault();
    const displayName = this.editName().trim();
    const email = this.editEmail().trim();
    await this.run(async () => {
      await this.customerApi.updateCustomer(customer.id, {
        expectedVersion: customer.version,
        ...(displayName === customer.displayName ? {} : { displayName }),
        ...(email === customer.email ? {} : { email }),
      });
      this.editing.set(null);
      await this.load();
    });
  }

  protected async deactivate(customer: Customer): Promise<void> {
    if (!window.confirm(this.i18n.t('customers.confirmDeactivate', { name: customer.displayName })))
      return;
    await this.run(async () => {
      await this.customerApi.deactivateCustomer(customer.id, customer.version);
      if (this.created()?.customerId === customer.id) this.created.set(null);
      await this.load();
    });
  }

  protected async invite(customer: Customer): Promise<void> {
    await this.run(async () => {
      const invitation = await this.customerApi.createInvitation(customer.id);
      // The token travels in the fragment, which browsers never send to a server.
      const url = `${window.location.origin}/customer-invite#token=${encodeURIComponent(invitation.token)}`;
      this.created.set({ customerId: customer.id, name: customer.displayName, url });
      this.copied.set(false);
      await this.load();
    });
  }

  protected async revoke(customer: Customer, invitationId: string): Promise<void> {
    await this.run(async () => {
      await this.customerApi.revokeInvitation(invitationId);
      if (this.created()?.customerId === customer.id) this.created.set(null);
      await this.load();
    });
  }

  protected async copy(url: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      this.copied.set(true);
    } catch {
      // Clipboard can be blocked; the read-only field remains selectable.
    }
  }

  protected startGrant(customer: Customer): void {
    this.grantProject.set('');
    this.grantStart.set(this.today());
    this.grantEnd.set('');
    this.grantId = crypto.randomUUID();
    this.granting.set(customer.id);
  }

  protected async grant(event: Event, customer: Customer): Promise<void> {
    event.preventDefault();
    await this.run(async () => {
      await this.customerApi.grantProject(customer.id, {
        id: this.grantId,
        projectId: this.grantProject(),
        startsOn: this.grantStart(),
        endsOn: this.grantEnd() === '' ? null : this.grantEnd(),
      });
      this.grantId = crypto.randomUUID();
      this.granting.set(null);
      await this.load();
    });
  }

  protected async endAccess(access: CustomerProjectAccess, endsOn: string): Promise<void> {
    await this.run(async () => {
      await this.customerApi.setAccessEnd(access.accessId, {
        expectedVersion: access.version,
        endsOn,
      });
      await this.load();
    });
  }

  protected toggleErase(customer: Customer): void {
    this.erasing.update((open) => (open === customer.id ? null : customer.id));
    this.eraseTyped.set('');
    this.eraseError.set(null);
  }

  /** Erases a deactivated customer after the administrator typed the name (ADR 0029). */
  protected async erase(customer: Customer): Promise<void> {
    this.eraseError.set(null);
    this.notice.set(null);
    this.busy.set(true);
    try {
      const outcome = await this.customerApi.eraseCustomer(customer.id, this.eraseTyped());
      this.erasing.set(null);
      this.notice.set(this.i18n.t('customers.eraseDone', { label: outcome.customerLabel }));
      if (this.created()?.customerId === customer.id) this.created.set(null);
      await this.load();
    } catch (error: unknown) {
      if (error instanceof ApiError && error.field === 'confirmName')
        this.eraseError.set(this.i18n.t('customers.eraseMismatch'));
      else if (error instanceof ApiError && error.reason === 'erasure-blocked')
        this.eraseError.set(this.i18n.t('customers.eraseActive'));
      else
        this.eraseError.set(
          this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'),
        );
      if (error instanceof ApiError && error.status === 409)
        await this.load().catch(() => undefined);
    } finally {
      this.busy.set(false);
    }
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    this.notice.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(
        this.i18n.t(
          error instanceof ApiError
            ? error.status === 404
              ? 'customers.gone'
              : error.messageKey()
            : 'error.generic',
        ),
      );
      // Someone else changed it, or it is gone: show the latest state.
      if (error instanceof ApiError && (error.status === 409 || error.status === 404))
        await this.load().catch(() => undefined);
    } finally {
      this.busy.set(false);
    }
  }
}
