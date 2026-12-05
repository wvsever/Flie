import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { ComplianceEvaluation, MyComplianceDuties } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { MyDuties } from './my-duties';

const duty = (
  obligation: ComplianceEvaluation['obligation'],
  state: ComplianceEvaluation['state'],
  nextAction: ComplianceEvaluation['nextAction'],
): ComplianceEvaluation => ({
  obligation,
  ruleVersion: 1,
  party: 'person-on-site',
  state,
  reason: state === 'unknown' ? 'activity-unknown' : 'threshold-reached',
  nextAction,
});

const DUTIES: MyComplianceDuties = {
  date: '2026-12-02',
  evaluatedAt: '2026-12-02T07:00:00.000Z',
  rules: [],
  sites: [
    {
      worksiteId: 's1',
      worksiteLabel: 'Harbour Lane 12',
      siteRole: 'crew',
      evaluations: [
        duty('attendance-ciaw', 'not-applicable', null),
        {
          ...duty('attendance-ciao-construction', 'required', 'register-arrival-departure'),
          timing: 'in-real-time',
        },
      ],
    },
    {
      worksiteId: 's2',
      worksiteLabel: 'Harbour Lane yard',
      siteRole: 'crew',
      evaluations: [duty('attendance-ciao-construction', 'unknown', 'record-declaration')],
    },
  ],
};

describe('MyDuties', () => {
  async function render(body: MyComplianceDuties | 'offline', language: 'en' | 'nl' | 'fr' = 'en') {
    TestBed.configureTestingModule({
      imports: [MyDuties],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const i18n = TestBed.inject(I18n);
    if (language !== 'en') {
      i18n.choose(language);
      TestBed.tick();
      await i18n.loadPages();
      await i18n.ready();
    }
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(MyDuties);
    fixture.detectChanges();
    await settle(fixture);
    const request = http.expectOne('/api/v1/me/compliance');
    if (body === 'offline') request.error(new ProgressEvent('error'), { status: 0 });
    else request.flush(body);
    await settle(fixture);
    return (fixture.nativeElement as HTMLElement).textContent.replace(/\s+/g, ' ');
  }

  it('says what the person registers, and leaves the unknowns to the office', async () => {
    const text = await render(DUTIES);
    expect(text).toContain('My duties today');
    expect(text).toContain('Register every arrival and departure yourself');
    expect(text).toContain('Flie sends a registration only up to 10 minutes after the tap');
    // The unknown at the yard is the office's to settle, never a daily question to the worker
    // (ADR 0025 amendment of 4 December 2026); with one site left, its name is not repeated.
    expect(text).not.toContain('Not known yet');
    expect(text).not.toContain('Harbour Lane yard');
    expect(text).toContain('Flie does not register for you.');
  });

  it('shows nothing when the rules ask nothing of the person, or without a site', async () => {
    const [first, second] = DUTIES.sites;
    if (first === undefined || second === undefined) throw new Error('fixture');
    const quiet = await render({
      ...DUTIES,
      sites: [{ ...first, evaluations: [duty('attendance-ciaw', 'not-applicable', null)] }, second],
    });
    expect(quiet.trim()).toBe('');
    TestBed.resetTestingModule();
    expect((await render({ ...DUTIES, sites: [] })).trim()).toBe('');
  });

  it('shows no stale copy offline', async () => {
    const text = await render('offline');
    expect(text).toContain('Your duties for today are shown when you are online.');
    expect(text).not.toContain('Register every arrival');
  });

  it('speaks Dutch and French', async () => {
    expect(await render(DUTIES, 'nl')).toContain('Mijn plichten vandaag');
    TestBed.resetTestingModule();
    expect(await render(DUTIES, 'fr')).toContain('Mes obligations aujourd’hui');
  });
});
