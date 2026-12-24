import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { AgencyInvoiceLine, Employer, Worker } from '../api/models';
import { settle } from '../testing/settle';
import { AgencyInvoices } from './agency-invoices';

const HOUR = 3_600_000;
const AGENCY: Employer = {
  id: 'a1',
  displayName: 'Example Temp (synthetic)',
  ownCompany: false,
  temporaryAgency: true,
  state: 'active',
  version: 1,
};
const ROOFER: Employer = {
  ...AGENCY,
  id: 'r1',
  displayName: 'Roofing (synthetic)',
  temporaryAgency: false,
};
const PAT: Worker = {
  id: 'w1',
  displayName: 'Pat Placed (synthetic)',
  userId: null,
  active: true,
  erased: false,
  version: 1,
  engagements: [
    {
      id: 'g1',
      workerId: 'w1',
      employerId: 'a1',
      startsOn: '2020-01-06',
      endsOn: null,
      postingStatus: 'unknown',
      postingNote: null,
      version: 1,
    },
  ],
};

const line = (over: Partial<AgencyInvoiceLine> = {}): AgencyInvoiceLine => ({
  id: 'l1',
  employerId: 'a1',
  weekStart: '2026-06-08',
  workerId: 'w1',
  invoiceReference: 'SYNTH-INV-42',
  invoicedMinutes: 40 * 60,
  decision: 'open',
  decisionNote: null,
  decidedApprovedMinutes: null,
  decidedAt: null,
  decidedByName: null,
  version: 1,
  ...over,
});

async function render(lines: AgencyInvoiceLine[]) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(AgencyInvoices);
  fixture.detectChanges();
  await settle(fixture);
  const answer = (current: AgencyInvoiceLine[]) => {
    http.expectOne('/api/v1/employers').flush({ employers: [AGENCY, ROOFER] });
    http.expectOne('/api/v1/workers').flush({ workers: [PAT] });
    const week = http.expectOne((req) => req.url.startsWith('/api/v1/agency-invoices?week='));
    week.flush({ week: week.request.url.slice(-10), lines: current });
    http
      .expectOne((req) => req.url.startsWith('/api/v1/payroll/week?week='))
      .flush({
        week: week.request.url.slice(-10),
        timeZone: 'Europe/Brussels',
        mapping: null,
        agencyWorkers: 'leave-out',
        workers: [
          {
            workerId: 'w1',
            workerName: 'Pat',
            timesheet: 'approved',
            revision: 'r1',
            approvedAt: '2026-06-12T17:00:00Z',
            dailyMs: [38 * HOUR, 0, 0, 0, 0, 0, 0],
            totalMs: 38 * HOUR,
            absences: [],
            engagements: [],
          },
        ],
      });
  };
  answer(lines);
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  const button = (name: string): HTMLButtonElement | undefined =>
    [...root.querySelectorAll<HTMLButtonElement>('button')].find(
      (candidate) => candidate.textContent.trim() === name,
    );
  return { fixture, http, root, text, answer, button };
}

describe('AgencyInvoices', () => {
  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('shows 38 approved against 40 invoiced as two hours more, and disputes it with a note', async () => {
    const { fixture, http, root, text, answer, button } = await render([line()]);
    expect(text()).toContain('Lines with a difference not decided yet: 1.');
    const cells = [...root.querySelectorAll('tbody tr')].map((row) => row.textContent);
    expect(cells[0]).toContain('38:00');
    expect(cells[0]).toContain('40:00');
    expect(cells[0]).toContain('+2:00');
    // Roofing is listed to be ticked, not as an agency.
    expect(text()).toContain('Roofing (synthetic)');

    // Reminders, not checks (amendment of 24 December 2026).
    expect(root.querySelectorAll('[data-agency-limits] li').length).toBe(9);
    expect(text()).toContain('Whether the agreement changed after 2015 was not verified');

    // Dispute needs a note.
    expect(button('Dispute')?.disabled).toBe(true);
    const note = root.querySelector<HTMLInputElement>('#note-l1');
    if (note === null) throw new Error('no note field');
    note.value = 'Two hours more than approved';
    note.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(button('Dispute')?.disabled).toBe(false);
    button('Dispute')?.click();
    await settle(fixture);
    const sent = http.expectOne('/api/v1/agency-invoice-lines/l1/decision');
    expect(sent.request.method).toBe('PUT');
    expect(sent.request.body).toEqual({
      version: 1,
      decision: 'disputed',
      note: 'Two hours more than approved',
      approvedMinutes: 2280,
    });
    sent.flush(line({ decision: 'disputed', version: 2 }));
    await settle(fixture);
    answer([
      line({
        decision: 'disputed',
        decisionNote: 'Two hours more than approved',
        decidedApprovedMinutes: 2280,
        decidedAt: '2026-06-15T09:00:00Z',
        decidedByName: 'Alex (synthetic)',
        version: 2,
      }),
    ]);
    await settle(fixture);
    expect(text()).toContain('Disputed');
    expect(text()).toContain('Two hours more than approved');
    expect(text()).not.toContain('Lines with a difference not decided yet');
  });

  it('saves typed hours as lines with the invoice reference', async () => {
    const { fixture, http, root, button, answer } = await render([]);
    const hours = root.querySelector<HTMLInputElement>('input[inputmode="decimal"]');
    const reference = root.querySelector<HTMLInputElement>('#reference-a1');
    if (hours === null || reference === null) throw new Error('no fields');
    reference.value = 'SYNTH-INV-42';
    reference.dispatchEvent(new Event('input'));
    hours.value = '40';
    hours.dispatchEvent(new Event('input'));
    await settle(fixture);
    button('Save the invoice’s hours')?.click();
    await settle(fixture);
    const sent = http.expectOne('/api/v1/agency-invoice-lines');
    expect(sent.request.body).toMatchObject({
      employerId: 'a1',
      workerId: 'w1',
      invoiceReference: 'SYNTH-INV-42',
      invoicedMinutes: 2400,
    });
    sent.flush({ line: line(), replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    answer([line()]);
    await settle(fixture);
  });
});
