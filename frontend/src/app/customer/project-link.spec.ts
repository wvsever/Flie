import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { LinkVisit } from '../api/models';
import { settle } from '../testing/settle';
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
    http
      .expectOne('/api/v1/project-link/view')
      .flush({ projectLabel: 'Kitchen renovation', companyName: 'Example Builders', visits: [] });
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
    });
    await settle(fixture);
    expect(root.querySelector('h1')?.textContent).toContain('Kitchen renovation');
  });
});
