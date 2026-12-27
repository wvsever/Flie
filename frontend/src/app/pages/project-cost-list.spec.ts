import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import ProjectCostListPage, { type ProjectCostList } from './project-cost-list';

// BC10, ADR 0191: all active projects beside each other; synthetic amounts.
const row = (projectId: string, estimatedCents: number | null, recordedCents: number) => ({
  projectId,
  projectLabel: `Project ${projectId} (synthetic)`,
  quotedCents: 500_000,
  invoicedCents: 120_000,
  estimatedCents,
  withoutCost: 0,
  recordedCents,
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
    return { text: root.textContent, cards: [...root.querySelectorAll('section')] };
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

  it('says when there is no active project', async () => {
    const { text } = await open({ projects: [], unlinkedInvoices: 0 });
    expect(text).toContain('There is no active project');
  });
});
