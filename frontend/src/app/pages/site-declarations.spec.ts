import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ChainParty, Project, SiteOfficialStatus } from '../api/models';
import { settle } from '../testing/settle';
import { SiteDeclarations } from './site-declarations';

const EMPTY: SiteOfficialStatus = {
  date: '2026-11-30',
  declarations: [],
  today: { kind: 'review', reason: 'activity-unknown' },
  providerEnabled: false,
};
const CLEANING: SiteOfficialStatus = {
  date: '2026-11-30',
  declarations: [
    {
      id: 'd1',
      worksiteId: 's1',
      startsOn: '2024-09-01',
      endsOn: null,
      activity: 'cleaning',
      declarationReference: '1Y1SYNTHETXC0',
      amountExclVatCents: 4_000_000,
      subcontractingLevels: 0,
      version: 1,
    },
  ],
  today: { kind: 'provider', provider: 'ciao', model: 'start-end-breaks' },
  providerEnabled: false,
};

describe('SiteDeclarations', () => {
  let fixture: ComponentFixture<SiteDeclarations>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(status: SiteOfficialStatus): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteDeclarations);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.detectChanges();
    http.expectOne('/api/v1/worksites/s1/official').flush(status);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('says in words that a person decides when there is no declaration', async () => {
    await render(EMPTY);
    expect(root.querySelector('.declaration-today')?.textContent).toContain(
      'a person must decide (no declaration of works for today)',
    );
  });

  it('records a cleaning declaration with its subcontracting level, then shows CIaO for today', async () => {
    await render(EMPTY);
    type('#declaration-activity', 'cleaning');
    await settle(fixture);
    type('#declaration-levels', '0');
    type('#declaration-reference', ' 1y1synthetxc0 ');
    type('#declaration-amount', '40000');
    type('#declaration-start', '2024-09-01');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/worksites/s1/declarations' });
    expect(request.request.body).toEqual({
      activity: 'cleaning',
      // Sent as the one rule reads it: capitals, no spaces (ADR 0030 amendment).
      declarationReference: '1Y1SYNTHETXC0',
      amountExclVatEur: 40_000,
      subcontractingLevels: 0,
      startsOn: '2024-09-01',
      endsOn: null,
    });
    request.flush(CLEANING.declarations[0] ?? null);
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/official').flush(CLEANING);
    await settle(fixture);
    expect(root.textContent).toContain('Declaration saved.');
    expect(root.querySelector('.declaration-today')?.textContent).toContain(
      'Check In and Out at Work (CIaO)',
    );
    expect(root.textContent).toContain('No official service is connected in this installation');
    expect(root.textContent).toContain('1Y1SYNTHETXC0');
  });

  it('keeps the answer after a save when the first load answers late', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteDeclarations);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
    // The first load is still unanswered when the administrator saves.
    const first = http.expectOne('/api/v1/worksites/s1/official');
    type('#declaration-activity', 'cleaning');
    await settle(fixture);
    type('#declaration-levels', '0');
    type('#declaration-reference', '1Y1SYNTHETXC0');
    type('#declaration-amount', '40000');
    type('#declaration-start', '2024-09-01');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    http
      .expectOne({ method: 'POST', url: '/api/v1/worksites/s1/declarations' })
      .flush(CLEANING.declarations[0] ?? null);
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/official').flush(CLEANING);
    await settle(fixture);
    first.flush(EMPTY);
    await settle(fixture);
    expect(root.querySelector('.declaration-today')?.textContent).toContain(
      'Check In and Out at Work (CIaO)',
    );
    expect(root.textContent).toContain('1Y1SYNTHETXC0');
  });

  it('points to Checkinatwork where CIAW applies today and no provider is enabled', async () => {
    await render({
      ...CLEANING,
      today: { kind: 'provider', provider: 'ciaw', model: 'daily-presence' },
    });
    expect(root.querySelector('flie-checkinatwork-route a')?.textContent).toContain(
      'Open Checkinatwork',
    );
  });

  it('shows no Checkinatwork pointer for CIaO', async () => {
    await render(CLEANING);
    expect(root.querySelector('flie-checkinatwork-route')).toBeNull();
  });

  it('explains an overlap in words', async () => {
    await render(CLEANING);
    type('#declaration-reference', '1Y1SYNTHETXC0');
    type('#declaration-amount', '1');
    type('#declaration-start', '2026-01-01');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    http
      .expectOne({ method: 'POST', url: '/api/v1/worksites/s1/declarations' })
      .flush(
        { status: 409, reason: 'declaration-overlaps' },
        { status: 409, statusText: 'Conflict' },
      );
    await settle(fixture);
    expect(root.querySelector('.notice-error')?.textContent).toContain(
      'Another declaration of this site covers some of these days.',
    );
  });

  it('starts a new declaration from the project’s contract value and its chain', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteDeclarations);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
    http.expectOne('/api/v1/worksites/s1/official').flush(EMPTY);
    const project: Project = {
      id: 'p1',
      label: 'Harbour Lane',
      contractValueExclVatCents: 18_000_000,
      contractRole: 'main-contractor',
      subcontractingLevels: null,
      priorNotice: null,
      state: 'active',
      version: 1,
    };
    const own: ChainParty = {
      id: 'm',
      projectId: 'p1',
      parentId: 'c',
      role: 'main-contractor',
      name: 'Synthetic Builders',
      companyNumber: null,
      ownCompany: true,
      contractValueExclVatCents: null,
      startsOn: '2026-12-14',
      endsOn: '2027-06-30',
      declarationStatus: 'declared',
      declarationReference: 'SYNTH30B0000A',
      declaredOn: '2026-11-20',
      declarationNote: null,
      instructionsClause: false,
      instructionsClauseOn: null,
      instructionsClauseReference: null,
      version: 1,
    };
    // Another project's contract is never used.
    http.expectOne('/api/v1/projects').flush({
      projects: [{ ...project, id: 'p2', contractValueExclVatCents: 1 }, project],
    });
    http.expectOne('/api/v1/projects/p1/chain').flush({ parties: [own] });
    await settle(fixture);
    const value = (selector: string): string =>
      root.querySelector<HTMLInputElement>(selector)?.value ?? '';
    expect(value('#declaration-amount')).toBe('180000.00');
    expect(value('#declaration-reference')).toBe('SYNTH30B0000A');
    expect(value('#declaration-start')).toBe('2026-12-14');
    expect(value('#declaration-end')).toBe('2027-06-30');
    expect(root.querySelector('[data-prefilled]')?.textContent).toContain('Check before saving');
  });
});
