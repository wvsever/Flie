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
import type { MessageKey } from '../i18n/messages';
import { SHEET_LANGUAGES, type SheetLanguage } from './fire-permission-text';
import { INSTALLED_SHEET_TEXT } from './installed-sheet-text';
import {
  customerDuty,
  DEVICE_AMOUNTS,
  kilo,
  type InstalledDevice,
  type OrderDevicesPage,
} from './installer-notices-rules';

/**
 * The customer's paper (BC56, ADR 0122): the facts of each saved device and what the customer
 * still has to declare in this region. Flie declares nothing for anyone.
 */
@Component({
  selector: 'flie-installed-devices-sheet',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Unscoped so the print rule can hide the rest of the page; it loads with this page only.
  encapsulation: ViewEncapsulation.None,
  styles: `
    .installed-sheet {
      padding: 0.75rem;
      margin-top: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow-wrap: anywhere;
    }
    .installed-sheet h3 {
      font-size: 1rem;
      margin: 1rem 0 0.25rem;
    }
    .installed-sheet p {
      margin: 0.25rem 0;
    }
    .installed-sheet dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
      gap: 0.25rem 1rem;
      margin: 0.25rem 0;
    }
    .installed-sheet dl > div {
      break-inside: avoid;
    }
    .installed-sheet dt {
      font-size: 0.875rem;
    }
    .installed-sheet dd {
      margin: 0;
      min-height: 1.4rem;
      border-bottom: 1px solid currentColor;
    }
    @media print {
      body.printing-installed * {
        visibility: hidden;
      }
      /* What is neither around nor in the paper takes no room, so no empty page follows. */
      body.printing-installed :not(:has(.installed-sheet), .installed-sheet, .installed-sheet *) {
        display: none;
      }
      body.printing-installed .installed-sheet,
      body.printing-installed .installed-sheet * {
        visibility: visible;
      }
      body.printing-installed .installed-sheet {
        position: absolute;
        inset: 0 0 auto 0;
        margin: 0;
        padding: 0;
        border: 0;
        color: #000;
        background: #fff;
        font-size: 10.5pt;
        line-height: 1.35;
      }
    }
  `,
  template: `
    <div class="form-row">
      <div class="field">
        <label class="field-label" for="installed-language">{{
          i18n.t('fire.sheet.language')
        }}</label>
        <select id="installed-language" (change)="choose($any($event.target).value)">
          @for (each of languages; track each) {
            <option [value]="each" [selected]="each === language()">
              {{ i18n.t(languageKey(each)) }}
            </option>
          }
        </select>
      </div>
      <button type="button" class="btn btn-secondary" (click)="print()">
        {{ i18n.t('fire.sheet.print') }}
      </button>
    </div>
    <article class="installed-sheet" [lang]="language()" data-installed-sheet>
      <h2>{{ text().title }}</h2>
      <p>{{ text().intro }}</p>
      <p>{{ text().installer }}: {{ company.name() }}</p>
      <p>{{ text().place }}: {{ page().workOrder.address }}</p>
      @if (customer(); as name) {
        <p>{{ text().customer }}: {{ name }}</p>
      }
      @for (item of items(); track item.id) {
        <section>
          <h3>{{ item.title }}</h3>
          <dl>
            @for (fact of item.facts; track fact.label) {
              <div>
                <dt>{{ fact.label }}</dt>
                <dd>{{ fact.value }}</dd>
              </div>
            }
          </dl>
          <p>
            <strong>{{ text().todo }}:</strong> {{ item.duty }}
          </p>
        </section>
      }
      <p>{{ text().keep }}</p>
      <p class="small">{{ text().footer }}</p>
    </article>
  `,
})
export class InstalledDevicesSheet {
  protected readonly i18n = inject(I18n);
  protected readonly company = inject(CompanyProfile);
  readonly page = input.required<OrderDevicesPage>();
  protected readonly languages = SHEET_LANGUAGES;
  private readonly chosen = signal<SheetLanguage | null>(null);
  protected readonly language = computed(() => this.chosen() ?? this.i18n.language());
  protected readonly text = computed(() => INSTALLED_SHEET_TEXT[this.language()]);
  protected readonly customer = computed(() => {
    const names = this.page().devices.map((device) =>
      [device.customerFirstName, device.customerName].filter((part) => part !== null).join(' '),
    );
    return [...new Set(names.filter((name) => name !== ''))].join(', ');
  });
  protected readonly items = computed(() =>
    this.page().devices.map((device) => ({
      id: device.id,
      title: this.text().devices[device.device],
      facts: this.facts(device),
      duty: this.text().duties[customerDuty(device, this.page().workOrder)],
    })),
  );

  private facts(device: InstalledDevice): { label: string; value: string }[] {
    const text = this.text();
    const joined = (...parts: (string | null)[]): string =>
      parts.filter((part) => part !== null && part !== '').join(', ');
    const placed = { label: text.installedOn, value: this.day(device.installedOn) };
    const make = { label: text.makeModel, value: joined(device.make, device.model) };
    const serial = { label: text.serial, value: device.serial ?? '' };
    if (device.device === 'oil-boiler') return [placed, make, serial];
    return [
      { label: text.ean, value: device.ean ?? '' },
      placed,
      { label: text.inServiceOn, value: this.day(device.inServiceOn) },
      ...DEVICE_AMOUNTS[device.device].map((field) => ({
        label: text.amounts[field],
        value: kilo(device[field]),
      })),
      make,
      serial,
      {
        label: text.inspection,
        value: joined(this.day(device.inspectedOn), device.inspectionReport),
      },
      { label: text.inspector, value: device.inspectorVat ?? '' },
    ];
  }

  protected languageKey(language: SheetLanguage): MessageKey {
    return `fire.sheet.language.${language}`;
  }

  protected choose(value: string): void {
    this.chosen.set(SHEET_LANGUAGES.find((language) => language === value) ?? null);
  }

  /** The day in the sheet's language, not the screen's. */
  private day(date: string | null): string {
    return date === null
      ? ''
      : new Intl.DateTimeFormat(`${this.language()}-BE`, {
          dateStyle: 'long',
          timeZone: 'UTC',
        }).format(new Date(`${date}T00:00:00Z`));
  }

  /** Shows only the sheet while the browser's print dialog is open. */
  protected print(): void {
    document.body.classList.add('printing-installed');
    const done = (): void => {
      document.body.classList.remove('printing-installed');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }
}
