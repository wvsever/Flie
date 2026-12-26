import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { CompanyProfile } from '../company/company.service';
import { I18n } from '../i18n/i18n.service';
import { localToday } from '../shared/today';
import type { VehicleLetter } from './vehicle-letter-rules';

const DOTS = '…………………………';

/**
 * Two papers about letters on vehicle fines (BC60, ADR 0128), printed through the browser's own
 * dialog: the draft answer that names the person the office confirmed, or the list of who has
 * access to the letters. The office checks, signs and sends; nothing on them is stored.
 */
@Component({
  selector: 'flie-vehicle-letter-print',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The print rules hide the rest of the page, so they cannot be scoped to this component.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .letter-doc {
      margin-top: 1rem;
      padding: 1rem;
      border: 1px solid var(--border);
    }
    .letter-doc .letter-sign {
      margin-bottom: 3rem;
    }
    @media print {
      body.printing-letter * {
        visibility: hidden;
      }
      /* What only hides keeps its space, and prints as blank pages. */
      body.printing-letter:has(.letter-doc) :not(:has(.letter-doc), .letter-doc, .letter-doc *) {
        display: none;
      }
      body.printing-letter .letter-doc,
      body.printing-letter .letter-doc * {
        visibility: visible;
      }
      body.printing-letter .letter-doc {
        position: absolute;
        inset: 0 0 auto 0;
        border: 0;
        color: #000;
        background: #fff;
      }
    }
  `,
  template: `
    @if (letter(); as letter) {
      <div class="field">
        <label class="field-label" for="letter-as">{{ i18n.t('vehicleLetters.draftAs') }}</label>
        <select id="letter-as" (change)="responsible.set($any($event.target).value === 'yes')">
          <option value="no" [selected]="!responsible()">
            {{ i18n.t('vehicleLetters.draftDriver') }}
          </option>
          <option value="yes" [selected]="responsible()">
            {{ i18n.t('vehicleLetters.draftResponsible') }}
          </option>
        </select>
      </div>
      <button type="button" class="btn btn-secondary" (click)="print()">
        {{ i18n.t('vehicleLetters.print') }}
      </button>
      <article class="letter-doc" [attr.aria-label]="i18n.t('vehicleLetters.draft')">
        <p>{{ company.name() }}</p>
        <p>{{ i18n.t('vehicleLetters.doc.to') }}</p>
        <p>
          {{ i18n.t('vehicleLetters.doc.reference', { reference: letter.reference ?? dots })
          }}<br />
          {{ i18n.t('vehicleLetters.doc.vehicle', { vehicle: vehicle() }) }}<br />
          {{ i18n.t('vehicleLetters.doc.when', { when: when() }) }}
        </p>
        <p>
          {{
            i18n.t(responsible() ? 'vehicleLetters.doc.responsible' : 'vehicleLetters.doc.driver')
          }}
        </p>
        <p>
          {{ i18n.t('vehicleLetters.doc.name', { name: name() ?? dots }) }}<br />
          {{ i18n.t('vehicleLetters.doc.identity') }}
        </p>
        <p class="letter-sign">{{ i18n.t('vehicleLetters.doc.sign') }}</p>
      </article>
    } @else {
      <button type="button" class="btn btn-secondary" (click)="print()">
        {{ i18n.t('vehicleLetters.print') }}
      </button>
      <article class="letter-doc" [attr.aria-label]="i18n.t('vehicleLetters.access')">
        <h3>{{ i18n.t('vehicleLetters.access') }}</h3>
        <p>
          {{ i18n.t('vehicleLetters.accessText', { company: company.name(), date: today() }) }}
        </p>
        @for (administrator of administrators(); track $index) {
          <p class="letter-sign">
            {{ i18n.t('vehicleLetters.accessSign', { name: administrator }) }}
          </p>
        }
      </article>
    }
  `,
})
export class VehicleLetterPrint {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  /** The letter to answer; null prints the list of who has access. */
  readonly letter = input<VehicleLetter | null>(null);
  readonly vehicle = input('');
  /** The person the office confirmed; dots to fill in when there is none. */
  readonly name = input<string | null>(null);
  readonly administrators = input<readonly string[]>([]);
  protected readonly dots = DOTS;
  protected readonly responsible = signal(false);
  protected readonly today = computed(() =>
    this.i18n.formatLocalDate(localToday(this.company.timeZone())),
  );
  protected readonly when = computed(() => {
    const letter = this.letter();
    return letter === null
      ? ''
      : [this.i18n.formatLocalDate(letter.factsOn), letter.factsAt ?? DOTS].join(' ');
  });

  protected print(): void {
    document.body.classList.add('printing-letter');
    window.print();
    document.body.classList.remove('printing-letter');
  }
}
