import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { CHECKINATWORK_URL, CheckinatworkRoute } from './checkinatwork-route';

describe('CheckinatworkRoute', () => {
  let fixture: ComponentFixture<CheckinatworkRoute>;
  let online = true;

  beforeEach(() => {
    online = true;
    vi.spyOn(navigator, 'onLine', 'get').mockImplementation(() => online);
  });

  afterEach(() => {
    fixture.destroy();
    vi.restoreAllMocks();
  });

  it('opens only the official service, in a new context, and says Flie sends nothing', async () => {
    fixture = TestBed.createComponent(CheckinatworkRoute);
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const link = root.querySelector('a');
    expect(link?.getAttribute('href')).toBe(CHECKINATWORK_URL);
    expect(new URL(CHECKINATWORK_URL).hostname).toBe('checkinatwork.socialsecurity.be');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toContain('noopener');
    expect(root.textContent).toContain('each day before they enter the site');
    expect(root.textContent).toContain('Flie sends nothing there');
  });

  it('says a connection is needed while offline', async () => {
    fixture = TestBed.createComponent(CheckinatworkRoute);
    await settle(fixture);
    online = false;
    window.dispatchEvent(new Event('offline'));
    await settle(fixture);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Checkinatwork needs a connection.',
    );
  });
});
