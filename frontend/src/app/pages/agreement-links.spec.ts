import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Session } from '../session/session.service';
import { settle } from '../testing/settle';
import { AgreementLinks } from './agreement-links';

// BC30, ADR 0074 amendment of 24 December 2026.
describe('AgreementLinks', () => {
  async function render(role: 'admin' | 'supervisor', now: string): Promise<HTMLElement> {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(now) });
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.inject(Session).user.set({ id: 'u1', displayName: 'Alex', role });
    const fixture = TestBed.createComponent(AgreementLinks);
    fixture.componentRef.setInput('numbers', ['199120']);
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }
  afterEach(() => {
    vi.useRealTimers();
  });

  it('links an administrator to the entry', async () => {
    const root = await render('admin', '2026-12-24T09:00:00Z');
    expect(root.querySelector('a')?.getAttribute('href')).toBe(
      '/settings/agreements#agreement-199120',
    );
    expect(root.querySelector('strong')).toBeNull();
  });

  it('names it without a link for a supervisor, and says when it has ended', async () => {
    const root = await render('supervisor', '2027-10-01T09:00:00Z');
    expect(root.textContent).toContain('199120/CO/124');
    expect(root.querySelector('a')).toBeNull();
    expect(root.querySelector('strong')?.textContent).toContain('Ended');
  });
});
