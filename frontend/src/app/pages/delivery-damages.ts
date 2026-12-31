import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { MessageKey } from '../i18n/messages';
import { lineText } from '../shared/purchases';
import { DeliveryDamagePhotos } from './delivery-damage-photos';
import { letterState, type DeliveryDamage } from './delivery-damage-rules';
import { LetterMail } from './letter-mail';
import { OfficePaper } from './office-paper';
import { RegisterForm, type FieldValues, type FormField } from './register-form';
import { RegisterPage } from './register-page';

/** Left open on paper, to write by hand. */
const BLANK = '…………………………';

/**
 * Goods that arrived damaged (BC116, ADR 0225), for administrators: who brought them, the last day
 * to write to a carrier, and the letter to print, copy or e-mail.
 * Nothing goes out by itself.
 */
@Component({
  selector: 'flie-delivery-damages',
  imports: [DeliveryDamagePhotos, LetterMail, OfficePaper, RegisterForm, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <header class="page-header">
        <h1>{{ i18n.t('damages.title') }}</h1>
        <p class="muted">{{ i18n.t('damages.hint') }}</p>
        <p>
          <a routerLink="/purchases">{{ i18n.t('purchases.title') }}</a>
        </p>
      </header>
      @if (message(); as message) {
        <p
          class="notice"
          [class.notice-error]="message.error"
          [attr.role]="message.error ? 'alert' : 'status'"
        >
          {{ message.text }}
        </p>
      }
      @if (enabled()) {
        <ul class="rows">
          @for (damage of records(); track damage.id) {
            <li class="card" data-damage>
              <h2>{{ name(damage) }}</h2>
              <p class="muted">{{ about(damage) }}</p>
              @if (damage.note) {
                <p>{{ damage.note }}</p>
              }
              <p class="notice" data-deadline>
                <strong>{{ deadline(damage) }}</strong>
                @if (damage.broughtBy === null) {
                  <br /><span class="small">{{ i18n.t('damages.whoFirst') }}</span>
                }
              </p>
              @if (editing()?.id === damage.id) {
                <flie-register-form
                  prefix="damage"
                  [fields]="fields()"
                  [value]="value()"
                  [busy]="busy()"
                  [cancellable]="true"
                  (saved)="save($event)"
                  (cancelled)="reset()"
                />
              } @else {
                <div class="row-actions">
                  <button
                    type="button"
                    class="btn btn-primary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.changeOne', { name: name(damage) })"
                    (click)="edit(damage)"
                  >
                    {{ i18n.t('office.change') }}
                  </button>
                  @if (damage.broughtBy !== 'supplier') {
                    <button
                      type="button"
                      class="btn btn-secondary"
                      [attr.aria-expanded]="letter() === damage.id"
                      (click)="letter.set(letter() === damage.id ? null : damage.id)"
                    >
                      {{ i18n.t('damages.letter') }}
                    </button>
                  }
                  @if (damage.hasImage) {
                    <a
                      class="btn btn-secondary"
                      target="_blank"
                      rel="noopener"
                      [href]="'/api/v1/purchase-deliveries/' + damage.id + '/damage-image'"
                      >{{ i18n.t('damages.photo') }}</a
                    >
                  }
                  <button
                    type="button"
                    class="btn btn-secondary"
                    [disabled]="busy()"
                    [attr.aria-label]="i18n.t('office.removeOne', { name: name(damage) })"
                    (click)="remove(damage, name(damage))"
                  >
                    {{ i18n.t('office.remove') }}
                  </button>
                </div>
              }
              <flie-delivery-damage-photos
                [delivery]="damage.id"
                [name]="name(damage)"
                [photos]="damage.photos"
                [camera]="false"
                (changed)="refresh()"
              />
              @if (letter() === damage.id) {
                <p class="notice small" role="note">{{ i18n.t('damages.letterHint') }}</p>
                <flie-office-paper
                  [label]="i18n.t('damages.letter')"
                  [paragraphs]="paragraphs(damage)"
                />
                @if (damage.broughtBy === null) {
                  <p class="muted small">{{ i18n.t('damages.mailFirst') }}</p>
                } @else {
                  <flie-letter-mail
                    kind="carrier-reservation"
                    whenOff="letterMail.off"
                    [subjectId]="damage.id"
                    [title]="subject(damage)"
                    [paragraphs]="mailParagraphs()"
                    [writtenOn]="today()"
                    (sent)="refresh()"
                  />
                }
              }
            </li>
          } @empty {
            <li class="muted">{{ i18n.t('damages.none') }}</li>
          }
        </ul>
        <p class="small muted">{{ i18n.t('damages.law') }}</p>
      }
    </div>
  `,
})
export default class DeliveryDamages extends RegisterPage<DeliveryDamage> {
  protected readonly path = '/delivery-damages';
  /** The delivery whose letter is open. */
  protected readonly letter = signal<string | null>(null);

  private options(prefix: string, values: readonly string[]): FormField['options'] {
    return values.map((value) => ({
      value,
      label: this.i18n.t(`${prefix}${value}` as MessageKey),
    }));
  }

  protected readonly fields = computed((): FormField[] => [
    {
      name: 'broughtBy',
      label: 'damages.broughtBy',
      hint: 'damages.broughtByHint',
      type: 'select',
      options: this.options('damages.by.', ['carrier', 'supplier']),
    },
    { name: 'carrierName', label: 'damages.carrier', type: 'text', max: 120 },
    {
      name: 'kind',
      label: 'damages.kind',
      type: 'select',
      required: true,
      options: this.options('damages.kind.', ['visible', 'hidden', 'delay']),
    },
    { name: 'foundOn', label: 'damages.foundOn', type: 'date', max: this.today(), required: true },
    {
      name: 'inspection',
      label: 'damages.inspection',
      hint: 'damages.inspectionHint',
      type: 'select',
      required: true,
      options: this.options('damages.inspection.', ['no', 'yes']),
    },
    {
      name: 'sentOn',
      label: 'damages.sentOn',
      hint: 'damages.sentOnHint',
      type: 'date',
      max: this.today(),
    },
    { name: 'note', label: 'damages.what', type: 'lines', max: 300 },
  ]);

  protected override values(damage: DeliveryDamage): FieldValues {
    return { ...super.values(damage), inspection: damage.inspectionOffered ? 'yes' : 'no' };
  }
  protected override save({ inspection, ...fields }: FieldValues): Promise<void> {
    const damage = this.editing();
    return this.run(async () => {
      if (damage === null) return null;
      await this.api.send('PUT', `${this.path}/${damage.id}`, {
        ...fields,
        inspectionOffered: inspection === 'yes',
        version: damage.version,
      });
      this.reset();
      return 'office.saved';
    });
  }

  protected name(damage: DeliveryDamage): string {
    return `${damage.supplierName}, ${this.date(damage.deliveredOn)}`;
  }
  protected about(damage: DeliveryDamage): string {
    return [
      damage.worksiteLabel,
      damage.reference,
      damage.noteNumber,
      this.i18n.t('damages.found', { date: this.date(damage.foundOn) }),
    ]
      .filter((part) => part !== null)
      .join(' · ');
  }
  protected deadline(damage: DeliveryDamage): string {
    const found = letterState(damage, this.today());
    return this.i18n.t(`damages.state.${found.state}`, {
      by: 'by' in found ? this.longDay(found.by) : '',
      sent: 'sentOn' in found ? this.date(found.sentOn) : '',
    });
  }
  private longDay(day: string): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${day}T00:00:00Z`));
  }

  protected refresh(): void {
    void this.run(() => Promise.resolve(null));
  }
  protected subject(damage: DeliveryDamage): string {
    return this.i18n.t('damages.doc.subject', {
      date: this.date(damage.deliveredOn),
      site: damage.worksiteLabel,
      supplier: damage.supplierName,
    });
  }
  /** The same letter without what only paper has: an enclosure, and a place to sign. */
  protected readonly mailParagraphs = computed((): readonly string[] => {
    // One list until the report changes: a new one would undo what the office typed.
    const damage = this.records().find((record) => record.id === this.letter());
    if (damage === undefined) return [];
    return [
      ...this.paragraphs({ ...damage, hasImage: false, photos: [] }).slice(0, -1),
      ...this.pictures(damage, 'damages.doc.photoLater', 'damages.doc.photosLater'),
      this.company.name(),
    ];
  });

  /** The line about the photos: the report's own and those added later. */
  private pictures(damage: DeliveryDamage, one: MessageKey, more: MessageKey): string[] {
    const n = damage.photos.length + (damage.hasImage ? 1 : 0);
    return n === 0 ? [] : [this.i18n.t(n === 1 ? one : more, { n })];
  }

  protected paragraphs(damage: DeliveryDamage): string[] {
    const t = this.i18n.t.bind(this.i18n);
    return [
      `${this.company.name()}\n${this.date(this.today())}`,
      t('damages.doc.to', { name: damage.carrierName ?? BLANK }),
      this.subject(damage),
      ...(damage.noteNumber === null ? [] : [t('damages.doc.note', { number: damage.noteNumber })]),
      ...(damage.reference === null
        ? []
        : [t('damages.doc.order', { reference: damage.reference })]),
      [
        t('damages.doc.items'),
        ...damage.items.map((line) => `- ${lineText(this.i18n, line)}`),
      ].join('\n'),
      t(`damages.doc.${damage.kind}`, {
        date: this.date(damage.foundOn),
        text: damage.note ?? BLANK,
      }),
      t('damages.doc.reserve'),
      ...(damage.kind === 'delay' ? [] : [t('damages.doc.inspect')]),
      ...this.pictures(damage, 'damages.doc.photo', 'damages.doc.photos'),
      `${t('damages.doc.sign')}\n${BLANK}`,
    ];
  }
}
