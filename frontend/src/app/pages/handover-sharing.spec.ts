import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import type { DossierLine } from './handover-rules';
import { HandoverSharing } from './handover-sharing';

const PATH = '/api/v1/projects/p1/handover-shares';
const line = (section: DossierLine['section']): DossierLine => ({
  section,
  key: section,
  name: `${section} (demo)`,
  state: 'present',
  detail: '',
});
const share = (over: object = {}) => ({
  id: 'h1',
  number: 1,
  sharedAt: '2026-12-03T10:00:00Z',
  withdrawnAt: null,
  lineCount: 1,
  ...over,
});

describe('HandoverSharing (BC40, BC18, ADR 0164)', () => {
  let http: HttpTestingController;
  let fixture: ComponentFixture<HandoverSharing>;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const click = async (name: string): Promise<void> => {
    must(
      [...root().querySelectorAll('button')].find((each) => each.textContent.trim() === name),
    ).click();
    await settle(fixture);
  };
  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(HandoverSharing);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('lines', [line('materials'), line('snags')]);
    await settle(fixture);
    http.expectOne(PATH).flush({ shares: [], receipts: [] });
    await settle(fixture);
  });
  afterEach(() => {
    http.verify();
  });

  it('shares the ticked parts, without snags unless ticked, and repeats the same request', async () => {
    await click('Share this version');
    const first = http.expectOne({ method: 'POST', url: PATH });
    const body = first.request.body as { id: string; sections: string[]; lines: DossierLine[] };
    expect(body.sections).not.toContain('snags');
    expect(body.lines).toEqual([line('materials')]);
    first.flush({ status: 503 }, { status: 503, statusText: 'Unavailable' });
    await settle(fixture);
    for (const request of http.match(PATH)) request.flush({ shares: [], receipts: [] });
    await settle(fixture);
    await click('Share this version');
    const again = http.expectOne({ method: 'POST', url: PATH });
    expect(again.request.body).toEqual(body);
    again.flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({
      shares: [share()],
      receipts: [
        { shareId: 'h1', customerName: 'Dana (demo)', receivedAt: '2026-12-04T08:00:00Z' },
      ],
    });
    await settle(fixture);
    expect(must(root().querySelector('[data-share="1"]')).textContent).toContain(
      'Dana (demo) received it on 4 Dec 2026',
    );
    expect(root().textContent).toContain('Flie sends no message');
  });

  it('lets the office pick each document, and starts without any (ADR 0188)', async () => {
    const sheet = (id: string, name: string): DossierLine => ({
      ...line('documents'),
      key: `${id}-0b0a-4908-8706-050403020100`,
      name,
    });
    const [boards, prices] = [sheet('0f0e0d0c', 'Boards'), sheet('1f0e0d0c', 'Price list')];
    const missing: DossierLine = { ...line('documents'), key: 'as-built', state: 'not-recorded' };
    fixture.componentRef.setInput('lines', [line('materials'), boards, prices, missing]);
    await settle(fixture);
    expect(root().querySelector('.documents')).toBeNull();
    const tick = async (label: string): Promise<void> => {
      must(
        [...root().querySelectorAll('label')]
          .find((each) => each.textContent.trim() === label)
          ?.querySelector('input'),
      ).click();
      await settle(fixture);
    };
    await tick('Product, as-built and maintenance documents');
    await tick('Price list');
    await click('Share this version');
    const sent = http.expectOne({ method: 'POST', url: PATH });
    expect(sent.request.body).toMatchObject({ lines: [line('materials'), boards, missing] });
    sent.flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({ shares: [], receipts: [] });
  });

  it('leaves "not received" out until the office ticks it (ADR 0198)', async () => {
    const missing: DossierLine = {
      ...line('documents'),
      key: 'post-intervention',
      name: 'post-intervention',
      state: 'not-received',
    };
    fixture.componentRef.setInput('lines', [line('materials'), missing]);
    await settle(fixture);
    const tick = async (label: string): Promise<void> => {
      must(
        [...root().querySelectorAll('label')]
          .find((each) => each.textContent.trim() === label)
          ?.querySelector('input'),
      ).click();
      await settle(fixture);
    };
    const shared = async (lines: readonly DossierLine[]): Promise<void> => {
      await click('Share this version');
      const sent = http.expectOne({ method: 'POST', url: PATH });
      expect(sent.request.body).toMatchObject({ lines });
      sent.flush({});
      await settle(fixture);
      http.expectOne(PATH).flush({ shares: [], receipts: [] });
      await settle(fixture);
    };
    await tick('Product, as-built and maintenance documents');
    await shared([line('materials')]);
    await tick('Post-intervention file of the safety coordinator (Not received)');
    await shared([line('materials'), missing]);
  });

  it('withdraws a version', async () => {
    await click('Share this version');
    http.expectOne({ method: 'POST', url: PATH }).flush({});
    await settle(fixture);
    http.expectOne(PATH).flush({ shares: [share()], receipts: [] });
    await settle(fixture);
    expect(root().textContent).toContain('No customer confirmed');
    await click('Withdraw and delete');
    http.expectOne({ method: 'POST', url: '/api/v1/handover-shares/h1/withdraw' }).flush({});
    await settle(fixture);
    http
      .expectOne(PATH)
      .flush({ shares: [share({ withdrawnAt: '2026-12-05T08:00:00Z' })], receipts: [] });
    await settle(fixture);
    expect(root().textContent).toContain('Withdrawn on 5 Dec 2026');
    expect(root().querySelector('[data-share] button')).toBeNull();
  });
});
