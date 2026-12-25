import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import type { MyDay } from '../api/models';
import { CrewPermits } from './crew-permits';
import { guidingLines, guidingTitle } from './guiding-traffic-rules';
import type { CrewSitePermit, SitePermit } from './site-permit-rules';
import { SitePermits } from './site-permits';

// BC16, ADR 0167: the signal person's checklist and the permit's PDF; synthetic data.
const UNTIL = '2027-05-31';
const FROM = '2027-06-01';

describe('guidingLines', () => {
  const laws = (region: Parameters<typeof guidingLines>[0], day: string): string[] =>
    guidingLines(region, day)
      .filter((line) => line.law)
      .map((line) => line.text);
  const texts = (region: Parameters<typeof guidingLines>[0], day: string): string[] =>
    guidingLines(region, day).map((line) => line.text);

  it('changes the disc, the vest, the powers and the title on 1 June 2027', () => {
    expect(texts('flanders', UNTIL)).toContain('guiding.disc.until');
    expect(texts('flanders', UNTIL)).toContain('guiding.powers.until');
    // Today no text asks a vest of this person: advice only.
    expect(laws('flanders', UNTIL)).not.toContain('guiding.vest.until');
    expect(laws('flanders', FROM)).toContain('guiding.vest.flanders');
    expect(texts('flanders', FROM)).toContain('guiding.powers.from');
    expect(guidingTitle(UNTIL)).toBe('guiding.title.until');
    expect(guidingTitle(FROM)).toBe('guiding.title.from');
  });

  it('asks 18 years and forbids traffic lights by law only in Brussels from 1 June 2027', () => {
    expect(texts('brussels', FROM)).toContain('guiding.age18');
    expect(laws('brussels', FROM)).toContain('guiding.lights');
    for (const [region, day] of [
      ['brussels', UNTIL],
      ['flanders', FROM],
      ['wallonia', FROM],
      [null, FROM],
    ] as const) {
      expect(texts(region, day)).toContain('guiding.young');
      expect(texts(region, day)).not.toContain('guiding.age18');
      expect(laws(region, day)).not.toContain('guiding.lights');
    }
  });

  it('keeps both sides for Brussels, and the daily check as law for Wallonia', () => {
    expect(laws('brussels', UNTIL)).toContain('guiding.bothSides');
    expect(texts(null, UNTIL)).not.toContain('guiding.bothSides');
    expect(laws('wallonia', FROM)).toContain('guiding.check');
    expect(laws('flanders', UNTIL)).not.toContain('guiding.check');
  });

  it('names the duties on signs as law only while a text read carries them', () => {
    expect(laws('flanders', UNTIL)).toContain('guiding.permitKept');
    expect(laws('wallonia', UNTIL)).not.toContain('guiding.permitKept');
    expect(laws(null, UNTIL)).toContain('guiding.permitShown');
    expect(laws('flanders', FROM)).not.toContain('guiding.signsFirst');
    expect(laws('wallonia', FROM)).toContain('guiding.signsFirst');
  });
});

const TODAY = localToday('Europe/Brussels');
const DAY: MyDay = {
  date: TODAY,
  worker: { id: 'w', displayName: 'Robin Worker' },
  assignments: [
    {
      assignmentId: 'a1',
      siteRole: 'crew',
      worksite: { id: 's1', label: 'Harbour Lane', address: '', timezone: 'Europe/Brussels' },
    },
  ],
};
const CREW: CrewSitePermit = {
  id: 'p1',
  worksiteId: 's1',
  kind: 'road-closure',
  label: null,
  reference: null,
  validFrom: shiftDays(TODAY, -1),
  validUntil: shiftDays(TODAY, 4),
  conditions: null,
  region: 'brussels',
};
const PERMIT: SitePermit = {
  ...CREW,
  authority: null,
  noticePostedOn: null,
  startLetterSentOn: null,
  mustStartBy: null,
  gipodReference: null,
  gipodRequestedOn: null,
  gipodEnteredOn: null,
  hasFile: false,
  version: 1,
};

describe('the checklist on Today', () => {
  async function render(permit: CrewSitePermit, signalChecklist: boolean): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(CrewPermits);
    fixture.componentRef.setInput('day', DAY);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController)
      .expectOne('/api/v1/me/site-permits')
      .flush({ date: TODAY, permits: [permit], signalChecklist });
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }

  it('shows it beside a street permit when the company chose it, with nothing to tick', async () => {
    const root = await render(CREW, true);
    const guiding = root.querySelector('[data-guiding]');
    expect(guiding?.textContent).toContain('Guiding traffic at our works');
    expect(guiding?.textContent).toContain('no lawyer checked it');
    expect(root.querySelectorAll('input, button')).toHaveLength(0);
  });

  it('leaves it out by default', async () => {
    expect((await render(CREW, false)).querySelector('[data-guiding]')).toBeNull();
  });

  it('leaves it out for a permit that is not for the street', async () => {
    const other = { ...CREW, kind: 'other', label: 'Planning permit' } as const;
    expect((await render(other, true)).querySelector('[data-guiding]')).toBeNull();
  });
});

describe('the permit file on the site page', () => {
  let fixture: ComponentFixture<SitePermits>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(
    canManage: boolean,
    permit: SitePermit,
    signalChecklist = false,
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SitePermits);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('canManage', canManage);
    fixture.detectChanges();
    await answer(permit, signalChecklist);
    root = fixture.nativeElement as HTMLElement;
  }

  async function answer(permit: SitePermit, signalChecklist = false): Promise<void> {
    http
      .expectOne('/api/v1/site-permits?worksiteId=s1')
      .flush({ permits: [permit], reminderDays: 14, signalChecklist });
    await settle(fixture);
  }

  function choose(file: File): void {
    const field = root.querySelector<HTMLInputElement>('input[type="file"]');
    if (field === null) throw new Error('no file field');
    Object.defineProperty(field, 'files', { value: [file], configurable: true });
    field.dispatchEvent(new Event('change'));
  }

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('gives a supervisor the download and the note, and nothing to change', async () => {
    await render(false, { ...PERMIT, hasFile: true });
    expect(root.querySelector('a.file')?.getAttribute('href')).toBe('/api/v1/site-permits/p1/file');
    expect(root.querySelector('[data-file-note]')?.textContent).toContain('a copy to read');
    expect(root.querySelectorAll('button, input')).toHaveLength(0);
  });

  it('stores a chosen PDF and shows the download', async () => {
    await render(true, PERMIT);
    expect(root.querySelector('a.file')).toBeNull();
    choose(new File(['%PDF-1.7 synthetic'], 'permit.pdf', { type: 'application/pdf' }));
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/site-permits/p1/file' });
    expect((request.request.body as Blob).type).toBe('application/pdf');
    request.flush({ ...PERMIT, hasFile: true });
    await settle(fixture);
    await answer({ ...PERMIT, hasFile: true });
    expect(root.textContent).toContain('PDF stored, encrypted.');
    expect(root.querySelector('a.file')).not.toBeNull();
  });

  it('refuses a file above 5 MB before sending it', async () => {
    await render(true, PERMIT);
    choose(new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'permit.pdf'));
    await settle(fixture);
    http.expectNone('/api/v1/site-permits/p1/file');
    expect(root.textContent).toContain('empty or larger than 5 MB');
  });

  it('explains what the server refuses', async () => {
    await render(true, PERMIT);
    choose(new File(['text'], 'permit.pdf'));
    http
      .expectOne({ method: 'PUT', url: '/api/v1/site-permits/p1/file' })
      .flush(
        { error: 'invalid', field: 'file', reason: 'type' },
        { status: 422, statusText: 'Unprocessable' },
      );
    await settle(fixture);
    expect(root.textContent).toContain('This file is not a PDF.');
  });

  it('removes only the PDF after a question', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    await render(true, { ...PERMIT, hasFile: true });
    root
      .querySelector<HTMLButtonElement>('button[aria-label="Remove the PDF of “Road closure”"]')
      ?.click();
    http.expectOne({ method: 'DELETE', url: '/api/v1/site-permits/p1/file' }).flush(PERMIT);
    await settle(fixture);
    await answer(PERMIT);
    expect(root.textContent).toContain('PDF removed.');
  });

  it('offers the checklist to print when the company chose it', async () => {
    await render(false, PERMIT, true);
    const paper = root.querySelector('flie-print-paper + .paper-doc');
    expect(paper?.textContent).toContain('Guiding traffic at our works');
  });
});
