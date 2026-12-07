import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { Worksite } from '../api/models';
import { settle } from '../testing/settle';
import { OfficialLink } from './official-link';

const SITE: Worksite = {
  id: 's1',
  projectId: null,
  label: 'Harbour Lane 12',
  address: '12 Harbour Lane',
  timezone: 'Europe/Brussels',
  latitude: null,
  longitude: null,
  officialAttendanceUrl: null,
  region: null,
  country: 'BE',
  state: 'active',
  version: 4,
};
const LINK = 'https://checkinout.socialsecurity.be/?example=synthetic';

describe('OfficialLink', () => {
  let fixture: ComponentFixture<OfficialLink>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let saved: Worksite[];

  async function render(site: Worksite): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(OfficialLink);
    fixture.componentRef.setInput('site', site);
    saved = [];
    fixture.componentInstance.saved.subscribe((value) => saved.push(value));
    fixture.detectChanges();
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  async function enter(value: string): Promise<void> {
    const field = root.querySelector<HTMLInputElement>('#official-link');
    if (field === null) throw new Error('no field');
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('saves the link with the version read and reports it', async () => {
    await render(SITE);
    expect(root.querySelector('label')?.textContent).toContain('Official link');
    await enter(`  ${LINK}  `);
    const request = http.expectOne({ method: 'PATCH', url: '/api/v1/worksites/s1' });
    expect(request.request.body).toEqual({ officialAttendanceUrl: LINK, version: 4 });
    request.flush({ ...SITE, officialAttendanceUrl: LINK, version: 5 });
    await settle(fixture);
    expect(saved.map((site) => site.version)).toEqual([5]);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Official link saved.');
  });

  it('explains in words why the server refused a link', async () => {
    await render(SITE);
    await enter('https://example.invalid/checkin');
    http
      .expectOne('/api/v1/worksites/s1')
      .flush(
        { status: 422, field: 'officialAttendanceUrl', reason: 'host' },
        { status: 422, statusText: 'Unprocessable Content' },
      );
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain(
      'The link must point to checkinout.socialsecurity.be',
    );
    expect(saved).toEqual([]);
  });

  it('removes a stored link', async () => {
    await render({ ...SITE, officialAttendanceUrl: LINK });
    const remove = [...root.querySelectorAll('button')].find(
      (button) => button.textContent.trim() === 'Remove link',
    );
    remove?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/worksites/s1');
    expect(request.request.body).toEqual({ officialAttendanceUrl: null, version: 4 });
    request.flush({ ...SITE, version: 5 });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Official link removed.');
  });
});
