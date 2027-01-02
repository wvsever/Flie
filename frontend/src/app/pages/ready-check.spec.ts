import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import {
  compliance,
  document,
  evaluation,
  readyAnswer,
  shift,
  site,
  worker,
  worksite,
} from '../testing/ready-check';
import { ReadyCheckSection } from './ready-check';
import type { ReadyDocument, ReadySafety, ReadyWelcome } from './ready-check-rules';
import type { SitePermit } from './site-permit-rules';

const TODAY = localToday('Europe/Brussels');
const TOMORROW = shiftDays(TODAY, 1);

async function render(fragment: string | null = null) {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([]),
      { provide: ActivatedRoute, useValue: { snapshot: { fragment } } },
    ],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(ReadyCheckSection);
  fixture.detectChanges();
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  /** Answers the two reads for a day, with the given dossier, safety records and site permits. */
  const answer = (
    date: string,
    documents: readonly ReadyDocument[],
    safety: ReadySafety = { qualifications: [], requirements: [] },
    permits: readonly SitePermit[] = [],
    plan: 'draft' | 'published' = 'draft',
  ) => {
    http.expectOne(`/api/v1/ready-check?date=${date}`).flush(
      readyAnswer({
        date,
        plan,
        unpublished: plan === 'draft',
        shifts: [
          shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane', date),
          shift('w2', 'Piotr (synthetic)', 's1', 'Harbour Lane', date),
          shift('w3', 'Ben (synthetic)', 's2', 'Mill Road', date),
        ],
        workers: [
          worker('w1', 'Ana (synthetic)', 'domestic'),
          worker('w2', 'Piotr (synthetic)', 'posted'),
          worker('w3', 'Ben (synthetic)', 'domestic'),
        ],
        documents,
        worksites: [worksite('s1', 'Harbour Lane'), worksite('s2', 'Mill Road')],
        permits,
        safety,
      }),
    );
    http
      .expectOne(`/api/v1/compliance?date=${date}`)
      .flush(compliance([site('s1', 'Harbour Lane', 'd1'), site('s2', 'Mill Road', null)]));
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
      'Not decided Piotr (synthetic): posted to Belgium, with no current Limosa declaration recorded. Ask for this person’s Limosa receipt, the L-1 document, before the first day, and record its reference in the dossier. If none is shown before work starts, your company reports this person’s identity data itself: in the social security portal, under Limosa, the report the RSZ instructions name “ontbreken van formulier L-1” (missing L-1 form). Keep the receipt you get for your own report: you must be able to show it to an inspector. Open the dossier',
    ]);
    // The rest is said once under the list (ADR 0032 amendment of 5 December 2026).
    const notes = [...root.querySelectorAll('.notes li')].map((note) => note.textContent.trim());
    expect(notes).toHaveLength(3);
    expect(notes[0]).toContain('workers of subcontractors further down');
    expect(notes[1]).toContain('with RSVZ in place of RSZ');
    expect(notes[2]).toContain('does not cover construction work');
    expect(text()).not.toContain('not required');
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
    expect(root.querySelector('.notes')).toBeNull();
    expect(text()).toContain('Ready: Ana (synthetic), Piotr (synthetic), Ben (synthetic).');
    http.verify();
  });

  it('keeps today when the answer for tomorrow arrives last', async () => {
    const { fixture, http, root, text, answer, open } = await render();
    await open();
    [...root.querySelectorAll<HTMLButtonElement>('.days button')][0]?.click();
    await settle(fixture);
    answer(TODAY, [a1, document({ workerId: 'w2', kind: 'limosa', reference: 'SYNTH-L-1' })]);
    await settle(fixture);
    answer(TOMORROW, [a1]);
    await settle(fixture);
    expect(root.querySelector('[aria-pressed="true"]')?.textContent.trim()).toBe('Today');
    expect(text()).toContain('1 gaps and 0 open questions.');
    http.verify();
  });

  it('asks for the report without delay when the Limosa item is for today (ADR 0032, 6 December 2026)', async () => {
    const { fixture, http, text, answer, open } = await render();
    await open();
    answer(TOMORROW, [a1]);
    await settle(fixture);
    expect(text()).not.toContain('make it at once');
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.days button')
      ?.click();
    await settle(fixture);
    answer(TODAY, [a1]);
    await settle(fixture);
    expect(text()).toContain(
      'The report was due before the work began. If work has already started without a receipt, make it at once.',
    );
    http.verify();
  });

  it('lists a qualification the company requires on the site as a gap (BC8, ADR 0039)', async () => {
    const { fixture, http, root, text, answer, open } = await render();
    await open();
    answer(TOMORROW, [a1], {
      requirements: [{ worksiteId: 's1', kinds: ['work-at-height'], version: 1 }],
      qualifications: [
        { workerId: 'w2', kind: 'work-at-height', obtainedOn: '2020-01-01', validUntil: null },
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
      noticePostedOn: null,
      startLetterSentOn: null,
      mustStartBy: null,
      gipodReference: null,
      gipodRequestedOn: null,
      gipodEnteredOn: null,
      hasFile: false,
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
      .expectOne(`/api/v1/ready-check?date=${TOMORROW}`)
      .flush({ reason: 'forbidden' }, { status: 403, statusText: 'Forbidden' });
    http.expectOne(`/api/v1/compliance?date=${TOMORROW}`).flush({});
    await settle(fixture);
    expect(root.querySelector('[role=alert]')).not.toBeNull();
    expect(root.querySelector('.items')).toBeNull();
  });

  it("shows a supervisor's check on the published plan, with person gaps left to the office", async () => {
    const { fixture, http, root, text, answer, open } = await render();
    await open();
    answer(TOMORROW, [], undefined, [], 'published');
    await settle(fixture);
    expect(text()).toContain('reads the published plan, for the sites you supervise');
    expect(text()).not.toContain('this check reads the draft');
    expect(text()).toContain('ask them to fill a gap about a person');
    const links = [...root.querySelectorAll('.items a')].map((a) => a.getAttribute('href'));
    // Only the site has a link: the dossier and Workers are the office's pages.
    expect(links).toEqual(['/sites/s2']);
    expect(text()).toContain('Piotr (synthetic)');
    http.verify();
  });

  it('shows a supervisor the notes about apprentices the server gives (ADR 0144)', async () => {
    const { fixture, http, root, open } = await render();
    await open();
    http.expectOne(`/api/v1/ready-check?date=${TOMORROW}`).flush({
      ...readyAnswer({
        date: TOMORROW,
        plan: 'published',
        shifts: [shift('w1', 'Noa (synthetic)', 's1', 'Harbour Lane', TOMORROW)],
        workers: [worker('w1', 'Noa (synthetic)', 'domestic')],
        worksites: [worksite('s1', 'Harbour Lane')],
      }),
      apprenticeNotes: [{ workerId: 'w1', kind: 'mentor-absent' }],
    });
    http
      .expectOne(`/api/v1/compliance?date=${TOMORROW}`)
      .flush(compliance([site('s1', 'Harbour Lane', 'd1')]));
    await settle(fixture);
    expect(root.querySelector('[data-apprentice-notes]')?.textContent).toContain(
      'Noa (synthetic): the mentor is not planned on the same site on',
    );
    http.verify();
  });

  it('tells the company to declare when it is the posted worker’s employer, and asks for an A1 apart', async () => {
    const { fixture, http, root, open } = await render();
    await open();
    const posted = worker('w2', 'Piotr (synthetic)', 'posted');
    http.expectOne(`/api/v1/ready-check?date=${TOMORROW}`).flush(
      readyAnswer({
        date: TOMORROW,
        shifts: [shift('w2', 'Piotr (synthetic)', 's1', 'Harbour Lane', TOMORROW)],
        workers: [
          {
            ...posted,
            engagements: posted.engagements.map((engagement) => ({
              ...engagement,
              ownCompany: true,
            })),
          },
        ],
        worksites: [worksite('s1', 'Harbour Lane')],
      }),
    );
    http
      .expectOne(`/api/v1/compliance?date=${TOMORROW}`)
      .flush(compliance([site('s1', 'Harbour Lane', 'd1')]));
    await settle(fixture);
    const items = [...root.querySelectorAll('.items li')].map((item) =>
      item.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(items).toEqual([
      'Not decided Piotr (synthetic): recorded as posted to Belgium with your company as employer, with no current Limosa declaration recorded. According to the RSZ, Limosa in principle concerns workers not subject to Belgian social security; the Act covers a person who usually works in, or was recruited in, another country. First check that this person really is posted to Belgium; if so, make the Limosa declaration before the work starts, and record its reference in the dossier. Open the dossier',
      'Not decided Piotr (synthetic): posted to Belgium, with no current A1 certificate recorded. Ask your adviser whether one applies, and record the reference in the dossier. Open the dossier',
    ]);
    // Only the exemptions note: the others concern another employer's worker.
    const notes = [...root.querySelectorAll('.notes li')].map((note) => note.textContent.trim());
    expect(notes).toHaveLength(1);
    expect(notes[0]).toContain('set the engagement to exempt in the dossier');
    http.verify();
  });

  it('opens itself on today when the Overview links to #ready-today', async () => {
    const { fixture, http, root } = await render('ready-today');
    await settle(fixture);
    expect(root.querySelector('details')?.open).toBe(true);
    http.expectOne(`/api/v1/ready-check?date=${TODAY}`);
    http.expectOne(`/api/v1/compliance?date=${TODAY}`);
    expect(root.querySelector('[aria-pressed="true"]')?.textContent.trim()).toBe('Today');
  });
});

// BC28, ADR 0048: the question for an own worker on a site abroad, and the note said once.
describe('ReadyCheckSection for a site outside Belgium', () => {
  it('names the country, links to the dossier and says once that Belgian obligations are not shown', async () => {
    const { fixture, http, root, text, open } = await render();
    await open();
    const ownWorker = (id: string) => ({
      id,
      displayName: id,
      active: true,
      engagements: [
        {
          startsOn: '2026-01-01',
          endsOn: null,
          postingStatus: 'domestic' as const,
          ownCompany: true,
        },
      ],
    });
    http.expectOne(`/api/v1/ready-check?date=${TOMORROW}`).flush(
      readyAnswer({
        date: TOMORROW,
        shifts: [
          shift('w1', 'Ana (synthetic)', 's9', 'Breda works', TOMORROW),
          shift('w2', 'Ben (synthetic)', 's9', 'Breda works', TOMORROW),
        ],
        workers: [ownWorker('w1'), ownWorker('w2')],
        documents: [{ ...document({ workerId: 'w1', kind: 'a1', issuingCountry: 'BE' }) }],
        worksites: [worksite('s9', 'Breda works', { country: 'NL', region: null })],
        abroad: {
          from: '2025-01-01',
          days: [
            { workerId: 'w1', country: 'NL', date: '2025-03-10', source: 'worked' },
            { workerId: 'w1', country: 'NL', date: TOMORROW, source: 'planned' },
          ],
          stays: [
            {
              worksiteId: 's9',
              workerId: 'w3',
              workerName: 'Cas (synthetic)',
              firstOn: '2025-04-01',
              lastOn: '2026-01-30',
            },
            {
              worksiteId: 's9',
              workerId: 'w2',
              workerName: 'Ben (synthetic)',
              firstOn: TOMORROW,
              lastOn: TOMORROW,
            },
          ],
        },
      }),
    );
    http
      .expectOne(`/api/v1/compliance?date=${TOMORROW}`)
      .flush(compliance([site('s9', 'Breda works', null)]));
    await settle(fixture);
    expect(text()).toContain('0 gaps and 1 open questions.');
    const items = [...root.querySelectorAll('.items li')].map((item) =>
      item.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(items).toEqual([
      'Not decided Ben (synthetic): planned on a site outside Belgium (Netherlands), with no A1 certificate issued by Belgium recorded as valid on this day. Ask your social secretariat or adviser whether one is needed, and record it in the dossier with Belgium as the issuing country. Open the dossier',
    ]);
    expect(text()).toContain('Outside Belgium: Breda works.');
    expect(text()).toContain('declare the posting before the work starts');
    expect(text()).toContain('more than four weeks in a row');
    expect(text()).not.toContain('declaration of works recorded');
    // ADR 0048 amendment of 7 December 2026: the months abroad, against art. 12's 24 months.
    expect(text()).toContain('Months on sites abroad');
    expect(text()).toContain(
      'Ana (synthetic) in Netherlands: months with a day planned or worked there since January 2025: 2 (still ahead: 0).',
    );
    expect(text()).toContain(
      'Ben (synthetic) in Netherlands: months with a day planned or worked there since January 2025: 0 (still ahead: 0).',
    );
    expect(text()).toContain('no more than 24 months');
    expect(text()).toContain('This is not the 24 months of a Limosa declaration');
    // ADR 0048 amendment of 23 December 2026: asked, not decided, with the official request page.
    expect(text()).toContain('Possible replacement of a posted worker');
    expect(text()).toMatch(
      /Ben \(synthetic\)’s first day planned or worked at Breda works is .*, after the last planned day there of Cas \(synthetic\) \(30 Jan 2026\)\./,
    );
    expect(root.querySelector<HTMLAnchorElement>('a[target="_blank"]')?.href).toBe(
      'https://www.socialsecurity.be/site_nl/employer/applics/gotot/index.htm',
    );
  });

  // BC23, ADR 0046 amendment of 7 December 2026.
  it('names a prior notice and a coordinator the site’s facts call for, with who appoints', async () => {
    const { fixture, http, root, open } = await render();
    await open();
    http.expectOne(`/api/v1/ready-check?date=${TOMORROW}`).flush(
      readyAnswer({
        date: TOMORROW,
        shifts: [shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane', TOMORROW)],
        workers: [worker('w1', 'Ana (synthetic)', 'domestic')],
        worksites: [worksite('s1', 'Harbour Lane')],
        coordination: [
          {
            worksiteId: 's1',
            startsOn: TOMORROW,
            surface: '500-or-more',
            annexV: false,
            riskActivities: ['burial-sinking-falling'],
            workingDays: 8,
            peakWorkers: 4,
            manDays: null,
            contractors: 2,
            noticeSentOn: null,
            coordinatorAppointedOn: null,
          },
        ],
      }),
    );
    http
      .expectOne(`/api/v1/compliance?date=${TOMORROW}`)
      .flush(compliance([site('s1', 'Harbour Lane', 'd1')]));
    await settle(fixture);
    const items = [...root.querySelectorAll('.items li')].map((item) =>
      item.textContent.replace(/\s+/g, ' ').trim(),
    );
    expect(items).toHaveLength(2);
    expect(items[0]).toContain(
      'Gap Harbour Lane: the facts recorded for this site make a prior notice to the labour inspection appear to be needed (royal decree of 25 January 2001, art. 45)',
    );
    expect(items[1]).toContain(
      'no appointment is recorded. Record the appointment on the site page. The principal appoints, from 500 m² or for annex V works (art. 15).',
    );
    expect(root.querySelector('.items a')?.getAttribute('href')).toBe('/sites/s1');
  });
});

// BC44, ADR 0065: a newcomer's first shift shows "welcome not recorded"; the supervisor picks
// the accompanying colleague and ticks the statement, and the line clears with a statement.
describe('ReadyCheckSection for a new worker', () => {
  it('records the welcome, clears the line and offers the dated statement', async () => {
    const { fixture, http, root, text, open } = await render();
    await open();
    const welcome = (record: ReadyWelcome['record']): ReadyWelcome[] => [
      { workerId: 'w1', engagementId: 'g-w1', startsOn: TOMORROW, agency: false, record },
      { workerId: 'w2', engagementId: 'g-w2', startsOn: '2026-01-01', agency: false, record: null },
    ];
    const reply = (record: ReadyWelcome['record']) => {
      http.expectOne(`/api/v1/ready-check?date=${TOMORROW}`).flush(
        readyAnswer({
          date: TOMORROW,
          plan: 'published',
          shifts: [
            shift('w1', 'Noa (synthetic)', 's1', 'Harbour Lane', TOMORROW),
            shift('w2', 'Ben (synthetic)', 's1', 'Harbour Lane', TOMORROW),
          ],
          workers: [
            worker('w1', 'Noa (synthetic)', 'domestic'),
            worker('w2', 'Ben (synthetic)', 'domestic'),
          ],
          worksites: [worksite('s1', 'Harbour Lane')],
          welcome: welcome(record),
        }),
      );
      http
        .expectOne(`/api/v1/compliance?date=${TOMORROW}`)
        .flush(compliance([site('s1', 'Harbour Lane', 'd1')]));
    };
    reply(null);
    await settle(fixture);
    expect(text()).toContain('Noa (synthetic): new worker: welcome not recorded.');
    // The supervisor can fill this gap: no "ask the office" note for it.
    expect(text()).not.toContain('ask them to fill a gap about a person');
    expect(root.querySelectorAll('flie-ready-welcome')).toHaveLength(1);

    const select = root.querySelector<HTMLSelectElement>('#welcome-colleague-g-w1');
    if (select === null) throw new Error('no colleague select');
    expect([...select.options].map((option) => option.textContent.trim())).toEqual([
      'Choose a colleague',
      'Ben (synthetic)',
    ]);
    select.value = 'w2';
    select.dispatchEvent(new Event('change'));
    const tick = root.querySelector<HTMLInputElement>('.welcome-entry input[type=checkbox]');
    if (tick === null) throw new Error('no tick');
    tick.checked = true;
    tick.dispatchEvent(new Event('change'));
    await settle(fixture);
    root.querySelector<HTMLFormElement>('.welcome-entry form')?.requestSubmit();
    await settle(fixture);
    const saved = http.expectOne('/api/v1/welcome-records');
    expect(saved.request.method).toBe('POST');
    expect(saved.request.body).toMatchObject({
      engagementId: 'g-w1',
      accompaniedByWorkerId: 'w2',
      welcomedOn: TODAY,
      informationGiven: true,
    });
    saved.flush({ welcome: {} }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    reply({
      id: 'r1',
      welcomedOn: TODAY,
      accompaniedById: 'w2',
      accompaniedByName: 'Ben (synthetic)',
      organiserName: 'Sam Supervisor (synthetic)',
      recordedAt: `${TODAY}T07:00:00Z`,
      version: 1,
    });
    await settle(fixture);
    expect(text()).not.toContain('welcome not recorded');
    expect(text()).toContain('Ready: Noa (synthetic), Ben (synthetic).');
    expect(text()).toContain('organised by Sam Supervisor (synthetic), accompanied by Ben');
    const statement = root.querySelector('.welcome-statement')?.textContent.replace(/\s+/g, ' ');
    expect(statement).toContain('Sam Supervisor (synthetic) organised the welcome of Noa');
    expect(statement).toContain('Signature of Sam Supervisor (synthetic):');
    expect(statement).toContain('not FOD WASO’s model');
    expect(
      [...root.querySelectorAll('.welcome-entry button')].map((b) => b.textContent.trim()),
    ).toEqual(['Print the statement', 'Withdraw']);
    http.verify();
  });

  it('suggests the mentor from the list of apprentices as the colleague (ADR 0180)', async () => {
    const { fixture, http, root, open } = await render();
    await open();
    http.expectOne(`/api/v1/ready-check?date=${TOMORROW}`).flush({
      ...readyAnswer({
        date: TOMORROW,
        shifts: [
          shift('w1', 'Noa (synthetic)', 's1', 'Harbour Lane', TOMORROW),
          shift('w2', 'Ben (synthetic)', 's1', 'Harbour Lane', TOMORROW),
        ],
        workers: [
          worker('w1', 'Noa (synthetic)', 'domestic'),
          worker('w2', 'Ben (synthetic)', 'domestic'),
        ],
        worksites: [worksite('s1', 'Harbour Lane')],
        welcome: [
          { workerId: 'w1', engagementId: 'g1', startsOn: TOMORROW, agency: false, record: null },
        ],
      }),
      apprentices: true,
    });
    http
      .expectOne(`/api/v1/compliance?date=${TOMORROW}`)
      .flush(compliance([site('s1', 'Harbour Lane', 'd1')]));
    await settle(fixture);
    http.expectOne('/api/v1/apprentices').flush({
      records: [
        {
          workerId: 'w1',
          mentorWorkerId: 'w2',
          kind: 'alternating',
          startsOn: TOMORROW,
          endsOn: null,
          schoolDays: [],
          adultOn: null,
        },
      ],
    });
    await settle(fixture);
    expect(root.querySelector<HTMLSelectElement>('#welcome-colleague-g1')?.value).toBe('w2');
    expect(root.querySelector('[data-mentor]')?.textContent).toContain('Chosen for you');
    http.verify();
  });

  // BC27, ADR 0069: a marked order planned tomorrow on a Flemish site with no plans day, shown
  // with its source and a link to its ground-works page, also on a supervisor's published check.
  it('shows ground works with no plans recorded as received, with the source and a link', async () => {
    const { fixture, http, root, text, open } = await render();
    await open();
    http.expectOne(`/api/v1/ready-check?date=${TOMORROW}`).flush(
      readyAnswer({
        date: TOMORROW,
        plan: 'published',
        groundWorks: [
          {
            workOrderId: 'o1',
            title: 'Trench (synthetic)',
            worksiteId: 's1',
            worksiteLabel: 'Harbour Lane',
            region: 'flanders',
            country: 'BE',
            plansReceived: false,
          },
          {
            workOrderId: 'o2',
            title: 'Cable route (synthetic)',
            worksiteId: 's2',
            worksiteLabel: 'Mill Road',
            region: 'wallonia',
            country: 'BE',
            plansReceived: false,
          },
        ],
      }),
    );
    http.expectOne(`/api/v1/compliance?date=${TOMORROW}`).flush(compliance([]));
    await settle(fixture);
    expect(text()).toContain('1 gaps and 0 open questions.');
    expect(text()).toContain(
      'Trench (synthetic): Ground works planned at Harbour Lane, no plans recorded as received.',
    );
    expect(text()).toContain('KLIP decree, art. 11, § 2, in force at least since 1 January 2016');
    expect(text()).toContain('Not validated by a specialist.');
    expect(text()).not.toContain('Cable route');
    expect(text()).not.toMatch(/fine|penalt|€/i);
    expect(root.querySelector('.items a')?.getAttribute('href')).toBe(
      '/work-orders/o1/ground-works',
    );
    http.verify();
  });

  it('names what a direct subcontractor in Flanders has no day recorded for, with the source', async () => {
    const { fixture, http, root, text, open } = await render();
    await open();
    http.expectOne(`/api/v1/ready-check?date=${TOMORROW}`).flush(
      readyAnswer({
        date: TOMORROW,
        shifts: [shift('w1', 'Ana (synthetic)', 's1', 'Harbour Lane', TOMORROW)],
        workers: [worker('w1', 'Ana (synthetic)', 'domestic')],
        worksites: [worksite('s1', 'Harbour Lane')],
        chainChecks: [
          {
            partyId: 'c1',
            name: 'Roofing (synthetic)',
            worksiteIds: ['s1'],
            statementReceived: false,
            documentsSettled: false,
          },
        ],
      }),
    );
    http
      .expectOne(`/api/v1/compliance?date=${TOMORROW}`)
      .flush(
        compliance([
          site('s1', 'Harbour Lane', 'd1', [
            evaluation({ obligation: 'declaration-of-works', state: 'required' }),
          ]),
        ]),
      );
    await settle(fixture);
    expect(text()).toContain('0 gaps and 1 open questions.');
    expect(text()).toContain(
      'your direct subcontractor “Roofing (synthetic)” has no day recorded for its written statement and its documents about workers from outside the EU.',
    );
    expect(text()).toContain('Flemish art. 12/4, § 1');
    expect(text()).toContain('not validated by a specialist');
    expect(text()).not.toMatch(/fine|penalt|€/i);
    const link = root.querySelector('.items a');
    expect(link?.getAttribute('href')).toBe('/sites');
    expect(link?.textContent).toContain('Open the chain on Sites');
    http.verify();
  });

  it('reads the notes about flexi-job workers only when the answer says the company keeps them', async () => {
    const { fixture, http, root, open } = await render();
    await open();
    http
      .expectOne(`/api/v1/ready-check?date=${TOMORROW}`)
      .flush({ ...readyAnswer({ date: TOMORROW }), flexiJobs: true });
    http.expectOne(`/api/v1/compliance?date=${TOMORROW}`).flush(compliance([]));
    await settle(fixture);
    http.expectOne(`/api/v1/flexi-jobs/day?date=${TOMORROW}`).flush({
      date: TOMORROW,
      workers: [
        {
          workerId: 'w1',
          workerName: 'Ana (synthetic)',
          firstDay: TOMORROW,
          agreementSignedOn: null,
          checkedQuarters: [
            `${TOMORROW.slice(0, 4)}-Q${Math.ceil(Number(TOMORROW.slice(5, 7)) / 3)}`,
          ],
          pensioner: 'yes',
          basicSafety: true,
          shifts: [],
          starts: [],
        },
      ],
    });
    await settle(fixture);
    expect(root.querySelector('[data-flexi-day]')?.textContent).toContain(
      'No framework agreement recorded',
    );
    http.verify();
  });
});
