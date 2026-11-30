import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { ComplianceOverview } from '../api/models';
import { settle } from '../testing/settle';
import { Compliance } from './compliance';

const OVERVIEW: ComplianceOverview = {
  date: '2026-11-30',
  sites: [
    {
      worksiteId: 's1',
      evaluations: [
        {
          obligation: 'official-attendance',
          ruleVersion: 'official-attendance/2024-09-01',
          state: 'required',
          reason: 'ciaw',
          provider: 'ciaw',
          nextAction: 'register-in-checkinatwork',
        },
        {
          obligation: 'declaration-of-works',
          ruleVersion: 'declaration-of-works/unrecorded',
          state: 'unknown',
          reason: 'rule-not-validated',
          provider: null,
          nextAction: 'review',
        },
      ],
    },
    {
      worksiteId: 's2',
      evaluations: [
        {
          obligation: 'official-attendance',
          ruleVersion: 'official-attendance/2024-09-01',
          state: 'unknown',
          reason: 'activity-unknown',
          provider: null,
          nextAction: 'record-declaration',
        },
      ],
    },
  ],
  rules: [
    {
      obligation: 'official-attendance',
      version: 'official-attendance/2024-09-01',
      instrument: 'Welfare Act of 4 August 1996, arts. 31bis to 31octies',
      source: 'docs/belgium.md',
      effectiveFrom: '2024-09-01',
      effectiveUntil: null,
      validated: true,
    },
    {
      obligation: 'declaration-of-works',
      version: 'declaration-of-works/unrecorded',
      instrument: null,
      source: 'docs/regulations-details.md',
      effectiveFrom: null,
      effectiveUntil: null,
      validated: false,
    },
  ],
};

describe('Compliance', () => {
  let fixture: ComponentFixture<Compliance>;
  let root: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Compliance);
    fixture.detectChanges();
    http.expectOne('/api/v1/compliance').flush(OVERVIEW);
    http.expectOne('/api/v1/worksites').flush({
      worksites: [
        { id: 's1', label: 'Harbour Lane 12' },
        { id: 's2', label: 'Anchor Street' },
      ],
    });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('words each obligation with its next action, unknown first, and never a blanket verdict', () => {
    const harbour = [...root.querySelectorAll('.compliance-site')].find((site) =>
      site.textContent.includes('Harbour Lane 12'),
    );
    const states = [...(harbour?.querySelectorAll('[data-state]') ?? [])].map((row) =>
      row.getAttribute('data-state'),
    );
    expect(states).toEqual(['unknown', 'required']);
    expect(harbour?.textContent).toContain(
      'Through Checkinatwork (CIAW). Register each planned worker’s daily presence in Checkinatwork before work begins.',
    );
    expect(harbour?.textContent).toContain(
      'Its legal instrument and effective date are not recorded in Flie yet. A person must check this.',
    );
    expect(root.textContent).toContain(
      'no declaration of works for today. Record the site’s declaration of works.',
    );
    expect(root.textContent).not.toMatch(/compliant/i);
  });

  it('lists the recorded rules with their instruments, and says when one is not recorded', () => {
    const sources = root.querySelector('details')?.textContent ?? '';
    expect(sources).toContain('Welfare Act of 4 August 1996');
    expect(sources).toContain('instrument and effective date not recorded');
  });

  it('orders sites by name', () => {
    expect(
      [...root.querySelectorAll('.compliance-site .site-name')].map((name) =>
        name.textContent.trim(),
      ),
    ).toEqual(['Anchor Street', 'Harbour Lane 12']);
  });
});
