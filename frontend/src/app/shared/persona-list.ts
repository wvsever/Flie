import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { ROLES, type DevMember, type Role } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';

/** Initials for an avatar: the first letters of the first two words, ignoring "(demo)". */
export function initials(name: string): string {
  return name
    .replace(/\(.*?\)/gu, '')
    .trim()
    .split(/\s+/u)
    .filter((word) => word !== '')
    .slice(0, 2)
    .map((word) => word.charAt(0).toLocaleUpperCase())
    .join('');
}

/** How many of `members` a per-role limit leaves out. */
export function hiddenCount(
  members: readonly DevMember[],
  limit: Readonly<Record<Role, number>> | null,
): number {
  if (limit === null) return 0;
  return ROLES.reduce((hidden, role) => {
    const count = members.filter((member) => member.role === role).length;
    return hidden + Math.max(0, count - limit[role]);
  }, 0);
}

/**
 * Synthetic people grouped by role, workers first, each role saying once what it does. Used by
 * the one-click demo and local development sign-in, and by the authenticated demo's persona
 * picker. Choosing only asks the server; the server decides what the person may do.
 */
@Component({
  selector: 'flie-persona-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host {
      display: block;
    }

    .role-choice {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      min-height: 48px;
      padding: 0.25rem 0.625rem 0.25rem 0.375rem;
      font: inherit;
      text-align: left;
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      cursor: pointer;
    }

    .role-choice:hover:not(:disabled) {
      border-color: var(--accent);
      background: var(--accent-soft);
    }

    .role-choice[aria-current='true'] {
      border-color: var(--accent);
      border-width: 2px;
    }

    .role-choice:disabled {
      cursor: not-allowed;
    }

    .role-choice:disabled:not([aria-busy='true']) {
      opacity: 0.55;
    }

    .role-avatar {
      display: grid;
      flex: none;
      place-items: center;
      width: 2.25rem;
      height: 2.25rem;
      border-radius: 50%;
      font-weight: 700;
      font-size: 0.8125rem;
      background: var(--surface-2);
      color: var(--text);
    }

    .role-avatar[data-role='employee'] {
      background: var(--accent);
      color: var(--on-accent);
    }

    .role-avatar[data-role='supervisor'] {
      background: var(--accent-soft);
      color: var(--accent);
    }

    .role-name {
      flex: 1 1 auto;
      min-width: 0;
      font-weight: 600;
      overflow-wrap: anywhere;
    }

    .role-current {
      flex: none;
      color: var(--accent);
      font-size: 0.8125rem;
      font-weight: 600;
    }

    .role-group + .role-group {
      margin-top: 0.75rem;
    }

    .role-group-title {
      margin: 0 0 0.25rem;
      color: var(--muted);
      font-size: 0.8125rem;
      line-height: 1.35;
    }

    .role-group-title strong {
      color: var(--text);
    }

    .role-go {
      display: grid;
      flex: none;
      place-items: center;
      width: 1.5rem;
      color: var(--muted);
    }

    .spinner {
      width: 1.125rem;
      height: 1.125rem;
      border: 2px solid var(--border);
      border-top-color: var(--accent);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
  template: `
    @for (group of groups(); track group.role) {
      <div class="role-group">
        @if (roleTitles()) {
          <p
            class="role-group-title"
            role="heading"
            [attr.aria-level]="headingLevel()"
            [id]="idPrefix() + '-' + group.role"
          >
            <strong>{{ i18n.role(group.role) }}</strong> ·
            {{ i18n.t(roleHint(group.role)) }}
          </p>
        }
        <ul class="stack">
          @for (member of group.members; track member.id) {
            <li>
              <button
                type="button"
                class="role-choice"
                (click)="choose.emit(member)"
                [disabled]="busy()"
                [attr.aria-busy]="pendingId() === member.id"
                [attr.aria-current]="currentId() === member.id ? 'true' : null"
                [attr.aria-label]="
                  i18n.t('signIn.continueAs', { name: member.displayName }) +
                  ', ' +
                  i18n.role(member.role) +
                  (currentId() === member.id ? ', ' + i18n.t('persona.current') : '')
                "
              >
                <span class="role-avatar" [attr.data-role]="member.role" aria-hidden="true">{{
                  initialsOf(member.displayName)
                }}</span>
                <span class="role-name">{{ member.displayName }}</span>
                @if (currentId() === member.id) {
                  <span class="role-current" aria-hidden="true">{{
                    i18n.t('persona.current')
                  }}</span>
                }
                <span class="role-go" aria-hidden="true">
                  @if (pendingId() === member.id) {
                    <span class="spinner"></span>
                  } @else {
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path
                        d="M9 6l6 6-6 6"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  }
                </span>
              </button>
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class PersonaList {
  protected readonly i18n = inject(I18n);

  readonly members = input.required<readonly DevMember[]>();
  /** How many of each role to show; null shows everyone. */
  readonly limit = input<Readonly<Record<Role, number>> | null>(null);
  readonly busy = input(false);
  readonly pendingId = input<string | null>(null);
  readonly currentId = input<string | null>(null);
  readonly headingLevel = input(3);
  readonly idPrefix = input('role-hint');
  /** Off where the page already names the role, such as the persona picker's role tabs. */
  readonly roleTitles = input(true);
  readonly choose = output<DevMember>();

  /** People per role, in the order they were added. */
  readonly groups = computed(() => {
    const limit = this.limit();
    return ROLES.map((role) => {
      const members = this.members().filter((member) => member.role === role);
      return { role, members: limit === null ? members : members.slice(0, limit[role]) };
    }).filter((group) => group.members.length > 0);
  });

  protected initialsOf(name: string): string {
    return initials(name);
  }

  roleHint(role: Role): MessageKey {
    return `signIn.roleHint.${role}`;
  }
}
