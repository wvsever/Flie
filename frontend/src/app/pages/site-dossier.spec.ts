import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { SiteDossier } from '../api/models';
import { settle } from '../testing/settle';
import { SiteDossierCard, siteDossierLines } from './site-dossier';

// BC4, ADR 0031 amendment of 4 December 2026: a supervisor reads, on the site page, the kind and
// days of the papers recorded for the crew and their employers. Validity is worked out here from
// the company's today; nothing is called missing, required or a breach.

const DATE = '2026-12-08';

const ANSWER: SiteDossier = {
  worksiteId: 's1',
  date: DATE,
  crew: [
    {
      workerId: 'posted',
      workerName: 'Piotr (demo)',
      engagement: {
        employerId: 'e1',
        employerName: 'Ironbridge Sub (demo)',
        startsOn: '2026-11-01',
        endsOn: null,
        postingStatus: 'posted',
      },
    },
    {
      workerId: 'bare',
      workerName: 'Lena (demo)',
      engagement: {
        employerId: 'e1',
        employerName: 'Ironbridge Sub (demo)',
        startsOn: '2026-11-01',
        endsOn: null,
        postingStatus: 'posted',
      },
    },
    {
      workerId: 'later',
      workerName: 'Noor (demo)',
      engagement: {
        employerId: 'e2',
        employerName: 'Quayside Works (demo)',
        startsOn: '2026-12-20',
        endsOn: null,
        postingStatus: 'domestic',
      },
    },
    { workerId: 'none', workerName: 'Sam (demo)', engagement: null },
  ],
  documents: [
    {
      workerId: 'posted',
      employerId: null,
      kind: 'a1',
      label: null,
      validFrom: '2026-01-01',
      validUntil: '2026-12-15',
    },
    {
      workerId: 'posted',
      employerId: null,
      kind: 'limosa',
      label: null,
      validFrom: '2026-01-01',
      validUntil: null,
    },
    {
      workerId: 'posted',
      employerId: null,
      kind: 'qualification',
      label: 'Welding (demo)',
      validFrom: '2027-01-01',
      validUntil: null,
    },
    {
      workerId: 'bare',
      employerId: null,
      kind: 'a1',
      label: null,
      validFrom: '2025-01-01',
      validUntil: '2026-11-30',
    },
    {
      workerId: null,
      employerId: 'e1',
      kind: 'liability-insurance',
      label: null,
      validFrom: '2025-01-01',
      validUntil: '2026-12-01',
    },
    {
      workerId: null,
      employerId: 'e2',
      kind: 'accident-insurance',
      label: null,
      validFrom: '2025-01-01',
      validUntil: '2027-12-31',
    },
  ],
};

async function render(answer: SiteDossier | null, status = 200) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(SiteDossierCard);
  fixture.componentRef.setInput('siteId', 's1');
  fixture.detectChanges();
  await settle(fixture);
  const request = http.expectOne('/api/v1/worksites/s1/dossier');
  expect(request.request.method).toBe('GET');
  if (status === 200) request.flush(answer);
  else request.flush({ error: 'not-found' }, { status, statusText: 'Error' });
  await settle(fixture);
  return fixture.nativeElement as HTMLElement;
}

describe('siteDossierLines', () => {
  const lines = siteDossierLines(ANSWER);
  const posted = lines.crew[0];
  const bare = lines.crew[1];
  const later = lines.crew[2];
  const none = lines.crew[3];

  it('works out validity from the answer’s date, not the device’s', () => {
    expect(posted?.papers.map((paper) => [paper.kind, paper.validity])).toEqual([
      ['limosa', 'valid'],
      ['a1', 'ending'],
      ['qualification', 'future'],
    ]);
    expect(bare?.papers.map((paper) => paper.validity)).toEqual(['ended']);
    expect(lines.employers.map((employer) => employer.papers[0]?.validity)).toEqual([
      'ended',
      'valid',
    ]);
  });

  it('lists worker kinds with no entry as not recorded', () => {
    expect(posted?.notRecorded).toEqual(['work-permit']);
    expect(none?.notRecorded).toEqual(['limosa', 'a1', 'work-permit', 'qualification']);
  });

  it('asks a question only for a posted worker with no current Limosa or A1', () => {
    expect(posted?.questions).toEqual([]);
    expect(bare?.questions).toEqual(['limosa', 'a1']);
    expect(later?.questions).toEqual([]);
    expect(none?.questions).toEqual([]);
  });

  it('marks an engagement that starts later and lists each employer once', () => {
    expect(later?.startsLater).toBe(true);
    expect(posted?.startsLater).toBe(false);
    expect(lines.employers.map((employer) => employer.employerName)).toEqual([
      'Ironbridge Sub (demo)',
      'Quayside Works (demo)',
    ]);
  });
});

describe('SiteDossierCard', () => {
  it('shows the crew’s papers with validity in words', async () => {
    const root = await render(ANSWER);
    const text = root.textContent;
    expect(root.querySelector('#site-dossier-heading')?.textContent).toContain('Papers on file');
    expect(root.querySelector('section')?.getAttribute('aria-labelledby')).toBe(
      'site-dossier-heading',
    );
    expect(text).toContain('The office keeps the dossier');
    expect(text).toContain('Employer: Ironbridge Sub (demo). Engaged as: Posted to Belgium.');
    expect(text).toContain('A1 certificate');
    expect(text).toContain('Ends soon');
    expect(text).toContain('Ended');
    expect(text).toContain('Not yet valid');
    expect(text).toContain('Qualification: Welding (demo)');
    expect(text).toContain('Not recorded: Work permit.');
    expect(text).toContain(
      'Posted to Belgium, but no current Limosa declaration or A1 certificate recorded. Ask the office before the work starts.',
    );
    expect(text).toContain('No engagement recorded.');
    expect(text).toContain('Employer: Quayside Works (demo). Engaged as: Employed in Belgium.');
    expect(text).toMatch(/starts .*2026/);
    expect(root.querySelector('#site-dossier-heading')?.tagName).toBe('H2');
    expect(root.querySelectorAll('ul[aria-label^="Papers of"] > li').length).toBe(6);
  });

  it('never says missing, required or breach, and offers no link or button', async () => {
    const root = await render(ANSWER);
    const text = root.textContent.toLowerCase();
    expect(text).not.toContain('missing');
    expect(text).not.toContain('required');
    expect(text).not.toContain('breach');
    expect(root.querySelector('a')).toBeNull();
    expect(root.querySelector('button')).toBeNull();
    expect(root.querySelector('form')).toBeNull();
  });

  it('shows no reference, because the answer carries none', async () => {
    const withExtra = {
      ...ANSWER,
      documents: ANSWER.documents.map((document) => ({ ...document, reference: 'SYNTH-REF-9' })),
    };
    const root = await render(withExtra);
    expect(root.textContent).not.toContain('SYNTH-REF-9');
  });

  it('says when no one is assigned', async () => {
    const root = await render({ ...ANSWER, crew: [], documents: [] });
    expect(root.textContent).toContain('No one is assigned to this site.');
    expect(root.querySelector('ul')).toBeNull();
  });

  it('shows nothing for a site the person cannot read', async () => {
    const root = await render(null, 404);
    expect(root.querySelector('section')).toBeNull();
  });
});
