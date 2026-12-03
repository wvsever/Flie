import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { DossierDocument, SafetyAnswer } from '../api/models';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { compliance, document, shift, site, worker, worksite } from '../testing/ready-check';
import { ReadyCheckSection } from './ready-check';
import type { SitePermit } from './site-permit-rules';

const TODAY = localToday('Europe/Brussels');
const TOMORROW = shiftDays(TODAY, 1);

async function render() {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ReadyCheckSection);
  fixture.detectChanges();
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  /** Answers the seven reads for a day, with the given dossier, safety records and site permits. */
  const answer = (
    date: string,
    documents: readonly DossierDocument[],
    safety: SafetyAnswer = { qualifications: [], requirements: [] },
    permits: readonly SitePermit[] = [],
  ) => {
    http.expectOne(`/api/v1/plan?from=${date}&to=${date}`).flush({
      shifts: [
        shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane', date),
        shift('w2', 'Piotr (synthetic)', 's1', 'Harbour Lane', date),
        shift('w3', 'Ben (synthetic)', 's2', 'Mill Road', date),
      ],
      unpublished: true,
    });
    http.expectOne('/api/v1/workers').flush({
      workers: [
        worker('w1', 'Ana (synthetic)', 'domestic'),
        worker('w2', 'Piotr (synthetic)', 'posted'),
        worker('w3', 'Ben (synthetic)', 'domestic'),
      ],
    });
    http.expectOne('/api/v1/dossier').flush({ documents, onwardSubcontracting: [] });
    http
      .expectOne('/api/v1/worksites')
      .flush({ worksites: [worksite('s1', 'Harbour Lane'), worksite('s2', 'Mill Road')] });
    http
      .expectOne(`/api/v1/compliance?date=${date}`)
      .flush(compliance([site('s1', 'Harbour Lane', 'd1'), site('s2', 'Mill Road', null)]));
    http.expectOne('/api/v1/safety').flush(safety);
    http.expectOne('/api/v1/site-permits').flush({ permits, reminderDays: 14 });
  };
  const open = async () => {
    const details = root.querySelector('details');
    if (details === null) throw new Error('no details');
    const toggled = new Promise((resolve) => {
      details.addEventListener('toggle', resolve, { once: true });
    });
    // Opening fires the element's own toggle event, as a click on the summary would.
    details.open = true;
    await toggled;
    await settle(fixture);
  };
  return { fixture, http, root, text, answer, open };
}

const a1 = document({ workerId: 'w2', kind: 'a1', issuingCountry: 'PL' });

describe('ReadyCheckSection', () => {
  it('reads nothing until opened, then checks tomorrow: one ready, one question, one gap', async () => {
    const { fixture, http, root, text, answer, open } = await render();
    http.expectNone(() => true);
    await open();
    answer(TOMORROW, [a1]);
    await settle(fixture);
    expect(root.querySelector('[aria-pressed="true"]')?.textContent.trim()).toBe('Tomorrow');
    expect(text()).toContain('1 gaps and 1 open questions.');
    expect(text()).toContain('this check reads the draft');
    const items = [...root.querySelectorAll('.items li')].map((item) =>
      item.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(items).toEqual([
      'Gap Mill Road: no declaration of works recorded for this day, so its obligations cannot be decided. Record the declaration on the site page. Open the site',
      'Not decided Piotr (synthetic): posted to Belgium, with no current Limosa declaration recorded. Ask your adviser whether one applies, and record the reference in the dossier. Open the dossier',
    ]);
    expect(root.querySelector('.items a')?.getAttribute('href')).toBe('/sites/s2');
    expect(text()).toContain('Ready: Ana (synthetic), Ben (synthetic).');
    expect(text()).toContain('Sites ready: Harbour Lane.');
    expect(text()).toContain('never says that a declaration, Limosa notification or Dimona exists');
    http.verify();
  });

  it('clears an item once its reference is recorded, on the next read', async () => {
    const { fixture, http, root, text, answer, open } = await render();
    await open();
    answer(TOMORROW, [a1]);
    await settle(fixture);
    expect(text()).toContain('Piotr (synthetic)');
    // Today, after the Limosa reference has been recorded in the dossier.
    [...root.querySelectorAll<HTMLButtonElement>('.days button')][0]?.click();
    await settle(fixture);
    answer(TODAY, [a1, document({ workerId: 'w2', kind: 'limosa', reference: 'SYNTH-L-1' })]);
    await settle(fixture);
    expect(root.querySelector('[aria-pressed="true"]')?.textContent.trim()).toBe('Today');
    expect(text()).toContain('1 gaps and 0 open questions.');
    expect(text()).toContain('Ready: Ana (synthetic), Piotr (synthetic), Ben (synthetic).');
    http.verify();
  });

  it('lists a qualification the company requires on the site as a gap (BC8, ADR 0039)', async () => {
    const { fixture, http, root, text, answer, open } = await render();
    await open();
    answer(TOMORROW, [a1], {
      requirements: [{ worksiteId: 's1', kinds: ['work-at-height'], version: 1 }],
      qualifications: [
        {
          id: 'q1',
          workerId: 'w2',
          kind: 'work-at-height',
          label: null,
          issuer: null,
          reference: null,
          obtainedOn: '2020-01-01',
          validUntil: null,
          exemptionReason: null,
          withdrawnOn: null,
          version: 1,
        },
      ],
    });
    await settle(fixture);
    expect(text()).toContain('2 gaps and 1 open questions.');
    const items = [...root.querySelectorAll('.items li')].map((item) =>
      item.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(items).toContain(
      'Gap Ana (synthetic): lacks what your company requires at Harbour Lane: Working at height: not recorded. Record it in the dossier, or plan someone else. Open the dossier',
    );
    expect(text()).toContain('Ready: Ben (synthetic).');
    http.verify();
  });

  it('names a site whose permit ended before the day, and clears it once the permit is extended (BC16)', async () => {
    const { fixture, http, root, text, answer, open } = await render();
    await open();
    const container: SitePermit = {
      id: 'p1',
      worksiteId: 's1',
      kind: 'container',
      label: null,
      authority: 'Exampletown (synthetic)',
      reference: null,
      validFrom: shiftDays(TOMORROW, -10),
      validUntil: shiftDays(TOMORROW, -3),
      conditions: null,
      version: 1,
    };
    answer(TOMORROW, [a1], undefined, [container]);
    await settle(fixture);
    const items = [...root.querySelectorAll('.items li')].map((item) =>
      item.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(items[0]).toContain(
      'Harbour Lane: the permit “Container on the public road” recorded for this site ended on',
    );
    expect(text()).not.toContain('Sites ready: Harbour Lane.');
    // Tomorrow again, after the permit was extended on the site page.
    [...root.querySelectorAll<HTMLButtonElement>('.days button')][1]?.click();
    await settle(fixture);
    answer(TOMORROW, [a1], undefined, [
      { ...container, validUntil: shiftDays(TOMORROW, 4), version: 2 },
    ]);
    await settle(fixture);
    expect(text()).not.toContain('Container on the public road');
    expect(text()).toContain('Sites ready: Harbour Lane.');
    http.verify();
  });

  it('shows the reason when a read is refused', async () => {
    const { fixture, http, root, open } = await render();
    await open();
    http
      .expectOne(`/api/v1/plan?from=${TOMORROW}&to=${TOMORROW}`)
      .flush({ reason: 'forbidden' }, { status: 403, statusText: 'Forbidden' });
    for (const url of [
      '/api/v1/workers',
      '/api/v1/dossier',
      '/api/v1/worksites',
      '/api/v1/site-permits',
    ])
      http.expectOne(url).flush({});
    http.expectOne(`/api/v1/compliance?date=${TOMORROW}`).flush({});
    http.expectOne('/api/v1/safety').flush({});
    await settle(fixture);
    expect(root.querySelector('[role=alert]')).not.toBeNull();
    expect(root.querySelector('.items')).toBeNull();
  });
});
