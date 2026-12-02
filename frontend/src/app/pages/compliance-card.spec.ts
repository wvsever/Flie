import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ComplianceOverview } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { ComplianceCard } from './compliance-card';

const inputs = {
  declarationId: null,
  declarationVersion: null,
  activity: null,
  amountExclVatCents: null,
  subcontractingLevels: null,
  ciaoStartDate: '2099-01-01',
};

const OVERVIEW: ComplianceOverview = {
  date: '2026-12-01',
  evaluatedAt: '2026-12-01T08:00:00.000Z',
  rules: [
    {
      obligation: 'attendance-ciaw',
      version: 1,
      jurisdiction: 'federal',
      instruments: [{ citation: 'Synthetic Act, art. 1', url: 'https://example.invalid/act' }],
      register: 'REG-2c4bad74-a7af-4510-89b3-81d0c6065a48',
      validFrom: '2026-11-29',
      validUntil: null,
      validated: true,
    },
    {
      obligation: 'declaration-of-works',
      version: 1,
      jurisdiction: 'federal',
      instruments: [],
      register: 'REG-8bdcdf61-234c-4ec6-9741-8523cefe7819',
      validFrom: '2026-11-29',
      validUntil: null,
      validated: false,
    },
  ],
  sites: [
    {
      worksiteId: 's1',
      worksiteLabel: 'Harbour Lane 12',
      projectId: 'p1',
      projectLabel: 'Harbour Lane renovation',
      inputs: { ...inputs, activity: 'construction', amountExclVatCents: 75_000_000 },
      kept: [],
      evaluations: [
        {
          obligation: 'attendance-ciaw',
          ruleVersion: 1,
          party: 'company',
          state: 'required',
          reason: 'threshold-reached',
          nextAction: 'register-ciaw-before-work',
        },
        {
          obligation: 'attendance-ciao-construction',
          ruleVersion: 1,
          party: 'company',
          state: 'not-applicable',
          reason: 'before-ciao-start',
          nextAction: null,
        },
      ],
    },
    {
      worksiteId: 's2',
      worksiteLabel: 'Harbour Lane yard',
      projectId: 'p1',
      projectLabel: 'Harbour Lane renovation',
      inputs,
      kept: [],
      evaluations: [
        {
          obligation: 'attendance-ciaw',
          ruleVersion: 1,
          party: 'company',
          state: 'unknown',
          reason: 'activity-unknown',
          nextAction: 'record-declaration',
        },
        {
          obligation: 'declaration-of-works',
          ruleVersion: 1,
          party: 'company',
          state: 'unknown',
          reason: 'some-future-reason',
          nextAction: 'ask-adviser',
        },
      ],
    },
  ],
};

describe('ComplianceCard', () => {
  async function render(role: 'admin' | 'supervisor', language: 'en' | 'nl' | 'fr' = 'en') {
    TestBed.configureTestingModule({
      imports: [ComplianceCard],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Alex', role });
    const i18n = TestBed.inject(I18n);
    if (language !== 'en') {
      i18n.choose(language);
      TestBed.tick();
      await i18n.loadPages();
      await i18n.ready();
    }
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ComplianceCard);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/compliance').flush(OVERVIEW);
    await settle(fixture);
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('lists obligations per project and site with the reason and the next action', async () => {
    const { root } = await render('admin');
    const text = root.textContent;
    expect(text).toContain('Harbour Lane renovation');
    expect(text).toContain('1 required, 2 unknown');
    expect(text).toContain('Daily presence in Checkinatwork (CIAW)');
    expect(text).toContain('No declaration of works is recorded for this site on this day.');
    expect(text).toContain('No explanation is available for this result.');
    expect(text).toContain('Not applicable (1)');
    expect(text).not.toMatch(/compliant/i);
    // Unknown comes before required on a site.
    const yard = root.querySelectorAll('.site')[1];
    expect(yard?.querySelector('.badge')?.textContent.trim()).toBe('Unknown');
  });

  it('links an administrator to where the gap is closed', async () => {
    const { root } = await render('admin');
    const links = [...root.querySelectorAll('.site a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(['/official-attendance', '/sites/s2']);
  });

  it('gives a supervisor the words without administrator links', async () => {
    const { root } = await render('supervisor');
    expect(root.querySelectorAll('.site a')).toHaveLength(0);
    expect(root.textContent).toContain('record the declaration of works for this site');
  });

  it('shows each rule source, and says when a rule has no recorded instrument', async () => {
    const { root } = await render('admin');
    const source = root.querySelector<HTMLAnchorElement>('.sources a');
    expect(source?.getAttribute('href')).toBe('https://example.invalid/act');
    expect(source?.getAttribute('rel')).toContain('noopener');
    expect(root.textContent).toContain('No legal instrument recorded yet');
  });

  it('speaks Dutch and French', async () => {
    let { root } = await render('admin', 'nl');
    expect(root.textContent).toContain('Verplichtingen');
    expect(root.textContent).toContain('1 verplicht, 2 onbekend');
    TestBed.resetTestingModule();
    ({ root } = await render('admin', 'fr'));
    expect(root.textContent).toContain('Déclaration de travaux');
    expect(root.textContent).toContain('1 obligatoires, 2 inconnues');
  });

  it('moves to an earlier day and back, never past today', async () => {
    const { http, fixture, root } = await render('admin');
    const button = (name: string) =>
      [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === name);
    expect(button('Next day')?.disabled).toBe(true);
    expect(button('Today')).toBeUndefined();
    button('Previous day')?.click();
    await settle(fixture);
    http.expectOne('/api/v1/compliance?date=2026-11-30').flush({ ...OVERVIEW, date: '2026-11-30' });
    await settle(fixture);
    expect(root.textContent).toContain('For 30 Nov 2026');
    expect(button('Next day')?.disabled).toBe(false);
    button('Next day')?.click();
    await settle(fixture);
    // Today again: asked for without a day.
    http.expectOne('/api/v1/compliance').flush(OVERVIEW);
  });
});
