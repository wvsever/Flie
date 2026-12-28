import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import ProjectCostListPage, { projectCostCsv, type ProjectCostList } from './project-cost-list';

// BC10, ADR 0191: all active projects beside each other; synthetic amounts.
const row = (projectId: string, estimatedCents: number | null, recordedCents: number) => ({
  projectId,
  projectLabel: `Project ${projectId} (synthetic)`,
  quotedCents: 500_000,
  invoicedCents: 120_000,
  estimatedCents,
  withoutCost: 0,
  recordedCents,
  hiredMachines: 0,
  hiredWithoutCost: 0,
  hiredCents: 0,
});

describe('ProjectCostListPage (BC10)', () => {
  async function open(page: ProjectCostList) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ProjectCostListPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/project-costs').flush(page);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    return {
      text: root.textContent,
      cards: [...root.querySelectorAll('section')],
      button: root.querySelector('button'),
    };
  }

  it('puts the project furthest above its estimate first and links to each', async () => {
    const { cards, text } = await open({
      projects: [
        row('a', 200_000, 150_000),
        row('b', 100_000, 110_000),
        row('c', 100_000, 190_000),
      ],
      unlinkedInvoices: 0,
    });
    expect(cards.map((card) => card.querySelector('a')?.getAttribute('href'))).toEqual([
      '/projects/c/costs',
      '/projects/b/costs',
      '/projects/a/costs',
    ]);
    expect(cards[0]?.querySelector('[data-over]')?.textContent).toContain('900.00');
    expect(cards[2]?.querySelector('[data-over]')).toBeNull();
    expect(text).not.toContain('linked to no project');
  });

  it('does not call a cost too high when no estimate is known', async () => {
    const { cards, text } = await open({
      projects: [{ ...row('a', null, 150_000), withoutCost: 2 }],
      unlinkedInvoices: 3,
    });
    expect(cards[0]?.textContent).toContain('Not known');
    expect(cards[0]?.querySelector('[data-over]')).toBeNull();
    expect(cards[0]?.textContent).toContain('left out of the estimate: 2');
    expect(text).toContain('linked to no project, so missing here: 3');
  });

  it('shows hire apart from the recorded cost, and never as zero when no cost per day is known', async () => {
    const { cards } = await open({
      projects: [
        { ...row('a', 200_000, 190_000), hiredMachines: 1, hiredCents: 145_000 },
        { ...row('b', 200_000, 150_000), hiredMachines: 1, hiredWithoutCost: 1 },
        row('c', 200_000, 150_000),
      ],
      unlinkedInvoices: 0,
    });
    expect(cards[0]?.querySelector('[data-hired]')?.textContent).toContain('1,450.00');
    // 1,900 recorded and 1,450 hired are not added up, so nothing is above the estimate.
    expect(cards[0]?.querySelector('[data-over]')).toBeNull();
    expect(cards[1]?.querySelector('[data-hired]')).toBeNull();
    expect(cards[1]?.textContent).toContain('without a cost per day: 1');
    expect(cards[2]?.textContent).not.toContain('Hired machines');
  });

  it('writes the rows to a file, with an unknown estimate left empty', () => {
    const csv = projectCostCsv([
      {
        ...row('b', 100_000, 110_050),
        invoicedCents: -50,
        hiredMachines: 2,
        hiredWithoutCost: 1,
        hiredCents: 145_000,
      },
      {
        ...row('a', null, 150_000),
        projectLabel: '=Roof "A"',
        withoutCost: 2,
        hiredMachines: 1,
        hiredWithoutCost: 1,
      },
    ]);
    expect(csv.split('\r\n')).toEqual([
      '"project","acceptedExclVat","invoicedExclVat","estimatedExclVatWithoutLabour","linesWithoutCostPrice","recordedCost","aboveEstimate","currency","projectId","hiredMachines","hiredWithoutDayCost","hireSoFarNotInRecordedCost"',
      '"Project b (synthetic)","5000","-0.5","1000","0","1100.5","100.5","EUR","b","2","1","1450"',
      `"'=Roof ""A""","5000","1200","","2","1500","","EUR","a","1","1",""`,
      '',
    ]);
  });

  it('downloads the list in the order of the page', async () => {
    const { button } = await open({
      projects: [row('a', 200_000, 150_000), row('b', 100_000, 110_000)],
      unlinkedInvoices: 0,
    });
    let file: Blob | undefined;
    vi.spyOn(URL, 'createObjectURL').mockImplementation((blob) => {
      file = blob as Blob;
      return 'blob:x';
    });
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
    let name = '';
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      name = this.download;
    });
    button?.click();
    expect(name).toMatch(/^flie-project-costs-\d{4}-\d{2}-\d{2}\.csv$/);
    const lines = (await file?.text())?.split('\r\n') ?? [];
    expect(lines.slice(1, 3).map((line) => line.slice(0, 10))).toEqual([
      '"Project b',
      '"Project a',
    ]);
    vi.restoreAllMocks();
  });

  it('says when there is no active project', async () => {
    const { text, button } = await open({ projects: [], unlinkedInvoices: 0 });
    expect(text).toContain('There is no active project');
    expect(button).toBeNull();
  });
});
