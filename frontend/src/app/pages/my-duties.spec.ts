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

  it('says what the person registers, and what is not known yet, per site', async () => {
    const text = await render(DUTIES);
    expect(text).toContain('My duties today');
    expect(text).toContain('Harbour Lane 12');
    expect(text).toContain('Register every arrival and departure yourself');
    expect(text).toContain('a registration more than 10 minutes late is refused');
    // An unknown is never shown as nothing to do.
    expect(text).toContain('Not known yet: Arrival and departure in Check In and Out at Work');
    expect(text).toContain('Ask your supervisor.');
    expect(text).toContain('Flie does not register for you.');
  });

  it('says so when the rules ask nothing, and shows nothing without a site', async () => {
    const [first] = DUTIES.sites;
    if (first === undefined) throw new Error('fixture');
    const quiet = await render({
      ...DUTIES,
      sites: [{ ...first, evaluations: [duty('attendance-ciaw', 'not-applicable', null)] }],
    });
    expect(quiet).toContain('The recorded rules ask no registration of you here today.');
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
