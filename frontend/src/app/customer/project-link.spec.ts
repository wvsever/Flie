import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { LinkVisit } from '../api/models';
import { settle } from '../testing/settle';

/** The photo grid starts fetching after the next paint (two animation frames). */
const painted = (): Promise<void> =>
  new Promise((resolve) => {
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        resolve();
      }),
    );
  });
import { ProjectLinkPage } from './project-link';

const TOKEN = 'synthetic-project-link-token-that-is-long-enough';

const MOVED: LinkVisit = {
  id: 'v1',
  siteLabel: 'Harbour Lane 12',
  date: '2099-03-12',
  window: 'morning',
  state: 'confirmed',
  prepareNote: 'Please move the car from the driveway.',
  movedFrom: { date: '2099-03-10', window: 'morning' },
};

describe('ProjectLinkPage', () => {
  function open(hash: string) {
    history.replaceState(null, '', `/customer/link${hash}`);
    TestBed.configureTestingModule({
      imports: [ProjectLinkPage],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ProjectLinkPage);
    fixture.detectChanges();
    return { http, fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('reads the token from the fragment, removes it and shows the visits without any action', async () => {
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    expect(window.location.hash).toBe('');
    expect(window.location.pathname).toBe('/customer/link');
    const view = http.expectOne({ method: 'POST', url: '/api/v1/project-link/view' });
    expect(view.request.body).toEqual({ token: TOKEN });
    view.flush({
      projectLabel: 'Kitchen renovation',
      companyName: 'Example Builders',
      visits: [MOVED],
      photos: [],
    });
    await settle(fixture);
    expect(root.querySelector('h1')?.textContent).toContain('Kitchen renovation');
    expect(root.querySelector('.brand-name')?.textContent).toContain('Example Builders');
    const article = root.querySelector('article[aria-labelledby="visit-v1"]');
    expect(article?.querySelector('h3')?.textContent).toBe(
      'Thursday, 12 March 2099 in the morning',
    );
    expect(article?.textContent).toContain('Confirmed');
    expect(article?.textContent).toContain(
      'Moved from Tuesday 10 March in the morning to Thursday 12 March in the morning.',
    );
    expect(article?.textContent).toContain('Please move the car from the driveway.');
    expect(root.textContent).toContain('contact Example Builders');
    // Read-only: no "I can't be there", no form; only the language picker is interactive.
    expect(root.textContent).not.toContain('I can’t be there');
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelectorAll('article button').length).toBe(0);
  });

  it('says when no visit is confirmed yet', async () => {
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    http.expectOne('/api/v1/project-link/view').flush({
      projectLabel: 'Kitchen renovation',
      companyName: 'Example Builders',
      visits: [],
      photos: [],
    });
    await settle(fixture);
    expect(root.textContent).toContain('No visits are confirmed yet.');
  });

  it('says the link no longer works for an unknown, revoked or expired link (404)', async () => {
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    http
      .expectOne('/api/v1/project-link/view')
      .flush({ status: 404, reason: 'link-unusable' }, { status: 404, statusText: 'Not Found' });
    await settle(fixture);
    expect(root.querySelector('h1')?.textContent).toContain('This link no longer works');
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Ask');
  });

  it('asks nothing of the server without a token', async () => {
    const { http, fixture, root } = open('');
    await settle(fixture);
    http.expectNone('/api/v1/project-link/view');
    expect(root.querySelector('h1')?.textContent).toContain('This link no longer works');
  });

  it('offers a retry after a network failure, with the token kept in memory only', async () => {
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    http
      .expectOne('/api/v1/project-link/view')
      .flush({ status: 500 }, { status: 500, statusText: 'Server Error' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    [...root.querySelectorAll<HTMLButtonElement>('button')]
      .find((button) => button.textContent.trim() === 'Try again')
      ?.click();
    const again = http.expectOne('/api/v1/project-link/view');
    expect(again.request.body).toEqual({ token: TOKEN });
    again.flush({
      projectLabel: 'Kitchen renovation',
      companyName: 'Example Builders',
      visits: [],
      photos: [],
    });
    await settle(fixture);
    expect(root.querySelector('h1')?.textContent).toContain('Kitchen renovation');
  });

  it('posts for each shared photo with the token in the body, never in an image address', async () => {
    const createObjectURL = vi.fn(() => 'blob:link-photo');
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL, revokeObjectURL: vi.fn() }));
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    http.expectOne('/api/v1/project-link/view').flush({
      projectLabel: 'Kitchen renovation',
      companyName: 'Example Builders',
      visits: [],
      photos: [{ id: 'ph1', siteLabel: 'Harbour Lane 12', uploadedAt: '2099-03-05T10:00:00Z' }],
    });
    await settle(fixture);
    expect(root.querySelector('#link-photos-heading')?.textContent).toContain('Photos');
    await painted();
    const bytes = http.expectOne('/api/v1/project-link/photos/ph1');
    expect(bytes.request.method).toBe('POST');
    expect(bytes.request.body).toEqual({ token: TOKEN });
    expect(bytes.request.urlWithParams).not.toContain(TOKEN);
    bytes.flush(new Blob([new Uint8Array([0xff, 0xd8, 0xff])], { type: 'image/jpeg' }));
    await settle(fixture);
    const image = root.querySelector('img[alt="Photo 1 at Harbour Lane 12"]');
    expect(image?.getAttribute('src')).toBe('blob:link-photo');
    expect(root.innerHTML).not.toContain(TOKEN);
    vi.unstubAllGlobals();
  });

  it('marks a photo that could not be loaded, such as after the link was revoked', async () => {
    const { http, fixture, root } = open(`#token=${TOKEN}`);
    http.expectOne('/api/v1/project-link/view').flush({
      projectLabel: 'Kitchen renovation',
      companyName: 'Example Builders',
      visits: [],
      photos: [{ id: 'ph1', siteLabel: 'Harbour Lane 12', uploadedAt: '2099-03-05T10:00:00Z' }],
    });
    await settle(fixture);
    await painted();
    http
      .expectOne('/api/v1/project-link/photos/ph1')
      .flush(new Blob(['{}']), { status: 404, statusText: 'Not Found' });
    await settle(fixture);
    expect(
      root.querySelector('[role="img"][aria-label="This photo could not be loaded."]'),
    ).not.toBeNull();
  });
});
