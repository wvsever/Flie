import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday } from '../shared/today';
import { settle } from '../testing/settle';
import { addMonths } from './public-contract-rules';
import ProjectReferences from './project-references';
import { ReferenceQuestion } from './reference-question';

// BC114, ADR 0224: finished works as references, with synthetic works.
const TODAY = localToday('Europe/Brussels');
const work = (id: string, over: object = {}) => ({
  id,
  version: 1,
  projectId: null,
  title: `Roof ${id} (demo)`,
  client: 'Town (demo)',
  category: 'D',
  amountCents: 9_200_000,
  shareBasisPoints: null,
  startedOn: null,
  endedOn: addMonths(TODAY, -12),
  certificateAskedOn: null,
  certificateReceivedOn: null,
  ...over,
});
const project = (over: object = {}) => ({
  projectId: 'p1',
  label: 'Town hall (demo)',
  client: 'Town (demo)',
  category: 'D',
  amountCents: 18_000_000,
  shareBasisPoints: 4000,
  startedOn: null,
  endedOn: addMonths(TODAY, -1),
  refused: false,
  ...over,
});

function setup() {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  return TestBed.inject(HttpTestingController);
}
async function open(records: unknown[], projects: unknown[] = [], startWith?: string) {
  const http = setup();
  const fixture = TestBed.createComponent(ProjectReferences);
  if (startWith !== undefined) fixture.componentRef.setInput('project', startWith);
  fixture.detectChanges();
  await settle(fixture);
  const answer = async (list = projects): Promise<void> => {
    http.expectOne('/api/v1/project-references').flush({ enabled: true, records });
    http.expectOne('/api/v1/project-references/finished').flush({ projects: list });
    await settle(fixture);
  };
  await answer();
  const root = fixture.nativeElement as HTMLElement;
  const press = async (name: string): Promise<void> => {
    const button = [...root.querySelectorAll('button')].find(
      (one) => (one.getAttribute('aria-label') ?? one.textContent.trim()) === name,
    );
    if (button === undefined) throw new Error(name);
    button.click();
    await settle(fixture);
  };
  return { http, fixture, root, press, answer };
}
const paper = (root: HTMLElement): string =>
  root.querySelector('flie-office-paper')?.textContent ?? '';

describe('ProjectReferences (BC114)', () => {
  it('keeps a finished project with what Flie knows, under its project', async () => {
    const { http, root, press } = await open([], [project()]);
    expect(root.querySelector('[data-waiting]')?.textContent).toContain('Town hall (demo)');
    await press('Keep Town hall (demo) as reference');
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne({ method: 'POST', url: '/api/v1/project-references' });
    expect(request.request.body).toMatchObject({
      projectId: 'p1',
      title: 'Town hall (demo)',
      client: 'Town (demo)',
      category: 'D',
      amountCents: 18_000_000,
      shareBasisPoints: 4000,
      endedOn: addMonths(TODAY, -1),
    });
  });

  it('starts with the project the acceptance page names', async () => {
    const { root } = await open([], [project()], 'p1');
    expect(root.querySelector<HTMLInputElement>('#reference-title')?.value).toBe(
      'Town hall (demo)',
    );
  });

  it('notes a no, and lets the office decide again', async () => {
    const { http, root, press, answer } = await open([], [project()]);
    await press('Do not keep Town hall (demo)');
    const request = http.expectOne('/api/v1/projects/p1/reference-answer');
    expect(request.request.body).toEqual({ refused: true });
    request.flush(null, { status: 204, statusText: 'No Content' });
    await new Promise((resolve) => setTimeout(resolve));
    await answer([project({ refused: true })]);
    expect(root.querySelector('[data-waiting]')).toBeNull();
    await press('Decide again about Town hall (demo)');
    expect(http.expectOne('/api/v1/projects/p1/reference-answer').request.body).toEqual({
      refused: false,
    });
  });

  it('lists the works of the last five years, and counts beside a class', async () => {
    const { root } = await open([
      work('a'),
      work('b', { shareBasisPoints: 4000 }),
      work('c', { endedOn: addMonths(TODAY, -61) }),
    ]);
    expect(paper(root)).toContain('Roof a (demo)');
    expect(paper(root)).toContain('€36,800');
    expect(paper(root)).not.toContain('Roof c (demo)');
    const lines = [...root.querySelectorAll('[data-class] li')].map((one) =>
      one.textContent.trim(),
    );
    expect(lines[0]).toContain('3');
    // A sixty-one months old work still counts for a class; a 40% share of €92,000 is too small.
    expect(lines[1]).toContain('2 works of at least €89,000');
    expect(lines[1]).toContain('2 found');
  });

  it('writes the certificate request in the chosen language, and stores no name', async () => {
    const { http, root, press, fixture } = await open([
      work('a', { certificateAskedOn: addMonths(TODAY, -2) }),
    ]);
    expect(root.querySelector('[data-reference]')?.textContent).toContain('Certificate asked');
    await press('Letter for Roof a (demo)');
    expect(root.querySelectorAll('flie-office-paper')).toHaveLength(1);
    const contact = root.querySelector<HTMLInputElement>('#field-contact');
    if (contact === null) throw new Error('contact');
    contact.value = 'Mx Example';
    contact.dispatchEvent(new Event('input'));
    const language = root.querySelector<HTMLSelectElement>('#field-language');
    if (language === null) throw new Error('language');
    language.value = 'fr';
    language.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(paper(root)).toContain('Demande d’un certificat de bonne exécution');
    expect(paper(root)).toContain('Mx Example');
    http.verify();
  });
});

describe('ReferenceQuestion (BC114)', () => {
  async function ask(finalOn: string | null, projects: unknown[]) {
    const http = setup();
    const fixture = TestBed.createComponent(ReferenceQuestion);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('finalOn', finalOn);
    fixture.detectChanges();
    await settle(fixture);
    if (finalOn !== null) http.expectOne('/api/v1/project-references/finished').flush({ projects });
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('asks nothing before final acceptance, nor once it was answered', async () => {
    const { http, root } = await ask(null, []);
    http.verify();
    expect(root.querySelector('section')).toBeNull();
    TestBed.resetTestingModule();
    const answered = await ask(TODAY, [project({ refused: true })]);
    expect(answered.root.querySelector('section')).toBeNull();
  });

  it('asks once, and a no is kept', async () => {
    const { http, root, fixture } = await ask(TODAY, [project()]);
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/references?project=p1');
    root.querySelector('button')?.click();
    http
      .expectOne('/api/v1/projects/p1/reference-answer')
      .flush(null, { status: 204, statusText: 'No Content' });
    await settle(fixture);
    expect(root.querySelector('section')).toBeNull();
    expect(root.textContent).toContain('Flie does not ask again.');
  });
});
