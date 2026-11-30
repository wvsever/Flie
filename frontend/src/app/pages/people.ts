import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  type OnInit,
} from '@angular/core';
import { Api, ApiError } from '../api/api';
import { ROLES, type Invitation, type Member, type Role } from '../api/models';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';

@Component({
  selector: 'flie-people',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page page-split page-split-form">
      <header class="page-header">
        <h1>{{ i18n.t('people.title') }}</h1>
      </header>

      @if (error(); as error) {
        <p class="notice notice-error" role="alert">{{ error }}</p>
      }

      <div class="col col-side col-sticky">
        <section class="card" aria-labelledby="invite-heading">
          <h2 id="invite-heading">{{ i18n.t('people.invite') }}</h2>
          <form class="form-row" (submit)="invite($event)">
            <div class="field grow">
              <label class="field-label" for="invite-name">{{ i18n.t('people.inviteName') }}</label>
              <input
                id="invite-name"
                name="displayName"
                autocomplete="off"
                maxlength="120"
                required
                [value]="inviteName()"
                (input)="inviteName.set($any($event.target).value)"
              />
            </div>
            <div class="field">
              <label class="field-label" for="invite-role">{{ i18n.t('people.inviteRole') }}</label>
              <select
                id="invite-role"
                name="role"
                (change)="inviteRole.set($any($event.target).value)"
              >
                @for (role of roles; track role) {
                  <option [value]="role" [selected]="role === inviteRole()">
                    {{ i18n.role(role) }}
                  </option>
                }
              </select>
            </div>
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="busy() || inviteName().trim() === ''"
            >
              {{ i18n.t('people.inviteCreate') }}
            </button>
          </form>
          @if (createdLink(); as created) {
            <div class="link-box" role="status">
              <p>{{ i18n.t('people.inviteReady', { name: created.name }) }}</p>
              <div class="form-row">
                <input
                  class="grow mono"
                  readonly
                  [value]="created.url"
                  aria-label="Invitation link"
                  (focus)="$any($event.target).select()"
                />
                <button type="button" class="btn btn-secondary" (click)="copy(created.url)">
                  {{ copied() ? i18n.t('common.copied') : i18n.t('common.copy') }}
                </button>
              </div>
            </div>
          }
        </section>
      </div>

      <div class="col col-main">
        <section class="card" aria-labelledby="members-heading">
          <h2 id="members-heading">
            {{ i18n.t('people.members') }}
            <span class="muted count">{{
              i18n.t('people.memberCount', { count: members().length })
            }}</span>
          </h2>
          <ul class="rows">
            @for (member of members(); track member.id) {
              <li class="row" [class.row-inactive]="member.status === 'deactivated'">
                <div class="row-main">
                  <span class="row-title">
                    {{ member.displayName }}
                    @if (member.id === me()) {
                      <span class="muted">({{ i18n.t('people.you') }})</span>
                    }
                  </span>
                  <span class="row-meta">
                    <span class="badge" [attr.data-status]="member.status">{{
                      i18n.memberStatus(member.status)
                    }}</span>
                  </span>
                </div>
                <div class="row-actions">
                  @if (member.id === me()) {
                    <span class="badge">{{ i18n.role(member.role) }}</span>
                  } @else {
                    <select
                      [attr.aria-label]="i18n.t('people.roleFor', { name: member.displayName })"
                      [disabled]="busy() || member.status === 'deactivated'"
                      (change)="changeRole(member, $any($event.target).value)"
                    >
                      @for (role of roles; track role) {
                        <option [value]="role" [selected]="role === member.role">
                          {{ i18n.role(role) }}
                        </option>
                      }
                    </select>
                    @if (member.status === 'active') {
                      <button
                        type="button"
                        class="btn btn-danger"
                        [disabled]="busy()"
                        (click)="deactivate(member)"
                      >
                        {{ i18n.t('people.deactivate') }}
                      </button>
                    } @else {
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        (click)="reactivate(member)"
                      >
                        {{ i18n.t('people.reactivate') }}
                      </button>
                    }
                  }
                </div>
              </li>
            }
          </ul>
        </section>

        <section class="card" aria-labelledby="invitations-heading">
          <h2 id="invitations-heading">{{ i18n.t('people.invitations') }}</h2>
          @if (invitations().length === 0) {
            <p class="muted">{{ i18n.t('people.noInvitations') }}</p>
          } @else {
            <ul class="rows">
              @for (invitation of invitations(); track invitation.id) {
                <li class="row">
                  <div class="row-main">
                    <span class="row-title">{{ invitation.displayName }}</span>
                    <span class="row-meta">
                      {{ i18n.role(invitation.role) }} ·
                      <span class="badge" [attr.data-status]="invitation.status">{{
                        i18n.invitationStatus(invitation.status)
                      }}</span>
                      @if (invitation.status === 'pending') {
                        ·
                        {{
                          i18n.t('people.expires', {
                            date: i18n.formatDate(
                              invitation.expiresAt,
                              company.timeZone(),
                              'short'
                            ),
                          })
                        }}
                      }
                    </span>
                  </div>
                  @if (invitation.status === 'pending') {
                    <div class="row-actions">
                      <button
                        type="button"
                        class="btn btn-secondary"
                        [disabled]="busy()"
                        (click)="revoke(invitation)"
                      >
                        {{ i18n.t('people.revoke') }}
                      </button>
                    </div>
                  }
                </li>
              }
            </ul>
          }
        </section>
      </div>
    </div>
  `,
})
export class People implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  private readonly api = inject(Api);
  private readonly session = inject(Session);

  protected readonly roles = ROLES;
  protected readonly members = signal<Member[]>([]);
  protected readonly invitations = signal<Invitation[]>([]);
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly inviteName = signal('');
  protected readonly inviteRole = signal<Role>('employee');
  protected readonly createdLink = signal<{ name: string; url: string } | null>(null);
  protected readonly copied = signal(false);
  protected readonly me = computed(() => this.session.user()?.id ?? '');

  ngOnInit(): void {
    void this.initialise();
  }

  private async initialise(): Promise<void> {
    await this.run(() => this.load());
  }

  private async load(): Promise<void> {
    const [members, invitations] = await Promise.all([
      this.api.get<{ members: Member[] }>('/members'),
      this.api.get<{ invitations: Invitation[] }>('/invitations'),
    ]);
    this.members.set(members.members);
    this.invitations.set(invitations.invitations);
  }

  protected async invite(event: Event): Promise<void> {
    event.preventDefault();
    const name = this.inviteName().trim();
    await this.run(async () => {
      const created = await this.api.send<{ invitationUrl: string }>('POST', '/invitations', {
        displayName: name,
        role: this.inviteRole(),
      });
      this.createdLink.set({ name, url: created.invitationUrl });
      this.copied.set(false);
      this.inviteName.set('');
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

  protected async changeRole(member: Member, role: Role): Promise<void> {
    await this.run(async () => {
      await this.api.send('PUT', `/members/${member.id}/role`, { role, version: member.version });
      await this.load();
    });
  }

  protected async deactivate(member: Member): Promise<void> {
    if (!window.confirm(this.i18n.t('people.confirmDeactivate', { name: member.displayName })))
      return;
    await this.run(async () => {
      await this.api.send('POST', `/members/${member.id}/deactivate`, { version: member.version });
      await this.load();
    });
  }

  protected async reactivate(member: Member): Promise<void> {
    await this.run(async () => {
      await this.api.send('POST', `/members/${member.id}/reactivate`, { version: member.version });
      await this.load();
    });
  }

  protected async revoke(invitation: Invitation): Promise<void> {
    await this.run(async () => {
      await this.api.send('DELETE', `/invitations/${invitation.id}`);
      await this.load();
    });
  }

  private async run(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await action();
    } catch (error: unknown) {
      this.error.set(this.i18n.t(error instanceof ApiError ? error.messageKey() : 'error.generic'));
      if (error instanceof ApiError && error.status === 409) {
        // Show the latest state, and reset any select that still shows the rejected value.
        this.members.set([]);
        await this.load().catch(() => undefined);
      }
    } finally {
      this.busy.set(false);
    }
  }
}
