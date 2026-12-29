import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Session } from '../session/session.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { I18n } from '../i18n/i18n.service';
import { sitesSnagLetter } from '../shared/snags';
import OpenSnagsPage, { type OpenSnags } from './open-snags';

// BC19, ADR 0040: what is still open on all sites; synthetic snags.
type OpenSnag = OpenSnags['snags'][number];
const snag = (id: string, site: string, fields: Partial<OpenSnag> = {}): OpenSnag => ({
  id,
  worksiteId: site,
  siteLabel: `Site ${site} (synthetic)`,
  location: `Room ${id}`,
  description: 'Tile cracked',
  responsibleEmployerId: null,
  responsibleName: null,
  fixBy: null,
  state: 'open',
  ...fields,
});
const roof = { responsibleEmployerId: 'roof', responsibleName: 'Roofing' };

describe('OpenSnagsPage (BC19)', () => {
  async function open(
    shown: Pick<OpenSnags, 'snags' | 'more'>,
    role: 'admin' | 'supervisor' = 'supervisor',
  ) {
    const page: OpenSnags = { ownCompanyId: 'own', ...shown };
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Alex', role });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(OpenSnagsPage);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/open-snags').flush(page);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const choose = (selector: string, value: string, event = 'change'): void => {
      const field = must(root.querySelector<HTMLSelectElement | HTMLInputElement>(selector));
      field.value = value;
      field.dispatchEvent(new Event(event));
      fixture.detectChanges();
    };
    const places = (): (string | undefined)[] =>
      [...root.querySelectorAll('[data-snag] a')].map((link) => link.textContent.trim());
    const button = (name: string): HTMLButtonElement | undefined =>
      [...root.querySelectorAll('button')].find((each) => each.textContent.includes(name));
    return { root, choose, places, button, fixture, http };
  }

  it("shows one company's snags on every site, and opens each on its own site", async () => {
    const { root, choose, places } = await open({
      more: false,
      snags: [
        snag('a', 's1', { ...roof, fixBy: '2020-01-31' }),
        snag('b', 's1'),
        snag('c', 's2', { ...roof, state: 'fixed', fixBy: '2020-01-31' }),
        snag('d', 's2', { ...roof, fixBy: '2999-01-31' }),
      ],
    });
    expect(root.querySelectorAll('[data-site]')).toHaveLength(2);
    expect(root.querySelector('[data-snag] a')?.getAttribute('href')).toBe('/sites/s1#snag-a');
    // One reported fixed is not late.
    expect(root.querySelectorAll('[data-late]')).toHaveLength(1);
    choose('#open-snags-company', 'roof');
    expect(places()).toEqual(['Room a', 'Room c', 'Room d']);
    choose('#open-snags-part', 'late');
    expect(places()).toEqual(['Room a']);
    choose('#open-snags-part', 'fixed');
    expect(places()).toEqual(['Room c']);
    choose('#open-snags-part', 'open');
    choose('#open-snags-company', 'nobody');
    expect(places()).toEqual(['Room b']);
    choose('#open-snags-part', 'late');
    expect(root.textContent).toContain('No snag matches this choice.');
  });

  it("prints one company's list of every site, as the choices leave it", async () => {
    const print = vi.spyOn(window, 'print').mockReturnValue();
    const { root, choose } = await open({
      more: false,
      snags: [
        snag('a', 's1', { ...roof, fixBy: '2030-01-31' }),
        snag('b', 's1'),
        snag('c', 's2', { ...roof, state: 'fixed' }),
      ],
    });
    const paper = must(root.querySelector<HTMLElement>('.print-area'));
    expect(paper.querySelectorAll('tbody tr')).toHaveLength(3);
    expect(paper.querySelectorAll('table:first-of-type th')).toHaveLength(5);
    choose('#open-snags-company', 'roof');
    expect(paper.textContent).toContain('To be fixed by: Roofing · Open and fixed');
    expect(paper.textContent).not.toContain('Room b');
    expect(paper.textContent).toContain('ready by 31 Jan 2030');
    expect(paper.querySelectorAll('table')).toHaveLength(2);
    // The company stands above the tables, not on every line.
    expect(paper.querySelectorAll('table:first-of-type th')).toHaveLength(4);
    const button = must(
      [...root.querySelectorAll('button')].find((each) => each.textContent.includes('Print')),
    );
    button.click();
    await vi.waitFor(() => {
      expect(print).toHaveBeenCalledOnce();
    });
    expect(paper.classList).toContain('printing');
    window.dispatchEvent(new Event('afterprint'));
    expect(paper.classList).not.toContain('printing');
    choose('#open-snags-search', 'site s2', 'input');
    expect(paper.textContent).toContain('Only what matches the search “site s2”.');
    expect(paper.querySelectorAll('tbody tr')).toHaveLength(1);
    choose('#open-snags-search', 'nothing like it', 'input');
    expect(root.querySelector('button')).toBeNull();
    print.mockRestore();
  });

  it('shows the list this phone last read without a signal, and the new one after it', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'u', displayName: 'Alex', role: 'admin' });
    const http = TestBed.inject(HttpTestingController);
    let shown: ComponentFixture<OpenSnagsPage> | undefined;
    const read = async (answer: OpenSnags | number) => {
      shown?.destroy();
      const fixture = TestBed.createComponent(OpenSnagsPage);
      shown = fixture;
      await settle(fixture);
      reply(answer);
      await settle(fixture);
      return { fixture, root: fixture.nativeElement as HTMLElement };
    };
    const reply = (answer: OpenSnags | number): void => {
      const request = http.expectOne('/api/v1/open-snags');
      if (typeof answer !== 'number') request.flush(answer);
      else if (answer === 0) request.error(new ProgressEvent('error'));
      else request.flush(null, { status: answer, statusText: 'Refused' });
    };
    const list = (...snags: OpenSnag[]): OpenSnags => ({ ownCompanyId: 'own', more: false, snags });

    // Nothing kept yet: only the reason.
    expect((await read(0)).root.querySelector('[data-kept]')).toBeNull();
    await read(list(snag('a', 's1', roof)));

    const { fixture, root } = await read(0);
    expect(root.querySelector('[data-kept]')?.textContent).toContain('This phone read the list on');
    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.querySelectorAll('[data-snag]')).toHaveLength(1);
    const company = must(root.querySelector<HTMLSelectElement>('#open-snags-company'));
    company.value = 'roof';
    company.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    // An old list is no base for a letter.
    expect(root.textContent).not.toContain('E-mail to');
    // The browser can say it is online before its network answers: the page tries once more.
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    window.dispatchEvent(new Event('online'));
    await vi.advanceTimersByTimeAsync(0);
    reply(0);
    await vi.advanceTimersByTimeAsync(2000);
    vi.useRealTimers();
    await settle(fixture);
    reply(list(snag('a', 's1', roof), snag('b', 's2', roof)));
    await settle(fixture);
    expect(root.querySelector('[data-kept]')).toBeNull();
    expect(root.querySelectorAll('[data-snag]')).toHaveLength(2);
    expect(root.textContent).toContain('E-mail to Roofing');

    // Who may no longer read it keeps no copy.
    await read(404);
    expect((await read(0)).root.querySelector('[data-snag]')).toBeNull();
  });

  it('starts one letter for all sites of a company, for administrators only', async () => {
    const own = { responsibleEmployerId: 'own', responsibleName: 'Flie Demo' };
    const snags = [
      snag('a', 's1', { ...roof, fixBy: '2030-01-31' }),
      snag('b', 's1'),
      snag('c', 's2', { ...roof, state: 'fixed' }),
      snag('d', 's3', { ...roof, description: 'Gutter\n loose' }),
      snag('e', 's3', own),
    ];
    const lead = await open({ more: false, snags });
    lead.choose('#open-snags-company', 'roof');
    expect(lead.button('E-mail to')).toBeUndefined();
    TestBed.resetTestingModule();

    const cut = await open({ more: true, snags }, 'admin');
    cut.choose('#open-snags-company', 'roof');
    expect(cut.button('E-mail to')).toBeUndefined();
    TestBed.resetTestingModule();

    const { root, choose, button, fixture, http } = await open({ more: false, snags }, 'admin');
    expect(button('E-mail to')).toBeUndefined();
    for (const nobodyToWriteTo of ['own', 'nobody']) {
      choose('#open-snags-company', nobodyToWriteTo);
      expect(button('E-mail to')).toBeUndefined();
    }
    choose('#open-snags-company', 'roof');
    // What the page shows does not make the letter shorter.
    choose('#open-snags-search', 'room a', 'input');
    must(button('E-mail to Roofing')).click();
    await settle(fixture);
    http
      .expectOne('/api/v1/letter-mails?kind=company-snags&subjectId=roof')
      .flush({ enabled: true, from: 'office@example.invalid', suggested: null, mails: [] });
    await settle(fixture);
    must(button('Send by e-mail')).click();
    fixture.detectChanges();
    const text = must(root.querySelector<HTMLTextAreaElement>('#company-snags-text')).value;
    expect(text).toContain('on our sites are still to be fixed by Roofing');
    expect(text).toContain('Site s1 (synthetic)\n1. Room a: Tile cracked (ready by 31 Jan 2030)');
    expect(text).toContain('Site s3 (synthetic)\n1. Room d: Gutter loose');
    expect(text).not.toMatch(/Room [bce]|Site s2/);
    // Another company is another letter.
    choose('#open-snags-company', 'own');
    expect(root.querySelector('#company-snags-text')).toBeNull();
  });

  it('counts what does not fit in one e-mail, and names no site without a snag', () => {
    const many = Array.from({ length: 12 }, (_, n) =>
      snag(String(n), n < 10 ? 's1' : 's2', { description: 'x'.repeat(1000) }),
    );
    const { paragraphs } = sitesSnagLetter(TestBed.inject(I18n), many, 'Roofing', 'Company');
    const text = paragraphs.join('\n\n');
    expect(text).toContain('And 4 more that did not fit');
    expect(text).not.toContain('Site s2');
    expect(text.length).toBeLessThan(10_000);
  });

  it('searches the rows, and says when there are more or none', async () => {
    const { root, choose, places } = await open({
      more: true,
      snags: [snag('a', 's1', { description: 'Façade humide' }), snag('b', 's2')],
    });
    expect(root.textContent).toContain('This list stops at 2 snags');
    choose('#open-snags-search', 'facade', 'input');
    expect(places()).toEqual(['Room a']);
    TestBed.resetTestingModule();
    const none = await open({ more: false, snags: [] });
    expect(none.root.textContent).toContain('No snag is open on an active site.');
    expect(none.root.querySelector('select')).toBeNull();
  });
});
