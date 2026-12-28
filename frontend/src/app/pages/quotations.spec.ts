import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { Quotations } from './quotations';

const PROJECTS = [
  { id: 'p1', label: 'Harbour', state: 'active' },
  { id: 'p2', label: 'Old depot', state: 'archived' },
];
const revision = (title: string) => ({
  id: `r-${title}`,
  number: 1,
  title,
  state: 'draft',
  version: 1,
  totals: null,
});
const QUOTATIONS = [
  { id: 'q1', projectId: 'p2', budgetRevisionId: null, revisions: [revision('Bathroom')] },
  { id: 'q2', projectId: 'p2', budgetRevisionId: null, revisions: [revision('Terrace')] },
];

describe('Quotations, starting one (B1, ADR 0067)', () => {
  async function open(quotations: readonly object[]) {
    TestBed.configureTestingModule({
      imports: [Quotations],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Quotations);
    fixture.detectChanges();
    http.expectOne('/api/v1/quotations').flush({ quotations });
    http.expectOne('/api/v1/projects').flush({ projects: PROJECTS });
    http.expectOne('/api/v1/tax-codes').flush({ taxCodes: [] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const type = async (selector: string, value: string): Promise<void> => {
      const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
      if (field === null) throw new Error(`No ${selector}`);
      field.value = value;
      field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
      await settle(fixture);
    };
    const start = async (): Promise<unknown> => {
      root.querySelector<HTMLButtonElement>('form .btn-primary')?.click();
      await settle(fixture);
      return http.expectOne(({ method }) => method === 'POST').request.body;
    };
    const title = () => root.querySelector<HTMLInputElement>('#quote-title')?.value;
    return { root, type, start, title };
  }

  it('copies the lines of a quotation of any project and proposes its title', async () => {
    const { root, type, start, title } = await open(QUOTATIONS);
    expect(root.querySelector('#quote-copy optgroup')?.getAttribute('label')).toBe('Old depot');
    await type('#quote-copy', 'q1');
    expect(title()).toBe('Bathroom');
    await type('#quote-copy', 'q2');
    expect(title()).toBe('Terrace');
    await type('#quote-title', 'Terrace of the neighbours');
    await type('#quote-copy', 'q1');
    expect(title()).toBe('Terrace of the neighbours');
    await type('#quote-project', 'p1');
    expect(await start()).toMatchObject({
      projectId: 'p1',
      title: 'Terrace of the neighbours',
      copyFromId: 'q1',
    });
  });

  it('finds quotations by project or title and keeps every one to copy from', async () => {
    const { root, type } = await open([
      ...QUOTATIONS,
      { ...QUOTATIONS[0], id: 'q3', projectId: 'p1' },
    ]);
    const titles = () => [...root.querySelectorAll('.row-title')].map((a) => a.textContent.trim());
    expect(titles()).toEqual(['Bathroom', 'Bathroom', 'Terrace']);
    await type('#quotes-search', 'depot BATH');
    expect(titles()).toEqual(['Bathroom']);
    expect(root.textContent).toContain('1 of 3 match.');
    expect(root.querySelectorAll('#quote-copy optgroup option')).toHaveLength(3);
    await type('#quotes-search', 'kitchen');
    expect(titles()).toEqual([]);
    expect(root.textContent).toContain('0 of 3 match.');
    expect(root.textContent).not.toContain('No quotations yet.');
  });

  it('starts empty by default, and offers nothing to copy without a quotation', async () => {
    const { root, type, start } = await open([]);
    expect(root.querySelector('#quote-copy')).toBeNull();
    await type('#quote-project', 'p1');
    await type('#quote-title', 'Roof');
    expect(await start()).not.toHaveProperty('copyFromId');
  });
});
