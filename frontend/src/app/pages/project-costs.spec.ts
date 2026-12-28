import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import ProjectCostsPage, { type ProjectCosts } from './project-costs';

// BC10, ADR 0191: the estimate of a job against what was recorded for it; synthetic amounts.
const PAGE: ProjectCosts = {
  projectLabel: 'Harbour (synthetic)',
  estimated: [
    { kind: 'labour', lines: 2, withoutCost: 1, costCents: 90_000, hoursThousandths: 24_500 },
    { kind: 'material', lines: 3, withoutCost: 0, costCents: 200_000, hoursThousandths: 0 },
    { kind: 'other', lines: 2, withoutCost: 1, costCents: 50_000, hoursThousandths: 0 },
  ],
  invoices: { count: 2, netCents: 180_000 },
  receipts: { count: 1, amountCents: 20_000 },
  ordersWithoutInvoice: 1,
};

describe('ProjectCostsPage (BC10)', () => {
  async function open(page: ProjectCosts, hours: object | null) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ProjectCostsPage);
    fixture.componentRef.setInput('id', 'p1');
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/projects/p1/costs').flush(page);
    const read = http.expectOne('/api/v1/projects/p1/stop-hours');
    if (hours === null) read.error(new ProgressEvent('error'));
    else read.flush(hours);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    return {
      text: root.textContent,
      of: (name: string) => root.querySelector(`[data-${name}]`)?.textContent.trim() ?? null,
    };
  }

  it('leaves labour out of the euros and compares it in hours', async () => {
    const { text, of } = await open(PAGE, { minutes: 1_510, from: '2026-01-05', complete: true });
    expect(of('planned')).toContain('2,500.00');
    expect(of('recorded')).toContain('2,000.00');
    expect(of('difference')).toContain('500.00 of the estimate is left');
    expect(of('planned-hours')).toBe('24:30');
    expect(of('approved-hours')).toBe('25:10');
    expect(text).toContain('without a cost, left out of the estimate: 1');
    expect(text).toContain('without a matched invoice, not in these figures: 1');
  });

  it('says how much more was bought than estimated, and which hours are missing', async () => {
    const { text, of } = await open(
      { ...PAGE, invoices: { count: 3, netCents: 260_000 }, ordersWithoutInvoice: 0 },
      { minutes: 60, from: '2026-01-05', complete: false },
    );
    expect(of('difference')).toContain('300.00 more than estimated');
    expect(text).toContain('only hours from');
    expect(text).not.toContain('matched invoice');
    expect(text).not.toContain('Hired machines');
  });

  it('shows hired machines apart from the recorded cost', async () => {
    const digger = {
      id: 't1',
      name: 'Digger',
      identifier: 'SN-1',
      owner: 'Example Hire',
      dayCostCents: 14_500,
      days: 10,
      stillHere: true,
    };
    const pump = { ...digger, id: 't2', name: 'Pump', dayCostCents: null, stillHere: false };
    const { text, of } = await open({ ...PAGE, hired: [digger, pump] }, null);
    expect(text).toContain('Digger (SN-1)');
    expect(text).toContain('Still on hire here');
    expect(text).toMatch(/Days: 10 × €145\.00 = €1,450\.00/);
    expect(text).toContain('Days: 10, no cost per day recorded');
    expect(of('hired-total')).toContain('1,450.00');
    expect(of('recorded')).toContain('2,000.00');
  });

  it('gives no difference without an estimate, and no hours when they cannot be read', async () => {
    const { text, of } = await open({ ...PAGE, estimated: [] }, null);
    expect(text).toContain('No quotation of this project is accepted');
    expect(of('difference')).toBeNull();
    expect(of('approved-hours')).not.toContain(':');
  });
});
