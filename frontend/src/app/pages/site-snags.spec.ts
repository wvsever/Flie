import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { MemoryDeviceStore } from '../offline/device-store';
import { DEVICE_STORE } from '../offline/device-store.token';
import { Outbox } from '../offline/outbox';
import { Session } from '../session/session.service';
import { snagLetter, type SiteSnags as SiteSnagsData, type Snag } from '../shared/snags';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { SiteSnags } from './site-snags';

function snag(id: string, fields: Partial<Snag> = {}): Snag {
  return {
    id,
    worksiteId: 's1',
    siteLabel: 'Harbour Lane 12',
    projectId: null,
    workOrderId: null,
    workOrderTitle: null,
    location: `Room ${id}`,
    description: 'Tile cracked',
    responsibleEmployerId: null,
    responsibleName: null,
    state: 'open',
    version: 1,
    recordedByName: 'Robin',
    recordedAt: '2026-06-01T08:00:00.000Z',
    stateSince: '2026-06-01T08:00:00.000Z',
    photos: [],
    ...fields,
  };
}

const DATA = (snags: Snag[], canManage: boolean): SiteSnagsData => ({
  snags,
  parties: [
    { id: 'own', displayName: 'Flie Demo', ownCompany: true },
    { id: 'roof', displayName: 'Roofing', ownCompany: false },
  ],
  canManage,
  workOrders: [],
});

describe('SiteSnags', () => {
  let fixture: ComponentFixture<SiteSnags>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(data: SiteSnagsData | 'offline'): Promise<void> {
    TestBed.configureTestingModule({
      imports: [SiteSnags],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DEVICE_STORE, useValue: Promise.resolve(new MemoryDeviceStore(true)) },
      ],
    });
    TestBed.inject(Session).user.set({ id: 'robin', displayName: 'Robin', role: 'employee' });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteSnags);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('siteLabel', 'Harbour Lane 12');
    fixture.detectChanges();
    await settle(fixture);
    answer(data);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function answer(data: SiteSnagsData | 'offline'): void {
    const request = http.expectOne('/api/v1/worksites/s1/snags');
    if (data === 'offline') request.error(new ProgressEvent('error'), { status: 0 });
    else request.flush(data);
  }

  function button(text: string): HTMLButtonElement {
    const found = [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === text);
    if (found === undefined) throw new Error(`no button ${text}`);
    return found;
  }

  function type(selector: string, value: string): void {
    const field = must(root.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector));
    field.value = value;
    field.dispatchEvent(new Event('input'));
  }

  it('counts open, fixed and accepted snags and offers a worker only "Mark fixed"', async () => {
    await render(
      DATA([snag('a'), snag('b', { state: 'fixed' }), snag('c', { state: 'accepted' })], false),
    );
    expect(root.textContent).toContain('1 open');
    expect(root.textContent).toContain('1 fixed, to accept');
    expect(root.textContent).toContain('1 accepted');
    expect([...root.querySelectorAll('button')].map((b) => b.textContent.trim())).not.toContain(
      'Accept',
    );
    expect(button('Mark fixed')).toBeTruthy();
    expect(root.textContent).not.toContain('ten-year insurance');
  });

  it('offers accepting and reopening to a manager', async () => {
    await render(DATA([snag('b', { state: 'fixed' })], true));
    expect(button('Accept')).toBeTruthy();
    expect(button('Reopen')).toBeTruthy();
  });

  it('records a snag offline in the outbox and shows it as waiting', async () => {
    await render('offline');
    expect(root.textContent).toContain('No connection');
    type('#snag-location-s1', 'Bathroom');
    type('#snag-description-s1', 'Silicone joint missing');
    fixture.detectChanges();
    must(root.querySelector<HTMLFormElement>('form')).dispatchEvent(new Event('submit'));
    await settle(fixture);
    // The outbox tries to send once and finds no connection; the list is read again.
    http
      .expectOne((request) => request.method === 'POST')
      .error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    answer('offline');
    await settle(fixture);

    const pending = TestBed.inject(Outbox).pending();
    expect(pending).toHaveLength(1);
    expect(pending[0]?.path).toBe('/worksites/s1/snags');
    expect(pending[0]?.body).toMatchObject({ location: 'Bathroom', responsibleEmployerId: null });
    expect(root.textContent).toContain('Bathroom');
    expect(root.textContent).toContain('waiting to send');
    expect(root.textContent).toContain('1 open');
  });

  it('shows an open snag as late after its day and saves another day (BC19)', async () => {
    const roof = { responsibleEmployerId: 'roof', responsibleName: 'Roofing' };
    await render(
      DATA(
        [
          snag('a', { ...roof, fixBy: '2026-06-05' }),
          snag('b', { ...roof, fixBy: '2026-06-05', state: 'fixed' }),
          snag('c', { ...roof, fixBy: '2999-01-01' }),
        ],
        true,
      ),
    );
    expect(root.querySelectorAll('[data-late]')).toHaveLength(1);
    expect(root.querySelector('#snag-a [data-late]')?.textContent).toContain('Late: this had to');
    // On the customer's list nobody reads the day; on that company's own list it stands.
    const handover = (): string => root.querySelector('.snag-handover')?.textContent ?? '';
    expect(handover()).not.toContain('ready by');
    const only = must(root.querySelector<HTMLSelectElement>('#snag-print-for-s1'));
    only.value = 'roof';
    only.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(handover()).toContain('ready by');

    expect(() => button('Save the day')).toThrow();
    type('#snag-ready-a', '2999-02-03');
    fixture.detectChanges();
    button('Save the day').click();
    await settle(fixture);
    const sent = http.expectOne('/api/v1/snags/a/actions');
    expect(sent.request.body).toMatchObject({
      action: 'assign',
      responsibleEmployerId: 'roof',
      fixBy: '2999-02-03',
    });
    sent.error(new ProgressEvent('error'), { status: 0 });
    await settle(fixture);
    answer('offline');
    await settle(fixture);
    // Waiting on this phone, and already shown as it will be.
    expect(root.querySelectorAll('[data-late]')).toHaveLength(0);
    expect(must(root.querySelector<HTMLInputElement>('#snag-ready-a')).value).toBe('2999-02-03');
    expect(() => button('Save the day')).toThrow();
  });

  it('starts an e-mail to one other company with only its open snags, for administrators', async () => {
    const roof = { responsibleEmployerId: 'roof', responsibleName: 'Roofing' };
    const own = { responsibleEmployerId: 'own', responsibleName: 'Flie Demo' };
    await render(
      DATA(
        [
          snag('a', { ...roof, fixBy: '2026-06-05', description: 'Tile\n cracked' }),
          snag('b', { ...roof, state: 'fixed' }),
          snag('c', own),
        ],
        true,
      ),
    );
    const choose = (id: string): void => {
      const only = must(root.querySelector<HTMLSelectElement>('#snag-print-for-s1'));
      only.value = id;
      only.dispatchEvent(new Event('change'));
      fixture.detectChanges();
    };
    // A supervisor chooses a company to print for; only administrators e-mail.
    choose('roof');
    expect(() => button('E-mail to Roofing')).toThrow();
    fixture.componentRef.setInput('admin', true);
    choose('own');
    expect(() => button('E-mail to Flie Demo')).toThrow();
    choose('roof');
    button('E-mail to Roofing').click();
    await settle(fixture);
    http
      .expectOne('/api/v1/letter-mails?kind=snag-list&subjectId=s1&companyId=roof')
      .flush({ enabled: true, from: 'office@example.invalid', suggested: null, mails: [] });
    await settle(fixture);
    button('Send by e-mail').click();
    fixture.detectChanges();
    const text = must(root.querySelector<HTMLTextAreaElement>('#snag-list-text')).value;
    expect(text).toContain('Harbour Lane 12 are still to be fixed by Roofing');
    expect(text).toContain('1. Room a: Tile cracked (ready by');
    expect(text).not.toMatch(/Room [bc]|Robin/);
    // Another company is another letter.
    choose('own');
    expect(root.querySelector('#snag-list-text')).toBeNull();
  });

  it('counts the snags that do not fit in one e-mail', () => {
    const many = Array.from({ length: 12 }, (_, n) =>
      snag(String(n), { description: 'x'.repeat(1000) }),
    );
    const i18n = TestBed.inject(I18n);
    const { paragraphs } = snagLetter(i18n, many, 'Site', 'Roofing', 'Company');
    expect(paragraphs[1]?.split('\n')).toHaveLength(8);
    expect(paragraphs).toHaveLength(5);
    expect(paragraphs.join('\n\n').length).toBeLessThan(10_000);
  });

  it('builds the handover list with every snag and its state', async () => {
    await render(
      DATA([snag('a'), snag('b', { state: 'accepted', responsibleName: 'Roofing' })], true),
    );
    const rows = [...root.querySelectorAll('.snag-handover tbody tr')].map((row) =>
      [...row.querySelectorAll('td')].map((cell) => cell.textContent.trim()),
    );
    expect(rows).toHaveLength(2);
    expect(rows[1]?.[1]).toBe('Room b');
    expect(rows[1]?.[3]).toBe('Roofing');
    expect(rows[1]?.[4]).toContain('Accepted');
    expect(root.querySelector('.snag-handover')?.textContent).toContain(
      '1 open, 0 fixed and waiting for acceptance, 1 accepted.',
    );

    // For administrators, beside the list and never on the print (ADR 0040, 24 December 2026).
    fixture.componentRef.setInput('admin', true);
    fixture.detectChanges();
    expect(root.textContent).toContain('ten-year insurance excludes defects');
    expect(root.querySelector('.snag-handover')?.textContent).not.toContain('insurance');
  });
});
