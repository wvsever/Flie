import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import {
  PermitRemindersPage,
  type PermitReminder,
  type VehiclePaperReminder,
} from './permit-reminders';

// BC16, ADR 0052: permit expiry reminders by e-mail, a sub-page of Settings; synthetic data.
const HARBOUR = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';
const sent: PermitReminder = {
  id: '44444444-4444-4444-8444-444444444444',
  permitId: '55555555-5555-4555-8555-555555555555',
  worksiteId: HARBOUR,
  kind: 'container',
  validUntil: '2026-12-11',
  state: 'sent',
  failure: null,
  attempts: 1,
  updatedAt: '2026-12-04T03:17:00.000Z',
};
const VAN = '9d6e5b8f-2c7e-4f40-8b5d-6e7f8a9b0c12';
const paperSent: VehiclePaperReminder = {
  id: '77777777-7777-4777-8777-777777777777',
  paperId: '88888888-8888-4888-8888-888888888888',
  vehicleId: VAN,
  kind: 'inspection-certificate',
  validUntil: '2026-12-15',
  state: 'sent',
  failure: null,
  attempts: 1,
  updatedAt: '2026-12-04T03:17:00.000Z',
};
const failed: PermitReminder = {
  ...sent,
  id: '66666666-6666-4666-8666-666666666666',
  kind: 'parking-ban',
  state: 'failed',
  failure: 'rate-limited',
};

describe('PermitRemindersPage (BC16, ADR 0052)', () => {
  let fixture: ComponentFixture<PermitRemindersPage>;
  let http: HttpTestingController;

  async function open(
    mail: string,
    emailReminders: boolean,
    vehiclePaperEmailReminders = false,
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PermitRemindersPage);
    fixture.detectChanges();
    await settle(fixture);
    http
      .expectOne('/api/v1/site-permit-settings')
      .flush({ reminderDays: 14, emailReminders, vehiclePaperEmailReminders, version: 2, mail });
    http.expectOne('/api/v1/site-permit-reminders').flush({ reminders: [sent, failed] });
    http.expectOne('/api/v1/worksites').flush({
      worksites: [{ id: HARBOUR, label: 'Harbour site (demo)', state: 'active' }],
    });
    http.expectOne('/api/v1/vehicle-paper-reminders').flush({ reminders: [paperSent] });
    http.expectOne('/api/v1/vehicles').flush({
      vehicles: [{ id: VAN, label: 'Van 1 (demo)', plate: null, state: 'active', version: 1 }],
    });
    await settle(fixture);
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;

  it('lists what was sent and what failed, each linked to its site', async () => {
    await open('configured', true);
    const rows = [...root().querySelectorAll('li[data-state]')].map((li) =>
      li.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(rows[0]).toContain('“Container on the public road” at Harbour site (demo)');
    expect(rows[0]).toContain('E-mailed on');
    expect(rows[1]).toContain('Not sent on');
    expect(rows[1]).toContain('the mail provider’s limit was reached.');
    expect(root().querySelector('[data-mail-state]')?.textContent).toContain(
      'A mail provider is set up',
    );
    expect(root().textContent).toContain('Flie does not know whether a permit is needed');
  });

  it('turns e-mail on against the version read', async () => {
    await open('configured', false);
    const box = root().querySelector<HTMLInputElement>('input[name="emailReminders"]');
    if (box === null) throw new Error('checkbox');
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    await settle(fixture);
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne('/api/v1/site-permit-settings');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      emailReminders: true,
      vehiclePaperEmailReminders: false,
      version: 2,
    });
    request.flush({
      reminderDays: 14,
      emailReminders: true,
      vehiclePaperEmailReminders: false,
      version: 3,
    });
    await settle(fixture);
    expect(root().textContent).toContain('E-mail reminders saved.');
  });

  it('lists the vehicle papers e-mailed and turns their own switch on (BC45)', async () => {
    await open('configured', true, false);
    const paperRows = [...root().querySelectorAll('li[data-paper-state]')].map((li) =>
      li.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(paperRows).toHaveLength(1);
    expect(paperRows[0]).toContain('Inspection certificate of Van 1 (demo) ends on');
    expect(paperRows[0]).toContain('E-mailed on');
    const box = root().querySelector<HTMLInputElement>('input[name="vehiclePaperEmailReminders"]');
    if (box === null) throw new Error('checkbox');
    expect(box.checked).toBe(false);
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    await settle(fixture);
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne('/api/v1/site-permit-settings');
    expect(request.request.body).toEqual({
      emailReminders: true,
      vehiclePaperEmailReminders: true,
      version: 2,
    });
    request.flush({
      reminderDays: 14,
      emailReminders: true,
      vehiclePaperEmailReminders: true,
      version: 3,
    });
    await settle(fixture);
  });

  it('says when nothing can be sent, as in a demo', async () => {
    await open('demo', false);
    expect(root().querySelector('[data-mail-state]')?.textContent).toContain(
      'This is a demo: it never sends e-mail.',
    );
  });
});
