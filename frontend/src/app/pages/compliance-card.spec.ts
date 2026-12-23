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
  contractValueShown: true,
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
      people: [
        {
          workerId: 'w1',
          workerName: 'Robin Worker',
          siteRole: 'crew',
          evaluations: [
            {
              obligation: 'attendance-ciao-construction',
              ruleVersion: 1,
              party: 'person-on-site',
              state: 'required',
              reason: 'threshold-reached',
              nextAction: 'register-arrival-departure',
            },
            {
              obligation: 'declaration-of-works',
              ruleVersion: 1,
              party: 'person-on-site',
              state: 'unknown',
              reason: 'rule-not-validated',
              nextAction: 'ask-adviser',
            },
          ],
        },
      ],
      projectId: 'p1',
      projectLabel: 'Harbour Lane renovation',
      inputs: {
        ...inputs,
        activity: 'construction',
        amountExclVatCents: 75_000_000,
        region: 'flanders',
        projectId: 'p1',
        contractValueExclVatCents: 90_000_000,
        contractRole: 'main-contractor',
        projectSubcontractingLevels: 1,
      },
      kept: [],
      evaluations: [
        {
          obligation: 'attendance-ciaw',
          ruleVersion: 1,
          party: 'company',
          state: 'required',
          reason: 'threshold-reached',
          nextAction: 'register-ciaw-before-work',
          timing: 'before-work-each-day',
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
      people: [],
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
        // From the installation, not the site: said once above the sites, not counted here.
        {
          obligation: 'attendance-ciao-construction',
          ruleVersion: null,
          party: 'company',
          state: 'unknown',
          reason: 'start-date-unknown',
          nextAction: 'configure-ciao-start',
        },
      ],
    },
  ],
};

/** A site whose only gap is its region, as a regional rule would report it. */
const REGIONAL: ComplianceOverview = {
  ...OVERVIEW,
  sites: [
    {
      worksiteId: 's3',
      worksiteLabel: 'Canal depot',
      people: [],
      projectId: 'p2',
      projectLabel: 'Canal works',
      inputs: { ...inputs, region: null, projectId: 'p2' },
      kept: [],
      evaluations: [
        {
          obligation: 'declaration-of-works',
          ruleVersion: 1,
          party: 'company',
          state: 'unknown',
          reason: 'region-unknown',
          nextAction: 'record-region',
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
    expect(text).toContain('1 required, 2 not decided yet');
    expect(text).toContain('Daily presence in Checkinatwork (CIAW)');
    // A required duty names its recorded deadline.
    expect(text).toContain('Due: each day, before entering the site.');
    expect(text).toContain('Why: This site has no declaration of works for this day');
    expect(text).toContain('No explanation is available for this result.');
    expect(text).toContain('Not applicable (1)');
    expect(text).not.toMatch(/compliant/i);
    // Not decided comes before required on a site.
    const yard = root.querySelectorAll('.site')[1];
    expect(yard?.querySelector('.badge')?.textContent.trim()).toBe('Not decided yet');
  });

  it('says an unknown that comes from the installation once, above the sites, with its next step', async () => {
    const { root } = await render('admin');
    const once = root.querySelector('.installation')?.textContent.replace(/\s+/g, ' ') ?? '';
    expect(once).toContain('For the whole installation');
    expect(once).toContain('Arrival and departure in Check In and Out at Work');
    expect(once).toContain('The date CIaO starts for construction is not set in this installation');
    expect(once).toContain('ask whoever runs the installation to set the CIaO start date');
    const yard = root.querySelectorAll('.site')[1]?.textContent ?? '';
    expect(yard).not.toContain('The date CIaO starts');
  });

  it('lists the people on each site with their own duties, unknown kept visible', async () => {
    const { root } = await render('admin');
    const [harbour, yard] = [...root.querySelectorAll('flie-compliance-people')].map((el) =>
      el.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(harbour).toContain('People on site (1)');
    expect(harbour).toContain('Robin Worker');
    expect(harbour).toContain('registers every arrival and departure personally (CIaO)');
    expect(harbour).toContain('not known yet: Declaration of works');
    expect(yard).toContain('People on site (0)');
    expect(yard).toContain('No one is assigned to this site on this day.');
    // Where the company must register in CIAW, the office page notes each person's own duty
    // (Welfare Act art. 31sexies, § 1, until 31 December 2026); a worker's screen does not.
    expect(harbour).toContain('register their own presence immediately and daily');
    expect(harbour).toContain('art. 31sexies, § 1');
    expect(yard).not.toContain('art. 31sexies');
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
    expect(root.textContent).toContain('The law behind this rule is not recorded yet');
  });

  it('speaks Dutch and French', async () => {
    let { root } = await render('admin', 'nl');
    expect(root.textContent).toContain('Wat de vastgelegde regels per werf zeggen.');
    expect(root.textContent).toContain('1 verplicht, 2 nog niet bepaald');
    TestBed.resetTestingModule();
    ({ root } = await render('admin', 'fr'));
    expect(root.textContent).toContain('Déclaration de travaux');
    expect(root.textContent).toContain('1 obligatoires, 2 pas encore déterminées');
  });

  it('moves to an earlier day and back, never past today', async () => {
    const { http, fixture, root } = await render('admin');
    const button = (name: string) =>
      [...root.querySelectorAll('button')].find(
        (b) => b.textContent.replace(/[←→]/g, '').trim() === name,
      );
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

  it('names the region and project scope each site was evaluated with', async () => {
    const { root } = await render('admin');
    const [harbour, yard] = [...root.querySelectorAll('.site .facts')].map((p) =>
      p.textContent.trim(),
    );
    expect(harbour).toBe(
      'Region: Flanders · Project: contract value €900,000.00 excluding VAT, main contractor, one level of subcontractors',
    );
    // The fixture without the second amendment's facts says nothing is recorded.
    expect(yard).toBe('No region recorded');
  });

  it('explains the declaration of works below its amount with the company’s own contract (art. 31)', async () => {
    const { fixture, root } = await render('admin');
    fixture.componentInstance['overview'].set({
      ...REGIONAL,
      sites: REGIONAL.sites.map((site) => ({
        ...site,
        evaluations: [
          {
            obligation: 'declaration-of-works',
            ruleVersion: 3,
            party: 'company',
            state: 'not-applicable',
            reason: 'below-declaration-threshold',
            nextAction: null,
          },
        ],
      })),
    });
    await settle(fixture);
    const text = root.textContent;
    expect(text).toContain('the works entrusted to your company is below the amount');
    expect(text).toContain('royal decree of 27 December 2007, art. 31');
    expect(text).not.toContain('whole site’s amount');
  });

  it('links to the site to record a missing region, and says what is not recorded', async () => {
    const { http, fixture, root } = await render('admin');
    // Reload with the regional fixture through the day navigation's today request.
    fixture.componentInstance['overview'].set(REGIONAL);
    await settle(fixture);
    http.verify();
    expect([...root.querySelectorAll('.site a')].map((a) => a.getAttribute('href'))).toEqual([
      '/sites/s3',
    ]);
    expect(root.textContent).toContain('record the region of this site');
    expect(root.querySelector('.facts')?.textContent.trim()).toBe(
      'No region recorded · Project: no contract value recorded, place in the chain not recorded, subcontracting not recorded',
    );
  });

  it('says the contract value is not shown when the company keeps it from supervisors', async () => {
    const { fixture, root } = await render('supervisor');
    const site = OVERVIEW.sites[0];
    if (site === undefined) throw new Error('fixture without a site');
    const inputs = { ...site.inputs };
    delete inputs.contractValueExclVatCents;
    fixture.componentInstance['overview'].set({
      ...OVERVIEW,
      contractValueShown: false,
      sites: [{ ...site, inputs }],
    });
    await settle(fixture);
    expect(root.querySelector('.facts')?.textContent.trim()).toBe(
      'Region: Flanders · Project: contract value not shown to supervisors, main contractor, one level of subcontractors',
    );
  });

  // BC28, ADR 0048 amendment of 7 December 2026: a site abroad has no Belgian evaluations.
  it('names sites outside Belgium once instead of listing them', async () => {
    const { fixture, root } = await render('admin');
    fixture.componentInstance['overview'].set({
      ...OVERVIEW,
      sites: [
        ...OVERVIEW.sites,
        {
          worksiteId: 's9',
          worksiteLabel: 'Breda works',
          country: 'NL',
          people: [],
          projectId: null,
          projectLabel: null,
          inputs,
          kept: [],
          evaluations: [],
        },
      ],
    });
    await settle(fixture);
    const text = root.textContent.replace(/\s+/g, ' ');
    expect(text).toContain(
      'Outside Belgium: Breda works (Netherlands). Flie’s obligations are written for sites in Belgium, so Belgian rules are not evaluated for these sites',
    );
    expect([...root.querySelectorAll('.site h4')].map((h) => h.textContent.trim())).not.toContain(
      'Breda works',
    );
    // Only abroad: no "no active sites" line beside the note.
    fixture.componentInstance['overview'].set({
      ...OVERVIEW,
      sites: [
        {
          worksiteId: 's9',
          worksiteLabel: 'Breda works',
          country: 'NL',
          people: [],
          projectId: null,
          projectLabel: null,
          inputs,
          kept: [],
          evaluations: [],
        },
      ],
    });
    await settle(fixture);
    expect(root.textContent).toContain('Outside Belgium: Breda works (Netherlands).');
    expect(root.textContent).not.toContain('No active sites to check.');
  });
});
