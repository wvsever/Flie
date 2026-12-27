import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  ViewEncapsulation,
  type OnInit,
} from '@angular/core';
import { Api } from '../api/api';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import {
  photoUrl,
  type AccessNotice,
  type ConditionPhoto,
  type ConditionRound,
  type SiteCondition,
} from '../shared/site-condition';
import { localToday } from '../shared/today';
import { LetterMail } from './letter-mail';
import { permitName } from './site-permits';
import type { SitePermit } from './site-permit-rules';

/** What to print: a round's report, an invitation, the note on privacy or an access notice. */
export type ConditionDocument =
  | { readonly kind: 'report'; readonly round: ConditionRound }
  | { readonly kind: 'invitation' }
  | { readonly kind: 'privacy' }
  | { readonly kind: 'access'; readonly notice: AccessNotice };

/**
 * The papers of BC54 (ADR 0127), printed through the browser's own dialog. The person signs and
 * sends them; an administrator can e-mail the invitation, and the access notice
 * to the client, where the company chose that (ADR 0190). That notice is in the client's name,
 * because the right is the neighbouring owner's (Civil Code, art. 3.67, § 2). Nothing typed here is kept.
 */
@Component({
  selector: 'flie-site-condition-print',
  imports: [LetterMail],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .condition-doc {
      margin-top: 1rem;
      padding: 1rem;
      border: 1px solid var(--border);
      overflow-wrap: anywhere;
    }
    .condition-doc .condition-photos {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
      gap: 0.75rem;
    }
    .condition-doc figure {
      margin: 0;
      break-inside: avoid;
    }
    .condition-doc img {
      width: 100%;
      height: auto;
      display: block;
    }
    .condition-doc .condition-sign {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      min-height: 6rem;
      margin-top: 1rem;
      break-inside: avoid;
    }
    @media print {
      body.printing-condition * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-condition:has(.condition-doc)
        :not(:has(.condition-doc), .condition-doc, .condition-doc *) {
        display: none;
      }
      body.printing-condition .condition-doc,
      body.printing-condition .condition-doc * {
        visibility: visible;
      }
      body.printing-condition .condition-doc {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    @if (doc().kind === 'invitation') {
      <div class="form-row">
        <div class="field">
          <label class="field-label" for="condition-visit">{{
            i18n.t('siteCondition.visitOn')
          }}</label>
          <input
            id="condition-visit"
            type="date"
            [value]="visitOn()"
            (input)="visitOn.set($any($event.target).value)"
          />
        </div>
        <div class="field">
          <label class="field-label" for="condition-visit-at">{{
            i18n.t('siteCondition.visitAt')
          }}</label>
          <input
            id="condition-visit-at"
            type="time"
            [value]="visitAt()"
            (input)="visitAt.set($any($event.target).value)"
          />
        </div>
      </div>
    }
    <p>
      <button type="button" class="btn btn-primary" [disabled]="loading() > 0" (click)="print()">
        {{ i18n.t('siteCondition.print') }}
      </button>
      @if (loading() > 0) {
        <span class="muted small" role="status">{{
          i18n.t('siteCondition.photosLoading', { count: loading() })
        }}</span>
      }
    </p>
    <article class="condition-doc" [attr.aria-label]="i18n.t(titles[doc().kind])">
      <h3>{{ i18n.t(titles[doc().kind]) }}</h3>
      @if (doc().kind !== 'access') {
        <p>
          <strong>{{ company.name() }}</strong><br />{{ site().siteLabel }}<br />{{
            site().address
          }}
        </p>
      }
      @if (report(); as round) {
        <p>
          {{ i18n.t(round.kind === 'before' ? 'siteCondition.before' : 'siteCondition.after') }}:
          {{ i18n.formatLocalDate(round.takenOn) }}<br />{{
            i18n.t('siteCondition.takenBy', { name: round.recordedByName })
          }}
          @for (permit of permits(); track permit.id) {
            <br />{{ permitLine(permit) }}
          }
        </p>
        @if (round.remarks) {
          <p>{{ round.remarks }}</p>
        }
        @for (place of round.places; track place.id) {
          <h4>{{ place.place }}</h4>
          @if (place.remark) {
            <p>{{ place.remark }}</p>
          }
          <div class="condition-photos">
            @for (photo of place.photos; track photo.id) {
              <figure>
                <img
                  [src]="url(place.id, photo.id)"
                  [alt]="i18n.t('siteCondition.photoAlt', { place: place.place })"
                  (load)="settled(photo.id)"
                  (error)="settled(photo.id)"
                />
                <figcaption class="small">{{ moment(photo) }}</figcaption>
              </figure>
            }
          </div>
        }
        <p class="small">{{ i18n.t('siteCondition.reportNote') }}</p>
        <div class="condition-sign">
          <p>{{ i18n.t('siteCondition.signCompany') }}</p>
          <p>{{ i18n.t('siteCondition.signOther') }}</p>
        </div>
      } @else if (notice(); as notice) {
        <p>
          {{ i18n.t('siteCondition.letter.from') }}<br />{{ i18n.t('siteCondition.letter.owner')
          }}<br />{{ i18n.t('siteCondition.letter.to', { address: notice.address }) }}
        </p>
        <p>
          {{
            i18n.t('siteCondition.letter.body', {
              address: site().address || site().siteLabel,
              from: i18n.formatLocalDate(notice.fromOn),
              to: i18n.formatLocalDate(notice.untilOn),
            })
          }}
        </p>
        <p>{{ i18n.t('siteCondition.letter.purpose', { purpose: notice.purpose }) }}</p>
        @if (notice.area) {
          <p>{{ i18n.t('siteCondition.letter.area', { area: notice.area }) }}</p>
        }
        @if (notice.protection) {
          <p>
            {{ i18n.t('siteCondition.letter.protection', { protection: notice.protection }) }}
          </p>
        }
        <p>{{ i18n.t('siteCondition.letter.law') }}</p>
        <p>{{ i18n.t('siteCondition.letter.contractor', { company: company.name() }) }}</p>
        <div class="condition-sign">
          <p>{{ i18n.t('siteCondition.letter.sign') }}</p>
          <p>{{ i18n.t('siteCondition.letter.answer') }}</p>
        </div>
      } @else if (doc().kind === 'invitation') {
        <p>{{ i18n.t('siteCondition.letter.to', { address: '……………………………' }) }}</p>
        <p>{{ inviteBody() }}</p>
        <p>{{ i18n.t('siteCondition.invite.present') }}</p>
        <p>{{ i18n.t('siteCondition.invite.contact') }}</p>
      } @else {
        <p>{{ i18n.t('siteCondition.privacy.what') }}</p>
        <p>{{ i18n.t('siteCondition.privacy.why') }}</p>
        <p>{{ i18n.t('siteCondition.privacy.who') }}</p>
        <p>{{ i18n.t('siteCondition.privacy.years', { years: site().years }) }}</p>
        <p>{{ i18n.t('siteCondition.privacy.rights') }}</p>
        <p>{{ i18n.t('siteCondition.invite.contact') }}</p>
      }
    </article>
    @if (doc().kind === 'invitation' && session.isAdmin()) {
      <flie-letter-mail
        kind="street-invitation"
        [subjectId]="siteId()"
        [title]="mailTitle()"
        [paragraphs]="mailText()"
        [writtenOn]="today()"
      />
    }
    @if (notice(); as notice) {
      @if (session.isAdmin()) {
        <flie-letter-mail
          kind="access-notice"
          label="siteCondition.mail.label"
          [subjectId]="notice.id"
          [title]="accessTitle()"
          [paragraphs]="accessText()"
          [writtenOn]="today()"
        />
      }
    }
  `,
})
export class SiteConditionPrint implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  protected readonly session = inject(Session);
  private readonly api = inject(Api);
  readonly siteId = input.required<string>();
  readonly site = input.required<SiteCondition>();
  readonly doc = input.required<ConditionDocument>();

  protected readonly titles = {
    report: 'siteCondition.report',
    invitation: 'siteCondition.invitation',
    privacy: 'siteCondition.privacyNote',
    access: 'siteCondition.accessNotice',
  } as const;
  protected readonly url = photoUrl;
  protected readonly visitOn = signal('');
  protected readonly visitAt = signal('');
  protected readonly today = computed(() => localToday(this.company.timeZone()));
  protected readonly mailTitle = computed(() =>
    `${this.i18n.t('siteCondition.invitation')}: ${this.site().siteLabel}`.slice(0, 200),
  );
  /** The invitation as text. What is dotted, the office fills in. */
  protected readonly mailText = computed((): string[] => [
    [this.company.name(), this.site().siteLabel, this.site().address]
      .filter((line) => line !== '')
      .join('\n'),
    this.inviteBody(),
    this.i18n.t('siteCondition.invite.present'),
    this.i18n.t('siteCondition.invite.contact'),
  ]);
  protected readonly accessTitle = computed(() =>
    this.i18n.t('siteCondition.mail.subject', { site: this.site().siteLabel }).slice(0, 200),
  );
  protected readonly inviteBody = computed(() =>
    this.i18n.t('siteCondition.invite.body', {
      date: this.visitOn() === '' ? '……………' : this.i18n.formatLocalDate(this.visitOn()),
      time: this.visitAt() === '' ? '……' : this.visitAt(),
    }),
  );
  protected readonly permits = signal<readonly SitePermit[]>([]);
  protected readonly report = computed(() => {
    const doc = this.doc();
    return doc.kind === 'report' ? doc.round : null;
  });
  protected readonly notice = computed(() => {
    const doc = this.doc();
    return doc.kind === 'access' ? doc.notice : null;
  });
  /**
   * The notice as text for the client, who completes, signs and sends it. Computed, because a new
   * list on every render would take back the question whether to send.
   */
  protected readonly accessText = computed((): string[] => {
    const notice = this.notice();
    if (notice === null) return [];
    const t = this.i18n.t.bind(this.i18n);
    return [
      t('siteCondition.mail.intro', { company: this.company.name() }),
      '---',
      t('siteCondition.mail.from'),
      t('siteCondition.letter.to', { address: notice.address }),
      t('siteCondition.letter.body', {
        address: this.site().address || this.site().siteLabel,
        from: this.i18n.formatLocalDate(notice.fromOn),
        to: this.i18n.formatLocalDate(notice.untilOn),
      }),
      t('siteCondition.letter.purpose', { purpose: notice.purpose }),
      ...(notice.area ? [t('siteCondition.letter.area', { area: notice.area })] : []),
      ...(notice.protection
        ? [t('siteCondition.letter.protection', { protection: notice.protection })]
        : []),
      t('siteCondition.letter.law'),
      t('siteCondition.letter.contractor', { company: this.company.name() }),
      t('siteCondition.mail.sign'),
    ];
  });
  /** Photos of the report not shown yet, so nothing is printed with an empty frame. */
  private readonly open = linkedSignal<ReadonlySet<string>>(
    () =>
      new Set(
        this.report()?.places.flatMap((place) => place.photos.map((photo) => photo.id)) ?? [],
      ),
  );
  protected readonly loading = computed(() => this.open().size);

  ngOnInit(): void {
    // The report names the site's permits; without an answer it prints without them.
    void this.api
      .get<{ permits: SitePermit[] }>(`/site-permits?worksiteId=${this.siteId()}`)
      .then((answer) => {
        this.permits.set(answer.permits.filter((permit) => permit.reference !== null));
      })
      .catch(() => undefined);
  }

  protected settled(id: string): void {
    this.open.update((open) => new Set([...open].filter((other) => other !== id)));
  }

  protected permitLine(permit: SitePermit): string {
    return `${permitName(this.i18n, permit)}: ${permit.reference ?? ''}`;
  }

  /** When the photo was taken by the phone's clock, or else when it arrived. */
  protected moment(photo: ConditionPhoto): string {
    const at = new Date(photo.takenAt ?? photo.receivedAt).toLocaleString(this.i18n.locale(), {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: this.company.timeZone(),
    });
    return this.i18n.t(
      photo.takenAt === null ? 'siteCondition.receivedAt' : 'siteCondition.takenAt',
      { at },
    );
  }

  protected print(): void {
    document.body.classList.add('printing-condition');
    window.print();
    document.body.classList.remove('printing-condition');
  }
}
